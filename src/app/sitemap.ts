import type { MetadataRoute } from "next";
import { LOCALE_CODES, ROUTES, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    LOCALE_CODES.map((code) => [ROUTES[code].lang, new URL(ROUTES[code].path, SITE_URL).href]),
  );
  return LOCALE_CODES.map((code) => ({
    url: new URL(ROUTES[code].path, SITE_URL).href,
    alternates: { languages },
  }));
}
