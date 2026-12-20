<h1 align="center">Design Codex</h1>

<p align="center">
  <strong>Bibliothèque open source de démos web interactives en direct pour les humains et de spécifications <code>DESIGN.md</code> + tokens CSS lisibles par machine pour les agents de code IA.</strong>
</p>

<!-- i18n-nav:start -->
<p align="center">
  <a href="../README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="./README.zh-TW.md">繁體中文</a> ·
  <a href="./README.ja.md">日本語</a> ·
  <a href="./README.ko.md">한국어</a> ·
  <a href="./README.es.md">Español</a> ·
  <strong>Français</strong> ·
  <a href="./README.de.md">Deutsch</a>
</p>
<!-- i18n-nav:end -->

<p align="center">
  <strong>Démo en ligne :</strong> <a href="https://design-codex-rho.vercel.app/fr">https://design-codex-rho.vercel.app/fr</a> ·
  <a href="https://design-codex-rho.vercel.app/llms.txt">llms.txt</a>
</p>

---

## Pourquoi Design Codex ?

Les agents de code IA écrivent facilement du React, du Tailwind et du HTML — mais sans garde-fous esthétiques stricts, leurs résultats convergent vers des dégradés violets génériques, des ombres chargées et des espacements incohérents.

Design Codex répond à ce problème avec une architecture à double surface :

- **Pour les humains (`/`, `/styles/[slug]`, `/<locale>/...`)** : Inspectez de vraies démos interactives et responsives dans des `iframe` isolés (`Bureau`, `Tablette 768px`, `Mobile 390px`), parcourez les palettes, basculez entre 8 langues et copiez un pack de prompt IA (en anglais ou avec enveloppe localisée) en un clic.
- **Pour les agents IA (`/llms.txt`, `/specs/[slug]`, `/specs/[slug]/tokens.css`)** : Récupérez directement des spécifications Markdown sans HTML et des variables CSS brutes sur des URL stables sans préfixe de langue.

---

## Standards de référence inclus

### Standards de page complète

| Slug | Nom | Catégorie | Mode |
| :--- | :--- | :--- | :--- |
| `liquid-glass` | Verre liquide spatial | `product-app` | `light` |
| `bento-spotlight` | Vitrine Bento spotlight | `product-app` | `dark` |
| `retro-desktop-os` | Accueil bureau OS rétro | `creative-showcase` | `light` |
| `spatial-canvas` | Canevas spatial infini | `creative-showcase` | `light` |
| `prism-kinetic` | Vitrine cinétique chromatique | `creative-showcase` | `dark` |
| `hardware-minimal` | Narration matérielle minimaliste | `hardware` | `light` |
| `editorial-atelier` | Site officiel éditorial de marque | `brand-editorial` | `light` |
| `ai-canvas-product` | Page produit et espace IA | `product-app` | `light` |
| `obsidian-flagship` | Site phare luxe noir et or | `brand-editorial` | `dark` |
| `neo-brutalist` | Pop néo-brutaliste suisse | `creative-showcase` | `light` |
| `corporate-trust` | Confiance entreprise moderne | `enterprise` | `light` |
| `dark-precision-saas` | SaaS développeur sombre de précision | `developer-saas` | `dark` |

### Kits de composants UI fréquents

| Slug | Nom | Catégorie | Mode |
| :--- | :--- | :--- | :--- |
| `spotlight-cards` | Cartes 3D reflet & spotlight | `interactive` | `dark` |
| `magnetic-dock` | Dock magnétique & menus radiaux | `interactive` | `dark` |
| `kinetic-typography` | Kit texte cinétique & split-flap | `interactive` | `dark` |
| `command-beam` | Palette de commandes ⌘K & faisceaux | `interactive` | `dark` |
| `progress-bars` | Barres de progression et jauges | `progress` | `light` |
| `loading-orbitals` | Orbitales et indicateurs de charge | `loading` | `dark` |
| `step-indicators` | Indicateurs d'étapes et pipelines | `progress` | `dark` |
| `skeleton-shimmer` | Kit Skeleton Shimmer | `loading` | `light` |
| `toast-notifications` | Kit Toast & Retours UI | `feedback` | `light` |
| `tactile-controls` | Micro-Contrôles Tactiles | `feedback` | `light` |

---

## Internationalisation (i18n)

