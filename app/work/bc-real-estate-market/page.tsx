import CaseStudyTemplate from "@/components/templates/CaseStudyTemplate";
import { CASE_STUDIES } from "@/lib/work-data";
import { buildMetadata } from "@/lib/seo";

const study = CASE_STUDIES["bc-real-estate-market"];

export const metadata = buildMetadata({
  title: study.seoTitle,
  description: study.seoDescription,
  path: `/work/${study.slug}`,
  ogImage: "https://thexyzstudio.ca/assets/og/CaseBCRE.jpg",
});

export default function BcRealEstateCaseStudyPage() {
  return <CaseStudyTemplate study={study} />;
}
