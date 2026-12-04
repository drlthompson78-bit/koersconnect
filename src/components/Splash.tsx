import { useEffect, useState } from 'react';
import { BrandIcon, Logo } from './brand';

type Phase = 'show' | 'open' | 'done';
const KEY = 'koersconnect.splash';

/** Openingsscherm: blauw, draaiend kompas, KoersConnect-logo, daarna opent een gordijn. */
export default function Splash() {
  const [phase, setPhase] = useState<Phase>(() => {
    try { if (sessionStorage.getItem(KEY)) return 'done'; } catch { /* geen opslag */ }
    return 'show';
  });

  useEffect(() => {
    if (phase !== 'show') return;
    try { sessionStorage.setItem(KEY, '1'); } catch { /* geen opslag */ }
    const t1 = setTimeout(() => setPhase('open'), 2200);
    return () => clearTimeout(t1);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'open') return;
    const t = setTimeout(() => setPhase('done'), 1500);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === 'done') return null;
  return (
    <div className={`splash ${phase === 'open' ? 'is-open' : ''}`} aria-hidden="true" onClick={() => phase === 'show' && setPhase('open')}>
      <div className="splash-curtain" />
      <div className="splash-center">
        <div className="splash-compass"><BrandIcon size={270} /></div>
        <div className="splash-logo"><Logo height={62} withMark={false} koers="#FFFFFF" connect="#3AA9AE" /></div>
      </div>
    </div>
  );
}
