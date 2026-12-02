import CaseStudyTemplate from "@/components/templates/CaseStudyTemplate";
import { CASE_STUDIES } from "@/lib/work-data";
import { buildMetadata } from "@/lib/seo";

const study = CASE_STUDIES["case-study-template"];

export const metadata = buildMetadata({
  title: study.seoTitle,
  description: study.seoDescription,
  path: `/work/${study.slug}`,
  noindex: true,
});

export default function CaseStudyTemplatePage() {
  return <CaseStudyTemplate study={study} />;
}
