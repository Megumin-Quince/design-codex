<h1 align="center">Design Codex</h1>

<p align="center">
  <strong>Biblioteca open-source de referencias web interactivas en vivo para personas y paquetes <code>DESIGN.md</code> + tokens CSS legibles por máquinas para agentes de código con IA.</strong>
</p>

<!-- i18n-nav:start -->
<p align="center">
  <a href="../README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="./README.zh-TW.md">繁體中文</a> ·
  <a href="./README.ja.md">日本語</a> ·
  <a href="./README.ko.md">한국어</a> ·
  <strong>Español</strong> ·
  <a href="./README.fr.md">Français</a> ·
  <a href="./README.de.md">Deutsch</a>
</p>
<!-- i18n-nav:end -->

<p align="center">
  <strong>Demo en vivo:</strong> <a href="https://design-codex-rho.vercel.app/es">https://design-codex-rho.vercel.app/es</a> ·
  <a href="https://design-codex-rho.vercel.app/llms.txt">llms.txt</a>
</p>

---

## ¿Por qué Design Codex?

Los agentes de programación con IA escriben React, Tailwind y HTML sin esfuerzo, pero sin límites estéticos claros sus resultados acaban convergiendo en degradados morados genéricos, sombras ruidosas y espaciados inconsistentes.

Design Codex resuelve esto con una arquitectura de doble superficie:

- **Para personas (`/`, `/styles/[slug]`, `/<locale>/...`)**: Inspecciona demos interactivas y adaptables en `iframe` aislados (`Escritorio`, `Tableta 768px`, `Móvil 390px`), explora paletas visuales, cambia entre 8 idiomas y copia un paquete de prompt para IA (en inglés o con envoltorio localizado) en un solo clic.
- **Para agentes de IA (`/llms.txt`, `/specs/[slug]`, `/specs/[slug]/tokens.css`)**: Obtén especificaciones Markdown limpias sin HTML y propiedades CSS personalizadas en URL estables sin prefijo de idioma.

---

## Estándares de referencia incluidos

### Estándares de página completa

| Slug | Nombre | Categoría | Modo |
| :--- | :--- | :--- | :--- |
| `liquid-glass` | Cristal líquido espacial | `product-app` | `light` |
| `bento-spotlight` | Showcase Bento con foco | `product-app` | `dark` |
| `retro-desktop-os` | Portada de escritorio OS retro | `creative-showcase` | `light` |
| `spatial-canvas` | Lienzo espacial infinito | `creative-showcase` | `light` |
| `prism-kinetic` | Showcase cinético cromático | `creative-showcase` | `dark` |
| `hardware-minimal` | Narrativa minimalista de hardware | `hardware` | `light` |
| `editorial-atelier` | Sitio oficial editorial de marca | `brand-editorial` | `light` |
| `ai-canvas-product` | Página de producto y espacio IA | `product-app` | `light` |
| `obsidian-flagship` | Sitio insignia noir de lujo | `brand-editorial` | `dark` |
| `neo-brutalist` | Pop neobrutalista suizo | `creative-showcase` | `light` |
| `corporate-trust` | Confianza empresarial moderna | `enterprise` | `light` |
| `dark-precision-saas` | SaaS oscuro de precisión para devs | `developer-saas` | `dark` |

### Kits de componentes UI frecuentes

| Slug | Nombre | Categoría | Modo |
| :--- | :--- | :--- | :--- |
| `spotlight-cards` | Tarjetas 3D con brillo y foco | `interactive` | `dark` |
| `magnetic-dock` | Dock magnético y menús radiales | `interactive` | `dark` |
| `kinetic-typography` | Kit de texto cinético y split-flap | `interactive` | `dark` |
| `command-beam` | Paleta de comandos ⌘K y haces de señal | `interactive` | `dark` |
| `progress-bars` | Barras de progreso y medidores | `progress` | `light` |
| `loading-orbitals` | Orbitales y spinners de carga | `loading` | `dark` |
| `step-indicators` | Indicadores de pasos y pipelines | `progress` | `dark` |
| `skeleton-shimmer` | Kit Skeleton Shimmer | `loading` | `light` |
| `toast-notifications` | Kit de Toast y Feedback | `feedback` | `light` |
| `tactile-controls` | Controles Táctiles UI | `feedback` | `light` |

---

## Internacionalización (i18n)

