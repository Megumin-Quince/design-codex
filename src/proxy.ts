import { NextResponse, type NextRequest } from "next/server";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE_NAME,
  isNonLocalizedPath,
  localizePath,
  normalizeLocale,
  stripLocalePrefix,
  type Locale,
} from "@/i18n/config";

const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
const INTERNAL_REWRITE_HEADER = "x-codex-locale-rewritten";

function applyLocaleCookie(response: NextResponse, locale: Locale) {
  response.cookies.set(LOCALE_COOKIE_NAME, locale, {
    path: "/",
    maxAge: COOKIE_MAX_AGE,
    sameSite: "lax",
  });
}

function isPrefetchRequest(request: NextRequest): boolean {
  const purpose =
    request.headers.get("sec-purpose") ?? request.headers.get("purpose") ?? "";
  return (
    request.headers.get("next-router-prefetch") === "1" ||
    purpose.toLowerCase().includes("prefetch")
  );
}

function buildSameOriginUrl(
  request: NextRequest,
  pathname: string,
  search = request.nextUrl.search
): URL {
  const query = search && !search.startsWith("?") ? `?${search}` : search;
  return new URL(`${pathname}${query}`, request.url);
}

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  if (isNonLocalizedPath(pathname)) {
    return NextResponse.next();
  }

  const {
    locale: pathLocale,
    matchedSegment,
    pathname: strippedPathname,
  } = stripLocalePrefix(pathname);

  if (
    request.headers.get(INTERNAL_REWRITE_HEADER) === "1" &&
    pathLocale === DEFAULT_LOCALE
  ) {
    return NextResponse.next();
  }

  // Backward-compatible ?lang= redirect (e.g. /?lang=zh -> /zh-CN)
  if (searchParams.has("lang")) {
    const queryLocale = normalizeLocale(searchParams.get("lang"));
    if (queryLocale) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete("lang");
      const targetPath = localizePath(queryLocale, strippedPathname);
      const response = NextResponse.redirect(
        buildSameOriginUrl(request, targetPath, nextParams.toString())
      );
      applyLocaleCookie(response, queryLocale);
      return response;
    }
  }

  // Handle paths that already start with a locale code or alias
  if (pathLocale) {
    if (pathLocale === DEFAULT_LOCALE) {
      const response = NextResponse.redirect(
        buildSameOriginUrl(request, strippedPathname)
      );
      applyLocaleCookie(response, DEFAULT_LOCALE);
      return response;
    }

    if (matchedSegment !== pathLocale) {
      const targetPath = localizePath(pathLocale, strippedPathname);
      return NextResponse.redirect(buildSameOriginUrl(request, targetPath));
    }

    return NextResponse.next();
  }

  // Unprefixed path: redirect returning users with an explicit non-default locale cookie
  const cookieLocale = normalizeLocale(
    request.cookies.get(LOCALE_COOKIE_NAME)?.value
  );
  if (
    cookieLocale &&
    cookieLocale !== DEFAULT_LOCALE &&
    !isPrefetchRequest(request)
  ) {
    const targetPath = localizePath(cookieLocale, pathname);
    const response = NextResponse.redirect(
      buildSameOriginUrl(request, targetPath)
    );
    response.headers.set("Vary", "Cookie");
    return response;
  }

  // Default locale (English) stays unprefixed in the browser URL via internal rewrite
  const rewritePath =
    pathname === "/" ? `/${DEFAULT_LOCALE}` : `/${DEFAULT_LOCALE}${pathname}`;
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(INTERNAL_REWRITE_HEADER, "1");
  const response = NextResponse.rewrite(
    buildSameOriginUrl(request, rewritePath),
    { request: { headers: requestHeaders } }
  );
  response.headers.set("Vary", "Cookie");
  return response;
}

export const config = {
  matcher: [
    "/((?!_next|api|llms\\.txt|specs|preview|favicon\\.ico|.*\\.[^/]+$).*)",
  ],
};
