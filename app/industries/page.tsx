import Link from "next/link";
import { buildMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { INDUSTRIES_DATA } from "@/lib/industries-data";
import { localizeText, SITE_CONFIG } from "@/lib/site-config";
import { JsonLd } from "@/components/common/JsonLd";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { TrustStrip } from "@/components/common/TrustStrip";
import { CtaBanner } from "@/components/common/CtaBanner";
import { IndustriesExplorer } from "@/components/interactive/IndustriesExplorer";

export const metadata = buildMetadata({
  title: "Industries We Serve Across Canada | XYZ Studio",
  description:
    "Industry-specific websites, SEO, AEO & GEO, social media and paid ad playbooks for trades, real estate, clinics, restaurants, fitness, professional services, e-commerce and tech startups.",
  path: "/industries",
  ogImage: "https://thexyzstudio.ca/assets/og/Industries.jpg",
});

export default function IndustriesIndexPage() {
  const accent = SITE_CONFIG.accent;
  const allIndustries = Object.values(INDUSTRIES_DATA);

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ])}
      />

      {/* Hero */}
      <section aria-labelledby="in-h1" style={{ background: "#15120F", color: "#FDF9F4" }}>
        <div
          className="xyz-container xyz-hero-pad"
          style={{ paddingTop: "64px", paddingBottom: "80px" }}
        >
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Industries" }]} />
          <p
            style={{
              margin: "0 0 12px",
              fontSize: "14px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: accent,
            }}
          >
            8 core playbooks · 60 specialized niches
          </p>
          <h1
            id="in-h1"
            className="xyz-h1-68"
            style={{
              margin: "0 0 22px",
              fontFamily: "var(--font-sora), Sora, sans-serif",
              fontSize: "68px",
              lineHeight: 1.02,
              letterSpacing: "-0.035em",
              fontWeight: 800,
              maxWidth: "980px",
            }}
          >
            Growth playbooks built for <span style={{ color: accent }}>how your customers buy</span>
          </h1>
          <p
            style={{
              margin: 0,
              fontSize: "19px",
              color: "#D9D0C6",
              maxWidth: "760px",
            }}
          >
            An emergency plumber, a dental clinic and a SaaS startup don&apos;t win customers the same way. Pick your industry to see the exact funnel, searches and ad mix that works.
          </p>
        </div>
      </section>

      <TrustStrip />

      {/* Interactive Industry Explorer */}
      <IndustriesExplorer />

      {/* Full Playbook & Niche Directory */}
      <section aria-labelledby="in-dir" style={{ background: "#FBF4EC", color: "#15120F" }}>
        <div className="xyz-container xyz-sec-pad">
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
            Directory by industry
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "12px 24px",
              marginBottom: "32px",
            }}
          >
            <h2
              id="in-dir"
              className="xyz-h2-44"
              style={{
                margin: 0,
                fontFamily: "var(--font-sora), Sora, sans-serif",
                fontSize: "44px",
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
              }}
            >
              All industry playbooks &amp; niches
            </h2>
            <p style={{ margin: 0, fontSize: "16px", color: "#5E544A" }}>
              Pick a core playbook or jump straight to your local niche.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 460px), 1fr))",
              gap: "20px",
            }}
          >
            {allIndustries.map((ind, idx) => (
              <div
                key={ind.slug}
                className="xyz-card-pad-28"
                style={{
                  minWidth: 0,
                  background: "#FFFFFF",
                  border: "1px solid #E8D9C8",
                  borderRadius: "24px",
                  padding: "28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                  boxShadow: "0 8px 24px rgba(21, 18, 15, 0.04)",
                }}
              >
                <Link
                  href={`/industries/${ind.slug}`}
                  style={{
                    textDecoration: "none",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "12px",
                    paddingBottom: "14px",
                    borderBottom: "1px solid #F1E6D8",
                  }}
                >
                  <span
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: "10px",
                      minWidth: 0,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-sora), Sora, sans-serif",
                        fontSize: "13px",
                        fontWeight: 800,
                        letterSpacing: "0.06em",
                        color: accent,
                        flexShrink: 0,
                      }}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-sora), Sora, sans-serif",
                        fontSize: "21px",
                        fontWeight: 800,
                        lineHeight: 1.2,
                        color: "#15120F",
                      }}
                    >
                      {ind.bcCurrent}
                    </span>
                  </span>
                  <span
                    style={{
                      fontSize: "13.5px",
                      fontWeight: 700,
                      color: accent,
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                    }}
                  >
                    {ind.niches.length} niches →
                  </span>
                </Link>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", minWidth: 0 }}>
                  {ind.niches.map((n) => (
                    <Link
                      key={n.nicheSlug}
                      href={`/industries/${ind.slug}/${n.nicheSlug}`}
                      className="xyz-niche-chip"
                    >
                      {localizeText(n.label)}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Ready to dominate your local niche?"
        body="Tell us your industry and city. We will send a custom audit covering your Google rankings, AI citations, website and ads."
      />
    </>
  );
}
