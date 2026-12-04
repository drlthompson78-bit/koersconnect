import type { ReactNode } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ICONS } from '../assets/icons';
import { FEATURES, type FeatureKey } from '../config';

export function Icon({ name, size = 22, color = 'currentColor', stroke = 1.8 }: { name: string; size?: number; color?: string; stroke?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS[name] ?? '' }} />
  );
}

export function Tile({ icon }: { icon: string }) {
  return <span className="tile"><Icon name={icon} size={21} /></span>;
}

export function Chevron() {
  return <span className="chev"><Icon name="chev" size={18} stroke={2} /></span>;
}

export function Status({ children, tone = 'grey' }: { children: ReactNode; tone?: 'teal' | 'grey' | 'amber' | 'navy' }) {
  return <span className={`status status-${tone}`}>{children}</span>;
}

/** Terug naar waar je vandaan kwam; zonder geschiedenis (direct geopend) naar de standaardplek. */
function BackLink({ fallback }: { fallback: [string, string] }) {
  const nav = useNavigate();
  const loc = useLocation();
  const hasHistory = loc.key !== 'default';
  return (
    <Link to={fallback[1]} className="back" onClick={(e) => { if (hasHistory) { e.preventDefault(); nav(-1); } }}>
      <Icon name="back" size={22} stroke={2.2} />{hasHistory ? 'Terug' : fallback[0]}
    </Link>
  );
}

export function PageHead({ title, sub, back, right }: { title: string; sub?: string; back?: [string, string]; right?: ReactNode }) {
  return (
    <header className="page-head">
      <div className="bar">
        {back ? <BackLink fallback={back} /> : <span />}
        {right}
      </div>
      <h1 className="large-title">{title}</h1>
      {sub && <p className="subtitle">{sub}</p>}
    </header>
  );
}

export function Group({ title, note, children }: { title?: string; note?: string; children: ReactNode }) {
  return (
    <section className="group">
      {title && <h2 className="caps">{title}</h2>}
      <div className="list">{children}</div>
      {note && <p className="note">{note}</p>}
    </section>
  );
}

type RowProps = { to?: string; href?: string; icon?: string; title: string; sub?: string; right?: ReactNode; external?: boolean; onClick?: () => void };
export function Row({ to, href, icon, title, sub, right, external, onClick }: RowProps) {
  const isStatic = !to && !href && !onClick;
  const inner = (
    <>
      {icon && <Tile icon={icon} />}
      <span className="txt"><span className="title">{title}</span>{sub && <span className="sub">{sub}</span>}</span>
      {right ?? (isStatic ? null : external ? <span className="chev"><Icon name="ext" size={17} /></span> : <Chevron />)}
    </>
  );
  if (to) return <Link to={to} className="row">{inner}</Link>;
  if (href) return <a href={href} className="row" target={external ? '_blank' : undefined} rel="noreferrer">{inner}</a>;
  if (isStatic) return <div className="row" style={{ cursor: 'default' }}>{inner}</div>;
  return <button type="button" className="row" onClick={onClick}>{inner}</button>;
}

/** Een functie uit config.FEATURES: grijs met "Binnenkort" zolang hij uit staat. */
export function FeatureRow({ feature, icon, title, sub, to }: { feature: FeatureKey; icon: string; title: string; sub?: string; to?: string }) {
  if (FEATURES[feature]) return <Row to={to ?? '#'} icon={icon} title={title} sub={sub} />;
  return (
    <button type="button" className="row soon" disabled aria-disabled="true">
      <Tile icon={icon} />
      <span className="txt"><span className="title">{title}</span>{sub && <span className="sub">{sub}</span>}</span>
      <Status>Binnenkort</Status>
    </button>
  );
}

/** Rij met een gegeven: klein label boven, waarde eronder. Leeg = "Nog niet ingevuld". */
export function KV({ label, value }: { label: string; value?: string }) {
  return (
    <div className="kv">
      <span className="kv-l">{label}</span>
      <span className={value ? 'kv-v' : 'kv-v empty'}>{value || 'Nog niet ingevuld'}</span>
    </div>
  );
}

export function Segmented<T extends string | number>({ value, options, onChange, label }: { value: T; options: [T, string][]; onChange: (v: T) => void; label: string }) {
  return (
    <div className="seg" role="radiogroup" aria-label={label}>
      {options.map(([v, l]) => (
        <button key={String(v)} type="button" role="radio" aria-checked={v === value} onClick={() => onChange(v)}>{l}</button>
      ))}
    </div>
  );
}

export function ToggleRow({ title, sub, on, onChange }: { title: string; sub?: string; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button type="button" className="row" role="switch" aria-checked={on} onClick={() => onChange(!on)}>
      <span className="txt"><span className="title">{title}</span>{sub && <span className="sub">{sub}</span>}</span>
      <span className="switch" />
    </button>
  );
}

const TABS: [string, string, string][] = [
  ['Vandaag', 'home', '/'], ['Rooster', 'cal', '/rooster'], ['Regelen', 'grid', '/regelen'], ['Nieuws', 'news', '/nieuws'], ['Ik', 'user', '/ik'],
];
export function TabBar() {
  return (
    <>
      <div className="tabbar-fade" />
      <nav className="tabbar" aria-label="Hoofdmenu">
        {TABS.map(([label, icon, to]) => (
          <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => (isActive ? 'active' : '')}>
            {({ isActive }) => (<><span className="pill"><Icon name={icon} size={22} stroke={isActive ? 2 : 1.8} /></span>{label}</>)}
          </NavLink>
        ))}
      </nav>
    </>
  );
}

export function Screen({ tab, children }: { tab?: boolean; children: ReactNode }) {
  return <main className={`screen ${tab ? 'has-tabs enter-tab' : 'enter-push'}`}>{children}</main>;
}
