"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import {
  LOCALE_COOKIE_NAME,
  getLocaleConfig,
  localizePath,
  stripLocalePrefix,
  type Locale,
  type LocaleConfig,
} from "@/i18n/config";
import type { UiDictionary } from "@/i18n/dictionaries";

interface LocaleContextValue {
  locale: Locale;
  config: LocaleConfig;
  setLocale: (next: Locale) => void;
  localizePath: (href: string) => string;
  t: UiDictionary;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function persistLocaleCookie(locale: Locale) {
  try {
    document.cookie = `${LOCALE_COOKIE_NAME}=${encodeURIComponent(
      locale
    )}; Path=/; Max-Age=31536000; SameSite=Lax`;
  } catch {
    // Ignore cookie errors in restricted contexts.
  }
}

export function LocaleProvider({
  locale,
  messages,
  children,
}: {
  locale: Locale;
  messages: UiDictionary;
  children: ReactNode;
}) {
  const router = useRouter();
  const config = useMemo(() => getLocaleConfig(locale), [locale]);

  useEffect(() => {
    document.documentElement.lang = config.htmlLang;
    document.documentElement.dir = config.dir;
  }, [config.dir, config.htmlLang]);

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      persistLocaleCookie(next);

      let currentPathname = "/";
      let search = "";
      let hash = "";
      try {
        currentPathname = window.location.pathname || "/";
        const params = new URLSearchParams(window.location.search);
        params.delete("lang");
        const query = params.toString();
        search = query ? `?${query}` : "";
        hash = window.location.hash || "";
      } catch {
        // Ignore window access issues.
      }

      const { pathname: stripped } = stripLocalePrefix(currentPathname);
      router.push(localizePath(next, `${stripped}${search}${hash}`));
    },
    [locale, router]
  );

  const localizeForCurrent = useCallback(
    (href: string) => localizePath(locale, href),
    [locale]
  );

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      config,
      setLocale,
      localizePath: localizeForCurrent,
      t: messages,
    }),
    [config, locale, localizeForCurrent, messages, setLocale]
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }
  return ctx;
}
