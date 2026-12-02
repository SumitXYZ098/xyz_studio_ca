import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageLoadingShell } from "@/components/common/PageLoadingShell";
import ServicePageTemplate from "@/components/templates/ServicePageTemplate";
import {
  findAreaServiceBySlug,
  getAllAreaServiceParams,
  SERVICES_DATA,
} from "@/lib/services-data";
import { buildMetadata } from "@/lib/seo";
import { localizeText } from "@/lib/site-config";

export async function generateStaticParams() {
  return getAllAreaServiceParams().map((item) => ({
    areaSlug: item.fullSlug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ areaSlug: string }>;
}): Promise<Metadata> {
  const { areaSlug } = await params;
  const match = findAreaServiceBySlug(areaSlug);
  if (!match) return {};
  const svc = SERVICES_DATA[match.serviceSlug];
  if (!svc) return {};

  return buildMetadata({
    title: `${svc.bcCurrent} in ${match.areaName}, ${match.prov} | XYZ Studio`,
    description: localizeText(svc.seo.description, match.areaName, match.prov),
    path: `/${match.fullSlug}`,
    ogImage: svc.seo.ogImage,
  });
}

async function LocalAreaServiceContent({
  params,
}: {
  params: Promise<{ areaSlug: string }>;
}) {
  const { areaSlug } = await params;
  const match = findAreaServiceBySlug(areaSlug);
  if (!match) {
    notFound();
  }
  const svc = SERVICES_DATA[match.serviceSlug];
  if (!svc) {
    notFound();
  }

  return (
    <ServicePageTemplate
      service={svc}
      areaName={match.areaName}
      areaSlug={match.areaSlug}
      areaProv={match.prov}
    />
  );
}

export default function LocalAreaServicePage({
  params,
}: {
  params: Promise<{ areaSlug: string }>;
}) {
  return (
    <Suspense fallback={<PageLoadingShell />}>
      <LocalAreaServiceContent params={params} />
    </Suspense>
  );
}
