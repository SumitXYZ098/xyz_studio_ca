import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageLoadingShell } from "@/components/common/PageLoadingShell";
import IndustryPageTemplate from "@/components/templates/IndustryPageTemplate";
import { INDUSTRIES_DATA } from "@/lib/industries-data";
import { buildMetadata } from "@/lib/seo";
import { localizeText } from "@/lib/site-config";
import { getServerGeo } from "@/lib/server-geo";

export async function generateStaticParams() {
  return Object.keys(INDUSTRIES_DATA).map((industry) => ({ industry }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ industry: string }>;
}): Promise<Metadata> {
  const { industry: slug } = await params;
  const ind = INDUSTRIES_DATA[slug];
  if (!ind) return {};
  const geo = await getServerGeo();
  const city = geo.city || ind.city;
  const prov = geo.prov || ind.prov;
  return buildMetadata({
    title: localizeText(ind.seo.title, city, prov),
    description: localizeText(ind.seo.description, city, prov),
    path: ind.seo.path,
    ogImage: ind.seo.ogImage,
  });
}

async function IndustryDetailContent({
  params,
}: {
  params: Promise<{ industry: string }>;
}) {
  const { industry: slug } = await params;
  const ind = INDUSTRIES_DATA[slug];
  if (!ind) {
    notFound();
  }
  const geo = await getServerGeo();
  return <IndustryPageTemplate industry={ind} geoCity={geo.city} geoProv={geo.prov} />;
}

export default function IndustryDetailPage({
  params,
}: {
  params: Promise<{ industry: string }>;
}) {
  return (
    <Suspense fallback={<PageLoadingShell />}>
      <IndustryDetailContent params={params} />
    </Suspense>
  );
}
