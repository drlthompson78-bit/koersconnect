import { useEffect, useRef, useState } from 'react';
import { BRAND } from '../assets/brand';

const C = BRAND.compass;
const HALF_CUT = [2, 3, 4, 7];
const HALF_SOFT = [5, 6];

/** Het Koersvast-kompas; uitsparingen krijgen de achtergrondkleur `bg`. */
export function Mark({ width, bg, circle = 0.1, star = 0.22, center = '#2CAAAE', centerOpacity = 0.7, fg = '#FFFFFF', className, style }: {
  width: number; bg: string; circle?: number; star?: number; center?: string; centerOpacity?: number; fg?: string; className?: string; style?: React.CSSProperties;
}) {
  const half = (
    <>
      {HALF_CUT.map((i) => <path key={i} d={C[i]} fill={bg} />)}
      {HALF_SOFT.map((i) => <path key={i} d={C[i]} fill={fg} fillOpacity={circle} />)}
    </>
  );
  return (
    <svg viewBox="360 478 420 402" width={width} height={Math.round((width * 402) / 420)} aria-hidden="true" className={className} style={style}>
      <path d={C[0]} fill={fg} fillOpacity={circle} />
      <path d={C[1]} fill={fg} fillOpacity={star} />
      {half}
      <g transform="translate(1140 0) scale(-1 1)">{half}</g>
      <path d={C[8]} fill={center} fillOpacity={centerOpacity} />
    </svg>
  );
}

/** Groot kompas in de kop: draait mee met de telefoon, anders langzaam rond. */
export function HeroCompass({ follow }: { follow: boolean }) {
  const [rot, setRot] = useState<number | null>(null);
  const cur = useRef(0);

  useEffect(() => {
    if (!follow) { setRot(null); return; }
    const on = (e: DeviceOrientationEvent & { webkitCompassHeading?: number }) => {
      let h: number | null = null;
      if (e.webkitCompassHeading != null) h = e.webkitCompassHeading;
      else if (e.alpha != null && (e.absolute || e.type === 'deviceorientationabsolute')) h = 360 - e.alpha;
      if (h == null) return;
      const diff = ((((-h - cur.current) % 360) + 540) % 360) - 180;
      if (Math.abs(diff) < 0.5) return;
      cur.current += diff;
      setRot(cur.current);
    };
    window.addEventListener('deviceorientationabsolute', on as EventListener);
    window.addEventListener('deviceorientation', on as EventListener);
    return () => {
      window.removeEventListener('deviceorientationabsolute', on as EventListener);
      window.removeEventListener('deviceorientation', on as EventListener);
    };
  }, [follow]);

  const live = rot !== null;
  return (
    <div style={{ position: 'absolute', right: -150, top: -70, width: 380, height: 364, transform: `rotate(${live ? rot : 0}deg)`, transition: 'transform .25s linear', pointerEvents: 'none' }}>
      <Mark width={380} bg="var(--hero)" circle={0.06} star={0.1} centerOpacity={0.45} className={live ? '' : 'rose-spin'} style={{ display: 'block' }} />
    </div>
  );
}

/** iOS vraagt toestemming voor het kompas; roep dit aan vanuit een tik. */
export async function requestCompassPermission() {
  const D = DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> };
  try { if (typeof D?.requestPermission === 'function') await D.requestPermission(); } catch { /* geweigerd */ }
}

/** Woordbeeld KOERSCONNECT in de letter van het Koersvast-logo, met kompas. */
export function Logo({ height = 26, koers = '#233F8A', connect = '#3AA9AE', withMark = true }: { height?: number; koers?: string; connect?: string; withMark?: boolean }) {
  const x0 = withMark ? 312 : 369, x1 = BRAND.wordEnd + 3, h = 56;
  const vbW = x1 - x0;
  const word = (parts: typeof BRAND.koers | typeof BRAND.connect, fill: string, bold = false) => (
    <g fill={fill} stroke={bold ? fill : undefined} strokeWidth={bold ? 1.1 : undefined}>
      {parts.map((p, i) => ('clipId' in p
        ? <clipPath key={i} id={p.clipId}><path d={p.clipD} /></clipPath>
        : <path key={i} d={p.d} clipPath={'clip' in p && p.clip ? `url(#${p.clip})` : undefined} />))}
    </g>
  );
  return (
    <svg viewBox={`${x0} 16 ${vbW} ${h}`} width={Math.round((height * vbW) / h)} height={height} role="img" aria-label="KoersConnect" style={{ display: 'block' }}>
      {withMark && BRAND.icon.map((p, i) => <path key={i} d={p.d} fill={p.fill} transform={'transform' in p ? p.transform : undefined} />)}
      {word(BRAND.koers, koers)}
      {word(BRAND.connect, connect, true)}
    </svg>
  );
}

/** Alleen het beeldmerk (app-icoon). */
export function BrandIcon({ size }: { size: number }) {
  return (
    <svg viewBox="314 19 51 49" width={size} height={Math.round((size * 49) / 51)} aria-hidden="true">
      {BRAND.icon.map((p, i) => <path key={i} d={p.d} fill={p.fill} transform={'transform' in p ? p.transform : undefined} />)}
    </svg>
  );
}
