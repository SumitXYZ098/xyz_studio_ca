import type { Metadata } from "next";
import { SERVICES_DATA } from "@/lib/services-data";
import { buildMetadata } from "@/lib/seo";
import { localizeText } from "@/lib/site-config";
import { getServerGeo } from "@/lib/server-geo";

export async function buildServiceMetadata(
  slug: keyof typeof SERVICES_DATA,
): Promise<Metadata> {
  const svc = SERVICES_DATA[slug];
  const geo = await getServerGeo();
  const city = geo.city || svc.city;
  const prov = geo.prov || svc.prov;
  return buildMetadata({
    title: localizeText(svc.seo.title, city, prov),
    description: localizeText(svc.seo.description, city, prov),
    path: svc.seo.path,
    ogImage: svc.seo.ogImage,
  });
}
