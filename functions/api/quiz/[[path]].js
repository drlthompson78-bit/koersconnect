// KoersQuiz API — Cloudflare Pages Function, D1 binding "DB"
const J = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
const err = (msg, status = 400) => J({ error: msg }, status);
const now = () => Date.now();
const rid = (n = 16) => {
  const a = new Uint8Array(n);
  crypto.getRandomValues(a);
  return [...a].map((b) => b.toString(16).padStart(2, '0')).join('');
};
const newPin = () => String(100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000));

async function sha(s) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
async function isAdmin(env, req) {
  const code = (req.headers.get('x-quiz-admin') || '').trim().toUpperCase();
  if (!code) return false;
  const row = await env.DB.prepare("SELECT value FROM settings WHERE key = 'admin_code_sha'").first();
  return !!row && row.value === (await sha(code));
}
async function body(req) {
  try { return await req.json(); } catch { return {}; }
}

function cleanQuestions(qs) {
  if (!Array.isArray(qs)) return null;
  const out = [];
  for (const q of qs.slice(0, 60)) {
    const text = String(q.text || '').trim().slice(0, 240);
    const answers = (Array.isArray(q.answers) ? q.answers : []).map((a) => String(a || '').trim().slice(0, 90)).slice(0, 4);
    while (answers.length && !answers[answers.length - 1]) answers.pop();
    const correct = Number.isInteger(q.correct) ? q.correct : -1;
    const time = [10, 20, 30, 60].includes(Number(q.time)) ? Number(q.time) : 20;
    const points = ['standaard', 'dubbel', 'geen'].includes(q.points) ? q.points : 'standaard';
    if (!text || answers.length < 2) continue;
    const img = typeof q.img === 'string' && /^\/quiz\/img\/[\w\/-]+\.(jpg|jpeg|png|webp)$/.test(q.img) ? q.img : undefined;
    out.push({ text, answers, correct: correct >= 0 && correct < answers.length ? correct : -1, time, points, ...(img ? { img } : {}) });
  }
  return out;
}

async function loadGame(env, pin) {
  return env.DB.prepare('SELECT * FROM games WHERE pin = ?').bind(pin).first();
}

// Move a running question to "reveal" when time is up or everyone answered.
async function settle(env, g) {
  if (g.phase !== 'question') return g;
  const qs = JSON.parse(g.questions);
  const q = qs[g.q_index];
  const deadline = g.q_started_at + q.time * 1000;
  let done = now() >= deadline;
  if (!done) {
    const r = await env.DB.batch([
      env.DB.prepare('SELECT COUNT(*) AS n FROM players WHERE pin = ?').bind(g.pin),
      env.DB.prepare('SELECT COUNT(*) AS n FROM answers WHERE pin = ? AND q_index = ?').bind(g.pin, g.q_index),
    ]);
    const players = r[0].results[0].n, answered = r[1].results[0].n;
    done = players > 0 && answered >= players;
  }
  if (done) {
    await env.DB.prepare("UPDATE games SET phase = 'reveal' WHERE pin = ? AND phase = 'question' AND q_index = ?").bind(g.pin, g.q_index).run();
    // reset streaks of players who did not answer correctly
    await env.DB.prepare(
      'UPDATE players SET streak = 0 WHERE pin = ? AND id NOT IN (SELECT player_id FROM answers WHERE pin = ? AND q_index = ? AND correct = 1)'
    ).bind(g.pin, g.pin, g.q_index).run();
    g.phase = 'reveal';
  }
  return g;
}

