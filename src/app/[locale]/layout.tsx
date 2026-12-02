import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Inter, JetBrains_Mono } from "next/font/google";
import { CONTENT, LINKS } from "@/data/content";
import { LOCALE_CODES, ROUTES, SITE_URL, localeFromSegment } from "@/lib/site";
import "../globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALE_CODES.map((code) => ({ locale: ROUTES[code].segment }));
}

export const viewport: Viewport = { themeColor: "#090A0F", colorScheme: "dark" };

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const code = localeFromSegment((await params).locale);
  if (!code) return {};
  const { title, description } = CONTENT[code].meta;
  const path = ROUTES[code].path;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: path,
      languages: {
        ...Object.fromEntries(LOCALE_CODES.map((c) => [ROUTES[c].lang, ROUTES[c].path])),
        "x-default": "/",
      },
    },
    openGraph: { title, description, url: path, type: "website", locale: ROUTES[code].lang },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode } & Params>) {
  const code = localeFromSegment((await params).locale);
  if (!code) notFound();

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: CONTENT[code].hero.name,
    url: SITE_URL,
    jobTitle: CONTENT[code].hero.roleHighlight,
    affiliation: { "@type": "CollegeOrUniversity", name: "Astana IT University" },
    sameAs: [LINKS.github, LINKS.youtube, LINKS.telegram],
  };

  return (
    <html lang={ROUTES[code].lang} className={`${inter.variable} ${jetbrainsMono.variable} dark`}>
      <body className="min-h-screen bg-[#090A0F] text-[#F4F4F5] antialiased">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
