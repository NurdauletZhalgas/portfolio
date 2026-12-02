import type { Locale } from "@/data/content";

export const SITE_URL = "https://nurdaulet-zhalgas.vercel.app";
export const REPO_URL = "https://github.com/NurdauletZhalgas/portfolio";

/** URL path and BCP 47 tag for each content locale. */
export const ROUTES: Record<Locale, { segment: string; path: string; lang: string; label: string }> = {
  ru: { segment: "ru", path: "/", lang: "ru", label: "RU" },
  en: { segment: "en", path: "/en", lang: "en", label: "EN" },
  kz: { segment: "kk", path: "/kk", lang: "kk", label: "KZ" },
};

export const LOCALE_CODES = Object.keys(ROUTES) as Locale[];

export function localeFromSegment(segment: string): Locale | undefined {
  return LOCALE_CODES.find((code) => ROUTES[code].segment === segment);
}
