import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const LOCALES_PATH = path.join(ROOT, "src", "i18n", "locales.json");
const CONFIG_PATH = path.join(ROOT, "src", "i18n", "config.ts");
const DICTIONARIES_PATH = path.join(ROOT, "src", "i18n", "dictionaries.ts");
const MESSAGES_DIR = path.join(ROOT, "src", "i18n", "messages");
const STYLES_DIR = path.join(ROOT, "content", "styles");

const NAV_START = "<!-- i18n-nav:start -->";
const NAV_END = "<!-- i18n-nav:end -->";
const SYNC_NAV = process.argv.includes("--sync-nav");

function fail(errors) {
  console.error("\nDesign Codex i18n validation failed:\n");
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  console.error("");
  process.exit(1);
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function extractPlaceholders(text) {
  const matches = text.match(/\{[a-zA-Z0-9_]+\}/g) || [];
  return [...new Set(matches)].sort();
}

function compareTrees(base, target, localeCode, keyPath, errors) {
  if (typeof base === "string") {
    if (typeof target !== "string") {
      errors.push(`[${localeCode}] "${keyPath}" must be a string`);
      return;
    }
    if (!target.trim()) {
      errors.push(`[${localeCode}] "${keyPath}" must not be empty`);
      return;
    }
    const expectedVars = extractPlaceholders(base);
    const actualVars = extractPlaceholders(target);
    if (expectedVars.join(",") !== actualVars.join(",")) {
      errors.push(
        `[${localeCode}] "${keyPath}" placeholders mismatch: expected [${expectedVars.join(", ")}], got [${actualVars.join(", ")}]`
      );
    }
    return;
  }

  if (Array.isArray(base)) {
    if (!Array.isArray(target)) {
      errors.push(`[${localeCode}] "${keyPath}" must be an array`);
      return;
    }
    if (target.length !== base.length) {
      errors.push(
        `[${localeCode}] "${keyPath}" array length mismatch: expected ${base.length}, got ${target.length}`
      );
      return;
    }
    for (let i = 0; i < base.length; i += 1) {
      compareTrees(base[i], target[i], localeCode, `${keyPath}[${i}]`, errors);
    }
    return;
  }

  if (base && typeof base === "object") {
    if (!target || typeof target !== "object" || Array.isArray(target)) {
      errors.push(`[${localeCode}] "${keyPath}" must be an object`);
      return;
    }
    const baseKeys = Object.keys(base);
    const targetKeys = Object.keys(target);

    for (const key of baseKeys) {
      const nextPath = keyPath ? `${keyPath}.${key}` : key;
      if (!Object.prototype.hasOwnProperty.call(target, key)) {
        errors.push(`[${localeCode}] Missing translation key "${nextPath}"`);
      } else {
        compareTrees(base[key], target[key], localeCode, nextPath, errors);
      }
    }

    for (const key of targetKeys) {
      if (!Object.prototype.hasOwnProperty.call(base, key)) {
        const nextPath = keyPath ? `${keyPath}.${key}` : key;
        errors.push(`[${localeCode}] Unexpected extra translation key "${nextPath}"`);
      }
    }
  }
}

function buildNavBlock(targetLocale, locales) {
  const targetDir = path.dirname(path.join(ROOT, targetLocale.readmeFile));
  const links = locales.map((item) => {
    if (item.code === targetLocale.code) {
      return `  <strong>${item.nativeName}</strong>`;
    }
    const absTarget = path.join(ROOT, item.readmeFile);
    let rel = path.relative(targetDir, absTarget).split(path.sep).join("/");
    if (!rel.startsWith(".")) rel = `./${rel}`;
    return `  <a href="${rel}">${item.nativeName}</a>`;
  });
  return [
    NAV_START,
    '<p align="center">',
    links.join(" ·\n"),
    "</p>",
    NAV_END,
  ].join("\n");
}

function stripFencedCodeBlocks(markdown) {
  const lines = markdown.split(/\r?\n/);
  const output = [];
  let inFence = false;
  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      inFence = !inFence;
      continue;
    }
    if (!inFence) output.push(line);
  }
  return output.join("\n");
}

