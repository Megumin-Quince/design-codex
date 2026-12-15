import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PreviewRenderer } from "@/components/PreviewRenderer";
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
    return { title: "Preview Not Found" };
  }
  return {
    title: `${style.meta.name.en} — Live Preview`,
    description: style.meta.tagline.en,
  };
}

export default async function PreviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const style = getStyleBySlug(slug);
  if (!style) {
    notFound();
  }

  const isDark = style.meta.colorScheme === "dark";

  return (
    <div
      style={{
        colorScheme: isDark ? "only dark" : "only light",
        backgroundColor: isDark ? "#09090b" : "#ffffff",
        minHeight: "100vh",
      }}
    >
      <style
        id="design-codex-tokens"
        dangerouslySetInnerHTML={{ __html: style.tokensCss }}
      />
      <Suspense fallback={null}>
        <PreviewRenderer slug={slug} />
      </Suspense>
    </div>
  );
}
