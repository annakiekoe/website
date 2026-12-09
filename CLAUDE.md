# Portfolio Anna Kießlich-Köcher

Statische Portfolio-Website (HTML/CSS/JS, kein Build-Schritt) nach einem Figma-Entwurf. Seiten: Homepage und Case Study „Ein festes Mundwerk".

## Figma-Quelle
- Datei: `InCb7BZQNMhnGfk6HiQ91b` (Portfolio)
- Homepage: Node `8-79`
- Case Study Mundwerk: Node `19-1371`
- Zugriff über den Figma-MCP-Server (`get_design_context`; vorher die Skill `figma-design-to-code` laden). Asset-URLs aus Figma laufen nach 7 Tagen ab, deshalb liegen alle Assets lokal in `assets/`.

## Struktur
```
index.html            Nur Weiterleitung auf /de/ oder /en/ (gespeicherte Wahl, dann Browsersprache, sonst Englisch), ohne JS Auswahl mit beiden Links
de/index.html         Homepage (Deutsch)
de/case-mundwerk.html    Case Study Mundwerk (Deutsch)
de/impressum.html     Impressum (Inhalt vom Nutzer, Quelle e-recht24.de)
de/datenschutz.html   Datenschutzerklärung (Inhalt unverändert aus dem e-recht24-Code des Nutzers)
en/index.html         Homepage (Englisch)
en/case-mundwerk.html    Case Study Mundwerk (Englisch)
en/imprint.html       Imprint (englische Fassung des Impressums, Hinweis: deutsche Fassung ist maßgeblich)
en/privacy-policy.html  Privacy Policy (englische Übersetzung, Hinweis: deutsche Fassung ist maßgeblich)
css/styles.css        Schriften (@font-face), Tokens, Layout, Homepage, Footer, Timeline
css/case-study.css    Styles nur für die Case Study
robots.txt            Sperrt Crawler und KI-Bots (vorerst)
js/main.js            Timeline-Scroll, Hero-Pendeln, E-Mail-Copy
assets/               Homepage-Bilder und Icons (inkl. favicon.png, og-image.png)
assets/home/          Bilder der Startseite (Projektkarten, Polaroid, Zeitleiste)
assets/mundwerk/      Bilder der Case Study
assets/unterlagen/    Lebensläufe (PDF, DE/EN)
.htaccess             Servereinstellungen (Apache)
media/fonts/          Schriftdateien (lokal)
```

