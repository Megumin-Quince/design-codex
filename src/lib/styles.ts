import fs from "node:fs";
import path from "node:path";
import { STYLE_SORT_ORDER } from "./site-config";
import type {
  ParsedToken,
  ParsedTokenGroup,
  StyleMeta,
  StyleRecord,
  TokenCategory,
} from "./types";

const STYLES_DIR = path.join(process.cwd(), "content", "styles");

function classifyToken(name: string, value: string): {
  category: TokenCategory;
  isColor: boolean;
} {
  const lower = name.toLowerCase();
  const valLower = value.toLowerCase();
  const isColor =
    lower.includes("color") ||
    valLower.startsWith("#") ||
    valLower.startsWith("rgb") ||
    valLower.startsWith("hsl") ||
    valLower.startsWith("oklch");

  if (lower.includes("color")) {
    return { category: "colors", isColor: true };
  }
  if (
    lower.includes("font") ||
    lower.includes("text-") ||
    lower.includes("tracking") ||
    lower.includes("leading")
  ) {
    return { category: "typography", isColor };
  }
  if (
    lower.includes("space") ||
    lower.includes("radius") ||
    lower.includes("container") ||
    lower.includes("gap")
  ) {
    return { category: "spacing", isColor };
  }
  if (
    lower.includes("ease") ||
    lower.includes("duration") ||
    lower.includes("shadow") ||
    lower.includes("glow")
  ) {
    return { category: "motion", isColor };
  }
  return { category: "other", isColor };
}

export function parseTokensCss(css: string): ParsedTokenGroup[] {
  const tokens: ParsedToken[] = [];
  const regex = /(--[a-zA-Z0-9-_]+)\s*:\s*([^;]+);/g;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(css)) !== null) {
    const name = match[1].trim();
    const value = match[2].replace(/\s+/g, " ").trim();
    const { category, isColor } = classifyToken(name, value);
    tokens.push({ name, value, category, isColor });
  }

  const order: TokenCategory[] = [
    "colors",
    "typography",
    "spacing",
    "motion",
    "other",
  ];

  return order
    .map((category) => ({
      category,
      tokens: tokens.filter((t) => t.category === category),
    }))
    .filter((group) => group.tokens.length > 0);
}

export function getAllStyleSlugs(): string[] {
  if (!fs.existsSync(STYLES_DIR)) return [];
  const entries = fs.readdirSync(STYLES_DIR, { withFileTypes: true });
  const slugs = entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);

  return slugs.sort((a, b) => {
    const idxA = STYLE_SORT_ORDER.indexOf(
      a as (typeof STYLE_SORT_ORDER)[number]
    );
    const idxB = STYLE_SORT_ORDER.indexOf(
      b as (typeof STYLE_SORT_ORDER)[number]
    );
    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;
    return a.localeCompare(b);
  });
}

export function getStyleBySlug(slug: string): StyleRecord | null {
  const styleDir = path.join(STYLES_DIR, slug);
  const metaPath = path.join(styleDir, "meta.json");
  const designPath = path.join(styleDir, "DESIGN.md");
  const tokensPath = path.join(styleDir, "tokens.css");
  const snippetPath = path.join(styleDir, "snippet.html");

  if (
    !fs.existsSync(metaPath) ||
    !fs.existsSync(designPath) ||
    !fs.existsSync(tokensPath) ||
    !fs.existsSync(snippetPath)
  ) {
    return null;
  }

  const rawMeta = JSON.parse(
    fs.readFileSync(metaPath, "utf8")
  ) as Partial<StyleMeta> & Omit<StyleMeta, "kind">;
  const meta: StyleMeta = {
    ...rawMeta,
    kind: rawMeta.kind === "component" ? "component" : "page",
  };
  const designMd = fs.readFileSync(designPath, "utf8").trim();
  const tokensCss = fs.readFileSync(tokensPath, "utf8").trim();
  const snippetHtml = fs.readFileSync(snippetPath, "utf8").trim();
  const tokenGroups = parseTokensCss(tokensCss);

  return {
    meta,
    designMd,
    tokensCss,
    snippetHtml,
    tokenGroups,
  };
}

export function getAllStyles(): StyleRecord[] {
  return getAllStyleSlugs()
    .map((slug) => getStyleBySlug(slug))
    .filter((item): item is StyleRecord => item !== null);
}
