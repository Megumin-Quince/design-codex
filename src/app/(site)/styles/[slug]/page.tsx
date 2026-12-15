import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StyleWorkbench } from "@/components/StyleWorkbench";
import { buildAiPrompt } from "@/lib/prompt-builder";
import { SITE_CONFIG } from "@/lib/site-config";
import { getAllStyleSlugs, getStyleBySlug } from "@/lib/styles";

export async function generateStaticParams() {
  return getAllStyleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const style = getStyleBySlug(slug);
  if (!style) {
    return { title: "Style Not Found" };
  }

  return {
    title: `${style.meta.name.en} (${style.meta.name.zh})`,
    description: style.meta.tagline.en,
  };
}

export default async function StyleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const style = getStyleBySlug(slug);
  if (!style) {
    notFound();
  }

  const promptEn = buildAiPrompt(style, "en", SITE_CONFIG.siteUrl);
  const promptZh = buildAiPrompt(style, "zh-wrapper", SITE_CONFIG.siteUrl);

  return (
    <StyleWorkbench style={style} promptEn={promptEn} promptZh={promptZh} />
  );
}
