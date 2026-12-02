import DynamicServicePage from "@/components/templates/DynamicServicePage";
import { buildServiceMetadata } from "@/lib/route-helpers";

export async function generateMetadata() {
  return buildServiceMetadata("performance-marketing/tiktok-ads");
}

export default function TikTokAdsPage() {
  return <DynamicServicePage slug="performance-marketing/tiktok-ads" />;
}
