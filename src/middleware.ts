import { NextRequest, NextResponse } from "next/server";
import { match } from "@formatjs/intl-localematcher";
import Negotiator from "negotiator";

const locales = [
  "en-IN",
  "nl-NL",
  "nl",
  "in",
  "hi",
  "es",
  "fr",
  "de",
  "it",
  "ja",
  "ko",
  "pt",
  "ru",
  "zh",
  "en-IN",
];

// Get the preferred locale, similar to above or using a library
function getLocale(request: NextRequest) {
  const headers = { "accept-language": "en-IN,en;q=0.5" };
  const languages = new Negotiator({ headers }).languages();
  const defaultLocale = "en-IN";
  return match(locales, languages, defaultLocale);
}

export function middleware(request: NextRequest) {
  // Check if there is any supported locale in the pathname
  const pathname = request.nextUrl.pathname;

  // Add a pattern for your public media routes
  const mediaRoutePattern = /^\/public\//;

  // Skip redirection for public media routes
  if (mediaRoutePattern.test(pathname)) {
    return null;
  }

  // Skip redirection for routes to assets in the public folder
  if (pathname.startsWith("/_next") || pathname.startsWith("/public/")) {
    return null;
  }

  // Skip redirection for URLs with specific file extensions (e.g., images)
  if (/\.(png|jpg|jpeg|gif|svg|ico)$/.test(pathname)) {
    return null;
  }

  const pathnameIsMissingLocale = locales.every(
    (locale) =>
      !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`,
  );

  if (pathnameIsMissingLocale) {
    const locale = getLocale(request);

    return NextResponse.redirect(
      new URL(`/${locale}/${pathname}`, request.url),
    );
  }
}

export const config = {
  matcher: [
    // Skip all internal paths (_next)
    "/((?!_next).*)",
    // Optional: only run on root (/) URL
    // '/'
  ],
};