async function state(env, g, { playerId, hostKey }) {
  g = await settle(env, g);
  const qs = JSON.parse(g.questions);
  const isHost = hostKey && hostKey === g.host_key;
  const t = now();
  const players = (await env.DB.prepare('SELECT id, name, score, streak FROM players WHERE pin = ? ORDER BY score DESC, joined_at ASC').bind(g.pin).all()).results;
  const out = {
    pin: g.pin, title: g.title, phase: g.phase, qIndex: g.q_index, total: qs.length,
    playerCount: players.length, serverNow: t,
  };
  if (g.phase === 'lobby') out.players = players.map((p) => p.name).slice(-120);

  let curAnswers = [];
  if (g.q_index >= 0 && g.phase !== 'lobby') {
    curAnswers = (await env.DB.prepare('SELECT player_id, choice, correct, points, ms FROM answers WHERE pin = ? AND q_index = ?').bind(g.pin, g.q_index).all()).results;
    const q = qs[g.q_index];
    out.answered = curAnswers.length;
    if (g.phase === 'question' || g.phase === 'reveal') {
      out.question = { text: q.text, answers: q.answers, time: q.time, points: q.points, img: q.img || null };
      out.remainingMs = g.phase === 'question' ? Math.max(0, g.q_started_at + q.time * 1000 - t) : 0;
    }
    if (g.phase === 'reveal') {
      const counts = q.answers.map((_, i) => curAnswers.filter((a) => a.choice === i).length);
      const fastest = curAnswers.filter((a) => a.correct).sort((a, b) => a.ms - b.ms)[0];
      out.reveal = { correct: q.correct, counts, fastestMs: fastest ? fastest.ms : null };
    }
  }
  if (['reveal', 'leaderboard', 'final'].includes(g.phase) || isHost) {
    const pts = Object.fromEntries(curAnswers.map((a) => [a.player_id, a.points]));
    const prev = players
      .map((p) => ({ id: p.id, s: p.score - (g.phase === 'final' ? 0 : pts[p.id] || 0) }))
      .sort((a, b) => b.s - a.s);
    const prevRank = Object.fromEntries(prev.map((p, i) => [p.id, i + 1]));
    out.leaderboard = players.slice(0, g.phase === 'final' ? 10 : 5).map((p, i) => ({
      name: p.name, score: p.score, streak: p.streak, rank: i + 1, move: (prevRank[p.id] || i + 1) - (i + 1),
    }));
  }
  if (playerId) {
    const idx = players.findIndex((p) => p.id === playerId);
    if (idx >= 0) {
      const p = players[idx];
      const mine = curAnswers.find((a) => a.player_id === playerId);
      out.me = {
        name: p.name, score: p.score, streak: p.streak, rank: idx + 1,
        answered: !!mine,
        last: g.phase === 'reveal' || g.phase === 'leaderboard'
          ? { choice: mine ? mine.choice : null, correct: !!(mine && mine.correct), points: mine ? mine.points : 0 }
          : mine ? { choice: mine.choice } : null,
        ahead: idx > 0 ? { name: players[idx - 1].name, gap: players[idx - 1].score - p.score } : null,
      };
    } else out.me = null;
  }
  return out;
}

