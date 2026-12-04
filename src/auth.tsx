import { createContext, Fragment, useContext, useEffect, useState, type ReactNode } from 'react';
import { PublicClientApplication, type AccountInfo } from '@azure/msal-browser';
import { user } from './data/demo';

/** Gegevens van de app-registratie in Microsoft Entra (geen geheimen; dit is een publieke SPA). */
export const MS = {
  clientId: '992f8891-f89d-40fc-a7e1-518c6002906d',
  tenantId: '7991a9f2-fbc7-4c36-a386-999827320f7c',
  siteHost: 'koersvastzorg.sharepoint.com',
  sitePath: '/sites/KoersConnect',
  scopes: ['User.Read', 'Sites.Read.All'],
};

export const msal = new PublicClientApplication({
  auth: { clientId: MS.clientId, authority: `https://login.microsoftonline.com/${MS.tenantId}`, redirectUri: window.location.origin },
  cache: { cacheLocation: 'localStorage' },
});

const ready = msal.initialize()
  .then(() => msal.handleRedirectPromise())
  .then((r) => { const a = r?.account ?? msal.getAllAccounts()[0]; if (a) msal.setActiveAccount(a); return msal.getActiveAccount(); })
  .catch(() => null);

type Ctx = { account: AccountInfo | null; signIn: () => void; signOut: () => void; busy: boolean };
const AuthCtx = createContext<Ctx>({ account: null, signIn: () => {}, signOut: () => {}, busy: false });
export const useAuth = () => useContext(AuthCtx);

/** Zet de ingelogde medewerker in de gedeelde gebruikersgegevens (die de schermen lezen). */
function applyAccount(a: AccountInfo | null) {
  if (!a) return;
  const full = a.name?.replace(/\s*\|.*$/, '').trim() || a.username;
  const parts = full.split(/\s+/);
  Object.assign(user, {
    firstName: parts[0], fullName: full, email: a.username, role: 'Medewerker',
    initials: (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase(),
  });
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [account, setAccount] = useState<AccountInfo | null>(null);
  const [busy, setBusy] = useState(true);
  const [rev, setRev] = useState(0);

  useEffect(() => {
    ready.then((a) => { if (a) { applyAccount(a); setAccount(a); setRev((n) => n + 1); } setBusy(false); });
  }, []);

  const signIn = () => { void msal.loginRedirect({ scopes: MS.scopes }); };
  const signOut = () => { void msal.logoutRedirect({ account: account ?? undefined, postLogoutRedirectUri: window.location.origin }); };

  // Na het inloggen worden de schermen opnieuw opgebouwd met de nieuwe gegevens.
  return <AuthCtx.Provider value={{ account, signIn, signOut, busy }}><Fragment key={rev}>{children}</Fragment></AuthCtx.Provider>;
}
