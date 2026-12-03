import { useState } from 'react';
import { Icon, PageHead, Screen, Segmented, Tile } from '../components/ui';

export default function Ziek() {
  const [mode, setMode] = useState<'ziek' | 'beter'>('ziek');
  const [day, setDay] = useState<'vandaag' | 'gisteren' | 'anders'>('vandaag');
  const [other, setOther] = useState('');
  const today = new Date();
  const iso = (d: Date) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const [st, setSt] = useState<'idle' | 'pending' | 'done'>('idle');
  const [beterSent, setBeterSent] = useState(false);
  return (
    <Screen>
      <PageHead title="Ziek of beter" back={['Regelen', '/regelen']} />
      <Segmented label="Soort melding" value={mode} onChange={setMode} options={[['ziek', 'Ziekmelden'], ['beter', 'Betermelden']]} />
      {mode === 'ziek' ? (
        <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card"><p style={{ fontSize: 15, lineHeight: 1.5 }}>Je meldt je ziek volgens het verzuimprotocol. Je werkgever mag vragen naar je bereikbaarheid, de verwachte duur en je lopende werkzaamheden, maar <strong>niet naar de medische oorzaak</strong>. Die vul je hier dus nooit in.</p></div>
          <div className="field">Eerste ziektedag<Segmented label="Eerste ziektedag" value={day} onChange={setDay} options={[['vandaag', 'Vandaag'], ['gisteren', 'Gisteren'], ['anders', 'Andere dag']]} /></div>
          {day === 'anders' && <label className="field">Datum eerste ziektedag<input type="date" max={iso(today)} value={other} onChange={(e) => setOther(e.target.value)} /></label>}
          <label className="field">Bereikbaar op telefoonnummer<input type="tel" inputMode="tel" placeholder="06 …" /></label>
          <label className="field">Verwachte duur<input type="text" placeholder="Bijvoorbeeld: een paar dagen, onbekend" /></label>
          <label className="field">Lopende werkzaamheden en afspraken<textarea rows={3} placeholder="Wat moet een collega overnemen of weten?" style={{ font: 'inherit', padding: 12, border: '1.5px solid var(--input-border)', borderRadius: 12, background: 'var(--card)', color: 'var(--text)', resize: 'vertical' }} /></label>
          {st === 'idle' && <button type="button" className="btn" disabled={day === 'anders' && !other} onClick={() => setSt('pending')}>Ziekmelding versturen</button>}
          {st === 'pending' && (
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}><span className="tile" style={{ background: '#FFF4E0', color: '#B26B00' }}><Icon name="clock" size={21} /></span><div><div style={{ fontWeight: 800 }}>Melding verstuurd</div><div style={{ fontSize: 14, color: 'var(--muted)' }}>Registratie nog niet bevestigd</div></div></div>
              <p style={{ fontSize: 13, color: 'var(--muted)' }}>Status controleren verstuurt geen tweede melding.</p>
              <button type="button" className="btn secondary" onClick={() => setSt('done')}>Status controleren</button>
            </div>
          )}
          {st === 'done' && <div className="card" style={{ display: 'flex', gap: 12, alignItems: 'center' }}><Tile icon="checkc" /><div><div style={{ fontWeight: 800, color: 'var(--head)' }}>Ziekmelding geregistreerd</div><div style={{ fontSize: 14, color: 'var(--muted)' }}>Beterschap. Meld je hier weer beter.</div></div></div>}
        </section>
      ) : (
        <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card"><p style={{ fontSize: 15, lineHeight: 1.5 }}>Meld dat je weer inzetbaar bent. Je krijgt bericht zodra de registratie is verwerkt.</p></div>
          <label className="field">Weer inzetbaar vanaf<input type="date" defaultValue={iso(today)} /></label>
          {!beterSent
            ? <button type="button" className="btn" onClick={() => setBeterSent(true)}>Betermelding versturen</button>
            : <div className="card" style={{ display: 'flex', gap: 12, alignItems: 'center' }}><Tile icon="checkc" /><div><div style={{ fontWeight: 800, color: 'var(--head)' }}>Betermelding verstuurd</div><div style={{ fontSize: 13, color: 'var(--muted)' }}>Planning en je leidinggevende zijn op de hoogte.</div></div></div>}
        </section>
      )}
    </Screen>
  );
}
