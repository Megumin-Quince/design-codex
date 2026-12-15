import { buildLlmsTxt } from "@/lib/prompt-builder";
import { SITE_CONFIG } from "@/lib/site-config";
import { getAllStyles } from "@/lib/styles";

export async function GET() {
  const styles = getAllStyles();
  const body = buildLlmsTxt(styles, SITE_CONFIG.siteUrl);

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
