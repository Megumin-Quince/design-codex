import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StyleWorkbench } from "@/components/StyleWorkbench";
import {
  DEFAULT_LOCALE,
  LOCALES,
  buildLocaleAlternates,
  isValidLocale,
  pickLocalized,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildAiPrompt } from "@/lib/prompt-builder";
import { SITE_CONFIG } from "@/lib/site-config";
import { getAllStyleSlugs, getStyleBySlug } from "@/lib/styles";

export async function generateStaticParams() {
  const slugs = getAllStyleSlugs();
  return LOCALES.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) {
    return {};
  }

  const [messages, style] = await Promise.all([
    getDictionary(locale),
    Promise.resolve(getStyleBySlug(slug)),
  ]);

  if (!style) {
    return { title: messages.meta.styleNotFoundTitle };
  }

  const localizedName = pickLocalized(style.meta.name, locale);
  const localizedTagline = pickLocalized(style.meta.tagline, locale);
  const title =
    localizedName !== style.meta.name.en
      ? `${localizedName} (${style.meta.name.en})`
      : localizedName;

  return {
    title,
    description: localizedTagline,
    alternates: buildLocaleAlternates(
      `/styles/${slug}`,
      locale,
      SITE_CONFIG.siteUrl
    ),
  };
}

export default async function StyleDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const style = getStyleBySlug(slug);
  if (!style) {
    notFound();
  }

  const messages = await getDictionary(locale);
  const promptEn = buildAiPrompt(style, { siteUrl: SITE_CONFIG.siteUrl });
  const promptLocalized =
    locale === DEFAULT_LOCALE
      ? promptEn
      : buildAiPrompt(style, {
          locale,
          template: messages.promptTemplate,
          siteUrl: SITE_CONFIG.siteUrl,
        });

  return (
    <StyleWorkbench
      key={`${style.meta.slug}-${locale}`}
      style={style}
      promptEn={promptEn}
      promptLocalized={promptLocalized}
    />
  );
}
