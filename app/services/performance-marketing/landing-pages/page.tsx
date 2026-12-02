import DynamicServicePage from "@/components/templates/DynamicServicePage";
import { buildServiceMetadata } from "@/lib/route-helpers";

export async function generateMetadata() {
  return buildServiceMetadata("performance-marketing/landing-pages");
}

export default function LandingPagesPage() {
  return <DynamicServicePage slug="performance-marketing/landing-pages" />;
}
