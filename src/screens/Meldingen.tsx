import { Group, PageHead, Row, Screen, ToggleRow } from '../components/ui';
import { notifications } from '../data/demo';
import { useSettings } from '../settings';

const dot = <span style={{ flex: 'none', width: 10, height: 10, borderRadius: 5, background: 'var(--teal)' }} />;

export default function Meldingen() {
  const { s, set } = useSettings();
  const n = s.notify;
  const t = (k: keyof typeof n) => (v: boolean) => set({ notify: { ...n, [k]: v } });
  return (
    <Screen>
      <PageHead title="Meldingen" back={['Vandaag', '/']} />
      <Group title="Nieuw">{notifications.nieuw.map((m) => <Row key={m.title} to={m.to} icon={m.icon} title={m.title} sub={m.sub} right={dot} />)}</Group>
      <Group title="Eerder">{notifications.eerder.map((m) => <Row key={m.title} to={m.to} icon={m.icon} title={m.title} sub={m.sub} />)}</Group>
      <Group title="Stuur me een seintje bij" note="Pushmeldingen op je telefoon volgen na de test met een Koersvast-account.">
        <ToggleRow title="Roosterwijzigingen" on={n.rooster} onChange={t('rooster')} />
        <ToggleRow title="Besluit op een aanvraag" on={n.besluit} onChange={t('besluit')} />
        <ToggleRow title="Koersvast-nieuws" on={n.nieuws} onChange={t('nieuws')} />
        <ToggleRow title="Verjaardagen in mijn team" on={n.verjaardagen} onChange={t('verjaardagen')} />
      </Group>
    </Screen>
  );
}
