import DynamicServicePage from "@/components/templates/DynamicServicePage";
import { buildServiceMetadata } from "@/lib/route-helpers";

export async function generateMetadata() {
  return buildServiceMetadata("performance-marketing/meta-ads");
}

export default function MetaAdsPage() {
  return <DynamicServicePage slug="performance-marketing/meta-ads" />;
}
