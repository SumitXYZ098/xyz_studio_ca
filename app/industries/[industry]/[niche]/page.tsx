import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageLoadingShell } from "@/components/common/PageLoadingShell";
import IndustryPageTemplate from "@/components/templates/IndustryPageTemplate";
import {
  getAllIndustryNicheParams,
  INDUSTRIES_DATA,
} from "@/lib/industries-data";
import { buildMetadata } from "@/lib/seo";
import { getServerGeo } from "@/lib/server-geo";

export async function generateStaticParams() {
  return getAllIndustryNicheParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ industry: string; niche: string }>;
}): Promise<Metadata> {
  const { industry: indSlug, niche: nicheSlug } = await params;
  const ind = INDUSTRIES_DATA[indSlug];
  const niche = ind?.niches.find((n) => n.nicheSlug === nicheSlug);
  if (!ind || !niche) return {};
  const geo = await getServerGeo();
  const city = geo.city || ind.city;

  return buildMetadata({
    title: `${niche.label} Marketing, Web Design & SEO in ${city} | XYZ Studio`,
    description: `Dedicated websites, local SEO, Google Ads and social media growth systems tailored for ${niche.label} (${ind.bcCurrent}) in ${city} & across Canada.`,
    path: `/industries/${ind.slug}/${niche.nicheSlug}`,
    ogImage: ind.seo.ogImage,
  });
}

async function IndustryNicheContent({
  params,
}: {
  params: Promise<{ industry: string; niche: string }>;
}) {
  const { industry: indSlug, niche: nicheSlug } = await params;
  const ind = INDUSTRIES_DATA[indSlug];
  const niche = ind?.niches.find((n) => n.nicheSlug === nicheSlug);
  if (!ind || !niche) {
    notFound();
  }
  const geo = await getServerGeo();
  return (
    <IndustryPageTemplate
      industry={ind}
      nicheLabel={niche.label}
      nicheSlug={niche.nicheSlug}
      geoCity={geo.city}
      geoProv={geo.prov}
    />
  );
}

export default function IndustryNichePage({
  params,
}: {
  params: Promise<{ industry: string; niche: string }>;
}) {
  return (
    <Suspense fallback={<PageLoadingShell />}>
      <IndustryNicheContent params={params} />
    </Suspense>
  );
}