export async function onRequest({ request, env, params }) {
  if (!env.DB) return err('Database niet gekoppeld', 500);
  const path = Array.isArray(params.path) ? params.path : params.path ? [params.path] : [];
  const m = request.method;
  const url = new URL(request.url);

  try {
    // --- admin ---
    if (path[0] === 'auth' && m === 'POST') {
      return J({ ok: await isAdmin(env, request) });
    }

    // vaste QR-code: het spel dat nu loopt (laatste 6 uur, nog niet afgelopen)
    if (path[0] === 'live' && m === 'GET') {
      const g = await env.DB.prepare("SELECT pin, title, phase FROM games WHERE phase NOT IN ('final', 'stopped') AND created_at > ? ORDER BY created_at DESC LIMIT 1")
        .bind(now() - 6 * 3600 * 1000).first();
      return J(g ? { pin: g.pin, title: g.title, phase: g.phase } : { pin: null });
    }

    if (path[0] === 'quizzes') {
      if (!(await isAdmin(env, request))) return err('Geen toegang', 401);
      if (m === 'GET' && !path[1]) {
        const quizzes = (await env.DB.prepare('SELECT id, title, questions, created_at, updated_at FROM quizzes ORDER BY updated_at DESC').all()).results
          .map((q) => ({ id: q.id, title: q.title, count: JSON.parse(q.questions).length, created_at: q.created_at, updated_at: q.updated_at }));
        const games = (await env.DB.prepare(
          `SELECT g.pin, g.quiz_id, g.host_key AS hostKey, g.title, g.phase, g.created_at, g.ended_at,
             (SELECT COUNT(*) FROM players p WHERE p.pin = g.pin) AS players,
             (SELECT name FROM players p WHERE p.pin = g.pin ORDER BY score DESC, joined_at ASC LIMIT 1) AS winner
           FROM games g ORDER BY g.created_at DESC LIMIT 100`).all()).results;
        return J({ quizzes, games });
      }
      if (m === 'GET' && path[1]) {
        const q = await env.DB.prepare('SELECT * FROM quizzes WHERE id = ?').bind(path[1]).first();
        if (!q) return err('Quiz niet gevonden', 404);
        return J({ id: q.id, title: q.title, questions: JSON.parse(q.questions) });
      }
      if (m === 'POST') {
        const b = await body(request);
        const title = String(b.title || '').trim().slice(0, 120) || 'Naamloze quiz';
        const questions = cleanQuestions(b.questions);
        if (!questions || !questions.length) return err('Geen geldige vragen');
        const id = b.id || rid(8);
        const t = now();
        await env.DB.prepare(
          'INSERT INTO quizzes (id, title, questions, created_at, updated_at) VALUES (?1, ?2, ?3, ?4, ?4) ON CONFLICT(id) DO UPDATE SET title = ?2, questions = ?3, updated_at = ?4'
        ).bind(id, title, JSON.stringify(questions), t).run();
        return J({ id, count: questions.length });
      }
      if (m === 'DELETE' && path[1]) {
        await env.DB.prepare('DELETE FROM quizzes WHERE id = ?').bind(path[1]).run();
        return J({ ok: true });
      }
    }

    // eerdere spellen verwijderen: { pins: [...] } of { all: true }
    if (path[0] === 'games' && !path[1] && m === 'DELETE') {
      if (!(await isAdmin(env, request))) return err('Geen toegang', 401);
      const b = await body(request);
      let pins = Array.isArray(b.pins) ? b.pins.map((x) => String(x).replace(/\D/g, '')).filter(Boolean).slice(0, 500) : [];
      if (b.all) pins = (await env.DB.prepare('SELECT pin FROM games').all()).results.map((r) => r.pin);
      for (const pin of pins) {
        await env.DB.batch([
          env.DB.prepare('DELETE FROM answers WHERE pin = ?').bind(pin),
          env.DB.prepare('DELETE FROM players WHERE pin = ?').bind(pin),
          env.DB.prepare('DELETE FROM games WHERE pin = ?').bind(pin),
        ]);
      }
      return J({ deleted: pins.length });
    }

    if (path[0] === 'games' && !path[1] && m === 'POST') {
      if (!(await isAdmin(env, request))) return err('Geen toegang', 401);
      const b = await body(request);
      const q = await env.DB.prepare('SELECT * FROM quizzes WHERE id = ?').bind(b.quizId).first();
      if (!q) return err('Quiz niet gevonden', 404);
      const qs = JSON.parse(q.questions);
      if (qs.some((x) => x.correct < 0)) return err('Niet alle vragen hebben een goed antwoord');
      let pin;
      for (let i = 0; i < 8; i++) {
        pin = newPin();
        if (!(await loadGame(env, pin))) break;
      }
      const hostKey = rid(16);
      await env.DB.prepare('INSERT INTO games (pin, quiz_id, host_key, title, questions, created_at) VALUES (?, ?, ?, ?, ?, ?)')
        .bind(pin, q.id, hostKey, q.title, q.questions, now()).run();
      return J({ pin, hostKey });
    }

    // --- game ---
    if (path[0] === 'games' && path[1]) {
      const pin = String(path[1]).replace(/\D/g, '');
      let g = await loadGame(env, pin);
      if (!g) return err('Spel niet gevonden. Controleer de spelcode.', 404);

      if (!path[2] && m === 'GET') {
        return J(await state(env, g, { playerId: url.searchParams.get('player'), hostKey: url.searchParams.get('host') }));
      }

      if (path[2] === 'join' && m === 'POST') {
        const b = await body(request);
        if (b.playerId) {
          const p = await env.DB.prepare('SELECT id, name FROM players WHERE id = ? AND pin = ?').bind(b.playerId, pin).first();
          if (p) return J({ playerId: p.id, name: p.name });
        }
        if (g.phase === 'final') return err('Dit spel is al afgelopen');
        if (g.phase === 'stopped') return err('Deze quiz is gestopt');
        const name = String(b.name || '').replace(/\s+/g, ' ').trim().slice(0, 24);
        if (!name) return err('Vul je naam in');
        const taken = await env.DB.prepare('SELECT 1 FROM players WHERE pin = ? AND lower(name) = lower(?)').bind(pin, name).first();
        if (taken) return err('Deze naam doet al mee. Kies een andere.');
        const n = await env.DB.prepare('SELECT COUNT(*) AS n FROM players WHERE pin = ?').bind(pin).first();
        if (n.n >= 200) return err('Het spel zit vol');
        const id = rid(12);
        await env.DB.prepare('INSERT INTO players (id, pin, name, joined_at) VALUES (?, ?, ?, ?)').bind(id, pin, name, now()).run();
        return J({ playerId: id, name });
      }

      if (path[2] === 'answer' && m === 'POST') {
        const b = await body(request);
        g = await settle(env, g);
        if (g.phase !== 'question') return err('Te laat: de vraag is gesloten', 409);
        const p = await env.DB.prepare('SELECT id, streak FROM players WHERE id = ? AND pin = ?').bind(b.playerId, pin).first();
        if (!p) return err('Speler niet gevonden', 404);
        const qs = JSON.parse(g.questions);
        const q = qs[g.q_index];
        const choice = Number(b.choice);
        if (!Number.isInteger(choice) || choice < 0 || choice >= q.answers.length) return err('Ongeldig antwoord');
        const ms = Math.max(0, now() - g.q_started_at);
        const correct = choice === q.correct ? 1 : 0;
        const mult = q.points === 'dubbel' ? 2 : q.points === 'geen' ? 0 : 1;
        const points = correct ? Math.round(mult * 1000 * (1 - Math.min(1, ms / (q.time * 1000)) / 2)) : 0;
        const ins = await env.DB.prepare('INSERT OR IGNORE INTO answers (pin, q_index, player_id, choice, ms, correct, points) VALUES (?, ?, ?, ?, ?, ?, ?)')
          .bind(pin, g.q_index, p.id, choice, ms, correct, points).run();
        if (ins.meta.changes) {
          await env.DB.prepare(correct ? 'UPDATE players SET score = score + ?, streak = streak + 1 WHERE id = ?' : 'UPDATE players SET score = score + ?, streak = 0 WHERE id = ?')
            .bind(points, p.id).run();
        }
        return J({ ok: true });
      }

      if (path[2] === 'action' && m === 'POST') {
        const b = await body(request);
        if (b.hostKey !== g.host_key) return err('Geen toegang', 401);
        g = await settle(env, g);
        const qs = JSON.parse(g.questions);
        const a = b.action;
        const startQ = (i) => env.DB.prepare("UPDATE games SET phase = 'question', q_index = ?, q_started_at = ? WHERE pin = ?").bind(i, now(), pin).run();
        if (a === 'start' && g.phase === 'lobby') await startQ(0);
        else if (a === 'reveal' && g.phase === 'question') {
          await env.DB.prepare('UPDATE games SET q_started_at = ? WHERE pin = ?').bind(now() - qs[g.q_index].time * 1000, pin).run();
          await settle(env, await loadGame(env, pin));
        } else if (a === 'next' && g.phase === 'reveal') {
          if (g.q_index + 1 >= qs.length) await env.DB.prepare("UPDATE games SET phase = 'final', ended_at = ? WHERE pin = ?").bind(now(), pin).run();
          else await env.DB.prepare("UPDATE games SET phase = 'leaderboard' WHERE pin = ?").bind(pin).run();
        } else if (a === 'next' && g.phase === 'leaderboard') await startQ(g.q_index + 1);
        else if (a === 'stop') await env.DB.prepare("UPDATE games SET phase = 'stopped', ended_at = ? WHERE pin = ?").bind(now(), pin).run();
        else if (a === 'end') await env.DB.prepare("UPDATE games SET phase = 'final', ended_at = ? WHERE pin = ?").bind(now(), pin).run();
        else if (a === 'kick' && b.name) await env.DB.prepare('DELETE FROM players WHERE pin = ? AND name = ?').bind(pin, b.name).run();
        return J(await state(env, await loadGame(env, pin), { hostKey: b.hostKey }));
      }
    }
    return err('Niet gevonden', 404);
  } catch (e) {
    return err('Serverfout: ' + (e && e.message ? e.message : e), 500);
  }
}
