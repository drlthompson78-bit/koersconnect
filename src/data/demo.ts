/**
 * Voorbeeldgegevens. Later te vervangen door Microsoft Graph / SharePoint:
 * - user          → Entra ID-profiel (/me)
 * - shifts        → roosterbron
 * - leave         → SharePoint-lijst 'Verlofaanvragen' + HR-saldo
 * - news          → SharePoint-nieuwspagina's (Site Pages)
 * - colleagues    → Entra ID-gebruikers
 */
export const user = {
  firstName: 'Freddy', fullName: 'Freddy Tavares', initials: 'FT',
  role: 'Algemeen directeur & Psycholoog', email: 'f.tavares@koersvastzorg.nl',
};

export type Shift = { wd: string; n: number; iso: string; day?: string; time?: string; loc?: string; group?: string; contact?: string; tag?: string; tone?: 'teal' | 'grey' | 'navy'; note?: string; events?: { time: string; title: string }[] };
export type Week = { label: string; days: Shift[]; planned: boolean };

const WD = ['MA', 'DI', 'WO', 'DO', 'VR', 'ZA', 'ZO'];
const DAGEN = ['Zondag', 'Maandag', 'Dinsdag', 'Woensdag', 'Donderdag', 'Vrijdag', 'Zaterdag'];
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const DIENSTEN = {
  anker: { time: '07:30 – 15:30', loc: 'Groene Tuin 285', group: 'Groep Het Anker', contact: 'Planning: 010 123 45 67' },
  west: { time: '14:00 – 22:00', loc: 'Bellamystraat', group: 'Ambulant team West', contact: 'Teamleider: Mark de Vries' },
  haven: { time: '08:00 – 16:30', loc: 'Groene Tuin 281', group: 'Groep De Haven · lokaal 1.04', contact: 'Teamleider: Mark de Vries' },
};
// Voorbeeldpatroon: twee wisselende weken (ma–vr); vervangen door de roosterbron.
const PATROON = [
  [DIENSTEN.anker, null, DIENSTEN.west, DIENSTEN.haven, DIENSTEN.haven],
  [null, DIENSTEN.haven, DIENSTEN.west, DIENSTEN.haven, null],
];
/** Rooster rond vandaag: 1 week terug, de huidige en 3 weken vooruit gepland; daarna nog niet beschikbaar. */
export function buildRooster(now = new Date(), live?: { shifts: { iso: string; time: string; loc: string; group: string; role?: string; events: { time: string; title: string }[] }[]; lastPublished: string }) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const monday = new Date(today); monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
  const weeks: Week[] = [];
  let nextFound = false;
  for (let w = -1; w <= 4; w++) {
    const planned = live ? false : w <= 3;
    const days: Shift[] = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(monday); d.setDate(monday.getDate() + w * 7 + i);
      const base: Shift = { wd: WD[i], n: d.getDate(), iso: iso(d) };
      const liveDienst = live?.shifts.find((x) => x.iso === base.iso);
      const dienst = live ? (liveDienst ? { time: liveDienst.time, loc: liveDienst.loc, group: liveDienst.role ? `${liveDienst.group} · ${liveDienst.role}` : liveDienst.group, contact: '' } : null) : planned && i < 5 ? PATROON[(((w % 2) + 2) % 2)][i] : null;
      if (dienst) {
        const diff = Math.round((d.getTime() - today.getTime()) / 86400000);
        const label = `${DAGEN[d.getDay()]} ${d.getDate()} ${d.toLocaleDateString('nl-NL', { month: 'long' })}`;
        Object.assign(base, dienst, { day: diff === 0 ? `Vandaag, ${label.toLowerCase()}` : label });
        if (diff < 0) Object.assign(base, { tag: 'Gewerkt', tone: 'grey' });
        else if (diff === 0) Object.assign(base, { tag: 'Vandaag', tone: 'navy' });
        else if (!nextFound) { nextFound = true; Object.assign(base, { tag: 'Volgende dienst', tone: 'teal' }); }
        else Object.assign(base, { tag: 'Ingepland', tone: 'grey' });
        if (live && liveDienst?.events.length) Object.assign(base, { note: `Afwijkend: ${liveDienst.events[0].title}.`, events: liveDienst.events });
        else if (!live && i === 3 && diff >= 0) Object.assign(base, { note: 'Afwijkend: om 13:00 teamoverleg in de kantine.', events: [{ time: '13:00', title: 'Teamoverleg in de kantine' }] });
      }
      days.push(base);
    }
    const first = new Date(monday); first.setDate(monday.getDate() + w * 7);
    const last = new Date(first); last.setDate(first.getDate() + 6);
    const wk = Math.ceil((((first.getTime() - new Date(first.getFullYear(), 0, 1).getTime()) / 86400000) + new Date(first.getFullYear(), 0, 1).getDay() + 1) / 7);
    const f = (x: Date) => x.toLocaleDateString('nl-NL', { day: 'numeric', month: 'short' }).replace('.', '');
    const wkPlanned = live ? (live.lastPublished !== '' && iso(first) <= live.lastPublished) : planned;
    weeks.push({ label: `Week ${wk} · ${f(first)} – ${f(last)}`, days, planned: wkPlanned });
  }
  const todayIso = iso(today);
  const tomorrow = new Date(today); tomorrow.setDate(today.getDate() + 1);
  const flat = weeks.flatMap((x) => x.days);
  const next = flat.find((d) => d.tag === 'Volgende dienst');
  return {
    weeks, todayIso, startWeek: 1,
    next, nextIsTomorrow: next?.iso === iso(tomorrow),
  };
}

