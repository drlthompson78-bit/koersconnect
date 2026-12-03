import type { ReactNode } from 'react';
import { PageHead, Screen } from '../components/ui';
import { APP } from '../config';

function Blok({ titel, children }: { titel: string; children: ReactNode }) {
  return (
    <section className="group">
      <h2 className="caps">{titel}</h2>
      <div className="card" style={{ fontSize: 15, lineHeight: 1.55, display: 'flex', flexDirection: 'column', gap: 8 }}>{children}</div>
    </section>
  );
}

export function Privacy() {
  return (
    <Screen>
      <PageHead title="Privacy" sub="Welke gegevens KoersConnect gebruikt" back={['Instellingen', '/instellingen']} />
      <Blok titel="Nu, in de testversie">
        <p>De app toont voorbeeldgegevens. Je instellingen en je profielfoto blijven op je eigen telefoon staan en gaan nergens naartoe.</p>
      </Blok>
      <Blok titel="Straks, met je Koersvast-account">
        <p>Je meldt je aan met je werkaccount. De app haalt je rooster, verlof en nieuws op bij Koersvast.</p>
        <p>Bij een ziekmelding vraagt de app naar je bereikbaarheid, de verwachte duur en je lopende werkzaamheden. Klachten en medische oorzaak vraagt de app nooit.</p>
        <p>Je leeftijd en geboortejaar zijn voor collega’s niet zichtbaar. Je verjaardag kun je verbergen in Instellingen.</p>
      </Blok>
      <p className="note">Dit is een concepttekst. De definitieve privacyverklaring wordt door Koersvast vastgesteld.</p>
    </Screen>
  );
}

export function WatIsNieuw() {
  return (
    <Screen>
      <PageHead title="Wat is er nieuw" sub="Laatste verbeteringen in de app" back={['Instellingen', '/instellingen']} />
      <Blok titel={`Versie ${APP.version.split('.').slice(0, 2).join('.')}`}>
        <p>Nieuw openingsscherm met het draaiende kompas.</p>
        <p>Profielfoto uploaden bij Ik.</p>
        <p>Afwijkingen in je dienst staan nu in het verloop van de dag.</p>
        <p>Pagina’s voor je gegevens, contract en uren, documenten en handboek.</p>
        <p>De knop App verversen haalt de nieuwste versie op.</p>
      </Blok>
    </Screen>
  );
}

export function Toegankelijkheid() {
  return (
    <Screen>
      <PageHead title="Toegankelijkheid" sub="Zo past de app zich aan jou aan" back={['Instellingen', '/instellingen']} />
      <Blok titel="Wat je kunt instellen">
        <p>Lichte, donkere of automatische weergave.</p>
        <p>Een grotere tekst.</p>
        <p>Minder beweging: dan draait het kompas niet en vervallen de overgangen.</p>
      </Blok>
      <Blok titel="Hulp nodig">
        <p>Loop je tegen iets aan dat niet goed te lezen of te bedienen is? Laat het ICT weten via Hulp en contact.</p>
      </Blok>
      <p className="note">De toegankelijkheidsverklaring volgt bij de officiële livegang.</p>
    </Screen>
  );
}
