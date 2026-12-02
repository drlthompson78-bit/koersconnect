import { Icon, PageHead, Screen } from '../components/ui';
import { FEATURES } from '../config';
import { locations } from '../data/demo';

export default function Locaties() {
  const btn = { textDecoration: 'none', minHeight: 46, borderRadius: 13, fontWeight: 700, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 } as const;
  return (
    <Screen>
      <PageHead title="Locaties" back={['Vandaag', '/']} />
      {locations.map((l) => (
        <div key={l.name} className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ height: 110, background: l.color, position: 'relative' }}>
            <span style={{ position: 'absolute', left: 14, bottom: 12, display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, color: '#fff' }}><Icon name="camera" size={14} />Foto locatie</span>
          </div>
          <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div><div style={{ fontSize: 17, fontWeight: 800 }}>{l.name}</div><div style={{ fontSize: 14, color: 'var(--muted)' }}>{l.address}</div></div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 8 }}>
              <a href={`https://maps.apple.com/?q=${encodeURIComponent(l.address)}`} target="_blank" rel="noreferrer" style={{ ...btn, background: 'var(--tile)', color: 'var(--tile-ink)' }}><Icon name="pin" size={18} />Navigeer</a>
              {l.plattegrond
                ? <button type="button" disabled={!FEATURES.plattegrond} style={{ ...btn, border: 'none', background: 'var(--soon-bg)', color: 'var(--soon-ink)', cursor: 'not-allowed' }}><Icon name="map" size={18} />Plattegrond</button>
                : <a href="tel:0101234567" style={{ ...btn, border: '1.5px solid #C5D3E3', color: 'var(--head)' }}><Icon name="phone" size={18} />Bellen</a>}
            </div>
          </div>
        </div>
      ))}
      <p className="note">Plattegrond met looproute en tikbare ruimtes volgt voor Groene Tuin 281.</p>
    </Screen>
  );
}
