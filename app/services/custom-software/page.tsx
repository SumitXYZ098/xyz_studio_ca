import DynamicServicePage from "@/components/templates/DynamicServicePage";
import { buildServiceMetadata } from "@/lib/route-helpers";

export async function generateMetadata() {
  return buildServiceMetadata("custom-software");
}

export default function CustomSoftwarePage() {
  return <DynamicServicePage slug="custom-software" />;
}
