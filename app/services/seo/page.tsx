import DynamicServicePage from "@/components/templates/DynamicServicePage";
import { buildServiceMetadata } from "@/lib/route-helpers";

export async function generateMetadata() {
  return buildServiceMetadata("seo");
}

export default function SeoPage() {
  return <DynamicServicePage slug="seo" />;
}
