import DynamicServicePage from "@/components/templates/DynamicServicePage";
import { buildServiceMetadata } from "@/lib/route-helpers";

export async function generateMetadata() {
  return buildServiceMetadata("social-media-marketing/management");
}

export default function SocialMediaManagementPage() {
  return <DynamicServicePage slug="social-media-marketing/management" />;
}
