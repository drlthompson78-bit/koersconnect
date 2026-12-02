import { Link } from 'react-router-dom';
import { HeroCompass, Logo } from '../components/brand';
import { Chevron, FeatureRow, Group, Icon, Screen, Status, Tile } from '../components/ui';
import { news, shifts, user, week } from '../data/demo';
import { useSettings } from '../settings';

const QUICK: [string, string, string][] = [
  ['Verlof', 'cal', '/regelen/verlof'], ['Ziek melden', 'thermo', '/regelen/ziek'], ['Declareren', 'receipt', '/regelen/declareren'], ['Wie is wie?', 'user', '/collegas'],
  ['Locaties', 'pin', '/locaties'], ['Handboek', 'book', '/ik'], ['Loonstrook', 'doc', '/ik'], ['Hulp', 'help', '/hulp'],
];

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Goedemorgen' : h < 18 ? 'Goedemiddag' : 'Goedenavond';
}

export default function Vandaag() {
  const { s } = useSettings();
  const next = shifts[week.next];
  const top = news.koersvast[0];
  const d = new Date().toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' });
  const today = d.charAt(0).toUpperCase() + d.slice(1);

  return (
    <Screen tab>
      <section className="hero">
        <HeroCompass follow={s.compassFollow} />
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Logo height={38} koers="#FFFFFF" connect="#3AA9AE" />
          <div style={{ display: 'flex', gap: 8 }}>
            <Link to="/meldingen" className="glass-btn" aria-label="Meldingen, 2 ongelezen"><Icon name="bell" color="#fff" /><span className="badge-dot" /></Link>
            <Link to="/ik" className="avatar" aria-label="Mijn profiel" style={s.photo ? { padding: 0, overflow: 'hidden' } : undefined}>{s.photo ? <img src={s.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : user.initials}</Link>
          </div>
        </div>
        <div style={{ position: 'relative', paddingTop: 26, display: 'flex', flexDirection: 'column', gap: 4 }}>
          <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--aqua)' }}>{today}</p>
          <h1 style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-0.02em' }}>{greeting()}, {user.firstName}</h1>
        </div>
      </section>

      <Link to="/rooster" className="card" style={{ marginTop: -66, position: 'relative', textDecoration: 'none', boxShadow: '0 10px 28px rgba(0,59,141,0.14)', display: 'flex', flexDirection: 'column', gap: 12, borderRadius: 22 }}>
        <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="caps" style={{ color: 'var(--teal-d)', padding: 0 }}>Volgende dienst</span>
          <Status tone="teal">Morgen</Status>
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ flex: 'none', width: 58, height: 62, borderRadius: 14, background: 'var(--navy)', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--aqua)' }}>{next.wd}</span><span style={{ fontSize: 24, fontWeight: 800, lineHeight: 1 }}>{next.n}</span>
          </span>
          <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 3 }}>
            <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text)' }}>{next.time}</span>
            <span style={{ fontSize: '.875rem', color: 'var(--muted)' }}>{next.loc} · {next.group?.split(' · ')[0]}</span>
          </span>
          <Chevron />
        </span>
        {next.note && (
          <span className="alert">
            <Icon name="clock" size={18} />
            <span><strong>Afwijkend</strong> · 13:00 teamoverleg in de kantine</span>
          </span>
        )}
      </Link>

      <Link to="/meldingen" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 14, background: 'var(--tile)', borderRadius: 18, padding: '14px 16px', color: 'var(--tile-ink)' }}>
        <span className="mail-wiggle"><span className="tile" style={{ background: 'var(--card)' }}><Icon name="mail" size={21} /></span></span>
        <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span style={{ fontSize: '1rem', fontWeight: 800 }}>Je hebt post</span>
          <span style={{ fontSize: '.8125rem' }}>Verlofaanvraag 23–24 dec is goedgekeurd</span>
        </span>
        <Icon name="chev" size={18} stroke={2} />
      </Link>

      <section className="group">
        <h2 className="section-title">Snel naar</h2>
        <div className="quick">
          {QUICK.map(([label, icon, to]) => (
            <Link key={label} to={to}><Tile icon={icon} /><span>{label}</span></Link>
          ))}
        </div>
      </section>

      <section className="group">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 className="section-title">Nieuws</h2>
          <Link to="/nieuws" style={{ fontSize: 14, fontWeight: 700, textDecoration: 'none', padding: '10px 4px' }}>Alles</Link>
        </div>
        <Link to="/nieuws" className="card" style={{ padding: 0, overflow: 'hidden', textDecoration: 'none', display: 'flex', flexDirection: 'column' }}>
          {top.image && <img src={top.image} alt="Twee mensen houden elkaars handen vast op een bank" style={{ display: 'block', width: '100%', height: 150, objectFit: 'cover', objectPosition: '50% 45%' }} />}
          <span style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--teal-d)', textTransform: 'uppercase', letterSpacing: '.04em' }}>{top.cat} · <span style={{ color: 'var(--soon-ink)', textTransform: 'none', letterSpacing: 0 }}>{top.date}</span></span>
            <span style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text)', lineHeight: 1.3 }}>{top.title}</span>
            <span style={{ fontSize: '.875rem', color: 'var(--muted)', lineHeight: 1.4 }}>{top.summary}</span>
          </span>
        </Link>
      </section>

      <Group title="Binnenkort in KoersConnect" note="Grijze onderdelen zijn in ontwerp, maar nog niet beschikbaar.">
        <FeatureRow feature="inwerken" icon="rocket" title="Inwerken" sub="Je eerste weken stap voor stap" />
        <FeatureRow feature="peiling" icon="poll" title="Korte peiling" sub="Hoe gaat het met je werk?" />
      </Group>
    </Screen>
  );
}
