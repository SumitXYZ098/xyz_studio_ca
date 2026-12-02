import DynamicServicePage from "@/components/templates/DynamicServicePage";
import { buildServiceMetadata } from "@/lib/route-helpers";

export async function generateMetadata() {
  return buildServiceMetadata("performance-marketing/google-ads");
}

export default function GoogleAdsPage() {
  return <DynamicServicePage slug="performance-marketing/google-ads" />;
}
