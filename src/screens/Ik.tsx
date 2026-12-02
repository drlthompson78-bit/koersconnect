import { Link } from 'react-router-dom';
import { FeatureRow, Group, Icon, Row, Screen } from '../components/ui';
import { APP } from '../config';
import { user } from '../data/demo';

export default function Ik() {
  return (
    <Screen tab>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: -40 }}>
        <Link to="/instellingen" aria-label="Instellingen" style={{ width: 44, height: 44, borderRadius: 22, background: 'var(--card)', color: 'var(--head)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 1px 3px rgba(0,59,141,.1)' }}><Icon name="gear" /></Link>
      </div>
      <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '8px 0 4px', textAlign: 'center' }}>
        <button type="button" aria-label="Profielfoto wijzigen" style={{ position: 'relative', width: 88, height: 88, borderRadius: 44, border: '3px solid var(--card)', background: 'var(--navy)', color: '#fff', fontSize: 30, fontWeight: 800, cursor: 'pointer', boxShadow: '0 6px 18px rgba(0,59,141,.2)' }}>
          {user.initials}
          <span style={{ position: 'absolute', right: -2, bottom: -2, width: 30, height: 30, borderRadius: 15, background: 'var(--teal)', border: '2px solid var(--card)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="camera" size={15} color="#fff" stroke={2} /></span>
        </button>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--head)' }}>{user.fullName}</h1>
        <p style={{ fontSize: 15, color: 'var(--muted)' }}>{user.role} · {user.contract}</p>
      </header>
      <Group title="Mijn werk">
        <Row icon="user" title="Mijn gegevens" sub="Persoonlijk, contact en noodcontact" />
        <Row icon="doc" title="Contract en uren" sub="Onbepaalde tijd · 32 uur" />
        <Row icon="folder" title="Mijn documenten" sub="Contract, diploma’s, certificaten" />
        <Row href="https://app.nmbrs.nl" external icon="euro" title="Loonstroken en jaaropgaven" sub="Opent in Nmbrs" />
        <Row icon="book" title="Medewerkershandboek" sub="Werkafspraken en beleid" />
      </Group>
      <Group title="Ontwikkeling">
        <FeatureRow feature="scholing" icon="grad" title="Scholing en certificaten" sub="Verplichte trainingen en e-learning" />
        <FeatureRow feature="verloopsignalen" icon="shield" title="Verloopt binnenkort" sub="Seintje bij VOG, BHV en SKJ" />
        <FeatureRow feature="gesprekken" icon="target" title="Gesprekken en doelen" sub="Ontwikkel- en jaargesprek" />
      </Group>
      <Group title="Leidinggevende">
        <FeatureRow feature="goedkeuren" icon="team" title="Goedkeuren" sub="Verlof, declaraties en ruilverzoeken" />
        <FeatureRow feature="teamoverzicht" icon="users" title="Teamoverzicht" sub="Wie is er vandaag afwezig" />
      </Group>
      <Group title="App">
        <Row to="/meldingen" icon="bell" title="Meldingen" sub="Lezen en voorkeuren" />
        <Row to="/hulp" icon="help" title="Hulp en contact" sub="Vraagbaak, Planning, HR, ICT" />
        <Row to="/instellingen" icon="gear" title="Instellingen" sub="Thema, kompas, privacy en meer" />
        <FeatureRow feature="personeelspas" icon="card" title="Personeelspas" sub="Digitaal op je telefoon" />
      </Group>
      <button type="button" className="row" style={{ justifyContent: 'center', background: 'var(--card)', borderRadius: 16, color: '#B3261E', fontWeight: 700 }}><Icon name="logout" size={20} />Afmelden</button>
      <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--soon-ink)' }}>{APP.name} © {APP.year} · versie {APP.version} · <a href="#">Privacyverklaring</a></p>
    </Screen>
  );
}
