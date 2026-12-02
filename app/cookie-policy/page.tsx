import LegalPageTemplate from "@/components/templates/LegalPageTemplate";
import { LEGAL_PAGES } from "@/lib/legal-data";
import { buildMetadata } from "@/lib/seo";

const legal = LEGAL_PAGES["cookie-policy"];

export const metadata = buildMetadata({
  title: legal.seoTitle,
  description: legal.seoDescription,
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return <LegalPageTemplate legal={legal} />;
}
