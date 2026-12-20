"use client";

import { usePathname } from "next/navigation";
import { ArrowUpRight, Blocks, FileCode2, Layout } from "lucide-react";
import { stripLocalePrefix } from "@/i18n/config";
import { SITE_CONFIG } from "@/lib/site-config";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLocale } from "./LocaleProvider";
import { LocalizedLink } from "./LocalizedLink";

export function SiteHeader() {
  const { t } = useLocale();
  const pathname = usePathname() ?? "/";
  const { pathname: cleanPathname } = stripLocalePrefix(pathname);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <LocalizedLink
            href="/"
            className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-neutral-950"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" fill="#0A0A0A" />
              <path
                d="M7.5 8.5H13.5C15.1569 8.5 16.5 9.84315 16.5 11.5V12.5C16.5 14.1569 15.1569 15.5 13.5 15.5H7.5V8.5Z"
                stroke="#FFFFFF"
                strokeWidth="1.75"
              />
            </svg>
            <span>{SITE_CONFIG.name}</span>
          </LocalizedLink>

          <nav
            aria-label={t.nav.mainNavAria}
            className="hidden md:flex items-center gap-6 text-sm"
          >
            <LocalizedLink
              href="/"
              className="inline-flex items-center gap-1.5 text-neutral-600 transition-colors hover:text-neutral-950"
            >
              <Layout className="h-3.5 w-3.5" aria-hidden="true" />
              {t.nav.pages}
            </LocalizedLink>
            <LocalizedLink
              href="/#components"
              className="inline-flex items-center gap-1.5 text-neutral-600 transition-colors hover:text-neutral-950"
            >
              <Blocks className="h-3.5 w-3.5" aria-hidden="true" />
              {t.nav.components}
            </LocalizedLink>
            <a
              href="/llms.txt"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-neutral-600 transition-colors hover:text-neutral-950"
            >
              <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
              {t.nav.llmsTxt}
            </a>
            <LocalizedLink
              href="/contributing"
              className={`transition-colors ${
                cleanPathname === "/contributing"
                  ? "font-medium text-neutral-950"
                  : "text-neutral-600 hover:text-neutral-950"
              }`}
            >
              {t.nav.contribute}
            </LocalizedLink>
          </nav>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <LanguageSwitcher />

          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5 text-xs font-medium text-neutral-800 transition-colors hover:border-neutral-300 hover:bg-neutral-50 sm:px-3"
          >
            <span>{t.nav.github}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-neutral-500" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
