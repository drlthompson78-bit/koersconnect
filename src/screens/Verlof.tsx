import { useState } from 'react';
import { Group, Icon, PageHead, Row, Screen, Segmented, Status, Tile } from '../components/ui';
import { leave, leaveRequests } from '../data/demo';

export default function Verlof() {
  const [type, setType] = useState<'vakantie' | 'atv'>('vakantie');
  const [dur, setDur] = useState<'dagen' | 'dagdeel'>('dagen');
  const [sent, setSent] = useState(false);
  return (
    <Screen>
      <PageHead title="Verlof" back={['Regelen', '/regelen']} />
      <div style={{ background: 'var(--navy)', color: '#fff', borderRadius: 22, padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div><div style={{ fontSize: 14, fontWeight: 600, color: 'var(--aqua)' }}>Beschikbaar saldo</div><div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}><span style={{ fontSize: 40, fontWeight: 800, letterSpacing: '-0.02em' }}>{leave.available}</span><span style={{ fontWeight: 600, color: 'var(--aqua)' }}>uur</span></div></div>
          <div style={{ textAlign: 'right' }}><div style={{ fontSize: 13, color: 'var(--aqua)' }}>waarvan ATV</div><div style={{ fontSize: 18, fontWeight: 800 }}>{leave.atv} uur</div></div>
        </div>
        <div style={{ height: 8, borderRadius: 4, background: 'rgba(255,255,255,.18)', overflow: 'hidden' }}><div style={{ width: `${leave.usedPct}%`, height: '100%', background: 'var(--teal)' }} /></div>
        <p style={{ fontSize: 13, color: '#DCEBFA' }}>{leave.summary}</p>
      </div>

      {!sent ? (
        <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h2 className="section-title">Nieuwe aanvraag</h2>
          <div className="field">Soort verlof<Segmented label="Soort verlof" value={type} onChange={setType} options={[['vakantie', 'Vakantie'], ['atv', 'ATV']]} /></div>
          <div className="field">Duur<Segmented label="Duur" value={dur} onChange={setDur} options={[['dagen', 'Hele dagen'], ['dagdeel', 'Dagdeel']]} /></div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
            <label className="field">Van<input type="date" defaultValue="2026-12-28" /></label>
            <label className="field">Tot en met<input type="date" defaultValue="2026-12-31" /></label>
          </div>
          <p style={{ fontSize: 14, color: 'var(--muted)', padding: '0 4px' }}>Dit kost <strong style={{ color: 'var(--head)' }}>{dur === 'dagen' ? '28 uur (4 dagen)' : '4 uur'}</strong> van je saldo.</p>
          <button type="button" className="btn" onClick={() => setSent(true)}>Aanvraag versturen</button>
        </section>
      ) : (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}><Tile icon="checkc" /><div><div style={{ fontSize: 17, fontWeight: 800, color: 'var(--head)' }}>Aanvraag verstuurd</div><div style={{ fontSize: 14, color: 'var(--muted)' }}>{type === 'vakantie' ? 'Vakantie' : 'ATV'} · 28 – 31 dec</div></div></div>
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
