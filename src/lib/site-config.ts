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
  "hardware",
  "enterprise",
  "developer-saas",
] as const;

export const STYLE_SORT_ORDER = [
  "hardware-minimal",
  "corporate-trust",
  "dark-precision-saas",
] as const;
