import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FeatureRow, Group, Icon, PageHead, Screen, Status, Tile } from '../components/ui';
import { FEATURES } from '../config';
import { useRooster } from '../data/useRooster';

export default function Rooster() {
  const { weeks, todayIso, startWeek, source, error, loading, signedIn } = useRooster();
  const [wi, setWi] = useState(startWeek);
  const week = weeks[wi];
  const todayIdx = week.days.findIndex((d) => d.iso === todayIso);
  const [sel, setSel] = useState(Math.max(0, todayIdx));
  const s = week.days[sel];
  const go = (to: number) => { setWi(to); const t = weeks[to].days.findIndex((d) => d.iso === todayIso); setSel(t >= 0 ? t : 0); };
  return (
    <Screen tab>
      <PageHead title="Rooster" sub={loading ? 'Rooster ophalen uit Microsoft 365…' : source === 'live' ? 'Gegevens uit Microsoft 365' : signedIn && error ? `Kon het rooster niet ophalen (${error}). Je ziet voorbeeldgegevens.` : 'Voorbeeldgegevens'} />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: -12 }}>
        <button type="button" onClick={() => go(wi - 1)} disabled={wi === 0} aria-label="Vorige week" style={{ border: 'none', background: 'var(--tile)', color: 'var(--tile-ink)', width: 44, height: 44, borderRadius: 14, cursor: wi === 0 ? 'not-allowed' : 'pointer', opacity: wi === 0 ? 0.4 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="back" size={20} stroke={2.2} /></button>
        <span style={{ fontWeight: 700, color: 'var(--head)', textAlign: 'center' }}>{week.label}</span>
        <button type="button" onClick={() => go(wi + 1)} disabled={wi === weeks.length - 1} aria-label="Volgende week" style={{ border: 'none', background: 'var(--tile)', color: 'var(--tile-ink)', width: 44, height: 44, borderRadius: 14, cursor: wi === weeks.length - 1 ? 'not-allowed' : 'pointer', opacity: wi === weeks.length - 1 ? 0.4 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'scaleX(-1)' }}><Icon name="back" size={20} stroke={2.2} /></button>
      </div>
      <div className="card" style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: 4, padding: 8 }}>
        {week.days.map((d, i) => {
          const on = i === sel;
          return (
            <button key={d.wd} type="button" onClick={() => setSel(i)} aria-pressed={on} aria-label={`${d.wd} ${d.n}${d.time ? `, dienst ${d.time}` : ', vrij'}`}
              style={{ border: 'none', cursor: 'pointer', borderRadius: 13, padding: '8px 0', minHeight: 64, background: on ? 'var(--navy)' : 'transparent', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: on ? 'var(--aqua)' : 'var(--muted)' }}>{d.wd}</span>
              <span style={{ fontSize: 18, fontWeight: 800, color: on ? '#fff' : 'var(--text)' }}>{d.n}</span>
              <span style={{ width: 6, height: 6, borderRadius: 3, background: d.time ? 'var(--teal)' : 'transparent' }} />
            </button>
          );
        })}
      </div>

      {s.time ? (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--teal-d)' }}>{s.day}</span>
              <span style={{ fontSize: 26, fontWeight: 800, color: 'var(--head)' }}>{s.time}</span>
            </div>
            <Status tone={s.tone}>{s.tag}</Status>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}><Tile icon="pin" /><div style={{ display: 'flex', flexDirection: 'column' }}><span style={{ fontWeight: 700 }}>{s.loc}</span><span className="sub" style={{ fontSize: 13, color: 'var(--muted)' }}>{s.group}</span></div></div>
          {s.contact && <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}><Tile icon="phone" /><div style={{ display: 'flex', flexDirection: 'column' }}><span style={{ fontWeight: 700 }}>{s.contact}</span><span style={{ fontSize: 13, color: 'var(--muted)' }}>Aanspreekpunt bij deze dienst</span></div></div>}
          {s.events && s.time && (() => {
            const [start, end] = s.time.split(' – ');
            return (
              <div className="tl">
                <span className="tl-t">{start}</span><span className="tl-b">Dienst begint</span>
                {s.events.map((e) => (<span key={e.time} style={{ display: 'contents' }} className="tl-x"><span className="tl-t tl-x">{e.time}</span><span className="tl-b tl-x">{e.title}</span></span>))}
                <span className="tl-t">{end}</span><span className="tl-b">Dienst eindigt</span>
              </div>
            );
          })()}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 8 }}>
            <Link to="/locaties" style={{ textDecoration: 'none', minHeight: 48, borderRadius: 14, background: 'var(--tile)', color: 'var(--tile-ink)', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}><Icon name="map" size={19} />Route</Link>
            <button type="button" disabled={!FEATURES.dienstRuilen} style={{ border: 'none', minHeight: 48, borderRadius: 14, background: FEATURES.dienstRuilen ? 'var(--tile)' : 'var(--soon-bg)', color: FEATURES.dienstRuilen ? 'var(--tile-ink)' : 'var(--soon-ink)', fontWeight: 700, fontSize: 15, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: FEATURES.dienstRuilen ? 'pointer' : 'not-allowed' }}><Icon name="swap" size={19} />Ruilen</button>
          </div>
        </div>
      ) : !week.planned ? (
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 14 }}><Tile icon="clock" /><div><div style={{ fontWeight: 800 }}>Nog niet beschikbaar</div><div style={{ fontSize: 14, color: 'var(--muted)' }}>Deze week is nog niet door Planning vrijgegeven</div></div></div>
      ) : (
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 14 }}><Tile icon="sun" /><div><div style={{ fontWeight: 800 }}>Vrij</div><div style={{ fontSize: 14, color: 'var(--muted)' }}>Geen dienst ingepland</div></div></div>
      )}

      <Group title="Planning">
        <FeatureRow feature="dienstRuilen" icon="swap" title="Dienst ruilen" sub="Ruil met een collega, planning keurt goed" />
        <FeatureRow feature="openDiensten" icon="plus" title="Open diensten" sub="Reageer op een openstaande dienst" />
        <FeatureRow feature="beschikbaarheid" icon="hand" title="Beschikbaarheid opgeven" sub="Geef door wanneer je kunt werken" />
        <FeatureRow feature="agendaSync" icon="calplus" title="Toevoegen aan agenda" sub="Rooster in je eigen agenda" />
      </Group>
    </Screen>
  );
}