export const leave = { available: '86,5', usedPct: 46, summary: '73,5 van 160 uur opgenomen · 24,5 uur vervalt op 1 juli 2027' };
export const leaveRequests = [
  { title: 'Vakantie 23 – 24 dec', sub: 'Goedgekeurd · nog niet in rooster', status: 'Goedgekeurd', tone: 'teal' as const },
  { title: 'Bijzonder verlof 13 nov (ochtend)', sub: 'Goedgekeurd · verwerkt in rooster', status: 'Verwerkt', tone: 'grey' as const },
];

export type NewsItem = { cat: string; date: string; title: string; summary: string; color: string; source?: string; image?: string };
export const news: { koersvast: NewsItem[]; sector: NewsItem[] } = {
  koersvast: [
    { cat: 'Organisatie', date: '1 dec', title: 'Locatie Rotterdam Zuid gaat 1 januari open', summary: 'Kom op 18 december langs voor koffie en een rondleiding.', color: '#2CAAAE', image: '/nieuws-handen.jpg' },
    { cat: 'Kwaliteit', date: '28 nov', title: 'Meldcode: herzien afwegingskader', summary: 'Stap 4 en 5 zijn aangescherpt.', color: '#003B8D' },
    { cat: 'Personeel', date: '24 nov', title: 'Kerstpakketten: ophalen vanaf 14 december', summary: 'Op alle locaties bij de receptie.', color: '#177A7E' },
  ],
  sector: [
    { cat: 'Jeugdzorg', date: '1 dec', title: 'Nieuwe afspraken over wachtlijsten in de regio', summary: 'Bron: externe nieuwssite', color: '#5C6878', source: '#' },
    { cat: 'Zorg', date: '27 nov', title: 'Cao-onderhandelingen gehandicaptenzorg hervat', summary: 'Bron: externe nieuwssite', color: '#4A5B76', source: '#' },
  ],
};

export const birthdayToday = { name: 'Fatima El Bakkali', initials: 'FB', role: 'Gedragswetenschapper · Groene Tuin 285' };
export const birthdaysSoon = [
  { name: 'Daan Verhoeven', when: 'Morgen · Ambulant team West' },
  { name: 'Noor Hamdi', when: 'Zaterdag · Groep De Haven' },
];

export const locations = [
  { name: 'Groene Tuin 281', address: 'Groene Tuin 281, Rotterdam', color: '#2CAAAE', plattegrond: true },
  { name: 'Groene Tuin 285', address: 'Groene Tuin 285, Rotterdam', color: '#177A7E' },
  { name: 'Bellamystraat', address: 'Bellamystraat, Rotterdam', color: '#003B8D' },
];

export const notifications = {
  nieuw: [
    { to: '/regelen/verlof', icon: 'cal', title: 'Verlof goedgekeurd', sub: '23 – 24 dec · vandaag 09:12' },
    { to: '/rooster', icon: 'clock', title: 'Roosterwijziging', sub: 'Do 3 dec: teamoverleg 13:00 · gisteren' },
  ],
  eerder: [
    { to: '/nieuws', icon: 'news', title: 'Nieuw bericht van Koersvast', sub: 'Locatie Rotterdam Zuid · 1 dec' },
    { to: '/regelen/declareren', icon: 'receipt', title: 'Bon ontvangen', sub: '€ 18,40 · 1 dec' },
  ],
};
