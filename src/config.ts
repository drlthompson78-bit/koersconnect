/**
 * Centrale instellingen van KoersConnect.
 * Pas hier de versie aan en zet functies aan zodra ze live gaan:
 * een functie op `false` verschijnt grijs met "Binnenkort", op `true` werkt hij.
 */
export const APP = {
  name: 'KoersConnect',
  version: '1.2',
  year: 2026,
  /** Demo-modus: toont simulaties (zoals 'ik ben jarig'). Zet op false voor livegang. */
  demo: true,
};

export const FEATURES = {
  inwerken: false,
  peiling: false,
  dienstRuilen: false,
  openDiensten: false,
  beschikbaarheid: false,
  agendaSync: false,
  urenOverwerk: false,
  bankrekening: false,
  ondertekenen: false,
  uitDienst: false,
  scholing: false,
  verloopsignalen: false,
  gesprekken: false,
  goedkeuren: false,
  teamoverzicht: false,
  personeelspas: false,
  faceId: false,
  complimenten: false,
  vertrouwenspersoon: false,
  ongewenstGedrag: false,
  bonUitlezen: false,
  plattegrond: false,
  taalEngels: false,
  snelkoppelingenAanpassen: false,
  autoVergrendelen: false,
  apparaten: false,
  offline: false,
} as const;

export type FeatureKey = keyof typeof FEATURES;
