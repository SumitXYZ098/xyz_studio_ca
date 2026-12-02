import NotFound from "@/app/not-found";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Page Not Found | XYZ Studio",
  description: "The requested page could not be found on XYZ Studio.",
  path: "/404",
  noindex: true,
});

export default function FourOhFourPage() {
  return <NotFound />;
}
