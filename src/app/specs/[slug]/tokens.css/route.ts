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
    return new Response(`/* Style standard "${slug}" not found */\n`, {
      status: 404,
      headers: { "Content-Type": "text/css; charset=utf-8" },
    });
  }

  return new Response(`${style.tokensCss}\n`, {
    status: 200,
    headers: {
      "Content-Type": "text/css; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