Design Codex utiliza **inglés (`en`) por defecto** e incluye localización integrada en 8 idiomas, gestionada desde un único registro en [src/i18n/locales.json](../src/i18n/locales.json):

- **Rutas limpias para SEO**: El inglés permanece sin prefijo (`/`, `/styles/[slug]`, `/contributing`), mientras que los demás idiomas se prerrenderizan estáticamente bajo `/<locale>/...` (`/zh-CN`, `/zh-TW`, `/ja`, `/ko`, `/es`, `/fr`, `/de`) mediante `src/proxy.ts`, con enlaces `hreflang`, persistencia por cookie y redirecciones compatibles para `?lang=`.
- **División por idioma**: Los textos de la interfaz y el envoltorio de prompt IA de cada idioma viven en su propio archivo `src/i18n/messages/<locale>.json` y se cargan dinámicamente en el servidor; el navegador solo descarga el idioma activo.
- **Traducción progresiva del contenido**: Los metadatos de estilo (`content/styles/*/meta.json`) y las demos (`src/demos/*/copy.ts`) solo requieren `en`; los idiomas adicionales son opcionales y recurren automáticamente al respaldo con `pickLocalized()`.
- **Validación automática**: `npm run validate:i18n` comprueba la paridad de claves y marcadores de posición, el número de secciones `## `, la presencia de todos los slugs de estilo y los enlaces relativos en todos los README. Ejecuta `npm run i18n:sync-nav` para regenerar la barra de idiomas en cada README.

Consulta [CONTRIBUTING.md](../CONTRIBUTING.md) para ver la guía paso a paso para añadir un nuevo idioma.

---

## Estructura del proyecto

```text
design-codex/
├── content/styles/<slug>/       # Estándares independientes de framework (meta.json, DESIGN.md, tokens.css, snippet.html)
├── docs/README.<locale>.md      # Documentos README traducidos y sincronizados con el README.md raíz
├── src/i18n/                    # Registro de idiomas (locales.json), configuración, cargador y messages/*.json
├── src/demos/<slug>/            # Demos interactivas en vivo (Page.tsx + copy.ts) que consumen tokens.css
├── src/lib/                     # Cargador de contenido, configuración, tipos y generadores de prompt / llms.txt
├── src/components/              # Galería, workbench, LanguageSwitcher, LocalizedLink y visor Markdown
├── src/proxy.ts                 # Proxy de Next.js 16 para enrutamiento de idiomas, ?lang= y cookies
├── src/app/[locale]/            # Rutas localizadas prerrenderizadas (galería, workbench y contribución)
├── src/app/preview/[slug]/      # Ruta de vista previa aislada en iframe
├── src/app/llms.txt/            # Índice de descubrimiento para IA
├── src/app/specs/[slug]/        # Endpoints de Markdown plano y tokens.css sin procesar
└── scripts/                     # Validadores CI para estándares, diccionarios i18n y sincronización de README
```

---

## Inicio rápido

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

### Validación y compilación

```bash
npm run validate        # Ejecuta validaciones de estilos e i18n/README
npm run validate:styles # Valida content/styles/* y src/demos/registry.ts
npm run validate:i18n   # Valida locales.json, messages/*.json y todos los README
npm run i18n:sync-nav   # Regenera la barra de enlaces de idioma en todos los README
npm run lint            # Ejecuta ESLint
npm run build           # Compila el paquete de producción de Next.js
```

---

## Despliegue (Vercel / Cloudflare Pages / VPS)

Design Codex funciona con el sistema de archivos y no requiere base de datos:

1. Copia [.env.example](../.env.example) a `.env.local` y define `NEXT_PUBLIC_SITE_URL` con tu dominio personalizado (por ejemplo, `https://designcodex.dev`) y `NEXT_PUBLIC_GITHUB_URL` con la URL de tu repositorio.
2. Sube los cambios a GitHub y conecta el repositorio a **Vercel** o **Cloudflare Pages**, luego configura tu dominio en el DNS de la plataforma.
3. Al usar Next.js App Router estándar y lectura estática de archivos, también puedes alojarlo en cualquier VPS con Node.js (`npm run build && npm start`) detrás de Nginx/Caddy.

---

## Contribuir y licencia

¡Agradecemos pull requests curados de la comunidad, incluyendo nuevos estándares de diseño y traducciones! Lee [CONTRIBUTING.md](../CONTRIBUTING.md) antes de enviar un PR.

Publicado bajo la [Licencia MIT](../LICENSE).
