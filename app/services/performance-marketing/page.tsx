import DynamicServicePage from "@/components/templates/DynamicServicePage";
import { buildServiceMetadata } from "@/lib/route-helpers";

export async function generateMetadata() {
  return buildServiceMetadata("performance-marketing");
}

export default function PerformanceMarketingPage() {
  return <DynamicServicePage slug="performance-marketing" />;
}
