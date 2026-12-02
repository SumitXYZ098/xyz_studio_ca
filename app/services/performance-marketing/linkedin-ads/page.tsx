import DynamicServicePage from "@/components/templates/DynamicServicePage";
import { buildServiceMetadata } from "@/lib/route-helpers";

export async function generateMetadata() {
  return buildServiceMetadata("performance-marketing/linkedin-ads");
}

export default function LinkedInAdsPage() {
  return <DynamicServicePage slug="performance-marketing/linkedin-ads" />;
}
