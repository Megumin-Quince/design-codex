import type { BilingualText, StyleCategory } from "./types";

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

export const CATEGORY_LABELS: Record<StyleCategory, BilingualText> = {
  hardware: {
    en: "Hardware & Product",
    zh: "硬件发布页",
  },
  enterprise: {
    en: "Enterprise & B2B",
    zh: "企业门户",
  },
  "developer-saas": {
    en: "Developer SaaS",
    zh: "开发者 SaaS",
  },
};

export const STYLE_SORT_ORDER = [
  "hardware-minimal",
  "corporate-trust",
  "dark-precision-saas",
] as const;
