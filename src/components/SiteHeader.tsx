"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, FileCode2, Layers } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { useLocale } from "./LocaleProvider";

export function SiteHeader() {
  const { locale, setLocale, t } = useLocale();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link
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
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-6 text-sm"
          >
            <Link
              href="/"
              className={`inline-flex items-center gap-1.5 transition-colors ${
                pathname === "/"
                  ? "font-medium text-neutral-950"
                  : "text-neutral-600 hover:text-neutral-950"
              }`}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              {t.nav.explore}
            </Link>
            <a
              href="/llms.txt"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-neutral-600 transition-colors hover:text-neutral-950"
            >
              <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
              {t.nav.llmsTxt}
            </a>
            <Link
              href="/contributing"
              className={`transition-colors ${
                pathname === "/contributing"
                  ? "font-medium text-neutral-950"
                  : "text-neutral-600 hover:text-neutral-950"
              }`}
            >
              {t.nav.contribute}
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div
            role="group"
            aria-label={t.nav.switchLangAria}
            className="inline-flex items-center rounded-lg border border-neutral-200 bg-neutral-100 p-0.5 text-xs font-medium"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`cursor-pointer rounded-md px-2.5 py-1 transition-colors ${
                locale === "en"
                  ? "bg-white text-neutral-950 shadow-xs"
                  : "text-neutral-600 hover:text-neutral-950"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("zh")}
              aria-pressed={locale === "zh"}
              className={`cursor-pointer rounded-md px-2.5 py-1 transition-colors ${
                locale === "zh"
                  ? "bg-white text-neutral-950 shadow-xs"
                  : "text-neutral-600 hover:text-neutral-950"
              }`}
            >
              中文
            </button>
          </div>

          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-800 transition-colors hover:border-neutral-300 hover:bg-neutral-50"
          >
            <span>{t.nav.github}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-neutral-500" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
