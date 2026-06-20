# TYPOS — nettside

Statisk nettside (ren HTML/CSS/JS) for designstudioet Typos. Ingen rammeverk, ingen byggesteg — last opp filene som de er.

## Filstruktur
```
typos/
├── index.html         Forside (med "siden bygger seg selv"-intro + showreel)
├── tjenester.html     Tjenester
├── prosjekter.html    Prosjekter
├── om-oss.html        Om oss
├── kontakt.html       Kontakt (skjema)
├── css/style.css      All styling + tema (lys/mørk)
├── js/main.js         Intro, språk (NO/EN), tema, meny, animasjoner, skjema
└── assets/            Legg bilder/video her
```

## Kjøre lokalt
Åpne `index.html` i nettleser. For at språk/tema skal huskes mellom besøk bør du kjøre en liten lokal server:
```
cd typos
python3 -m http.server 8000   # åpne http://localhost:8000
```

## Publisere på GitHub Pages
1. Lag et repo og last opp innholdet i `typos/` til roten.
2. **Settings → Pages → Branch: `main` / `root` → Save.**
3. Egendomene: legg domenet under **Pages → Custom domain**, og legg en `CNAME`-fil i roten med domenet ditt. (Hos domeneleverandøren peker du en CNAME til `<brukernavn>.github.io`, eller A-records til GitHub sine IP-er.)

## Kontaktskjema (Formspree)
Skjemaet er klart for Formspree, men må kobles til:
1. Lag konto på formspree.io og et nytt skjema → du får en ID, f.eks. `xyzabcd`.
2. I `kontakt.html`, bytt ut `FORM_ID`:
   ```
   action="https://formspree.io/f/FORM_ID"   →   action="https://formspree.io/f/xyzabcd"
   ```
Før dette er gjort viser skjemaet en feilmelding ved innsending (med vilje).

## Bytte inn ekte innhold
Alt er plassholdere nå — her bytter du:

- **Showreel-video:** hero-en bruker nå en `<video>`. Legg filmen din i `assets/showreel.mp4` (og evt. et stillbilde i `assets/poster.jpg`). Mangler videoen, vises et generativt gradient-bakteppe bak. (`showreel.js` brukes ikke lenger.)
- **CEO-/profilbilde:** legg portrettet i `assets/ceo.jpg` (brukes i CEO-seksjonen på `om-oss.html`).
- **Kontaktinfo:** søk og erstatt `hei@typos.no`, `+47 400 00 000` og `Sandnes, Rogaland` (finnes i alle filer + i `main.js`).
- **Sosiale lenker:** erstatt `href="#"` på Instagram/LinkedIn/Behance.
- **Prosjekt:** «ARKPRO» har en egen caseside (`prosjekt-arkpro.html`). Tekstene styres fra `main.js` (`proj1.*`, `arkpro.*`).
- **3D-tjeneste:** markert som «work in progress» / fremtidig tjeneste på `tjenester.html`.
- **Søkemotor-logo:** `typos-mark-orange.svg` er koblet som favicon + i JSON-LD (`Organization.logo`) på forsiden, så den kan dukke opp i søk uten å endre selve nettsiden.
- **Tekster (norsk + engelsk):** alle ligger samlet i `js/main.js` i `I18N`-objektet. Endre der, så følger begge språk med.

## Tema og farger
Endres øverst i `css/style.css` under `:root` (lyst) og `html[data-theme="dark"]` (mørkt):
- `--accent` trykksverte-blå · `--mark` korrektur-rød · `--paper`/`--ink` bakgrunn/tekst.

## Fonter
Lastes fra Google Fonts: **Bricolage Grotesque** (wordmark/overskrifter), **Inter** (brødtekst), **Space Mono** (etiketter/build-logg). Bytt `@import`-linja øverst i CSS-en om du vil ha andre.

## Detaljer verdt å vite
- Lyst tema er standard; toggle øverst til høyre. Valget huskes.
- Språk byttes med NO/EN øverst til høyre. Huskes.
- Intro-bygget kjører kun på forsiden, kan hoppes over med scroll/klikk/tast, og hoppes helt over for brukere med «redusert bevegelse» påslått.
- Tilgjengelighet: tastaturfokus er synlig, menyen lukkes med Esc, og animasjoner respekterer systeminnstillinger.
