import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Icon, PageHead, Screen, Segmented, Status, Tile } from '../components/ui';
import { FEATURES } from '../config';
import { locations } from '../data/demo';

const KM_TARIEF = 0.39; // Cao Jeugdzorg 2026-2027, art. 8.7.3: netto per km, dienstreizen
const eur = (n: number) => '€ ' + n.toFixed(2).replace('.', ',');

export default function Declareren() {
  const [params] = useSearchParams();
  const [kind, setKind] = useState<'bon' | 'km'>(params.get('soort') === 'km' ? 'km' : 'bon');
  const [from, setFrom] = useState(0);
  const [trip, setTrip] = useState<'enkel' | 'retour'>('enkel');
  const [done, setDone] = useState(false);
  const [km, setKm] = useState('9,4');
  const enkel = parseFloat(km.replace(',', '.'));
  const totaal = isFinite(enkel) && enkel > 0 ? enkel * (trip === 'retour' ? 2 : 1) : 0;
  return (
    <Screen>
      <PageHead title="Declareren" back={['Regelen', '/regelen']} />
      {done ? (
        <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card" style={{ display: 'flex', gap: 12, alignItems: 'center' }}><Tile icon="checkc" /><div><div style={{ fontWeight: 800, color: 'var(--head)' }}>Declaratie ingediend</div><div style={{ fontSize: 13, color: 'var(--muted)' }}>Je krijgt bericht zodra hij is beoordeeld.</div></div></div>
          <button type="button" className="btn secondary" onClick={() => setDone(false)}>Nog een declaratie</button>
        </section>
      ) : (<>
      <Segmented label="Soort declaratie" value={kind} onChange={setKind} options={[['bon', 'Bon'], ['km', 'Kilometers']]} />
      {kind === 'bon' ? (
        <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <label style={{ border: '2px dashed #B9C8D8', background: 'var(--card)', borderRadius: 20, minHeight: 130, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <span className="tile"><Icon name="camera" size={21} /></span>
            <span style={{ fontWeight: 800, color: 'var(--head)' }}>Foto maken of PDF kiezen</span>
            <span style={{ fontSize: 13, color: 'var(--muted)' }}>De originele bon gaat mee naar de beoordelaar</span>
            <input type="file" accept="image/*,application/pdf" capture="environment" style={{ display: 'none' }} />
          </label>
          {!FEATURES.bonUitlezen && <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--soon-bg)', borderRadius: 14, padding: '10px 12px' }}><Icon name="star" color="#A3ADBB" size={18} /><span style={{ flex: 1, fontSize: 13, color: 'var(--soon-ink)' }}>Bon automatisch uitlezen</span><Status>Binnenkort</Status></div>}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
            <label className="field">Datum<input type="date" defaultValue="2026-12-01" /></label>
            <label className="field">Bedrag<input type="text" inputMode="decimal" defaultValue="€ 18,40" /></label>
          </div>
          <label className="field">Omschrijving<input type="text" defaultValue="Parkeren cliëntbezoek" /></label>
          <button type="button" className="btn" onClick={() => setDone(true)}>Controleren en indienen</button>
        </section>
      ) : (
        <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 6 }} aria-label="Stap 2 van 3">
            <span style={{ height: 5, borderRadius: 3, background: 'var(--teal)' }} /><span style={{ height: 5, borderRadius: 3, background: 'var(--teal)' }} /><span style={{ height: 5, borderRadius: 3, background: 'var(--input-border)' }} />
          </div>
          <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--teal-d)', padding: '0 4px' }}>Stap 2 van 3 · Waar reed je naartoe?</p>
          <label className="field">Ritdatum<input type="date" defaultValue="2026-12-02" /></label>
          <div className="field">Vertrek
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {locations.map((l, i) => (
                <button key={l.name} type="button" aria-pressed={i === from} onClick={() => setFrom(i)} style={{ border: `1.5px solid ${i === from ? 'var(--teal)' : 'var(--input-border)'}`, background: i === from ? 'var(--tile)' : 'var(--card)', color: i === from ? 'var(--tile-ink)' : 'var(--text)', borderRadius: 12, minHeight: 44, padding: '0 14px', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>{l.name}</button>
              ))}
            </div>
          </div>
          <label className="field">Bestemming<input type="text" defaultValue="Adres cliënt, Schiedam" /></label>
          <Segmented label="Soort rit" value={trip} onChange={setTrip} options={[['enkel', 'Enkele rit'], ['retour', 'Retour']]} />
          <label className="field">Afstand enkele rit (km)<input type="text" inputMode="decimal" value={km} onChange={(e) => setKm(e.target.value)} /></label>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--muted)' }}>Totaal</span><span style={{ fontWeight: 800, color: 'var(--head)' }}>{totaal.toFixed(1).replace('.', ',')} km</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><span style={{ color: 'var(--muted)' }}>Vergoeding</span><span style={{ fontSize: 20, fontWeight: 800, color: 'var(--head)' }}>{eur(totaal * KM_TARIEF)}</span></div>
            <span style={{ fontSize: 12, color: 'var(--muted)' }}>€ 0,39 per km (netto), conform de Cao Jeugdzorg</span>
          </div>
          <button type="button" className="btn" disabled={totaal <= 0} onClick={() => setDone(true)}>Rit indienen</button>
        </section>
      )}
      </>)}
    </Screen>
  );
}
