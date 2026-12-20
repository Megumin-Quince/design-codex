import {
  DEFAULT_LOCALE,
  formatMessage,
  pickLocalized,
  type Locale,
} from "@/i18n/config";
import type { PromptTemplate } from "@/i18n/dictionaries";
import type { StyleRecord } from "./types";

export interface BuildAiPromptOptions {
  locale?: Locale;
  template?: PromptTemplate;
  siteUrl?: string;
}

export function buildAiPrompt(
  style: StyleRecord,
  options: BuildAiPromptOptions = {}
): string {
  const {
    locale = DEFAULT_LOCALE,
    template,
    siteUrl = "https://designcodex.dev",
  } = options;
  const { meta, designMd, tokensCss, snippetHtml } = style;
  const cleanSiteUrl = siteUrl.replace(/\/+$/, "");
  const canonicalSpecUrl = `${cleanSiteUrl}/specs/${meta.slug}`;

  if (locale !== DEFAULT_LOCALE && template) {
    const localizedName = pickLocalized(meta.name, locale);
    const vars = {
      name: localizedName,
      englishName: meta.name.en,
      slug: meta.slug,
      category: meta.category,
      colorScheme: meta.colorScheme,
      version: meta.version,
      url: canonicalSpecUrl,
    };

    const rulesBlock = template.rules
      .map((rule, index) => `${index + 1}. ${formatMessage(rule, vars)}`)
      .join("\n");

    return `# ${formatMessage(template.title, vars)}

> ${formatMessage(template.source, vars)}
> ${formatMessage(template.metaLine, vars)}

## ${template.instructionsHeading}

${formatMessage(template.instructionsIntro, vars)}

${rulesBlock}

---

## ${template.sectionSpec}

${designMd}

---

## ${template.sectionTokens}

\`\`\`css
${tokensCss}
\`\`\`

---

## ${template.sectionSnippet}

\`\`\`html
${snippetHtml}
\`\`\`

---

## ${template.requirementsHeading}

> ${template.requirementsHint1}
> ${template.requirementsHint2}
`;
  }

  return `# Design Standard Specification: ${meta.name.en} (\`${meta.slug}\`)

> Source: Design Codex (${canonicalSpecUrl})
> Category: \`${meta.category}\` | Color Scheme: \`${meta.colorScheme}\` | Version: \`${meta.version}\`

## Instructions for the AI Coding Agent

Build the requested web page or application while strictly adhering to the design system specification below:

1. **Follow the Design Grammar**: Obey every typography, spacing, layout rhythm, component anatomy, and anti-pattern rule in \`DESIGN.md\`. Do not fall back to generic template aesthetics.
2. **Use the Exact Tokens**: Import or map the CSS custom properties from \`tokens.css\` directly as your styling foundation.
3. **Adapt Content Cleanly**: Replace any fictional example brand names with the user's actual product/domain copy while keeping the structural proportions and restraint intact.
4. **Accessibility & Responsiveness**: Ensure WCAG AA contrast (\`>= 4.5:1\` for body text), keyboard focus visibility, \`prefers-reduced-motion\` safety, vector SVG icons (no structural emojis), and clean collapse across desktop, 768px tablet, and 390px mobile viewports.

---

## 1. Design Specification (DESIGN.md)

${designMd}

---

## 2. Design Tokens (tokens.css)

\`\`\`css
${tokensCss}
\`\`\`

---

## 3. Baseline Reference Snippet (snippet.html)

\`\`\`html
${snippetHtml}
\`\`\`
`;
}

export function buildLlmsTxt(styles: StyleRecord[], siteUrl: string): string {
  const cleanUrl = siteUrl.replace(/\/+$/, "");
  const pageStyles = styles.filter((s) => s.meta.kind !== "component");
  const componentKits = styles.filter((s) => s.meta.kind === "component");
  const formatEntry = (s: StyleRecord) =>
    `- [${s.meta.name.en}](${cleanUrl}/specs/${s.meta.slug}): (${s.meta.category}, ${s.meta.colorScheme}) ${s.meta.tagline.en} — Tokens: ${cleanUrl}/specs/${s.meta.slug}/tokens.css | Live Demo: ${cleanUrl}/preview/${s.meta.slug}`;

  const lines = [
    "# Design Codex",
    "",
    "> Open-source library of curated, machine-readable web design standards and high-frequency UI component kits. Each standard pairs a live interactive human demo with a strict DESIGN.md specification, CSS custom property tokens, and a baseline HTML snippet.",
    "",
    "## How AI Agents Should Use This Site",
    "",
    "- Choose the full-page standard or component kit below that best matches the user's product category, interaction need, and color scheme.",
    "- Fetch the plain-text Markdown specification bundle at `/specs/<slug>` (or raw CSS variables at `/specs/<slug>/tokens.css`).",
    "- Follow the `Strict Anti-Patterns` section and `tokens.css` variables verbatim to avoid generic AI styling drift.",
    "",
    "## Full-Page Design Standards",
    "",
    ...pageStyles.map(formatEntry),
    "",
    "## High-Frequency UI Component Kits",
    "",
    ...componentKits.map(formatEntry),
    "",
    "## Human Gallery & Documentation",
    "",
    `- [Full-Page Styles Gallery](${cleanUrl}/): Browse full-page design standards with viewport switching.`,
    `- [UI Components Gallery](${cleanUrl}/#components): Browse high-frequency loading, progress, and feedback component kits.`,
    `- [Contributing Guide](${cleanUrl}/contributing): Schema and curation guidelines for adding new standards or component kits.`,
  ];

  return `${lines.join("\n")}\n`;
}
