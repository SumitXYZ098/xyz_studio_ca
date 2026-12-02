import DynamicServicePage from "@/components/templates/DynamicServicePage";
import { buildServiceMetadata } from "@/lib/route-helpers";

export async function generateMetadata() {
  return buildServiceMetadata("social-media-marketing/content-creation");
}

export default function ContentCreationPage() {
  return <DynamicServicePage slug="social-media-marketing/content-creation" />;
}
