/**
 * Voorbeeldgegevens. Later te vervangen door Microsoft Graph / SharePoint:
 * - user          → Entra ID-profiel (/me)
 * - shifts        → roosterbron
 * - leave         → SharePoint-lijst 'Verlofaanvragen' + HR-saldo
 * - news          → SharePoint-nieuwspagina's (Site Pages)
 * - colleagues    → Entra ID-gebruikers
 */
export const user = {
  firstName: 'Ezgi', fullName: 'Ezgi Sargin', initials: 'ES',
  role: 'Pedagogisch begeleider', contract: 'Loondienst', email: 'ezgi.sargin@koersvast.nl',
};

export type Shift = { wd: string; n: number; day?: string; time?: string; loc?: string; group?: string; contact?: string; tag?: string; tone?: 'teal' | 'grey' | 'navy'; note?: string; events?: { time: string; title: string }[] };
export const week = { label: 'Week 49 · 30 nov – 6 dec', today: 2, next: 3 };
export const shifts: Shift[] = [
  { wd: 'MA', n: 30, day: 'Maandag 30 november', time: '07:30 – 15:30', loc: 'Groene Tuin 285', group: 'Groep Het Anker', contact: 'Planning: 010 123 45 67', tag: 'Gewerkt', tone: 'grey' },
  { wd: 'DI', n: 1 },
  { wd: 'WO', n: 2, day: 'Vandaag, woensdag 2 december', time: '14:00 – 22:00', loc: 'Bellamystraat', group: 'Ambulant team West', contact: 'Teamleider: Mark de Vries', tag: 'Vandaag', tone: 'navy' },
  { wd: 'DO', n: 3, day: 'Donderdag 3 december', time: '08:00 – 16:30', loc: 'Groene Tuin 281', group: 'Groep De Haven · lokaal 1.04', contact: 'Teamleider: Mark de Vries', tag: 'Volgende dienst', tone: 'teal', note: 'Afwijkend: om 13:00 teamoverleg in de kantine.', events: [{ time: '13:00', title: 'Teamoverleg in de kantine' }] },
  { wd: 'VR', n: 4, day: 'Vrijdag 4 december', time: '08:00 – 16:30', loc: 'Groene Tuin 281', group: 'Groep De Haven', contact: 'Teamleider: Mark de Vries', tag: 'Ingepland', tone: 'grey' },
  { wd: 'ZA', n: 5 },
  { wd: 'ZO', n: 6 },
];

export const leave = { available: '86,5', atv: '12', usedPct: 54, summary: '73,5 van 160 uur opgenomen · 24,5 uur vervalt op 1 juli 2027' };
export const leaveRequests = [
  { title: 'Vakantie 23 – 24 dec', sub: 'Goedgekeurd · nog niet in rooster', status: 'Goedgekeurd', tone: 'teal' as const },
  { title: 'ATV 13 nov (ochtend)', sub: 'Goedgekeurd · verwerkt in rooster', status: 'Verwerkt', tone: 'grey' as const },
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
