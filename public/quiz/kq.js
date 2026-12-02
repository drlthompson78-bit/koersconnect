// KoersQuiz gedeelde helpers
const KQ = (() => {
  const API = '/api/quiz';
  const ARROWS = ['M12 19V5M5 12l7-7 7 7', 'M5 12h14M12 5l7 7-7 7', 'M12 5v14M19 12l-7 7-7-7', 'M19 12H5M12 19l-7-7 7-7'];
  const KEYS = ['N', 'O', 'Z', 'W'];
  const NAMES = ['Noord', 'Oost', 'Zuid', 'West'];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const icon = (d, size = 22, sw = 2, color = 'currentColor') =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const badge = (i, size = 60) =>
    `<span class="badge" style="width:${size}px;height:${size}px">${icon(ARROWS[i], Math.round(size * 0.42), 2.7)}<span style="font-size:${Math.round(size * 0.18)}px">${KEYS[i]}</span></span>`;
  const rose = (size, style, cls = '') =>
    `<div class="rose ${cls}" aria-hidden="true" style="width:${size}px;height:${Math.round(size * 364 / 380)}px;${style}">${window.KQ_ROSE}</div>`;
  const logo = (w, dark) =>
    `<span class="logo" style="width:${w}px;height:${Math.round(w * 56 / 256)}px">${dark ? window.KQ_LOGO.replace('<g fill="#FFFFFF">', '<g fill="#003B8D">') : window.KQ_LOGO}</span>`;
  const fmt = (n) => Number(n || 0).toLocaleString('nl-NL');
  const initials = (n) => String(n || '?').trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
  async function call(path, opts = {}) {
    const headers = { 'content-type': 'application/json' };
    const admin = localStorage.getItem('kq:admin');
    if (admin) headers['x-quiz-admin'] = admin;
    const r = await fetch(API + path, { method: opts.method || 'GET', headers, body: opts.body ? JSON.stringify(opts.body) : undefined, cache: 'no-store' });
    let data = {};
    try { data = await r.json(); } catch {}
    if (!r.ok) throw Object.assign(new Error(data.error || 'Er ging iets mis'), { status: r.status });
    return data;
  }
  function confetti(el, n, width) {
    const cols = ['#2CAAAE', '#C9EEF0', '#FFFFFF', '#F2B33D'];
    let h = '';
    for (let i = 0; i < n; i++) {
      h += `<span class="piece" style="left:${Math.random() * width}px;width:${8 + Math.random() * 5}px;height:${8 + Math.random() * 10}px;background:${cols[i % 4]};--dx:${(Math.random() - 0.5) * 240}px;--r:${(Math.random() - 0.5) * 1080}deg;--t:${3.5 + Math.random() * 2.5}s;--d:${Math.random() * 4}s"></span>`;
    }
    el.innerHTML = h;
  }
  const I = {
    check: 'M5 12.5l4.5 4.5L19 7.5', x: 'M6 6l12 12M18 6 6 18', next: 'm9 6 6 6-6 6', play: 'M7 4.5v15l12-7.5z',
    clock: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM12 7.5V12l3 2', flame: 'M12 22c4 0 7-2.7 7-6.8 0-3.6-2.4-5.8-4-7.7-.4 2-1.4 3.3-2.6 3.8C12.6 8 11.5 4.6 8.6 2.5 8.8 6 5 8.9 5 14.6 5 19 8 22 12 22z',
    trophy: 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3',
    users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c.8-3.8 3.6-6 7-6s6.2 2.2 7 6M16 3.5a4 4 0 0 1 0 7.5M18 15c2 .6 3.4 2.6 4 6',
    plus: 'M12 5v14M5 12h14', pdf: 'M6 3h8l4 4v14H6zM14 3v4h4', up: 'M12 16V4M7 9l5-5 5 5M5 20h14', edit: 'M4 20h4L19 9l-4-4L4 16zM14 6l4 4',
    trash: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3', alert: 'M12 3 2 20h20zM12 10v4M12 17h.01', back: 'm15 6-6 6 6 6',
    replay: 'M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5', full: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', chart: 'M4 20V10M10 20V4M16 20v-7M21 20H3',
    rUp: 'm6 15 6-6 6 6', rDown: 'm6 9 6 6 6-6', rSame: 'M6 12h12', logout: 'M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10',
  };
  return { call, esc, icon, badge, rose, logo, fmt, initials, confetti, I, ARROWS, KEYS, NAMES };
})();
