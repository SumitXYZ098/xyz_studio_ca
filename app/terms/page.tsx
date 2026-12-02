import LegalPageTemplate from "@/components/templates/LegalPageTemplate";
import { LEGAL_PAGES } from "@/lib/legal-data";
import { buildMetadata } from "@/lib/seo";

const legal = LEGAL_PAGES["terms"];

export const metadata = buildMetadata({
  title: legal.seoTitle,
  description: legal.seoDescription,
  path: "/terms",
});

export default function TermsPage() {
  return <LegalPageTemplate legal={legal} />;
}
