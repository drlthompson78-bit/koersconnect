import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSettings } from '../settings';
import { FeatureRow, Group, Icon, Row, Screen } from '../components/ui';
import { APP } from '../config';
import { user } from '../data/demo';
import { useAuth } from '../auth';

/** Foto kiezen, bijsnijden tot een vierkant en verkleinen (256 px) zodat het licht blijft. */
function resizePhoto(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const size = 256, side = Math.min(img.width, img.height);
      const c = document.createElement('canvas'); c.width = c.height = size;
      c.getContext('2d')!.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, size, size);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL('image/jpeg', 0.85));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Foto niet leesbaar')); };
    img.src = url;
  });
}

export default function Ik() {
  const { account, signIn, signOut } = useAuth();
  const { s, set } = useSettings();
  const input = useRef<HTMLInputElement>(null);
  const [err, setErr] = useState('');
  const pick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; e.target.value = '';
    if (!f) return;
    try { set({ photo: await resizePhoto(f) }); setErr(''); } catch { setErr('Deze foto kan ik niet openen. Kies een JPG of PNG.'); }
  };
  return (
    <Screen tab>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: -40 }}>
        <Link to="/instellingen" aria-label="Instellingen" style={{ width: 44, height: 44, borderRadius: 22, background: 'var(--card)', color: 'var(--head)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 1px 3px rgba(0,59,141,.1)' }}><Icon name="gear" /></Link>
      </div>
      <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '8px 0 4px', textAlign: 'center' }}>
        <input ref={input} type="file" accept="image/*" onChange={pick} hidden />
        <button type="button" onClick={() => input.current?.click()} aria-label="Profielfoto wijzigen" style={{ overflow: 'visible', position: 'relative', width: 88, height: 88, borderRadius: 44, border: '3px solid var(--card)', background: 'var(--navy)', color: '#fff', fontSize: 30, fontWeight: 800, cursor: 'pointer', boxShadow: '0 6px 18px rgba(0,59,141,.2)' }}>
          {s.photo ? <img src={s.photo} alt="" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', display: 'block' }} /> : user.initials}
          <span style={{ position: 'absolute', right: -2, bottom: -2, width: 30, height: 30, borderRadius: 15, background: 'var(--teal)', border: '2px solid var(--card)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="camera" size={15} color="#fff" stroke={2} /></span>
        </button>
        {s.photo && <button type="button" onClick={() => set({ photo: null })} style={{ fontSize: 13, color: 'var(--muted)', background: 'none', border: 0, padding: 6, cursor: 'pointer' }}>Foto verwijderen</button>}
        {err && <p role="alert" style={{ fontSize: 13, color: '#B42318' }}>{err}</p>}
        <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--head)' }}>{user.fullName}</h1>
        <p style={{ fontSize: 15, color: 'var(--muted)' }}>{user.role}</p>
      </header>
      <Group title="Mijn werk">
        <Row to="/ik/gegevens" icon="user" title="Mijn gegevens" sub="Persoonlijk, contact en noodcontact" />
        <Row to="/ik/contract" icon="doc" title="Contract en uren" sub="Onbepaalde tijd · 32 uur" />
        <Row to="/ik/documenten" icon="folder" title="Mijn documenten" sub="Contract, diploma’s, certificaten" />
        <Row href="https://app.nmbrs.nl" external icon="euro" title="Loonstroken en jaaropgaven" sub="Opent in Nmbrs" />
        <Row to="/ik/handboek" icon="book" title="Medewerkershandboek" sub="Werkafspraken en beleid" />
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
      <button type="button" className="row" onClick={account ? signOut : () => { try { localStorage.removeItem('koersconnect.demo'); } catch { /* */ } window.location.reload(); }} style={{ justifyContent: 'center', background: 'var(--card)', borderRadius: 16, fontWeight: 700, border: 'none', cursor: 'pointer', color: 'var(--head)' }}><Icon name="logout" size={20} />{account ? 'Afmelden' : 'Naar aanmeldscherm'}</button>
      <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--soon-ink)' }}>{APP.name} © {APP.year} · versie {APP.version} · <Link to="/privacy">Privacy</Link></p>
    </Screen>
  );
}
