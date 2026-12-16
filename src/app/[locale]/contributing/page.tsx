import type { Metadata } from "next";
import { ContributingClient } from "@/components/ContributingClient";
import { buildLocaleAlternates, isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { SITE_CONFIG } from "@/lib/site-config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    return {};
  }

  const messages = await getDictionary(locale);
  return {
    title: messages.meta.contributingTitle,
    description: messages.meta.contributingDescription,
    alternates: buildLocaleAlternates(
      "/contributing",
      locale,
      SITE_CONFIG.siteUrl
    ),
  };
}

export default function ContributingPage() {
  return <ContributingClient />;
}
