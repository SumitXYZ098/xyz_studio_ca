import DynamicServicePage from "@/components/templates/DynamicServicePage";
import { buildServiceMetadata } from "@/lib/route-helpers";

export async function generateMetadata() {
  return buildServiceMetadata("seo/aeo-geo");
}

export default function AeoGeoPage() {
  return <DynamicServicePage slug="seo/aeo-geo" />;
}
