"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { DEMO_REGISTRY } from "@/demos/registry";
import {
  DEFAULT_LOCALE,
  getLocaleConfig,
  normalizeLocale,
} from "@/i18n/config";

export function PreviewRenderer({ slug }: { slug: string }) {
  const searchParams = useSearchParams();
  const lang = normalizeLocale(searchParams.get("lang")) ?? DEFAULT_LOCALE;
  const config = getLocaleConfig(lang);

  useEffect(() => {
    document.documentElement.lang = config.htmlLang;
    document.documentElement.dir = config.dir;
  }, [config.dir, config.htmlLang]);

  const DemoComponent = DEMO_REGISTRY[slug];
  if (!DemoComponent) {
    return (
      <div className="p-8 text-sm text-neutral-600">
        Demo component not registered for slug: {slug}
      </div>
    );
  }

  return <DemoComponent lang={lang} />;
}