## Zweisprachigkeit (DE/EN)
- Jede Seite gibt es als eigene HTML-Datei in `de/` und `en/`. Pfade zu CSS, JS und Bildern sind relativ mit `../`. Gemeinsame Dateien (`css/`, `js/`, `assets/`, `media/fonts/`) liegen im Hauptordner. Alle Bilder und PDFs, auf die verlinkt wird, liegen unter `assets/`.
- **Sprachwechsler:** „DE | EN" im Header (`.lang-switch`), auf allen Breiten sichtbar, auch neben dem Burger und über dem Vollbild-Menü. Die aktive Sprache ist fett (`aria-current`), die andere ein Link auf die Gegenseite. Zuordnung: `index` ↔ `index`, `case-mundwerk` ↔ `case-mundwerk`, `impressum` ↔ `imprint`, `datenschutz` ↔ `privacy-policy`. Neue Seiten brauchen immer beide Fassungen und den Link in beide Richtungen.
- **Gemerkte Sprache:** `js/main.js` speichert die Sprache der besuchten Seite in `localStorage` (`lang`). Die Weiterleitung im Hauptordner nutzt sie.
- **JS-Texte** (Burger-Label, „copied!") stehen in `js/main.js` im Objekt `UI` und richten sich nach `<html lang>`.
- **Regel für Texte:** Bestehende Texte bleiben in ihrer Sprache unverändert, in die andere Sprache wurde übersetzt. Vorhandene Tippfehler in englischen Originaltexten stehen so auch in der englischen Fassung („Looking foward", „groups term paper", „4 Month"). „Managment" im Studiengang wurde auf Wunsch korrigiert..
- **Von der Nutzerin geprüfte Startseite:** DE „Hi, ich bin Anna!", Chip „Open for work | Leipzig oder Remote" (auf allen DE-Seiten), „Meine Work-Buddy Lumi", Button „Case Study Mundwerk öffnen". Abschlüsse: DE „Buch- und Medienproduktion (B. Eng.)" / „Informationsdesign und Medienmanagement (M. A.)", EN „Publishing Technology (B. Eng.)" / „Information Design and Media Management (M. A.)".
- **Deutsche Berufsbezeichnung:** weibliche Form („Product Designerin und Kommunikationsdesignerin"). „Nutzer:innen" und Co. bleiben wie in den bestehenden deutschen Texten.
- **Fachbegriffe-Glossar** (im Deutschen so gelassen, nicht übersetzt): Key Insights, How Might We, User Flow, Main CTA, MVP, DAU / MAU Ratio, Critical Moment, Moment of Value, Riskiest Assumption, Mid Fi / Hi Fi bzw. Lo Fi, Desk Research, Interviews, Design System, Empty State, Pop Up, Case Study, Deliverables, Skills, Tracking. Übersetzt: Zielgruppe ↔ Target audience, Problemdefinition ↔ Problem definition, Schlüsselentscheidungen ↔ Key decisions, Beobachtung/Interpretation/Verbesserung ↔ Observation/Interpretation/Improvement, KI-Einsatz ↔ AI usage, Umfragen ↔ Surveys, Routinen/Beschwerden/Auswertung (App-Screens) ↔ Routines/Symptoms/Analysis, Zahnhalteapparat ↔ periodontium, Parodontitis ↔ periodontitis, Nutzerführung ↔ user guidance.
- **Bilder mit deutscher Oberfläche** (App-Screens, Mockups, Figma-Prototyp) bleiben auch in der englischen Fassung Deutsch. Auf `en/case-mundwerk.html` steht dazu ein kleiner Hinweis (`.ui-note`).
- **Erledigt:** `rel="alternate" hreflang` und `canonical` sind auf allen Seiten gesetzt (Domain https://www.annakk.de; `x-default` zeigt auf die Weiterleitung im Hauptordner). Übersetzungen und Glossar sind nicht von einer Muttersprachlerin geprüft.

- **Barrierefreiheit und Meta (Prüfung 23.11.2026):** Alle Kontraste ab 4,5:1 (deaktivierte Buttons: `#575757` auf `#e3e3df`, 5,6:1). Sprungmarke `.skip-link` ("Zum Inhalt springen" / "Skip to content") auf allen Seiten, `<main id="main" tabindex="-1">`. Auf kleinen Screens (bis 680 px) brechen lange Überschriften um (`hyphens: auto`), Karten-Raster `minmax(0, 1fr)`. Alle Seiten haben Open-Graph- und Twitter-Tags mit `assets/og-image.png` (1200 x 630 px). Die og:image-URL ist absolut (`https://www.annakk.de/assets/og-image.png`). Beschreibungen sind unter 155 Zeichen. Neue Kontextsätze vor Design-System-Bild und Prototyp (DE/EN, von Claude formuliert).
- **Platzhalter vor der Veröffentlichung:** keine kritischen mehr (Domain https://www.annakk.de ist in den og:image-Tags eingetragen). Dürfen vorläufig bleiben: "Coming Soon"-Buttons (Springerheldin, Tautenhain), kein `.ico`-Favicon.

- **Veröffentlichung (Stand 23.11.2026):** Nichts wird von fremden Servern geladen. Schriften liegen lokal in `media/fonts/` (`boldonse-regular.ttf`, `cabin-regular.ttf`, `cabin-bold.ttf`, per `@font-face` in `css/styles.css`; weitere TTFs im Ordner sind ungenutzt). Der Figma-Prototyp lädt erst nach Klick auf „Prototyp laden" (`.demo-consent`, Logik in `js/main.js`); ohne JS bleibt der Link „In Figma öffnen". Alle Datei- und Ordnernamen sind klein, ohne Umlaute und Leerzeichen (Ausnahme: `CLAUDE.md`). `.htaccess` (Komprimierung, Caching, http→https) liegt im Hauptordner.

- **Favicon und CV:** Favicon ist `assets/favicon.png` (180 x 180 px, erzeugt aus `assets/favicon.svg`, dem Pin aus `assets/pin.svg` in quadratischem Format), eingebunden per `<link rel="icon">` und `apple-touch-icon` auf allen 9 Seiten. Das SVG bleibt als Quelle im Projekt, ist aber nicht Teil der Veröffentlichung. Die CV-PDFs öffnen im neuen Tab (`target="_blank" rel="noopener"`, ohne `download`; die `.htaccess` setzt `Content-Disposition: inline`). Linktexte: „Lebenslauf ansehen" / „View my CV". LinkedIn- und CV-Link im Footer haben beide die Klasse `.link-green`.

- **Datenschutz, Abschnitt „5. Plugins und Tools" / „5. Plugins and tools":** Figma-Prototyp (Klick-zum-Laden, Einwilligung Art. 6 Abs. 1 lit. a DSGVO, § 25 TDDDG, Drittland USA). Von Claude formuliert, nicht aus dem e-recht24-Generator, juristisch nicht geprüft.

- **Saubere Adressen:** Im Browser steht kein `.html`: `https://www.annakk.de/` (Sprachwahl), `/de/`, `/de/case-mundwerk`, `/de/impressum`, `/de/datenschutz`, `/en/`, `/en/case-mundwerk`, `/en/imprint`, `/en/privacy-policy`. Interne Links im HTML sind ohne Endung (`./`, `case-mundwerk`, `../en/`). Das erledigt die `.htaccess` (alte `.html`-Adressen werden per 301 umgeleitet, `annakk.de` und http leiten auf `https://www.annakk.de`). Neue Seiten: Link ohne Endung, canonical und hreflang (beide Sprachen) ergänzen.

- **Crawler gesperrt (vorerst):** `robots.txt` (alle Crawler und bekannte KI-Bots `Disallow: /`), `<meta name="robots" content="noindex, nofollow, noarchive, noimageindex, noai, noimageai">` auf allen 9 Seiten und `X-Robots-Tag` in der `.htaccess`. Das ist eine Bitte an seriöse Crawler, kein Zugriffsschutz. Beim Veröffentlichen für Suchmaschinen alle drei Stellen entfernen. Neue Seiten brauchen bis dahin dasselbe Meta-Tag. Solange `robots.txt` alles sperrt, erscheinen eventuell keine Vorschaukarten beim Teilen.

## Design-Tokens (aus Figma)
- Farben: Dark `#122117`, Light `#f4f3e8`, White `#ffffff`, Green 10 `#e6ece6`, Green 20 `#d0dcd4`, Green 50 `#699677`, Green 80 `#294c34`
- Schriften (lokal in `media/fonts/`, nicht von Google Fonts geladen): Boldonse (Überschriften), Cabin 400/700 (Fließtext)
- Hintergrund: Verlauf Weiß nach Light
- Rahmen: 2 px Dark, Karten mit 16 px Radius und Schatten `0 4px 6px rgba(0,0,0,.3)`
- Layout: Inhaltsbreite 1224 px, seitlicher Abstand 108 px (`--gutter`, skaliert auf kleineren Screens)
- Kontrast geprüft (WCAG AA, 4,5:1): schwächstes Paar ist Dark auf Green 50 mit 4,96:1, alle anderen liegen deutlich darüber.

## Umgesetzte Features
- **Hero:** Fotostreifen, Lumi-Polaroid und Pins. Beim Hover pendeln die Fotos einmal (2,8 s, startet nach rechts) um ihren Pin. Die Pins bewegen sich nie. Bei „Bewegung reduzieren" gibt es keine Animation.
- **Hero-Collage responsiv:** Bis 1100 px Breite wird die Collage (Fotostreifen, Polaroid, Pins) auf die verfügbare Breite herunterskaliert (`--s` wird in `js/main.js` berechnet, CSS wendet `transform: scale` an). In der mobilen Ansicht (bis 680 px) ist sie mittig ausgerichtet und wird nicht abgeschnitten.
- **Projektkarten Tablet und mobil (bis 1100 px, Karten untereinander):** Abstand zwischen Chips, Text, Button und Bild ist überall gleich groß. Tablet (681–1100 px): 60 px. Mobil (bis 680 px): `clamp(32px, 9vw, 60px)`, bei 375 px sind das 34 px. Auf dem Desktop bleibt der Abstand aus dem Entwurf (56 px im Textblock).
- **Scroll-Pfeil:** 2 px dicker Pfeil unter dem Chip, scrollt weich zu `#work`, bewegt sich im Hover 10 px nach unten.
- **Zeitleiste „You're probably wondering …":** Horizontales Scrollen wird über vertikales Scrollen gesteuert (Sticky-Pin). Es gibt eine halbe Bildschirmhöhe Pause am Anfang und am Ende (`holdStart`, `holdEnd` in `js/main.js`). Die letzte Karte endet mit demselben Abstand zum Rand wie die erste am Anfang. Links und rechts blenden die Karten mit einem Verlauf aus, kein sichtbarer Scrollbalken. Unter 681 px Breite (mobil) läuft die Zeitleiste stattdessen senkrecht nach unten: Linie links neben den Karten, der Punkt mit dem Jahr jeweils über der Karte. Bei „Bewegung reduzieren" am Desktop gibt es normales horizontales Wischen.
- **Burger-Menü:** Nur in der mobilen Ansicht (bis 680 px Breite) liegt die Navigation (Work, About, Contact) auf allen Seiten hinter einem Burger-Button. Ab 681 px stehen die Links wie im Entwurf inline im Header. Der Button (drei 2-px-Striche, rechts oben im Header; wird beim Öffnen zum X). Das Menü füllt den ganzen Bildschirm (weißer Hintergrund, Logo und X bleiben darüber sichtbar), die Links haben 20 px / 30 px wie der Text unter der H1 der Startseite. Solange es offen ist, ist das Scrollen der Seite gesperrt (Klasse `menu-open` auf `<html>`). Es schließt per Klick auf einen Link oder mit Escape und automatisch, wenn die Breite über 680 px wächst. Ohne JavaScript bleiben die Links sichtbar (die Klasse `js` wird per Inline-Skript im `<head>` gesetzt). Markup im Header jeder Seite, Logik in `js/main.js`, Styles `.nav__toggle` und `.nav__links` in `css/styles.css`.
- **Footer:** „copy"-Button kopiert die E-Mail-Adresse. Allgemein: jeder `<button data-copy="element-id">` kopiert den Text des Elements mit dieser ID (Clipboard API, Fallback `execCommand`). Im Impressum gibt es einen solchen Button für die E-Mail (Telefon bewusst ohne).
- **Case Study:** Alle Abschnitte aus Figma (Hero, Overview, Kontext, Research mit Key Insights, Problemdefinition, Schlüsselentscheidungen, User Flow, Testing, Design System, Hi Fi Demo, Learnings, Next Step). Balken-Texte in den Key Insights sind fett. Im Punkt „KI kann einiges erleichtern …" steht der vom Nutzer gelieferte neue Text.
- **Hi Fi Demo:** Figma-Prototyp als iFrame (`.demo-embed` in `css/case-study.css`), 100 % Breite, 16:9, ohne Hintergrund, feine Randlinie. Die URL stammt aus Figma („Share → Embed"). Änderungen am Design oder Prototyp erscheinen automatisch. Embed-Optionen wie Startpunkt, Skalierung und Viewport stecken in der `src`-URL, bei Änderungen dort muss der Code neu aus Figma kopiert werden.
  - Die Figma-Fußleiste (Dateiname, „Bearbeitet vor …") bleibt bewusst sichtbar. Ausprobiert und verworfen: `hide-ui=1` (blendet auch Navigationspfeile und Vollbild-Button aus) und Abschneiden der Leiste per CSS (fragil, weil die Leistenhöhe nicht garantiert ist).
- Responsive mit Breakpoints bei 1100 px und 680 px (eigene Annahme, in Figma gibt es keine Mobile-Frames).

## Lokal ansehen
Der Ordner ist eine statische Seite und braucht keinen Build. Ein lokaler Server (z. B. auf Port 5500) ist nötig, damit die sauberen Adressen ohne `.html` funktionieren (das erledigt sonst die `.htaccess`). Dateien nicht per `file://` öffnen.

## Offene Punkte
- Platzhalter (graue Flächen): aktuell keine mehr im Einsatz. Das Design-System-Bild (`assets/mundwerk/mundwerk-cs-design-system-ausschnitt.webp`, Klasse `.ds-image`) ist eingebaut. Die Vorher/Nachher-Bilder (Beschwerden, Auswertung) sind eingebaut (`.shot`, 4 px Rahmen, ganzes Bild sichtbar). Die Karte „Benachrichtigung" wurde entfernt. Ungenutzte Bilder (liegen noch in `media/mundwerk/`): Home, Routinen bearbeiten, Einstellungen (Hi-Fi und Mid-Fi).
- Bilder im Einsatz liegen alle in `assets/` (`assets/home/`, `assets/mundwerk/`, `assets/unterlagen/`). Ungenutzt in `media/`: `media/home/alternativen/` und ein paar Mundwerk-Screens. Im Einsatz aus `assets/home/`: `workbuddy-lumi.webp` (Hero-Polaroid), `mundwerk-cs-vorschau.webp` (Projektkarte Mundwerk), `first-app-0-to-1.webp` (Zeitleiste 2026). `assets/lumi.webp` ist ungenutzt.
- Zweite Projektkarte „Springerheldin GmbH (via MarkOp)" mit neuem Text (vom Nutzer geliefert, weicht vom Figma-Entwurf ab) und `assets/home/springerheldin-case-study.webp`, quadratisch zugeschnitten (`.project__media--cover`). Die Case Study selbst fehlt, der Button ist deaktiviert mit „Coming Soon".
- Dritte Projektkarte „Zahnarztpraxis Tautenhain" (nicht im Figma-Entwurf, vom Nutzer geliefert) mit `assets/home/zap-tautenhain-case-study.webp`, quadratisch zugeschnitten (`object-fit: cover`, zentriert). Der Button ist deaktiviert mit „Coming Soon", wie bei der Springerheldin.
- Hero der Case Study nutzt jetzt ein Bild mit zwei Screens: `assets/mundwerk/mundwerk-cs-hero.webp`. `assets/mundwerk/hero-screen.webp` ist ungenutzt.
- CV-Download im Footer verlinkt auf `assets/unterlagen/anna-kiesslich-koecher_ux-design_cv_de.pdf` bzw. `..._en.pdf` (DE-Seiten deutsch, EN-Seiten englisch). Impressum und Datenschutzerklärung sind angelegt.
- Hoster ist **Strato** (von der Nutzerin bestätigt, passt zu Abschnitt „2. Hosting" der Datenschutzerklärung). Der Text spricht von „Kontaktformular" und „Cookies", obwohl die Seite keins hat. Die Telefonnummer ist in Impressum und Datenschutzerklärung einheitlich +491745217723.
- Bilder: Alle Rastergrafiken (außer SVG) sind WebP und höchstens 1000 px breit (Qualität 0,88). Die Originale (PNG/JPG) liegen außerhalb des Projekts im Ordner `portfolio-originale-bilder` neben dem Portfolio-Ordner. Ausnahme: das Design-System-Bild (`assets/mundwerk/mundwerk-cs-design-system-ausschnitt.webp`) ist in Originalgröße 1857 px breit (mehr gibt das Original nicht her; für 2000 px müsste es aus Figma neu exportiert werden), damit es scharf bleibt. Neue Bilder bitte ebenfalls als WebP, max. 1000 px breit, einbinden.
- Tippfehler im Originaltext teils übernommen; in der Case Study auf Wunsch korrigiert: „Parodontitis", „abhebt", „entsprechend", „Innerhalb von einer Woche". Weiter unverändert: „zusammen hängenden".
- Mobile-Ansicht und das untere Drittel der Case Study sind nicht optisch gegen Figma verglichen. Auf sehr niedrigen Bildschirmen (unter ca. 750 px Höhe) kann der Zeitstrahl unten abgeschnitten sein, nicht getestet.

## Arbeitsweise mit Claude
- Design-Werte immer aus Figma lesen, nicht aus Screenshots schätzen.
- Änderungen im Browser prüfen: Dateien über `http://localhost:5500` laden, nicht per `file://`.
- Vorhandene Klassen und Tokens wiederverwenden (`.btn`, `.chip`, `.card`, CSS-Variablen in `:root`).
