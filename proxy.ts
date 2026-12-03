import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { match as matchLocale } from "@formatjs/intl-localematcher";
import Negotiator from "negotiator";

import { getCurrentLang, i18n } from "./i18n-config";

const getPreferredLang = (request: NextRequest): string | undefined => {
  const negotiatorHeaders: Record<string, string> = {};

  request.headers.forEach((value, key) => (negotiatorHeaders[key] = value));

  let languages = new Negotiator({ headers: negotiatorHeaders }).languages(
    i18n.langs
  );

  const preferredLang = matchLocale(languages, i18n.langs, i18n.defaultLang);

  return preferredLang;
};

export const proxy = (request: NextRequest) => {
  const { pathname } = request.nextUrl;

  const lang = getCurrentLang(pathname);

  if (lang) {
    return NextResponse.next();
  }

  const preferredLang = getPreferredLang(request);

  return NextResponse.redirect(
    new URL(`/${preferredLang}${pathname.replace(/\/$/, "")}`, request.url)
  );
};

export const config = {
  matcher: [
    "/((?!_next|images|apple-icon.png|favicon.ico|robots.txt|sitemap.xml).*)",
  ],
};
