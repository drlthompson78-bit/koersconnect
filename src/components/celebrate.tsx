import { useMemo } from 'react';

const COLORS = ['#2CAAAE', '#C9EEF0', '#FFFFFF', '#F2C94C', '#E9A23B', '#7FD3D6', '#5B8DEF'];

export function Confetti({ count = 60, seed = 1 }: { count?: number; seed?: number }) {
  const pieces = useMemo(() => Array.from({ length: count }, (_, i) => {
    const r = (k: number) => { const x = Math.sin((i + 1) * 9301 + k * 49297 + seed * 233) * 10000; return x - Math.floor(x); };
    const w = 6 + Math.round(r(1) * 6);
    return {
      left: `${(r(2) * 100).toFixed(1)}%`, width: w, height: r(3) > 0.5 ? w : Math.round(w * 1.8),
      borderRadius: r(4) > 0.6 ? '50%' : 2, background: COLORS[Math.floor(r(5) * COLORS.length)],
      ['--dx' as string]: `${Math.round((r(6) - 0.5) * 160)}px`, ['--r' as string]: `${Math.round(360 + r(7) * 720)}deg`,
      ['--t' as string]: `${(2.2 + r(8) * 1.8).toFixed(2)}s`, ['--d' as string]: `${(r(9) * 0.9).toFixed(2)}s`,
    } as React.CSSProperties;
  }), [count, seed]);
  return <div className="confetti" aria-hidden="true">{pieces.map((s, i) => <span key={i} style={s} />)}</div>;
}

/** Felicitatie-envelop: fase 1 = gesloten (wiebelt), fase 2 = open met kaartje. */
export function BirthdayEnvelope({ name, from, phase, onOpen, onClose }: { name: string; from: string; phase: 1 | 2; onOpen: () => void; onClose: () => void }) {
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label="Felicitatie ontvangen">
      <div style={{ minHeight: 60, display: 'flex', flexDirection: 'column', gap: 6 }}>
        {phase === 1
          ? <><span style={{ fontSize: 22, fontWeight: 800 }}>Je hebt een felicitatie</span><span style={{ fontSize: 15, color: '#C9EEF0' }}>Tik op de envelop om hem te openen</span></>
          : <span className="fade-up" style={{ fontSize: 26, fontWeight: 800 }}>Gefeliciteerd, {name}!</span>}
      </div>
      <button type="button" onClick={onOpen} aria-label="Envelop openen" className="env-in" style={{ all: 'unset', cursor: 'pointer', display: 'block', marginTop: 110 }}>
        <span className={phase === 1 ? 'env-wiggle' : ''} style={{ display: 'block', position: 'relative', width: 260, height: 170, perspective: 700 }}>
          <span style={{ position: 'absolute', inset: 0, background: '#0A4797', borderRadius: 14, boxShadow: '0 20px 40px rgba(0,0,0,.35)' }} />
          <span className={phase === 2 ? 'letter-out' : ''} style={{ position: 'absolute', left: 14, right: 14, top: 10, height: 150, background: '#fff', borderRadius: 10, zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, padding: '18px 14px', boxSizing: 'border-box', color: '#003B8D' }}>
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#2CAAAE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3.5" y="8.5" width="17" height="4" rx="1" /><path d="M5 12.5V20h14v-7.5M12 8.5V20M12 8.5S10.5 4 8 4.5 7 8.5 12 8.5zM12 8.5S13.5 4 16 4.5 17 8.5 12 8.5z" /></svg>
            <span style={{ fontSize: 17, fontWeight: 800 }}>Fijne verjaardag!</span>
            <span style={{ fontSize: 13, color: '#4A5B76', lineHeight: 1.4 }}>Van {from}</span>
          </span>
          <svg viewBox="0 0 260 170" width="260" height="170" aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: 3 }}><path d="M0 14 L118 104 Q130 113 142 104 L260 14 L260 156 Q260 170 246 170 L14 170 Q0 170 0 156 Z" fill="#003B8D" /></svg>
          <span className={phase === 2 ? 'flap-open' : ''} style={{ position: 'absolute', left: 0, top: 0, width: 260, height: 110, zIndex: 4, transformOrigin: 'top center', display: 'block' }}>
            <svg viewBox="0 0 260 110" width="260" height="110" aria-hidden="true" style={{ display: 'block' }}><path d="M14 0 L246 0 Q260 0 260 14 L142 102 Q130 111 118 102 L0 14 Q0 0 14 0 Z" fill="#134F9E" /></svg>
            <span style={{ position: 'absolute', left: 112, top: 74, width: 36, height: 36, borderRadius: 18, background: '#2CAAAE', border: '3px solid #fff', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20s-7.5-4.4-9-9.2C2 7.4 4.3 4.5 7.4 4.5c2 0 3.6 1.2 4.6 2.8 1-1.6 2.6-2.8 4.6-2.8 3.1 0 5.4 2.9 4.4 6.3-1.5 4.8-9 9.2-9 9.2z" /></svg>
            </span>
          </span>
        </span>
      </button>
      {phase === 2 && <button type="button" onClick={onClose} className="fade-up" style={{ border: 'none', cursor: 'pointer', minHeight: 50, padding: '0 28px', borderRadius: 14, background: '#fff', color: '#003B8D', fontWeight: 700, fontSize: 16 }}>Bedankt!</button>}
    </div>
  );
}
