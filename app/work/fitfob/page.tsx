import CaseStudyTemplate from "@/components/templates/CaseStudyTemplate";
import { CASE_STUDIES } from "@/lib/work-data";
import { buildMetadata } from "@/lib/seo";

const study = CASE_STUDIES["fitfob"];

export const metadata = buildMetadata({
  title: study.seoTitle,
  description: study.seoDescription,
  path: `/work/${study.slug}`,
  ogImage: "https://thexyzstudio.ca/assets/og/CaseFitfob.jpg",
});

export default function FitfobCaseStudyPage() {
  return <CaseStudyTemplate study={study} />;
}
