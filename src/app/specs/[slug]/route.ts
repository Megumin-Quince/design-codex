import { buildAiPrompt } from "@/lib/prompt-builder";
import { SITE_CONFIG } from "@/lib/site-config";
import { getAllStyleSlugs, getStyleBySlug } from "@/lib/styles";

export async function generateStaticParams() {
  return getAllStyleSlugs().map((slug) => ({ slug }));
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const style = getStyleBySlug(slug);

  if (!style) {
    return new Response(`Style standard "${slug}" not found.\n`, {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const markdown = buildAiPrompt(style, { siteUrl: SITE_CONFIG.siteUrl });

  return new Response(markdown, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
