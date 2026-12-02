import { useEffect, useState } from 'react';
import { Mark, Logo } from './brand';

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
    <div className={`splash ${phase === 'open' ? 'is-open' : ''}`} aria-hidden="true">
      <div className="splash-curtain splash-l" />
      <div className="splash-curtain splash-r" />
      <div className="splash-center">
        <Mark width={150} bg="#003B8D" circle={0.16} star={0.4} centerOpacity={0.9} className="splash-compass" style={{ display: 'block' }} />
        <div className="splash-logo"><Logo height={30} withMark={false} koers="#FFFFFF" connect="#3AA9AE" /></div>
      </div>
    </div>
  );
}
