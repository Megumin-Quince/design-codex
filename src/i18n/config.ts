import localesData from "./locales.json";

export type Locale =
  | "en"
  | "zh-CN"
  | "zh-TW"
  | "ja"
  | "ko"
  | "es"
  | "fr"
  | "de";

export type TextDirection = "ltr" | "rtl";

export interface LocaleConfig {
  code: Locale;
  htmlLang: string;
  ogLocale: string;
  dir: TextDirection;
  nativeName: string;
  englishName: string;
  shortLabel: string;
  readmeFile: string;
  fallback?: Locale;
  aliases: string[];
}

export type LocalizedRecord<T> = { en: T } & Partial<Record<Locale, T>>;
export type LocalizedText = LocalizedRecord<string>;
export type LocalizedList = LocalizedRecord<string[]>;

export const DEFAULT_LOCALE = "en" as const satisfies Locale;
export const LOCALE_COOKIE_NAME: string = localesData.cookieName;
export const LOCALE_LIST: readonly LocaleConfig[] =
  localesData.locales as LocaleConfig[];
export const LOCALES: readonly Locale[] = LOCALE_LIST.map((item) => item.code);

export const LOCALE_MAP: Record<Locale, LocaleConfig> = LOCALE_LIST.reduce(
  (acc, item) => {
    acc[item.code] = item;
    return acc;
  },
  {} as Record<Locale, LocaleConfig>
);

const ALIAS_MAP = new Map<string, Locale>();
for (const item of LOCALE_LIST) {
  ALIAS_MAP.set(item.code.toLowerCase(), item.code);
  ALIAS_MAP.set(item.htmlLang.toLowerCase(), item.code);
  for (const alias of item.aliases) {
    ALIAS_MAP.set(alias.toLowerCase(), item.code);
  }
}

const NON_LOCALIZED_PREFIXES = [
  "/llms.txt",
  "/specs",
  "/preview",
  "/api",
  "/_next",
];

export function isValidLocale(value: string): value is Locale {
  return Object.prototype.hasOwnProperty.call(LOCALE_MAP, value);
}

export function normalizeLocale(
  value: string | null | undefined
): Locale | null {
  if (!value) return null;
  const cleaned = value.trim().replace(/_/g, "-").toLowerCase();
  if (!cleaned) return null;

  const exact = ALIAS_MAP.get(cleaned);
  if (exact) return exact;

  if (cleaned.includes("-")) {
    const parts = cleaned.split("-");
    while (parts.length > 1) {
      parts.pop();
      const candidate = ALIAS_MAP.get(parts.join("-"));
      if (candidate) return candidate;
    }
  }

  return null;
}

export function getLocaleConfig(locale: Locale): LocaleConfig {
  return LOCALE_MAP[locale] ?? LOCALE_MAP[DEFAULT_LOCALE];
}

export function pickLocalized<T>(
  record: LocalizedRecord<T>,
  locale: Locale
): T {
  const direct = record[locale];
  if (direct !== undefined) return direct;

  const visited = new Set<Locale>([locale]);
  let nextFallback = LOCALE_MAP[locale]?.fallback;
  while (nextFallback && !visited.has(nextFallback)) {
    visited.add(nextFallback);
    const candidate = record[nextFallback];
    if (candidate !== undefined) return candidate;
    nextFallback = LOCALE_MAP[nextFallback]?.fallback;
  }

  return record[DEFAULT_LOCALE];
}

export function getAllLocalizedValues(record: LocalizedText): string[] {
  return Object.values(record).filter(
    (value): value is string => typeof value === "string" && value.length > 0
  );
}

export function getAllLocalizedListValues(record: LocalizedList): string[] {
  return Object.values(record).flatMap((items) =>
    Array.isArray(items) ? items : []
  );
}

export function stripLocalePrefix(pathname: string): {
  locale: Locale | null;
  matchedSegment: string | null;
  pathname: string;
} {
  if (!pathname || pathname === "/") {
    return { locale: null, matchedSegment: null, pathname: "/" };
  }

  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const segments = normalized.split("/");
  const firstSegment = segments[1] ?? "";
  const resolved = normalizeLocale(firstSegment);

  if (!resolved) {
    return { locale: null, matchedSegment: null, pathname: normalized };
  }

  const rest = `/${segments.slice(2).join("/")}`;
  const cleanRest = rest === "/" ? "/" : rest.replace(/\/+$/, "") || "/";

  return {
    locale: resolved,
    matchedSegment: firstSegment,
    pathname: cleanRest,
  };
}

export function isNonLocalizedPath(pathname: string): boolean {
  return NON_LOCALIZED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

export function localizePath(locale: Locale, href: string): string {
  if (!href) return locale === DEFAULT_LOCALE ? "/" : `/${locale}`;
  if (
    href.startsWith("#") ||
    href.startsWith("?") ||
    /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(href)
  ) {
    return href;
  }

  const match = href.match(/^([^?#]*)(\?[^#]*)?(#.*)?$/);
  const rawPath = match?.[1] || "/";
  const search = match?.[2] || "";
  const hash = match?.[3] || "";

  const normalizedPath = rawPath.startsWith("/") ? rawPath : `/${rawPath}`;
  if (isNonLocalizedPath(normalizedPath)) {
    return `${normalizedPath}${search}${hash}`;
  }

  const { pathname: stripped } = stripLocalePrefix(normalizedPath);
  const targetPath =
    locale === DEFAULT_LOCALE
      ? stripped
      : stripped === "/"
        ? `/${locale}`
        : `/${locale}${stripped}`;

  return `${targetPath}${search}${hash}`;
}

export function formatMessage(
  template: string,
  values: Record<string, string | number>
): string {
  return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (token, key: string) =>
    Object.prototype.hasOwnProperty.call(values, key)
      ? String(values[key])
      : token
  );
}

export function buildLocaleAlternates(
  pathname: string,
  locale: Locale,
  siteUrl: string
): {
  canonical: string;
  languages: Record<string, string>;
} {
  const cleanSiteUrl = siteUrl.replace(/\/+$/, "");
  const { pathname: stripped } = stripLocalePrefix(pathname);
  const toAbsolute = (loc: Locale) =>
    `${cleanSiteUrl}${localizePath(loc, stripped)}`;

  const languages: Record<string, string> = {};
  for (const item of LOCALE_LIST) {
    languages[item.htmlLang] = toAbsolute(item.code);
  }
  languages["x-default"] = toAbsolute(DEFAULT_LOCALE);

  return {
    canonical: toAbsolute(locale),
    languages,
  };
}
