import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const STYLES_DIR = path.join(ROOT, "content", "styles");
const REGISTRY_PATH = path.join(ROOT, "src", "demos", "registry.ts");
const LOCALES_PATH = path.join(ROOT, "src", "i18n", "locales.json");

const LOCALE_REGISTRY = JSON.parse(fs.readFileSync(LOCALES_PATH, "utf8"));
const DEFAULT_LOCALE = LOCALE_REGISTRY.defaultLocale;
const VALID_LOCALES = new Set(LOCALE_REGISTRY.locales.map((item) => item.code));

const REQUIRED_DESIGN_SECTIONS = [
  "Visual Philosophy",
  "Color",
  "Typography",
  "Layout",
  "Anti-Patterns",
];

function fail(errors) {
  console.error("\nDesign Codex validation failed:\n");
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  console.error("");
  process.exit(1);
}

const errors = [];

if (!fs.existsSync(STYLES_DIR)) {
  fail([`Missing content/styles directory at ${STYLES_DIR}`]);
}

if (!fs.existsSync(REGISTRY_PATH)) {
  fail([`Missing demo registry at ${REGISTRY_PATH}`]);
}

const registrySource = fs.readFileSync(REGISTRY_PATH, "utf8");
const styleFolders = fs
  .readdirSync(STYLES_DIR, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

if (styleFolders.length === 0) {
  fail(["No style folders found inside content/styles/"]);
}

const summaryRows = [];

for (const slug of styleFolders) {
  const dir = path.join(STYLES_DIR, slug);
  const metaFile = path.join(dir, "meta.json");
  const designFile = path.join(dir, "DESIGN.md");
  const tokensFile = path.join(dir, "tokens.css");
  const snippetFile = path.join(dir, "snippet.html");

  for (const [label, filePath] of [
    ["meta.json", metaFile],
    ["DESIGN.md", designFile],
    ["tokens.css", tokensFile],
    ["snippet.html", snippetFile],
  ]) {
    if (!fs.existsSync(filePath)) {
      errors.push(`[${slug}] Missing required file: ${label}`);
    }
  }

  if (fs.existsSync(metaFile)) {
    try {
      const meta = JSON.parse(fs.readFileSync(metaFile, "utf8"));
      if (meta.slug !== slug) {
        errors.push(`[${slug}] meta.json "slug" (${meta.slug}) must match folder name "${slug}"`);
      }
      if (!meta.version || typeof meta.version !== "string") {
        errors.push(`[${slug}] meta.json missing "version"`);
      }
      for (const field of ["name", "tagline", "description"]) {
        const value = meta[field];
        if (!value || typeof value !== "object" || Array.isArray(value)) {
          errors.push(`[${slug}] meta.json "${field}" must be a localized string map`);
          continue;
        }
        if (typeof value[DEFAULT_LOCALE] !== "string" || !value[DEFAULT_LOCALE].trim()) {
          errors.push(`[${slug}] meta.json "${field}.${DEFAULT_LOCALE}" is required and must be non-empty`);
        }
        for (const [loc, text] of Object.entries(value)) {
          if (!VALID_LOCALES.has(loc)) {
            errors.push(`[${slug}] meta.json "${field}" contains unregistered locale "${loc}"`);
          } else if (typeof text !== "string" || !text.trim()) {
            errors.push(`[${slug}] meta.json "${field}.${loc}" must be a non-empty string`);
          }
        }
      }
      const PAGE_CATEGORIES = [
        "hardware",
        "product-app",
        "brand-editorial",
        "creative-showcase",
        "enterprise",
        "developer-saas",
      ];
      const COMPONENT_CATEGORIES = ["interactive", "progress", "loading", "feedback"];
      if (!["page", "component"].includes(meta.kind)) {
        errors.push(`[${slug}] meta.json "kind" must be "page" or "component" (got ${meta.kind})`);
      } else if (meta.kind === "page" && !PAGE_CATEGORIES.includes(meta.category)) {
        errors.push(`[${slug}] meta.json invalid page "category": ${meta.category}`);
      } else if (
        meta.kind === "component" &&
        !COMPONENT_CATEGORIES.includes(meta.category)
      ) {
        errors.push(`[${slug}] meta.json invalid component "category": ${meta.category}`);
      }
      if (!["light", "dark"].includes(meta.colorScheme)) {
        errors.push(`[${slug}] meta.json "colorScheme" must be "light" or "dark"`);
      }
      if (!Array.isArray(meta.palette) || meta.palette.length < 3) {
        errors.push(`[${slug}] meta.json "palette" must contain at least 3 swatches`);
      }
      if (!Array.isArray(meta.tags) || meta.tags.length === 0) {
        errors.push(`[${slug}] meta.json "tags" must be a non-empty array`);
      }
      if (!meta.bestFor || typeof meta.bestFor !== "object" || Array.isArray(meta.bestFor)) {
        errors.push(`[${slug}] meta.json "bestFor" must be a localized string-array map`);
      } else {
        if (!Array.isArray(meta.bestFor[DEFAULT_LOCALE]) || meta.bestFor[DEFAULT_LOCALE].length === 0) {
          errors.push(`[${slug}] meta.json "bestFor.${DEFAULT_LOCALE}" must be a non-empty array`);
        }
        for (const [loc, list] of Object.entries(meta.bestFor)) {
          if (!VALID_LOCALES.has(loc)) {
            errors.push(`[${slug}] meta.json "bestFor" contains unregistered locale "${loc}"`);
          } else if (
            !Array.isArray(list) ||
            list.length === 0 ||
            list.some((item) => typeof item !== "string" || !item.trim())
          ) {
            errors.push(`[${slug}] meta.json "bestFor.${loc}" must be a non-empty array of strings`);
          }
        }
      }
      if (!meta.author?.name) {
        errors.push(`[${slug}] meta.json missing "author.name"`);
      }
    } catch (err) {
      errors.push(`[${slug}] Invalid JSON in meta.json: ${err.message}`);
    }
  }

  let tokenCount = 0;
  if (fs.existsSync(tokensFile)) {
    const css = fs.readFileSync(tokensFile, "utf8");
    if (!css.includes(":root")) {
      errors.push(`[${slug}] tokens.css must define variables inside :root`);
    }
    const matches = css.match(/--[a-zA-Z0-9-_]+\s*:/g) || [];
    tokenCount = matches.length;
    if (tokenCount < 8) {
      errors.push(`[${slug}] tokens.css must define at least 8 custom properties (found ${tokenCount})`);
    }
  }

  if (fs.existsSync(designFile)) {
    const md = fs.readFileSync(designFile, "utf8").trim();
    if (!md) {
      errors.push(`[${slug}] DESIGN.md is empty`);
    } else {
      for (const heading of REQUIRED_DESIGN_SECTIONS) {
        if (!md.toLowerCase().includes(heading.toLowerCase())) {
          errors.push(`[${slug}] DESIGN.md missing section mentioning "${heading}"`);
        }
      }
    }
  }

  if (fs.existsSync(snippetFile)) {
    const html = fs.readFileSync(snippetFile, "utf8").trim();
    if (!html) {
      errors.push(`[${slug}] snippet.html is empty`);
    }
  }

  if (!registrySource.includes(`"${slug}"`) && !registrySource.includes(`'${slug}'`)) {
    errors.push(`[${slug}] Slug is not registered in src/demos/registry.ts`);
  }

  summaryRows.push({ slug, tokenCount });
}

if (errors.length > 0) {
  fail(errors);
}

console.log("Design Codex style validation passed:");
for (const row of summaryRows) {
  console.log(`  ✓ ${row.slug} (${row.tokenCount} CSS tokens, DESIGN.md + snippet.html + demo registered)`);
}
