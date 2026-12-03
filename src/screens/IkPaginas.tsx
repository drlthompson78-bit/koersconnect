import { FeatureRow, Group, KV, PageHead, Row, Screen } from '../components/ui';
import { user } from '../data/demo';

const BACK: [string, string] = ['Ik', '/ik'];
const DEMO = 'Voorbeeldgegevens. Later komen ze uit het personeelssysteem van Koersvast.';

export function MijnGegevens() {
  return (
    <Screen>
      <PageHead title="Mijn gegevens" sub="Persoonlijk, contact en noodcontact" back={BACK} />
      <Group title="Persoonlijk" note={DEMO}>
        <KV label="Naam" value={user.fullName} />
        <KV label="Functie" value={user.role} />
        <KV label="Geboortedatum" />
        <KV label="Woonadres" />
      </Group>
      <Group title="Contact">
        <KV label="Werk-e-mail" value={user.email} />
        <KV label="Mobiel nummer" />
        <KV label="Privé-e-mail" />
      </Group>
      <Group title="Noodcontact" note="Alleen zichtbaar voor jou en HR.">
        <KV label="Naam" />
        <KV label="Relatie" />
        <KV label="Telefoonnummer" />
      </Group>
      <Group note="Een wijziging gaat via HR. Zij passen je gegevens aan in het personeelssysteem.">
        <Row href="mailto:hr@koersvastzorg.nl?subject=Wijziging%20persoonlijke%20gegevens" icon="mail" title="Wijziging doorgeven" sub="Stuurt een e-mail naar HR" />
      </Group>
    </Screen>
  );
}

export function ContractUren() {
  return (
    <Screen>
      <PageHead title="Contract en uren" sub="Je afspraken en je tijdsaldo" back={BACK} />
      <div className="sum">
        <div><span className="n">32 uur</span><span className="l">per week</span></div>
        <div><span className="n">Onbepaald</span><span className="l">soort contract</span></div>
      </div>
      <Group title="Contract" note={DEMO}>
        <KV label="Werkgever" value="Koersvast" />
        <KV label="Functie" value={user.role} />
        <KV label="Ingangsdatum" />
        <KV label="Standplaats" value="Rotterdam" />
      </Group>
      <section className="group">
        <h2 className="caps">Verlofuren</h2>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--head)' }}>— uur</span>
            <span style={{ fontSize: '.8125rem', color: 'var(--muted)' }}>nog op te nemen</span>
          </div>
          <div className="bar-track" aria-hidden="true"><div className="bar-fill" style={{ width: '0%' }} /></div>
          <span style={{ fontSize: '.8125rem', color: 'var(--soon-ink)' }}>Het saldo verschijnt zodra de koppeling met het personeelssysteem klaar is.</span>
        </div>
      </section>
      <Group title="Uren">
        <FeatureRow feature="urenOverwerk" icon="clock" title="Plus- en overuren" sub="Je saldo en aanvragen" />
      </Group>
      <Group>
        <Row href="mailto:hr@koersvastzorg.nl?subject=Vraag%20over%20mijn%20contract" icon="mail" title="Vraag over je contract" sub="Stuurt een e-mail naar HR" />
      </Group>
    </Screen>
  );
}

export function MijnDocumenten() {
  return (
    <Screen>
      <PageHead title="Mijn documenten" sub="Contract, diploma’s, certificaten" back={BACK} />
      <Group title="Contract en loon">
        <FeatureRow feature="documenten" icon="doc" title="Arbeidsovereenkomst" sub="PDF" />
        <FeatureRow feature="documenten" icon="doc" title="Contractwijzigingen" sub="PDF" />
      </Group>
      <Group title="Diploma’s en registraties">
        <FeatureRow feature="documenten" icon="grad" title="Diploma’s" sub="Opleiding en bijscholing" />
        <FeatureRow feature="documenten" icon="shield" title="VOG" sub="Verklaring omtrent gedrag" />
        <FeatureRow feature="documenten" icon="shield" title="SKJ-registratie" sub="Registratie en geldigheid" />
      </Group>
      <Group title="Certificaten">
        <FeatureRow feature="documenten" icon="doc" title="BHV" sub="Bedrijfshulpverlening" />
        <FeatureRow feature="documenten" icon="doc" title="Overige certificaten" sub="Trainingen en cursussen" />
      </Group>
      <p className="note" style={{ textAlign: 'center' }}>Je documenten komen hier te staan zodra de koppeling met SharePoint klaar is.</p>
    </Screen>
  );
}

export function Handboek() {
  return (
    <Screen>
      <PageHead title="Handboek" sub="Werkafspraken en beleid" back={BACK} />
      <Group title="Werken bij Koersvast">
        <FeatureRow feature="handboek" icon="book" title="Werkafspraken" sub="Diensten, pauzes en overdracht" />
        <FeatureRow feature="handboek" icon="thermo" title="Ziekte en verzuim" sub="Wat te doen bij ziekmelding" />
        <FeatureRow feature="handboek" icon="cal" title="Verlof en vrije dagen" sub="Regels en aanvragen" />
      </Group>
      <Group title="Veilig werken">
        <FeatureRow feature="handboek" icon="shield" title="Meldcode kindermishandeling" sub="Stappen en contactpersonen" />
        <FeatureRow feature="handboek" icon="shield" title="Privacy en AVG" sub="Omgaan met cliëntgegevens" />
        <FeatureRow feature="handboek" icon="help" title="Vertrouwenspersoon" sub="Wie, wanneer en hoe" />
      </Group>
      <p className="note" style={{ textAlign: 'center' }}>Het handboek komt uit SharePoint zodra die koppeling klaar is.</p>
    </Screen>
  );
}