Design Codex utilise **l'anglais (`en`) par défaut** et prend en charge 8 langues à partir d'un registre unique dans [src/i18n/locales.json](../src/i18n/locales.json) :

- **Routage SEO propre** : L'anglais reste sans préfixe (`/`, `/styles/[slug]`, `/contributing`), tandis que les autres langues sont pré-rendues statiquement sous `/<locale>/...` (`/zh-CN`, `/zh-TW`, `/ja`, `/ko`, `/es`, `/fr`, `/de`) via `src/proxy.ts`, avec balises `hreflang`, persistance par cookie et redirections rétrocompatibles `?lang=`.
- **Découpage par langue** : Chaque langue possède son propre fichier `src/i18n/messages/<locale>.json` (interface et enveloppe de prompt IA), chargé dynamiquement côté serveur ; seule la langue active est envoyée au navigateur.
- **Traduction progressive du contenu** : Les métadonnées des styles (`content/styles/*/meta.json`) et les démos (`src/demos/*/copy.ts`) n'exigent que `en` ; les autres langues sont facultatives et basculent proprement grâce à `pickLocalized()`.
- **Vérifications automatisées** : `npm run validate:i18n` vérifie la parité des clés et des variables `{...}`, le nombre de sections `## `, la présence de tous les slugs de styles et la validité des liens relatifs dans tous les README. Exécutez `npm run i18n:sync-nav` pour régénérer la barre de langues dans chaque README.

Consultez [CONTRIBUTING.md](../CONTRIBUTING.md) pour la procédure étape par étape d'ajout d'une nouvelle langue.

---

## Structure du projet

```text
design-codex/
├── content/styles/<slug>/       # Standards indépendants des frameworks (meta.json, DESIGN.md, tokens.css, snippet.html)
├── docs/README.<locale>.md      # Fichiers README traduits et synchronisés avec le README.md racine
├── src/i18n/                    # Registre (locales.json), config/helpers, chargeur différé et messages/*.json
├── src/demos/<slug>/            # Démos interactives en direct (Page.tsx + copy.ts) consommant tokens.css
├── src/lib/                     # Chargeur de contenu, configuration, types et générateurs prompt / llms.txt
├── src/components/              # Galerie, workbench, LanguageSwitcher, LocalizedLink et lecteur Markdown
├── src/proxy.ts                 # Proxy Next.js 16 pour le routage localisé, ?lang= et les cookies
├── src/app/[locale]/            # Routes localisées pré-rendues (galerie, workbench, contribution)
├── src/app/preview/[slug]/      # Route d'aperçu isolé en iframe
├── src/app/llms.txt/            # Index de découverte IA
├── src/app/specs/[slug]/        # Endpoints Markdown brut et tokens.css natif
└── scripts/                     # Scripts CI pour valider styles, dictionnaires i18n et synchronisation README
```

---

## Démarrage rapide

```bash
npm install
npm run dev
```

Ouvrez `http://localhost:3000`.

### Validation et build

```bash
npm run validate        # Exécute les validations styles et i18n/README
npm run validate:styles # Valide content/styles/* et src/demos/registry.ts
npm run validate:i18n   # Valide locales.json, messages/*.json et tous les README
npm run i18n:sync-nav   # Régénère la barre de navigation des langues dans les README
npm run lint            # Exécute ESLint
npm run build           # Compile le bundle Next.js de production
```

---

## Déploiement (Vercel / Cloudflare Pages / VPS)

Design Codex repose uniquement sur le système de fichiers, sans base de données :

1. Copiez [.env.example](../.env.example) vers `.env.local` et définissez `NEXT_PUBLIC_SITE_URL` avec votre domaine personnalisé (ex. `https://designcodex.dev`) ainsi que `NEXT_PUBLIC_GITHUB_URL`.
2. Poussez sur GitHub et connectez le dépôt à **Vercel** ou **Cloudflare Pages**, puis associez votre domaine dans les paramètres DNS.
3. Comme le projet utilise Next.js App Router standard et des fichiers statiques, vous pouvez aussi l'auto-héberger sur n'importe quel VPS Node.js (`npm run build && npm start`) derrière Nginx ou Caddy.

---

## Contribuer et licence

Les pull requests curatées de la communauté sont les bienvenues — nouveaux standards de design comme nouvelles traductions ! Lisez [CONTRIBUTING.md](../CONTRIBUTING.md) avant d'ouvrir une PR.

Distribué sous [Licence MIT](../LICENSE).
