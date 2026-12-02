import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Жалгас Нурдаулет — Портфолио и резюме",
  description:
    "Портфолио Жалгаса Нурдаулета (Astana IT University, Big Data Analysis) — проекты, AI-разработка, интересы и цели развития.",
  openGraph: {
    title: "Zhalgas Nurdaulet — Portfolio & Resume",
    description:
      "Junior / Intern AI Developer · Astana IT University (Big Data Analysis · GPA 3.57). Claude Code, Codex, Python, SQL, Next.js.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zhalgas Nurdaulet — Portfolio & Resume",
    description:
      "Junior / Intern AI Developer · Astana IT University (Big Data Analysis · GPA 3.57).",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#07080D] text-[#F4F4F6] antialiased">
        {children}
      </body>
    </html>
  );
}