function countLevelTwoHeadings(markdown) {
  return stripFencedCodeBlocks(markdown)
    .split("\n")
    .filter((line) => /^##\s+/.test(line)).length;
}

function collectRelativeLinks(markdown) {
  const cleaned = stripFencedCodeBlocks(markdown);
  const targets = [];
  const mdLinkRegex = /\[[^\]]*\]\(([^)]+)\)/g;
  const hrefRegex = /href="([^"]+)"/g;

  for (const regex of [mdLinkRegex, hrefRegex]) {
    let match;
    while ((match = regex.exec(cleaned)) !== null) {
      const raw = match[1].trim().split(/\s+/)[0];
      if (raw.startsWith("./") || raw.startsWith("../")) {
        const withoutHash = raw.split("#")[0].split("?")[0];
        if (withoutHash) targets.push(withoutHash);
      }
    }
  }
  return targets;
}

const errors = [];

if (!fs.existsSync(LOCALES_PATH)) {
  fail([`Missing locale registry at ${LOCALES_PATH}`]);
}

const registry = JSON.parse(fs.readFileSync(LOCALES_PATH, "utf8"));
const { defaultLocale, locales } = registry;

if (!Array.isArray(locales) || locales.length === 0) {
  fail(["src/i18n/locales.json must contain a non-empty locales array"]);
}

const codeSet = new Set();
for (const item of locales) {
  if (!item.code || typeof item.code !== "string") {
    errors.push("Every locale entry in locales.json must define a string code");
    continue;
  }
  if (codeSet.has(item.code)) {
    errors.push(`Duplicate locale code in locales.json: "${item.code}"`);
  }
  codeSet.add(item.code);

  if (!["ltr", "rtl"].includes(item.dir)) {
    errors.push(`[${item.code}] dir must be "ltr" or "rtl"`);
  }
  for (const field of ["htmlLang", "ogLocale", "nativeName", "englishName", "shortLabel", "readmeFile"]) {
    if (!item[field] || typeof item[field] !== "string") {
      errors.push(`[${item.code}] Missing required string field "${field}" in locales.json`);
    }
  }
}

if (!codeSet.has(defaultLocale)) {
  errors.push(`defaultLocale "${defaultLocale}" is not listed in locales.json`);
}

for (const item of locales) {
  if (item.fallback) {
    if (!codeSet.has(item.fallback)) {
      errors.push(`[${item.code}] fallback "${item.fallback}" is not a registered locale`);
    } else {
      const visited = new Set([item.code]);
      let cursor = item.fallback;
      while (cursor) {
        if (visited.has(cursor)) {
          errors.push(`[${item.code}] Circular fallback detected via "${cursor}"`);
          break;
        }
        visited.add(cursor);
        cursor = locales.find((entry) => entry.code === cursor)?.fallback;
      }
    }
  }
}

// Check config.ts & dictionaries.ts registration
const configSource = fs.existsSync(CONFIG_PATH)
  ? fs.readFileSync(CONFIG_PATH, "utf8")
  : "";
const dictionariesSource = fs.existsSync(DICTIONARIES_PATH)
  ? fs.readFileSync(DICTIONARIES_PATH, "utf8")
  : "";

for (const item of locales) {
  const quoted = escapeRegExp(item.code);
  const inConfig = new RegExp(`["']${quoted}["']`).test(configSource);
  if (!inConfig) {
    errors.push(`[${item.code}] Locale code missing from Locale union in src/i18n/config.ts`);
  }
  const inDictionaries = new RegExp(
    `(?:^|\\s)(?:["']${quoted}["']|${quoted})\\s*:`,
    "m"
  ).test(dictionariesSource);
  if (!inDictionaries) {
    errors.push(`[${item.code}] Loader missing from src/i18n/dictionaries.ts`);
  }
}

// Validate JSON dictionaries against defaultLocale
const baseMessagePath = path.join(MESSAGES_DIR, `${defaultLocale}.json`);
if (!fs.existsSync(baseMessagePath)) {
  fail([`Missing base dictionary ${baseMessagePath}`]);
}

