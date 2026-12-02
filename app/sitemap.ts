import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { getAllAreaServiceParams, SERVICES_DATA } from "@/lib/services-data";
import {
  getAllIndustryNicheParams,
  INDUSTRIES_DATA,
} from "@/lib/industries-data";
import { CASE_STUDIES } from "@/lib/work-data";
import { LEGAL_PAGES } from "@/lib/legal-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.domain;
  const lastModified = new Date("2026-04-01");

  const corePaths = [
    "",
    "/services",
    "/work",
    "/industries",
    "/blog",
    "/blog/get-recommended-by-chatgpt",
    "/about",
    "/careers",
    "/contact",
    "/book",
    "/locations",
  ];

  const servicePaths = Object.values(SERVICES_DATA).map((s) => s.seo.path);
  const industryPaths = Object.values(INDUSTRIES_DATA).map((i) => i.seo.path);
  const nichePaths = getAllIndustryNicheParams().map(
    (n) => `/industries/${n.industry}/${n.niche}`
  );
  const areaPaths = getAllAreaServiceParams().map((a) => `/${a.fullSlug}`);
  const casePaths = Object.values(CASE_STUDIES)
    .filter((c) => !c.noindex)
    .map((c) => `/work/${c.slug}`);
  const legalPaths = Object.values(LEGAL_PAGES).map((l) => `/${l.slug}`);

  const allPaths = [
    ...corePaths,
    ...servicePaths,
    ...industryPaths,
    ...nichePaths,
    ...areaPaths,
    ...casePaths,
    ...legalPaths,
  ];

  return allPaths.map((path) => ({
    url: `${base}${path || "/"}`,
    lastModified,
    changeFrequency: path === "" || path === "/blog" ? "weekly" : "monthly",
    priority: path === "" ? 1.0 : corePaths.includes(path) ? 0.8 : 0.6,
  }));
}
