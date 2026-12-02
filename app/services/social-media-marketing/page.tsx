import DynamicServicePage from "@/components/templates/DynamicServicePage";
import { buildServiceMetadata } from "@/lib/route-helpers";

export async function generateMetadata() {
  return buildServiceMetadata("social-media-marketing");
}

export default function SocialMediaMarketingPage() {
  return <DynamicServicePage slug="social-media-marketing" />;
}
