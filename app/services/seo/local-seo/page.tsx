import DynamicServicePage from "@/components/templates/DynamicServicePage";
import { buildServiceMetadata } from "@/lib/route-helpers";

export async function generateMetadata() {
  return buildServiceMetadata("seo/local-seo");
}

export default function LocalSeoPage() {
  return <DynamicServicePage slug="seo/local-seo" />;
}
