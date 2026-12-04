import { useEffect, useState } from 'react';
import { Group, Icon, PageHead, Row, Screen, Segmented, Status, Tile } from '../components/ui';
import { leave, leaveRequests } from '../data/demo';

const HOURS_PER_DAY = 7;
const fmt = (n: number) => String(n).replace('.', ',');
const parse = (v: string) => { const [y, m, d] = v.split('-').map(Number); return new Date(y, m - 1, d); };
const shortDate = (v: string) => parse(v).toLocaleDateString('nl-NL', { day: 'numeric', month: 'short' }).replace('.', '');
/** Aantal werkdagen (ma–vr) van t/m tot. */
function workdays(a: string, b: string) {
  if (!a || !b) return 0;
  let n = 0;
  for (const d = parse(a), end = parse(b); d <= end; d.setDate(d.getDate() + 1)) if (d.getDay() % 6 !== 0) n++;
  return n;
}

/** Bewaart de invoer tijdens deze sessie, zodat je na een uitstapje (bijv. naar de agenda) niet opnieuw begint. */
function useDraft<T>(key: string, initial: T) {
  const k = `koersconnect.verlof.${key}`;
  const [v, setV] = useState<T>(() => { try { const r = sessionStorage.getItem(k); return r ? (JSON.parse(r) as T) : initial; } catch { return initial; } });
  useEffect(() => { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch { /* geen opslag */ } }, [k, v]);
  return [v, setV] as const;
}

export default function Verlof() {
  const [type, setType] = useDraft<'vakantie' | 'bijzonder'>('type', 'vakantie');
  const [dur, setDur] = useDraft<'dagen' | 'dagdeel'>('dur', 'dagen');
  const [note, setNote] = useDraft('note', '');
  const [sent, setSent] = useState(false);
  const [from, setFrom] = useDraft('from', '2026-12-28');
  const [to, setTo] = useDraft('to', '2026-12-31');
  const days = workdays(from, to);
  const hours = dur === 'dagen' ? days * HOURS_PER_DAY : (days > 0 ? HOURS_PER_DAY / 2 : 0);
  const balance = parseFloat(leave.available.replace(',', '.'));
  const invalid = days === 0;
  return (
    <Screen>
      <PageHead title="Verlof" back={['Regelen', '/regelen']} />
      <div style={{ background: 'var(--navy)', color: '#fff', borderRadius: 22, padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div><div style={{ fontSize: 14, fontWeight: 600, color: 'var(--aqua)' }}>Beschikbaar saldo</div><div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}><span style={{ fontSize: 40, fontWeight: 800, letterSpacing: '-0.02em' }}>{leave.available}</span><span style={{ fontWeight: 600, color: 'var(--aqua)' }}>uur</span></div></div>
        </div>
        <div style={{ height: 8, borderRadius: 4, background: 'rgba(255,255,255,.18)', overflow: 'hidden' }}><div style={{ width: `${leave.usedPct}%`, height: '100%', background: 'var(--teal)' }} /></div>
        <p style={{ fontSize: 13, color: '#DCEBFA' }}>{leave.summary}</p>
      </div>

      {!sent ? (
        <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h2 className="section-title">Nieuwe aanvraag</h2>
          <div className="field">Soort verlof<Segmented label="Soort verlof" value={type} onChange={setType} options={[['vakantie', 'Vakantie'], ['bijzonder', 'Bijzonder verlof']]} /></div>
          <div className="field">Duur<Segmented label="Duur" value={dur} onChange={setDur} options={[['dagen', 'Hele dagen'], ['dagdeel', 'Dagdeel']]} /></div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
            <label className="field">Van<input type="date" value={from} onChange={(e) => { setFrom(e.target.value); if (e.target.value > to) setTo(e.target.value); }} /></label>
            <label className="field">Tot en met<input type="date" value={to} min={from} onChange={(e) => setTo(e.target.value)} /></label>
          </div>
          <label className="field">Toelichting voor Planning (optioneel)<textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Bijvoorbeeld: de datum kan nog een paar dagen schuiven" style={{ font: 'inherit', padding: 12, border: '1.5px solid var(--input-border)', borderRadius: 12, background: 'var(--card)', color: 'var(--text)', resize: 'vertical' }} /></label>
          <p style={{ fontSize: 14, color: invalid || hours > balance ? '#B3261E' : 'var(--muted)', padding: '0 4px' }}>
            {invalid ? 'Kies minstens één werkdag. Weekenden tellen niet mee.'
              : hours > balance ? <>Dit is <strong>{fmt(hours)} uur</strong>, meer dan je saldo van {leave.available} uur.</>
              : <>Dit kost <strong style={{ color: 'var(--head)' }}>{fmt(hours)} uur ({dur === 'dagdeel' ? 'een dagdeel' : `${days} ${days === 1 ? 'dag' : 'dagen'}`})</strong> van je saldo.</>}
          </p>
          <button type="button" className="btn" disabled={invalid} onClick={() => { setSent(true); setNote(''); }}>Aanvraag versturen</button>
        </section>
      ) : (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}><Tile icon="checkc" /><div><div style={{ fontSize: 17, fontWeight: 800, color: 'var(--head)' }}>Aanvraag verstuurd</div><div style={{ fontSize: 14, color: 'var(--muted)' }}>{type === 'vakantie' ? 'Vakantie' : 'Bijzonder verlof'} · {shortDate(from)}{to !== from ? ` – ${shortDate(to)}` : ''}</div></div></div>
          <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <li style={{ display: 'flex', gap: 10, alignItems: 'center', fontWeight: 700 }}><span style={{ width: 22, height: 22, borderRadius: 11, background: 'var(--teal)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="check" color="#fff" size={14} stroke={3} /></span>Ingediend</li>
            <li style={{ display: 'flex', gap: 10, alignItems: 'center', color: 'var(--muted)' }}><span style={{ width: 22, height: 22, borderRadius: 11, border: '2px solid #C5D3DE' }} />Goedgekeurd door leidinggevende</li>
            <li style={{ display: 'flex', gap: 10, alignItems: 'center', color: 'var(--muted)' }}><span style={{ width: 22, height: 22, borderRadius: 11, border: '2px solid #C5D3DE' }} />Verwerkt in rooster</li>
          </ol>
          <button type="button" className="btn secondary" onClick={() => setSent(false)}>Nog een aanvraag</button>
        </div>
      )}

      <Group title="Mijn aanvragen">
        {leaveRequests.map((r) => <Row key={r.title} icon="cal" title={r.title} sub={r.sub} right={<Status tone={r.tone}>{r.status}</Status>} />)}
      </Group>
    </Screen>
  );
}
