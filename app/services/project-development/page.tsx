import DynamicServicePage from "@/components/templates/DynamicServicePage";
import { buildServiceMetadata } from "@/lib/route-helpers";

export async function generateMetadata() {
  return buildServiceMetadata("project-development");
}

export default function ProjectDevelopmentPage() {
  return <DynamicServicePage slug="project-development" />;
}
