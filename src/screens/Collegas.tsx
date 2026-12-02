import { useState } from 'react';
import { BirthdayEnvelope, Confetti } from '../components/celebrate';
import { FeatureRow, Group, Icon, PageHead, Row, Screen } from '../components/ui';
import { APP } from '../config';
import { birthdaysSoon, birthdayToday, user } from '../data/demo';

export default function Collegas() {
  const [sent, setSent] = useState(false);
  const [party, setParty] = useState<0 | 1 | 2>(0);
  const [burst, setBurst] = useState(1);
  const first = birthdayToday.name.split(' ')[0];
  return (
    <Screen>
      <PageHead title="Wie is wie?" back={['Vandaag', '/']} />
      <label style={{ position: 'relative', display: 'block' }}>
        <span style={{ position: 'absolute', left: 14, top: 14, color: 'var(--muted)' }}><Icon name="search" size={20} /></span>
        <span className="sr-only" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>Zoek een collega</span>
        <input type="search" placeholder="Zoek op naam, team of functie" style={{ width: '100%', font: '500 1rem Figtree, sans-serif', border: 'none', borderRadius: 14, padding: '0 14px 0 44px', minHeight: 50, background: 'var(--card)', color: 'var(--text)', boxShadow: 'var(--shadow)' }} />
      </label>

      <section className="group">
        <h2 className="section-title">Vandaag jarig</h2>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ flex: 'none', width: 52, height: 52, borderRadius: 26, background: 'var(--teal)', color: '#002B66', fontWeight: 800, fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{birthdayToday.initials}</span>
            <div style={{ flex: 1 }}><div style={{ fontWeight: 800 }}>{birthdayToday.name}</div><div style={{ fontSize: 13, color: 'var(--muted)' }}>{birthdayToday.role}</div></div>
            <span style={{ color: 'var(--teal-d)' }}><Icon name="gift" size={24} /></span>
          </div>
          {!sent
            ? <button type="button" className="btn" onClick={() => { setSent(true); setBurst((b) => b + 1); }}>Feliciteer {first}</button>
            : <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, minHeight: 50, borderRadius: 14, background: 'var(--tile)', color: 'var(--tile-ink)', fontWeight: 800 }}><Icon name="checkc" size={20} />Felicitatie verstuurd</div>}
        </div>
        <p className="note">Leeftijd en geboortejaar worden nooit getoond. Je kunt je eigen verjaardag verbergen via Instellingen › Privacy.</p>
      </section>

      <Group title="Binnenkort jarig">{birthdaysSoon.map((b) => <Row key={b.name} icon="user" title={b.name} sub={b.when} />)}</Group>
      <Group title="Mijn team">
        <Row href="tel:0101234567" icon="users" title="Mark de Vries" sub="Teamleider · bel of mail" />
        <FeatureRow feature="teamoverzicht" icon="users" title="Groep De Haven" sub="8 collega’s" />
      </Group>
      <Group><FeatureRow feature="complimenten" icon="star" title="Compliment geven" sub="Laat een collega weten dat het goed ging" /></Group>

      {APP.demo ? (
        <div style={{ border: '1.5px dashed #B9C8D8', borderRadius: 18, padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <span className="caps" style={{ padding: 0 }}>Alleen in demo</span>
          <span style={{ fontSize: 14, color: 'var(--muted)' }}>Zo ziet een medewerker het als collega’s hem of haar feliciteren.</span>
          <button type="button" className="btn secondary" onClick={() => setParty(1)}><Icon name="gift" size={20} />Simuleer: ik ben jarig</button>
        </div>
      ) : null}

      {(sent || party === 2) && <Confetti key={burst} count={party === 2 ? 70 : 45} seed={burst} />}
      {party > 0 && (
        <BirthdayEnvelope name={user.firstName} from="Fatima, Mark en 6 andere collega’s" phase={party as 1 | 2}
          onOpen={() => { if (party === 1) { setParty(2); setBurst((b) => b + 1); } }} onClose={() => setParty(0)} />
      )}
    </Screen>
  );
}
