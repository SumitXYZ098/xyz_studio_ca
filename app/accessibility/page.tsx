import LegalPageTemplate from "@/components/templates/LegalPageTemplate";
import { LEGAL_PAGES } from "@/lib/legal-data";
import { buildMetadata } from "@/lib/seo";

const legal = LEGAL_PAGES["accessibility"];

export const metadata = buildMetadata({
  title: legal.seoTitle,
  description: legal.seoDescription,
  path: "/accessibility",
});

export default function AccessibilityPage() {
  return <LegalPageTemplate legal={legal} />;
}
