<h1 align="center">Design Codex</h1>

<p align="center">
  <strong>Open-Source-Bibliothek mit interaktiven Live-Webdesign-Benchmarks für Menschen und maschinenlesbaren <code>DESIGN.md</code>- + CSS-Token-Paketen für KI-Coding-Agenten.</strong>
</p>

<!-- i18n-nav:start -->
<p align="center">
  <a href="../README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="./README.zh-TW.md">繁體中文</a> ·
  <a href="./README.ja.md">日本語</a> ·
  <a href="./README.ko.md">한국어</a> ·
  <a href="./README.es.md">Español</a> ·
  <a href="./README.fr.md">Français</a> ·
  <strong>Deutsch</strong>
</p>
<!-- i18n-nav:end -->

<p align="center">
  <strong>Live-Demo:</strong> <a href="https://design-codex-rho.vercel.app/de">https://design-codex-rho.vercel.app/de</a> ·
  <a href="https://design-codex-rho.vercel.app/llms.txt">llms.txt</a>
</p>

---

## Warum Design Codex?

KI-Coding-Agenten schreiben mühelos React, Tailwind und HTML – doch ohne strenge ästhetische Leitplanken konvergieren Ergebnisse zu generischen Lila-Verläufen, unruhigen Schatten und inkonsistenten Abständen.

Design Codex löst dieses Problem mit einer Dual-Surface-Architektur:

- **Für Menschen (`/`, `/styles/[slug]`, `/<locale>/...`)**: Prüfen Sie echte, responsive Live-Demos in isolierten `iframe`-Ansichten (`Desktop`, `768px Tablet`, `390px Mobil`), erkunden Sie Farbpaletten, wechseln Sie zwischen 8 Sprachen und kopieren Sie mit einem Klick ein KI-Prompt-Paket (auf Englisch oder mit lokalisiertem Aufgaben-Wrapper).
- **Für KI-Agenten (`/llms.txt`, `/specs/[slug]`, `/specs/[slug]/tokens.css`)**: Rufen Sie saubere Markdown-Spezifikationen ohne HTML sowie rohe CSS Custom Properties unter stabilen, präfixfreien URLs ab.

---

## Enthaltene Benchmark-Standards

### Ganzseitige Design-Standards

| Slug | Name | Kategorie | Modus |
| :--- | :--- | :--- | :--- |
| `liquid-glass` | Räumliches Liquid Glass | `product-app` | `light` |
| `bento-spotlight` | Spotlight-Bento-Showcase | `product-app` | `dark` |
| `retro-desktop-os` | Retro-Desktop-OS-Startseite | `creative-showcase` | `light` |
| `spatial-canvas` | Unendliches Spatial-Canvas | `creative-showcase` | `light` |
| `prism-kinetic` | Chromatischer Kinetik-Showcase | `creative-showcase` | `dark` |
| `hardware-minimal` | Flaggschiff-Hardware-Narrativ | `hardware` | `light` |
| `editorial-atelier` | Editorial-Marken-Flaggschiff | `brand-editorial` | `light` |
| `ai-canvas-product` | Moderne KI- & Produktseite | `product-app` | `light` |
| `obsidian-flagship` | Noir-Luxus-Flaggschiff | `brand-editorial` | `dark` |
| `neo-brutalist` | Schweizer Neo-Brutalismus Pop | `creative-showcase` | `light` |
| `corporate-trust` | Modernes Enterprise-Vertrauen | `enterprise` | `light` |
| `dark-precision-saas` | Präzises Dark-Developer-SaaS | `developer-saas` | `dark` |

### Häufig genutzte UI-Komponenten-Kits

| Slug | Name | Kategorie | Modus |
| :--- | :--- | :--- | :--- |
| `spotlight-cards` | 3D-Glare- & Spotlight-Karten | `interactive` | `dark` |
| `magnetic-dock` | Magnetisches Dock & Radialmenüs | `interactive` | `dark` |
| `kinetic-typography` | Kinetischer Text & Split-Flap-Kit | `interactive` | `dark` |
| `command-beam` | ⌘K-Befehlspalette & Signal-Beams | `interactive` | `dark` |
| `progress-bars` | Fortschrittsbalken & Messanzeigen | `progress` | `light` |
| `loading-orbitals` | Lade-Orbitale & Spinner | `loading` | `dark` |
| `step-indicators` | Schrittanzeigen & Pipelines | `progress` | `dark` |
| `skeleton-shimmer` | Skeleton-Shimmer-Kit | `loading` | `light` |
| `toast-notifications` | Toast- & Feedback-Kit | `feedback` | `light` |
| `tactile-controls` | Taktile Mikro-Controls | `feedback` | `light` |

---

## Internationalisierung (i18n)

Design Codex nutzt **Englisch (`en`) als Standardsprache** und unterstützt 8 Sprachen über eine zentrale Registrierung in [src/i18n/locales.json](../src/i18n/locales.json):

