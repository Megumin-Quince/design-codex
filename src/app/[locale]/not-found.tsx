"use client";

import { ArrowLeft } from "lucide-react";
import { useLocale } from "@/components/LocaleProvider";
import { LocalizedLink } from "@/components/LocalizedLink";

export default function LocaleNotFound() {
  const { t } = useLocale();

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-28 text-center sm:px-6">
      <p className="font-mono text-xs font-semibold tracking-widest text-neutral-400">
        404
      </p>
      <h1 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl">
        {t.meta.notFoundTitle}
      </h1>
      <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
        {t.meta.notFoundDesc}
      </p>
      <LocalizedLink
        href="/"
        className="mt-7 inline-flex items-center gap-2 rounded-lg bg-neutral-950 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-neutral-800"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{t.meta.notFoundBack}</span>
      </LocalizedLink>
    </div>
  );
}
