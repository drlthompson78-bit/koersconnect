import { msal, MS } from '../auth';

export type LiveShift = { iso: string; time: string; loc: string; group: string; role?: string; events: { time: string; title: string }[] };
export type LiveRooster = { shifts: LiveShift[]; lastPublished: string };

const G = 'https://graph.microsoft.com/v1.0';
async function token() {
  const account = msal.getActiveAccount();
  if (!account) throw new Error('Niet aangemeld');
  try { return (await msal.acquireTokenSilent({ scopes: MS.scopes, account })).accessToken; }
  catch { await msal.acquireTokenRedirect({ scopes: MS.scopes, account }); throw new Error('Toestemming nodig'); }
}
async function get<T>(url: string, t: string): Promise<T> {
  const r = await fetch(url, { headers: { Authorization: `Bearer ${t}` } });
  if (!r.ok) throw new Error(`Microsoft 365 antwoordde ${r.status}`);
  return r.json() as Promise<T>;
}
async function all<T>(url: string, t: string): Promise<T[]> {
  const out: T[] = [];
  for (let next: string | undefined = url; next;) { const j: { value: T[]; '@odata.nextLink'?: string } = await get(next, t); out.push(...j.value); next = j['@odata.nextLink']; }
  return out;
}
type Item = { id: string; fields: Record<string, unknown> };

/** Leest de gepubliceerde diensten van de ingelogde medewerker uit de SharePoint-lijsten. */
export async function loadRooster(): Promise<LiveRooster> {
  const t = await token();
  const email = (msal.getActiveAccount()?.username ?? '').toLowerCase();
  const site = await get<{ id: string }>(`${G}/sites/${MS.siteHost}:${MS.sitePath}`, t);
  const lists = await all<{ id: string; displayName: string }>(`${G}/sites/${site.id}/lists?$select=id,displayName`, t);
  const idOf = (n: string) => { const l = lists.find((x) => x.displayName === n); if (!l) throw new Error(`Lijst ${n} niet gevonden`); return l.id; };
  const items = (n: string) => all<Item>(`${G}/sites/${site.id}/lists/${idOf(n)}/items?$expand=fields&$top=999`, t);

  const [diensten, soorten, locaties, afw, mensen] = await Promise.all([
    items('Roosterdiensten'), items('Dienstsoorten'), items('Locaties'), items('Afwijkingen'),
    all<Item>(`${G}/sites/${site.id}/lists/User Information List/items?$expand=fields($select=EMail)&$top=999`, t),
  ]);
  const me = mensen.find((m) => String(m.fields.EMail ?? '').toLowerCase() === email)?.id;
  const byId = (xs: Item[]) => new Map(xs.map((x) => [x.id, x.fields]));
  const S = byId(soorten), L = byId(locaties);
  const gepubliceerd = diensten.filter((d) => d.fields.Status === 'Gepubliceerd');
  const lastPublished = gepubliceerd.map((d) => String(d.fields.Datum).slice(0, 10)).sort().pop() ?? '';

  const shifts: LiveShift[] = gepubliceerd
    .filter((d) => me !== undefined && String(d.fields.MedewerkerLookupId) === me)
    .map((d) => {
      const s = S.get(String(d.fields.DienstsoortLookupId)); const l = L.get(String(d.fields.LocatieLookupId));
      return {
        iso: String(d.fields.Datum).slice(0, 10),
        time: s ? `${s.Begin} – ${s.Einde}` : '',
        loc: String(l?.Title ?? ''), group: String(l?.Team ?? ''), role: d.fields.Rol ? String(d.fields.Rol) : undefined,
        events: afw.filter((a) => String(a.fields.DienstLookupId) === d.id).map((a) => ({ time: String(a.fields.Tijd), title: String(a.fields.Omschrijving) })),
      };
    });
  return { shifts, lastPublished };
}
