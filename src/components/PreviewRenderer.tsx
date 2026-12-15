"use client";

import { useSearchParams } from "next/navigation";
import { DEMO_REGISTRY } from "@/demos/registry";
import type { Locale } from "@/lib/types";

export function PreviewRenderer({ slug }: { slug: string }) {
  const searchParams = useSearchParams();
  const rawLang = searchParams.get("lang");
  const lang: Locale = rawLang === "zh" ? "zh" : "en";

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
