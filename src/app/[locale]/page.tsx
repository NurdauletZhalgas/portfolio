import { notFound } from "next/navigation";
import PortfolioPage from "@/components/PortfolioPage";
import { localeFromSegment } from "@/lib/site";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const code = localeFromSegment((await params).locale);
  if (!code) notFound();
  return <PortfolioPage locale={code} />;
}
