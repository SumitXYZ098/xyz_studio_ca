import Image from "next/image";
import Link from "next/link";
import { buildMetadata, getFaqSchema, getOrganizationSchema } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";
import { HOME_FAQS } from "@/lib/home-data";
import { WORK_PROJECTS } from "@/lib/work-data";
import { JsonLd } from "@/components/common/JsonLd";
import { TrustStrip } from "@/components/common/TrustStrip";
import { FaqSection } from "@/components/common/FaqSection";
import { HomeHeroQuiz } from "@/components/interactive/HomeHeroQuiz";
import { WebsiteTeardown } from "@/components/interactive/WebsiteTeardown";
import { HomeServicesTabs } from "@/components/interactive/HomeServicesTabs";
import { HomeIndustryPlaybook } from "@/components/interactive/HomeIndustryPlaybook";
import { HomeBlogPreview } from "@/components/interactive/HomeBlogPreview";
import { MultiStepLeadForm } from "@/components/forms/MultiStepLeadForm";

export const metadata = buildMetadata({
  title: "XYZ Studio | Web Design, App Development, SEO & Digital Marketing Canada",
  description:
    "Full-service digital agency helping Canadian businesses win more customers with custom websites, mobile apps, SEO, AEO & GEO, social media and Google/Meta/LinkedIn/TikTok ads.",
  path: "/",
});

const FEATURED_REVIEWS = [
  {
    quote:
      "“Our old site was slow and hard to update. XYZ Studio rebuilt the whole platform and synced live listings cleanly—inbound enquiries jumped immediately.”",
    author: "[Client Name], BC Real Estate Market",
    tag: "Web + SEO",
  },
  {
    quote:
      "“Finally an agency where developers, SEO specialists and ads buyers actually talk to each other. Plain-English updates every week.”",
    author: "[Client Name], Local Home Services",
    tag: "Local SEO + Ads",
  },
  {
    quote:
      "“They launched our mobile apps and admin portal ahead of schedule, and we own 100% of our code and accounts.”",
    author: "[Client Name], Fitfob",
    tag: "Mobile Apps",
  },
];

