import { BrandIcon, Logo } from '../components/brand';
import { useAuth } from '../auth';

/** Aanmeldscherm: het blauwe openingsscherm schuift omhoog en onthult dit lichte scherm. */
export default function Aanmelden({ onDemo }: { onDemo: () => void }) {
  const { signIn, busy } = useAuth();
  return (
    <main style={{ minHeight: '100dvh', background: 'var(--bg)', display: 'flex', flexDirection: 'column' }}>
      <section style={{ background: '#003B8D', borderRadius: '0 0 36px 36px', padding: '72px 24px 48px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28 }}>
        <BrandIcon size={140} />
        <Logo height={40} withMark={false} koers="#FFFFFF" connect="#3AA9AE" />
      </section>
      <section style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', textAlign: 'center', padding: '32px 24px calc(28px + env(safe-area-inset-bottom))' }}>
        <div style={{ maxWidth: 320 }}>
          <h1 className="large-title" style={{ margin: 0 }}>Welkom</h1>
          <p style={{ margin: '12px 0 0', color: 'var(--muted)', fontSize: 16, lineHeight: 1.5 }}>Meld je aan met je Koersvast-account om je rooster en collega’s te zien.</p>
        </div>
        <div style={{ width: '100%', maxWidth: 360, display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
          <button type="button" className="btn" onClick={signIn} disabled={busy}>
            <svg width="20" height="20" viewBox="0 0 21 21" aria-hidden="true"><rect x="1" y="1" width="9" height="9" fill="#F25022" /><rect x="11" y="1" width="9" height="9" fill="#7FBA00" /><rect x="1" y="11" width="9" height="9" fill="#00A4EF" /><rect x="11" y="11" width="9" height="9" fill="#FFB900" /></svg>
            Aanmelden met Microsoft
          </button>
          <button type="button" onClick={onDemo} style={{ background: 'none', border: 'none', color: 'var(--muted)', fontWeight: 600, fontSize: 14, minHeight: 44, cursor: 'pointer', textDecoration: 'underline' }}>Doorgaan met voorbeeldgegevens</button>
        </div>
      </section>
    </main>
  );
}