- **Sauberes SEO-Routing**: Englisch bleibt ohne Präfix (`/`, `/styles/[slug]`, `/contributing`), während weitere Sprachen über `src/proxy.ts` und statisches Pre-Rendering unter `/<locale>/...` (`/zh-CN`, `/zh-TW`, `/ja`, `/ko`, `/es`, `/fr`, `/de`) bereitgestellt werden – inklusive `hreflang`, Cookie-Speicherung und rückwärtskompatibler `?lang=`-Weiterleitung.
- **Sprachbasiertes Bundle-Splitting**: Alle UI-Texte und lokalisierten KI-Prompt-Wrapper jeder Sprache liegen in eigenen Dateien unter `src/i18n/messages/<locale>.json` und werden dynamisch auf dem Server geladen; der Browser erhält nur die aktive Sprache.
- **Progressive Inhaltsübersetzung**: Stil-Metadaten (`content/styles/*/meta.json`) und Live-Demos (`src/demos/*/copy.ts`) erfordern nur `en`; weitere Sprachen sind optional und fallen über `pickLocalized()` sauber zurück.
- **Automatisierte Konsistenzprüfung**: `npm run validate:i18n` prüft Schlüssel- und Platzhalter-Parität, die Anzahl der `## `-Abschnitte, die Abdeckung aller Stil-Slugs sowie relative Links in allen README-Dateien. Mit `npm run i18n:sync-nav` wird die Sprachleiste in jeder README aktualisiert.

Die Schritt-für-Schritt-Anleitung zum Hinzufügen einer neuen Sprache finden Sie in [CONTRIBUTING.md](../CONTRIBUTING.md).

---

## Projektstruktur

```text
design-codex/
├── content/styles/<slug>/       # Framework-unabhängige Standards (meta.json, DESIGN.md, tokens.css, snippet.html)
├── docs/README.<locale>.md      # Übersetzte README-Dateien, synchronisiert mit README.md
├── src/i18n/                    # Sprachregister (locales.json), Config/Helper, Lazy-Loader & messages/*.json
├── src/demos/<slug>/            # Interaktive Live-Demos (Page.tsx + copy.ts), die tokens.css nutzen
├── src/lib/                     # Content-Loader, Site-Config, Typen sowie Prompt- & llms.txt-Builder
├── src/components/              # Galerie, Workbench, LanguageSwitcher, LocalizedLink & Markdown-Viewer
├── src/proxy.ts                 # Next.js-16-Proxy für Locale-Routing, ?lang= & Cookie-Verarbeitung
├── src/app/[locale]/            # Statisch vorgerenderte lokalisierte Seiten (Galerie, Workbench, Mitwirken)
├── src/app/preview/[slug]/      # Isolierte iframe-Vorschauroute ohne Chrome
├── src/app/llms.txt/            # KI-Discovery-Index
├── src/app/specs/[slug]/        # Reines Markdown & rohe tokens.css-Endpunkte
└── scripts/                     # CI-Validatoren für Standards, i18n-Wörterbücher & README-Synchronisation
```

---

## Schnellstart

```bash
npm install
npm run dev
```

Öffnen Sie `http://localhost:3000`.

### Validierung & Build

```bash
npm run validate        # Führt Stil- und i18n/README-Validierung aus
npm run validate:styles # Prüft content/styles/* und src/demos/registry.ts
npm run validate:i18n   # Prüft locales.json, messages/*.json & alle READMEs
npm run i18n:sync-nav   # Erzeugt die Sprach-Navigationsleiste in allen READMEs neu
npm run lint            # Führt ESLint aus
npm run build           # Erstellt den Next.js-Produktionsbuild
```

---

## Deployment (Vercel / Cloudflare Pages / VPS)

Design Codex ist vollständig dateisystembasiert und benötigt keine Datenbank:

1. Kopieren Sie [.env.example](../.env.example) nach `.env.local` und setzen Sie `NEXT_PUBLIC_SITE_URL` auf Ihre eigene Domain (z. B. `https://designcodex.dev`) sowie `NEXT_PUBLIC_GITHUB_URL` auf Ihr Repository.
2. Pushen Sie zu GitHub, verbinden Sie das Repository mit **Vercel** oder **Cloudflare Pages** und richten Sie Ihre Domain im DNS ein.
3. Dank standardmäßigem Next.js App Router und statischen Dateizugriffen lässt sich das Projekt auch jederzeit auf einem beliebigen Node.js-VPS (`npm run build && npm start`) hinter Nginx/Caddy selbst hosten.

---

## Mitwirken & Lizenz

Wir freuen uns über kuratierte Pull Requests aus der Community – sowohl für neue Designstandards als auch für weitere Sprachübersetzungen! Bitte lesen Sie vorab [CONTRIBUTING.md](../CONTRIBUTING.md).

Lizenziert unter der [MIT License](../LICENSE).
