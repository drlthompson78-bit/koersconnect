import { BrandIcon, Logo } from '../components/brand';
import { useAuth } from '../auth';

/** Aanmeldscherm: verschijnt na het openingsscherm zolang je nog niet bent aangemeld. */
export default function Aanmelden({ onDemo }: { onDemo: () => void }) {
  const { signIn, busy } = useAuth();
  return (
    <main style={{ minHeight: '100dvh', background: '#003B8D', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '64px 24px calc(32px + env(safe-area-inset-bottom))', textAlign: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28, marginTop: 24 }}>
        <BrandIcon size={150} />
        <Logo height={44} withMark={false} koers="#FFFFFF" connect="#3AA9AE" />
        <p style={{ margin: 0, maxWidth: 300, fontSize: 16, lineHeight: 1.5, opacity: 0.9 }}>Meld je aan met je Koersvast-account om je rooster en collega’s te zien.</p>
      </div>
      <div style={{ width: '100%', maxWidth: 360, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <button type="button" className="btn" onClick={signIn} disabled={busy} style={{ background: '#fff', color: '#003B8D' }}>
          <svg width="20" height="20" viewBox="0 0 21 21" aria-hidden="true"><rect x="1" y="1" width="9" height="9" fill="#F25022" /><rect x="11" y="1" width="9" height="9" fill="#7FBA00" /><rect x="1" y="11" width="9" height="9" fill="#00A4EF" /><rect x="11" y="11" width="9" height="9" fill="#FFB900" /></svg>
          Aanmelden met Microsoft
        </button>
        <button type="button" onClick={onDemo} style={{ background: 'none', border: 'none', color: '#fff', opacity: 0.8, fontWeight: 600, fontSize: 14, minHeight: 44, cursor: 'pointer', textDecoration: 'underline' }}>Doorgaan met voorbeeldgegevens</button>
      </div>
    </main>
  );
}
