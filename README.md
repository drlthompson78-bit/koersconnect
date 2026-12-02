# KoersConnect

De personeelsapp van Koersvast: een web-app (PWA) die medewerkers via een link of QR-code op hun telefoon installeren.

## Starten

```bash
npm install
npm run dev      # lokaal ontwikkelen op http://localhost:5173
npm run build    # productieversie in /dist
```

`/dist` kan op elke statische host. Klaar voor gebruik:

- **Vercel** (`vercel.json`) en **Netlify** (`netlify.toml`): repository importeren, bouwen gaat automatisch.
- **Cloudflare Pages**: build command `npm run build`, output `dist`.
- Doorverwijzing naar de startpagina staat in `public/_redirects` en `vercel.json`.
- Voor de livegang met echte gegevens: Azure Static Web Apps in de Koersvast-omgeving.

## Waar pas je wat aan?

| Wat | Bestand |
|---|---|
| Versienummer | Loopt vanzelf op bij elke push naar main, via GitHub Actions (1.2.1, 1.2.2 …). Haal na een push eerst `git pull` binnen. Nieuwe versie zoals 1.3: zet in `src/version.json` `base` op `"1.3"` en `build` op `0` |
| Jaar, demo-modus | `src/config.ts` → `APP` |
| Functie van grijs ("Binnenkort") naar beschikbaar | `src/config.ts` → `FEATURES`, zet op `true` |
| Kleuren, lettergrootte, licht/donker | `src/styles.css` (bovenaan, CSS-variabelen) |
| Voorbeeldgegevens (rooster, nieuws, verlof, collega's) | `src/data/demo.ts` |
| Schermen | `src/screens/*.tsx` |
| Logo en kompas (vectoren uit het Koersvast-logo) | `src/components/brand.tsx`, `src/assets/brand.ts` |
| Iconen | `src/assets/icons.ts` |
| App-icoon en naam op het beginscherm | `public/icon*.png`, `vite.config.ts` (manifest) |

## Schermen

Vandaag · Rooster · Regelen (verlof, ziek/beter, bon en kilometers) · Nieuws · Ik · Wie is wie? · Locaties · Hulp en contact · Meldingen · Instellingen.

## Koppeling met Microsoft 365 (volgende stap)

De gegevens in `src/data/demo.ts` worden vervangen door Microsoft Graph:

- Profiel → Entra ID (`/me`)
- Nieuws → SharePoint-nieuwspagina's
- Handboek en documenten → SharePoint-bibliotheken
- Verlof, ziekmeldingen, declaraties → Microsoft Lists + Power Automate (goedkeuren)
- Rooster → koppeling met het planningssysteem
- Loonstroken → Nmbrs (link naar buiten)

Inloggen gaat via Microsoft (MSAL) met het werkaccount.

## Privacy

Ziekmeldingen bevatten alleen de eerste ziektedag, geen klachten of oorzaak. Bij verjaardagen worden leeftijd en geboortejaar nooit getoond.

© 2026 Koersvast
