import LegalPageTemplate from "@/components/templates/LegalPageTemplate";
import { LEGAL_PAGES } from "@/lib/legal-data";
import { buildMetadata } from "@/lib/seo";

const legal = LEGAL_PAGES["privacy-policy"];

export const metadata = buildMetadata({
  title: legal.seoTitle,
  description: legal.seoDescription,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return <LegalPageTemplate legal={legal} />;
}
