import { Link } from 'react-router-dom';
import { Mark } from '../components/brand';
import { FeatureRow, Group, Icon, PageHead, Row, Screen, Status, Tile } from '../components/ui';
import { leave } from '../data/demo';

export default function Regelen() {
  return (
    <Screen tab>
      <PageHead title="Regelen" sub="Zelf regelen, zonder formulieren" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
        <Link to="/regelen/verlof" style={{ textDecoration: 'none', background: 'var(--navy)', color: '#fff', borderRadius: 20, padding: 16, minHeight: 140, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', overflow: 'hidden' }}>
          <Mark width={130} bg="var(--navy)" circle={0.08} star={0.16} centerOpacity={0.5} style={{ position: 'absolute', right: -40, bottom: -40 }} />
          <span className="tile" style={{ background: 'rgba(255,255,255,.14)', color: '#fff' }}><Icon name="cal" size={21} /></span>
          <span style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 2 }}><span style={{ fontSize: 17, fontWeight: 800 }}>Verlof</span><span style={{ fontSize: 13, color: 'var(--aqua)' }}>{leave.available} uur beschikbaar</span></span>
        </Link>
        <Link to="/regelen/ziek" className="card" style={{ textDecoration: 'none', color: 'var(--text)', minHeight: 140, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <Tile icon="thermo" />
          <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}><span style={{ fontSize: 17, fontWeight: 800 }}>Ziek of beter</span><span style={{ fontSize: 13, color: 'var(--muted)' }}>Melden in twee stappen</span></span>
        </Link>
      </div>
      <Group title="Declareren" note="Pleo-kaarthouders regelen zakelijke uitgaven via Pleo, niet hier.">
        <Row to="/regelen/declareren" icon="receipt" title="Bon declareren" sub="Foto of PDF van je bon" />
        <Row to="/regelen/declareren?soort=km" icon="car" title="Kilometers declareren" sub="Ritten tussen locaties en cliënten" />
      </Group>
      <Group title="Lopende aanvragen">
        <Row to="/regelen/verlof" icon="cal" title="Vakantie 23 – 24 dec" sub="Goedgekeurd · nog niet in rooster" right={<Status tone="teal">Goedgekeurd</Status>} />
        <Row to="/regelen/declareren" icon="receipt" title="Bon € 18,40 · parkeren" sub="Ingediend · wacht op beoordeling" right={<Status tone="amber">In behandeling</Status>} />
      </Group>
      <Group title="Werk en uren">
        <FeatureRow feature="urenOverwerk" icon="clock" title="Uren en overwerk" sub="Meer- en minderuren indienen" />
        <FeatureRow feature="dienstRuilen" icon="swap" title="Dienst ruilen" sub="Ruilverzoek aan een collega" />
      </Group>
      <Group title="Persoonlijk">
        <FeatureRow feature="bankrekening" icon="bank" title="Bankrekening wijzigen" sub="Als verzoek naar HR, met status" />
        <FeatureRow feature="ondertekenen" icon="pen" title="Digitaal ondertekenen" sub="Contracten en wijzigingen" />
        <FeatureRow feature="uitDienst" icon="door" title="Uit dienst" sub="Verzoek, exitgesprek en inleveren" />
      </Group>
    </Screen>
  );
}
