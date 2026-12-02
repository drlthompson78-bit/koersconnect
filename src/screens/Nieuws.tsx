import { useState } from 'react';
import { Mark } from '../components/brand';
import { PageHead, Screen, Segmented } from '../components/ui';
import { news } from '../data/demo';

export default function Nieuws() {
  const [tab, setTab] = useState<'koersvast' | 'sector'>('koersvast');
  return (
    <Screen tab>
      <PageHead title="Nieuws" />
      <Segmented label="Soort nieuws" value={tab} onChange={setTab} options={[['koersvast', 'Koersvast'], ['sector', 'Zorg en jeugdzorg']]} />
      {news[tab].map((n) => (
        <a key={n.title} href={n.source ?? '#'} target={n.source ? '_blank' : undefined} rel="noreferrer" className="card" style={{ textDecoration: 'none', padding: 14, display: 'flex', gap: 14 }}>
          <span style={{ flex: 'none', width: 72, height: 72, borderRadius: 14, background: n.color, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
            {n.image ? <img src={n.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <Mark width={52} bg={n.color} circle={0.22} star={0.75} center="#FFFFFF" centerOpacity={0.9} />}
          </span>
          <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--teal-d)', textTransform: 'uppercase', letterSpacing: '.04em' }}>{n.cat} · <span style={{ color: 'var(--soon-ink)', textTransform: 'none', letterSpacing: 0 }}>{n.date}</span></span>
            <span style={{ fontSize: 15, fontWeight: 800, color: 'var(--text)', lineHeight: 1.3 }}>{n.title}</span>
            <span style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.4 }}>{n.summary}{n.source ? '  ↗' : ''}</span>
          </span>
        </a>
      ))}
    </Screen>
  );
}
