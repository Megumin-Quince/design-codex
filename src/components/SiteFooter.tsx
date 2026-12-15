"use client";

import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";
import { useLocale } from "./LocaleProvider";

export function SiteFooter() {
  const { t } = useLocale();

  return (
    <footer className="mt-auto border-t border-neutral-200 bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6">
        <div className="sm:col-span-1">
          <p className="text-sm font-semibold text-neutral-950">{SITE_CONFIG.name}</p>
          <p className="mt-2 text-xs leading-relaxed text-neutral-600">
            {t.footer.tagline}
          </p>
          <p className="mt-3 text-xs text-neutral-500">{t.footer.license}</p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            {t.footer.endpoints}
          </p>
          <ul className="mt-3 space-y-2 text-xs text-neutral-600">
            <li>
              <a href="/llms.txt" target="_blank" rel="noreferrer" className="hover:text-neutral-950">
                /llms.txt
              </a>
            </li>
            <li>
              <a
                href="/specs/hardware-minimal"
                target="_blank"
                rel="noreferrer"
                className="hover:text-neutral-950"
              >
                /specs/hardware-minimal
              </a>
            </li>
            <li>
              <a
                href="/specs/corporate-trust"
                target="_blank"
                rel="noreferrer"
                className="hover:text-neutral-950"
              >
                /specs/corporate-trust
              </a>
            </li>
            <li>
              <a
                href="/specs/dark-precision-saas"
                target="_blank"
                rel="noreferrer"
                className="hover:text-neutral-950"
              >
                /specs/dark-precision-saas
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            {t.footer.community}
          </p>
          <ul className="mt-3 space-y-2 text-xs text-neutral-600">
            <li>
              <Link href="/" className="hover:text-neutral-950">
                {t.nav.explore}
              </Link>
            </li>
            <li>
              <Link href="/contributing" className="hover:text-neutral-950">
                {t.nav.contribute}
              </Link>
            </li>
            <li>
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-neutral-950"
              >
                GitHub Repository
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
