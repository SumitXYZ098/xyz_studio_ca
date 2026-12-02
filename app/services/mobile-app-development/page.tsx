import DynamicServicePage from "@/components/templates/DynamicServicePage";
import { buildServiceMetadata } from "@/lib/route-helpers";

export async function generateMetadata() {
  return buildServiceMetadata("mobile-app-development");
}

export default function MobileAppDevelopmentPage() {
  return <DynamicServicePage slug="mobile-app-development" />;
}
