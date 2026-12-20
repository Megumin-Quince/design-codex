import type {
  ComponentCategory,
  PageCategory,
  StyleCategory,
} from "./types";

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

export const PAGE_CATEGORIES: readonly PageCategory[] = [
  "product-app",
  "creative-showcase",
  "brand-editorial",
  "hardware",
  "enterprise",
  "developer-saas",
] as const;

export const COMPONENT_CATEGORIES: readonly ComponentCategory[] = [
  "interactive",
  "progress",
  "loading",
  "feedback",
] as const;

export const STYLE_CATEGORIES: readonly StyleCategory[] = [
  ...PAGE_CATEGORIES,
  ...COMPONENT_CATEGORIES,
] as const;

export const STYLE_SORT_ORDER = [
  "liquid-glass",
  "bento-spotlight",
  "retro-desktop-os",
  "spatial-canvas",
  "prism-kinetic",
  "hardware-minimal",
  "editorial-atelier",
  "ai-canvas-product",
  "obsidian-flagship",
  "neo-brutalist",
  "corporate-trust",
  "dark-precision-saas",
  "spotlight-cards",
  "magnetic-dock",
  "kinetic-typography",
  "command-beam",
  "progress-bars",
  "loading-orbitals",
  "step-indicators",
  "skeleton-shimmer",
  "toast-notifications",
  "tactile-controls",
] as const;
