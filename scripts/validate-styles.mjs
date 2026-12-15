import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const STYLES_DIR = path.join(ROOT, "content", "styles");
const REGISTRY_PATH = path.join(ROOT, "src", "demos", "registry.ts");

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
        if (!meta[field]?.en || !meta[field]?.zh) {
          errors.push(`[${slug}] meta.json "${field}" must include both "en" and "zh"`);
        }
      }
      if (!["hardware", "enterprise", "developer-saas"].includes(meta.category)) {
        errors.push(`[${slug}] meta.json invalid "category": ${meta.category}`);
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
      if (!Array.isArray(meta.bestFor?.en) || !Array.isArray(meta.bestFor?.zh)) {
        errors.push(`[${slug}] meta.json "bestFor" must include "en" and "zh" arrays`);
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