const baseMessages = JSON.parse(fs.readFileSync(baseMessagePath, "utf8"));
let leafKeyCount = 0;
function countLeaves(node) {
  if (typeof node === "string") leafKeyCount += 1;
  else if (Array.isArray(node)) node.forEach(countLeaves);
  else if (node && typeof node === "object") Object.values(node).forEach(countLeaves);
}
countLeaves(baseMessages);

for (const item of locales) {
  const filePath = path.join(MESSAGES_DIR, `${item.code}.json`);
  if (!fs.existsSync(filePath)) {
    errors.push(`[${item.code}] Missing UI dictionary at src/i18n/messages/${item.code}.json`);
    continue;
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(filePath, "utf8"));
    compareTrees(baseMessages, parsed, item.code, "", errors);
  } catch (err) {
    errors.push(`[${item.code}] Invalid JSON in src/i18n/messages/${item.code}.json: ${err.message}`);
  }
}

// Collect style slugs to enforce README listing parity
const styleSlugs = fs.existsSync(STYLES_DIR)
  ? fs
      .readdirSync(STYLES_DIR, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort()
  : [];

const defaultLocaleEntry = locales.find((item) => item.code === defaultLocale);
const defaultReadmePath = path.join(ROOT, defaultLocaleEntry.readmeFile);
const defaultReadmeContent = fs.existsSync(defaultReadmePath)
  ? fs.readFileSync(defaultReadmePath, "utf8")
  : "";
const expectedHeadingCount = defaultReadmeContent
  ? countLevelTwoHeadings(defaultReadmeContent)
  : 0;

const navRegex = new RegExp(
  `${escapeRegExp(NAV_START)}[\\s\\S]*?${escapeRegExp(NAV_END)}`
);

for (const item of locales) {
  const readmeAbs = path.join(ROOT, item.readmeFile);
  if (!fs.existsSync(readmeAbs)) {
    errors.push(`[${item.code}] Missing README file at ${item.readmeFile}`);
    continue;
  }

  let content = fs.readFileSync(readmeAbs, "utf8");
  if (!content.trim()) {
    errors.push(`[${item.code}] README file ${item.readmeFile} is empty`);
    continue;
  }

  const expectedNav = buildNavBlock(item, locales);
  const match = content.match(navRegex);

  if (!match) {
    errors.push(
      `[${item.code}] ${item.readmeFile} is missing ${NAV_START} ... ${NAV_END} markers`
    );
  } else if (match[0] !== expectedNav) {
    if (SYNC_NAV) {
      content = content.replace(navRegex, expectedNav);
      fs.writeFileSync(readmeAbs, content, "utf8");
      console.log(`  ↻ Synced language bar in ${item.readmeFile}`);
    } else {
      errors.push(
        `[${item.code}] ${item.readmeFile} language bar is out of sync (run \`npm run i18n:sync-nav\`)`
      );
    }
  }

  for (const slug of styleSlugs) {
    if (!content.includes(slug)) {
      errors.push(
        `[${item.code}] ${item.readmeFile} does not mention style slug "${slug}"`
      );
    }
  }

  const headingCount = countLevelTwoHeadings(content);
  if (expectedHeadingCount > 0 && headingCount !== expectedHeadingCount) {
    errors.push(
      `[${item.code}] ${item.readmeFile} has ${headingCount} "##" sections, expected ${expectedHeadingCount} (matching ${defaultLocaleEntry.readmeFile})`
    );
  }

  const readmeDir = path.dirname(readmeAbs);
  for (const relLink of collectRelativeLinks(content)) {
    const resolved = path.resolve(readmeDir, relLink);
    if (!fs.existsSync(resolved)) {
      errors.push(
        `[${item.code}] ${item.readmeFile} contains broken relative link "${relLink}"`
      );
    }
  }
}

if (errors.length > 0) {
  fail(errors);
}

console.log(
  `Design Codex i18n validation passed: ${locales.length} locales (${leafKeyCount} strings/locale), all dictionaries & READMEs in sync.`
);
