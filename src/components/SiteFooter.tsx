"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { LOCALE_LIST, localizePath, stripLocalePrefix } from "@/i18n/config";
import { dispatchGalleryNav } from "@/lib/gallery-nav";
import { SITE_CONFIG } from "@/lib/site-config";
import type { StandardKind } from "@/lib/types";
import { persistLocaleCookie, useLocale } from "./LocaleProvider";
import { LocalizedLink } from "./LocalizedLink";

export function SiteFooter({ styleSlugs }: { styleSlugs: string[] }) {
  const { locale, t } = useLocale();
  const pathname = usePathname() ?? "/";
  const { pathname: cleanPathname } = stripLocalePrefix(pathname);

  const handleFooterKindClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    kind: StandardKind
  ) => {
    if (cleanPathname !== "/") return;
    event.preventDefault();
    dispatchGalleryNav({
      kind,
      category: "all",
      scroll: true,
      targetHref: event.currentTarget.getAttribute("href") ?? undefined,
    });
  };

  return (
    <footer className="mt-auto border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-4">
          <div className="sm:col-span-1">
            <p className="text-sm font-semibold text-neutral-950">
              {SITE_CONFIG.name}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-neutral-600">
              {t.footer.tagline}
            </p>
            <p className="mt-3 text-xs text-neutral-500">{t.footer.license}</p>
          </div>

          <div className="sm:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              {t.footer.endpoints}
            </p>
            <ul className="mt-3 grid grid-cols-1 gap-x-4 gap-y-1.5 text-xs text-neutral-600 sm:grid-cols-2 md:grid-cols-3">
              <li>
                <a
                  href="/llms.txt"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-neutral-950"
                >
                  /llms.txt
                </a>
              </li>
              {styleSlugs.map((slug) => (
                <li key={slug}>
                  <a
                    href={`/specs/${slug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-neutral-950"
                  >
                    /specs/{slug}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              {t.footer.community}
            </p>
            <ul className="mt-3 space-y-2 text-xs text-neutral-600">
              <li>
                <LocalizedLink
                  href="/#pages"
                  onClick={(e) => handleFooterKindClick(e, "page")}
                  className="hover:text-neutral-950"
                >
                  {t.nav.pages}
                </LocalizedLink>
              </li>
              <li>
                <LocalizedLink
                  href="/#components"
                  onClick={(e) => handleFooterKindClick(e, "component")}
                  className="hover:text-neutral-950"
                >
                  {t.nav.components}
                </LocalizedLink>
              </li>
              <li>
                <LocalizedLink
                  href="/contributing"
                  className="hover:text-neutral-950"
                >
                  {t.nav.contribute}
                </LocalizedLink>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-neutral-950"
                >
                  {t.footer.githubRepo}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <nav
          aria-label={t.footer.languageLabel}
          className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-neutral-100 pt-6 text-xs text-neutral-500"
        >
          <span className="inline-flex items-center gap-1.5 font-medium text-neutral-600">
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.footer.languageLabel}:</span>
          </span>
          {LOCALE_LIST.map((item) => {
            const isActive = item.code === locale;
            return (
              <Link
                key={item.code}
                href={localizePath(item.code, cleanPathname)}
                prefetch={false}
                lang={item.htmlLang}
                hrefLang={item.htmlLang}
                aria-current={isActive ? "page" : undefined}
                onClick={() => persistLocaleCookie(item.code)}
                className={`transition-colors ${
                  isActive
                    ? "font-semibold text-neutral-950"
                    : "text-neutral-500 hover:text-neutral-950"
                }`}
              >
                {item.nativeName}
              </Link>
            );
          })}
        </nav>
      </div>
    </footer>
  );
}
