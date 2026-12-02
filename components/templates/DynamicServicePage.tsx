import { Suspense } from "react";
import { PageLoadingShell } from "@/components/common/PageLoadingShell";
import ServicePageTemplate from "@/components/templates/ServicePageTemplate";
import { SERVICES_DATA } from "@/lib/services-data";
import { getServerGeo } from "@/lib/server-geo";

async function DynamicServiceInner({
  slug,
}: {
  slug: keyof typeof SERVICES_DATA;
}) {
  const geo = await getServerGeo();
  return (
    <ServicePageTemplate
      service={SERVICES_DATA[slug]}
      geoCity={geo.city}
      geoProv={geo.prov}
    />
  );
}

export default function DynamicServicePage({
  slug,
}: {
  slug: keyof typeof SERVICES_DATA;
}) {
  return (
    <Suspense fallback={<PageLoadingShell />}>
      <DynamicServiceInner slug={slug} />
    </Suspense>
  );
}
