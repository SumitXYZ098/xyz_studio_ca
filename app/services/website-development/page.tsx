import DynamicServicePage from "@/components/templates/DynamicServicePage";
import { buildServiceMetadata } from "@/lib/route-helpers";

export async function generateMetadata() {
  return buildServiceMetadata("website-development");
}

export default function WebsiteDevelopmentPage() {
  return <DynamicServicePage slug="website-development" />;
}
