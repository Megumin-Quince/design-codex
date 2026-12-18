import type { StyleCategory } from "./types";

export const SITE_CONFIG = {
  name: "Design Codex",
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://designcodex.dev"
  ).replace(/\/+$/, ""),
  githubUrl: (
    process.env.NEXT_PUBLIC_GITHUB_URL ||
    "https://github.com/Megumin-Quince/design-codex"
  ).replace(/\/+$/, ""),
} as const;

export const STYLE_CATEGORIES: readonly StyleCategory[] = [
  "product-app",
  "creative-showcase",
  "brand-editorial",
  "hardware",
  "enterprise",
  "developer-saas",
] as const;

export const STYLE_SORT_ORDER = [
  "liquid-glass",
  "prism-kinetic",
  "hardware-minimal",
  "editorial-atelier",
  "ai-canvas-product",
  "obsidian-flagship",
  "neo-brutalist",
  "corporate-trust",
  "dark-precision-saas",
] as const;
