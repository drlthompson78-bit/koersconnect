import { requestCompassPermission } from '../components/brand';
import { FeatureRow, Group, PageHead, Row, Screen, Segmented, ToggleRow } from '../components/ui';
import { APP } from '../config';
import { user } from '../data/demo';
import { useSettings } from '../settings';
import { useState } from 'react';
import { BUILD_TIME, forceUpdate } from '../update';
import { Icon } from '../components/ui';

function SegRow<T extends string>({ title, sub, value, options, onChange }: { title: string; sub?: string; value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '14px 16px' }}>
      <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}><span className="title" style={{ fontWeight: 700 }}>{title}</span>{sub && <span style={{ fontSize: '.8125rem', color: 'var(--muted)' }}>{sub}</span>}</span>
      <Segmented label={title} value={value} options={options} onChange={onChange} />
    </div>
  );
}

function Info({ title, sub, value }: { title: string; sub?: string; value: string }) {
  return (
    <div className="row" style={{ cursor: 'default' }}>
      <span className="txt"><span className="title">{title}</span>{sub && <span className="sub">{sub}</span>}</span>
      <span style={{ fontSize: 14, color: 'var(--muted)' }}>{value}</span>
    </div>
  );
}

export default function Instellingen() {
  const { s, set, reset } = useSettings();
  const [busy, setBusy] = useState(false);
  return (
    <Screen>
      <PageHead title="Instellingen" back={['Ik', '/ik']} />
      <Group title="Weergave">
        <SegRow title="Thema" sub="Systeem volgt de instelling van je telefoon" value={s.theme} onChange={(v) => set({ theme: v })} options={[['system', 'Systeem'], ['light', 'Licht'], ['dark', 'Donker']]} />
        <SegRow title="Tekstgrootte" sub="Grotere tekst in de hele app" value={s.textSize} onChange={(v) => set({ textSize: v })} options={[['normal', 'Standaard'], ['large', 'Groot']]} />
        <ToggleRow title="Minder beweging" sub="Geen animaties bij schermovergangen" on={s.reduceMotion} onChange={(v) => set({ reduceMotion: v })} />
        <FeatureRow feature="taalEngels" icon="chat" title="Taal" sub="Nederlands · English volgt" />
      </Group>
      <Group title="Kompas op startscherm" note="Op een iPhone vraagt de app eenmalig toestemming voor bewegingsgegevens. Er wordt niets opgeslagen of gedeeld.">
        <ToggleRow title="Meedraaien met je telefoon" sub={s.compassFollow ? 'Het kompas wijst naar het noorden' : 'Het kompas draait langzaam rond'} on={s.compassFollow}
          onChange={(v) => { if (v) requestCompassPermission(); set({ compassFollow: v }); }} />
      </Group>
      <Group title="Startscherm">
        <SegRow title="App opent op" sub="Het eerste scherm na het openen" value={s.startScreen} onChange={(v) => set({ startScreen: v })} options={[['vandaag', 'Vandaag'], ['rooster', 'Rooster']]} />
        <FeatureRow feature="snelkoppelingenAanpassen" icon="grid" title="Snelkoppelingen aanpassen" sub="Kies en sorteer je eigen tegels" />
      </Group>
      <Group title="Meldingen">
        <Row to="/meldingen" title="Meldingsvoorkeuren" sub="Rooster, aanvragen, nieuws, verjaardagen" />
        <ToggleRow title="Stil buiten je diensten" sub="Geen seintjes als je vrij bent, behalve roosterwijzigingen" on={s.quietOutsideShifts} onChange={(v) => set({ quietOutsideShifts: v })} />
        <ToggleRow title="Aantal op app-icoon" sub="Toon ongelezen berichten op het icoon" on={s.badge} onChange={(v) => set({ badge: v })} />
      </Group>
      <Group title="Rooster en agenda">
        <ToggleRow title="24-uursnotatie" sub="14:00 in plaats van 2:00 pm" on={s.h24} onChange={(v) => set({ h24: v })} />
        <SegRow title="Week begint op" value={s.weekStart} onChange={(v) => set({ weekStart: v })} options={[['maandag', 'Maandag'], ['zondag', 'Zondag']]} />
        <FeatureRow feature="agendaSync" icon="calplus" title="Synchroniseren met agenda" sub="Diensten automatisch in je eigen agenda" />
      </Group>
      <Group title="Privacy">
        <ToggleRow title="Verjaardag tonen" sub="Collega’s zien je verjaardag, nooit je leeftijd" on={s.showBirthday} onChange={(v) => set({ showBirthday: v })} />
        <ToggleRow title="Profielfoto tonen" sub="Zichtbaar in Wie is wie?" on={s.showPhoto} onChange={(v) => set({ showPhoto: v })} />
        <ToggleRow title="Telefoonnummer tonen" sub="Collega’s kunnen je direct bellen" on={s.showPhone} onChange={(v) => set({ showPhone: v })} />
        <Row to="/privacy" title="Privacy" sub="Welke gegevens KoersConnect gebruikt" />
      </Group>
      <Group title="Account en beveiliging">
        <Info title="Werkaccount" sub="Inloggen via Microsoft" value={user.email} />
        <FeatureRow feature="faceId" icon="face" title="Inloggen met Face ID of vingerafdruk" sub="Sneller en veilig openen" />
        <FeatureRow feature="autoVergrendelen" icon="lock" title="Automatisch vergrendelen" sub="Na 5 minuten niet gebruikt" />
        <FeatureRow feature="apparaten" icon="phone" title="Ingelogde apparaten" sub="Bekijk en meld apparaten af" />
      </Group>
      <Group title="Data en opslag">
        <ToggleRow title="Mobiele data besparen" sub="Afbeeldingen laden alleen via wifi" on={s.saveData} onChange={(v) => set({ saveData: v })} />
        <FeatureRow feature="offline" icon="wifi" title="Offline beschikbaar" sub="Rooster en documenten zonder internet" />
      </Group>
      <Group title={`Over ${APP.name}`}>
        <Row to="/nieuw" title="Wat is er nieuw" sub="Laatste verbeteringen in de app" />
        <Row to="/hulp" title="Feedback geven" sub="Help ons de app beter te maken" />
        <Row to="/toegankelijkheid" title="Toegankelijkheid" sub="Zo past de app zich aan jou aan" />
        <Info title="Versie" sub={`${APP.name} © ${APP.year} · bijgewerkt ${BUILD_TIME}`} value={APP.version} />
        <button type="button" className="row" disabled={busy} onClick={() => { setBusy(true); forceUpdate(); }}>
          <span className="tile"><Icon name="refresh" size={21} /></span>
          <span className="txt"><span className="title">{busy ? 'Nieuwste versie ophalen…' : 'App verversen'}</span><span className="sub">Haalt direct de nieuwste versie op</span></span>
        </button>
      </Group>
      <button type="button" onClick={reset} style={{ border: 'none', background: 'none', minHeight: 48, fontWeight: 700, color: 'var(--link)', cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: 3 }}>Standaardinstellingen herstellen</button>
    </Screen>
  );
}