export default function HomePage() {
  const accent = SITE_CONFIG.accent;
  const ink = SITE_CONFIG.ink;
  const featuredWork = WORK_PROJECTS.slice(0, 3);

  return (
    <>
      <JsonLd data={getOrganizationSchema()} />
      <JsonLd data={getFaqSchema(HOME_FAQS)} />

      {/* Hero + Interactive Goal Picker & 3-Second Check */}
      <HomeHeroQuiz />

      {/* Partner Badges + Google Rating */}
      <TrustStrip />

      {/* Interactive 6-Point Website Teardown */}
      <WebsiteTeardown />

      {/* Interactive 4-Pillar Services Explorer */}
      <HomeServicesTabs />

      {/* Featured Case Studies */}
      <section aria-labelledby="h-work" style={{ background: "#F5ECE2", color: ink }}>
        <div className="xyz-container xyz-sec-pad">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "16px",
              marginBottom: "32px",
            }}
          >
            <div>
              <p
                style={{
                  margin: "0 0 10px",
                  fontSize: "14px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: accent,
                }}
              >
                Selected work
              </p>
              <h2
                id="h-work"
                className="xyz-h2-48"
                style={{
                  margin: 0,
                  fontFamily: "var(--font-sora), Sora, sans-serif",
                  fontSize: "48px",
                  lineHeight: 1.08,
                  letterSpacing: "-0.03em",
                }}
              >
                Built to earn trust and bring in leads
              </h2>
            </div>
            <Link
              href="/work"
              style={{
                textDecoration: "none",
                fontWeight: 700,
                fontSize: "16px",
                color: ink,
              }}
            >
              See all projects →
            </Link>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
              gap: "18px",
            }}
          >
            {featuredWork.map((proj, idx) => {
              const dark = idx === 1;
              return (
                <article
                  key={proj.id}
                  className="lift"
                  style={{
                    background: dark ? ink : "#FFFFFF",
                    color: dark ? "#FFFFFF" : ink,
                    borderRadius: "28px",
                    padding: "28px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "18px",
                  }}
                >
                  <div>
                    <div
                      style={{
                        height: "170px",
                        borderRadius: "18px",
                        position: "relative",
                        overflow: "hidden",
                        background: proj.tone,
                        color: "#4A4038",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "16px",
                        fontSize: "13px",
                        fontWeight: 700,
                        marginBottom: "18px",
                      }}
                    >
                      {proj.image ? (
                        <Image
                          src={proj.image}
                          alt={proj.name}
                          fill
                          sizes="(max-width: 760px) 100vw, 400px"
                          style={{ objectFit: "contain", objectPosition: "center" }}
                        />
                      ) : (
                        proj.img
                      )}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "8px",
                        marginBottom: "8px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "12px",
                          fontWeight: 700,
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                          color: accent,
                        }}
                      >
                        {proj.industry}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--font-sora), Sora, sans-serif",
                          fontWeight: 800,
                          fontSize: "15px",
                        }}
                      >
                        {proj.headline}
                      </span>
                    </div>
                    <h3
                      style={{
                        margin: "0 0 8px",
                        fontFamily: "var(--font-sora), Sora, sans-serif",
                        fontSize: "24px",
                      }}
                    >
                      {proj.name}
                    </h3>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "15px",
                        color: dark ? "#D9D0C6" : "#4A4038",
                      }}
                    >
                      {proj.short}
                    </p>
                  </div>

                  <Link
                    href={proj.caseHref || "/work"}
                    style={{
                      textDecoration: "none",
                      fontWeight: 700,
                      color: dark ? accent : ink,
                      fontSize: "15px",
                    }}
                  >
                    Read case study →
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Industry Playbook Selector */}
      <HomeIndustryPlaybook />

      {/* Client Reviews */}
      <section aria-labelledby="h-rev" style={{ background: ink, color: "#FDF9F4" }}>
        <div className="xyz-container xyz-sec-pad">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "16px",
              marginBottom: "28px",
            }}
          >
            <div>
              <p
                style={{
                  margin: "0 0 10px",
                  fontSize: "14px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: accent,
                }}
              >
                Client reviews
              </p>
              <h2
                id="h-rev"
                className="xyz-h2-48"
                style={{
                  margin: 0,
                  fontFamily: "var(--font-sora), Sora, sans-serif",
                  fontSize: "48px",
                  lineHeight: 1.08,
                  letterSpacing: "-0.03em",
                }}
              >
                Trusted by business owners across Canada
              </h2>
            </div>
            <span
              style={{
                padding: "8px 16px",
                borderRadius: "999px",
                background: "#211C18",
                border: "1px solid #3A322B",
                fontWeight: 700,
                fontSize: "14px",
              }}
            >
              <span style={{ color: accent }}>★ {SITE_CONFIG.googleRating}</span>{" "}
              Verified Google Reviews
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
              gap: "16px",
            }}
          >
            {FEATURED_REVIEWS.map((rev) => (
              <blockquote
                key={rev.author}
                style={{
                  margin: 0,
                  background: "#211C18",
                  border: "1px solid #3A322B",
                  borderRadius: "24px",
                  padding: "26px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "18px",
                }}
              >
                <p style={{ margin: 0, fontSize: "16px", lineHeight: 1.6, color: "#EFE8E0" }}>
                  {rev.quote}
                </p>
                <footer
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "13px",
                    color: "#A89B8E",
                    fontWeight: 600,
                  }}
                >
                  <span>{rev.author}</span>
                  <span style={{ color: accent }}>{rev.tag}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <HomeBlogPreview />

      {/* Multi-step Lead Form (#start) */}
      <MultiStepLeadForm variant="home" />

      {/* Home FAQs */}
      <FaqSection
        title="Questions business owners ask us first"
        faqs={HOME_FAQS}
        borderTop
      />
    </>
  );
}
