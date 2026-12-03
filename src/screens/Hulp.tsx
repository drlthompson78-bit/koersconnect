import { FeatureRow, Group, Icon, PageHead, Row, Screen } from '../components/ui';

export default function Hulp() {
  return (
    <Screen>
      <PageHead title="Hulp en contact" back={['Ik', '/ik']} />
      <div style={{ background: 'var(--navy)', borderRadius: 22, padding: 18, display: 'flex', flexDirection: 'column', gap: 12, color: '#fff' }}>
        <div><div style={{ fontSize: 18, fontWeight: 800 }}>Vraagbaak</div><div style={{ fontSize: 14, color: 'var(--aqua)' }}>Stel je vraag, wij zoeken het antwoord of sturen hem door.</div></div>
        <form onSubmit={(e) => { e.preventDefault(); const q = (new FormData(e.currentTarget).get('vraag') as string || '').trim(); if (q) window.location.href = `mailto:hr@koersvastzorg.nl?subject=${encodeURIComponent('Vraag via KoersConnect')}&body=${encodeURIComponent(q)}`; }} style={{ position: 'relative' }}>
          <label style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }} htmlFor="vraag">Typ je vraag</label>
          <input id="vraag" name="vraag" type="text" placeholder="Bijv. hoeveel verlofuren heb ik nog?" style={{ width: '100%', font: '500 1rem Figtree, sans-serif', border: '1px solid rgba(255,255,255,.3)', borderRadius: 14, padding: '0 56px 0 14px', minHeight: 52, background: 'rgba(255,255,255,.12)', color: '#fff' }} />
          <button type="submit" aria-label="Vraag versturen" style={{ position: 'absolute', right: 6, top: 6, width: 40, height: 40, borderRadius: 12, border: 'none', background: 'var(--teal)', color: '#002B66', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="chev" size={20} stroke={2.4} /></button>
        </form>
      </div>
      <Group title="Direct contact">
        <Row href="mailto:planning@koersvastzorg.nl" icon="cal" title="Planning" sub="Vragen over je rooster en diensten" />
        <Row href="mailto:hr@koersvastzorg.nl" icon="users" title="HR" sub="Contract, verlof en persoonlijke zaken" />
        <Row href="mailto:ict@koersvastzorg.nl" icon="gear" title="ICT" sub="Account, wachtwoord en apparaten" />
      </Group>
      <Group title="Welzijn">
        <FeatureRow feature="vertrouwenspersoon" icon="heart" title="Vertrouwenspersoon" sub="Vertrouwelijk je verhaal kwijt" />
        <FeatureRow feature="ongewenstGedrag" icon="shield" title="Ongewenst gedrag melden" sub="Veilig en zonder drempel" />
      </Group>
    </Screen>
  );
}
