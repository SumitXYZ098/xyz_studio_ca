import Link from "next/link";
import { buildMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { NAV_SERVICES_COLUMNS, SITE_CONFIG } from "@/lib/site-config";
import { JsonLd } from "@/components/common/JsonLd";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { TrustStrip } from "@/components/common/TrustStrip";
import { CtaBanner } from "@/components/common/CtaBanner";
import { ServicesFinder } from "@/components/interactive/ServicesFinder";
import { ServicesPricingTabs } from "@/components/interactive/ServicesPricingTabs";

export const metadata = buildMetadata({
  title: "Digital Marketing, Web & App Services & Pricing | XYZ Studio",
  description:
    "Explore XYZ Studio's four core services — websites & apps, SEO/AEO/GEO, social media marketing and paid ads — with clear deliverables and CAD pricing tiers.",
  path: "/services",
  ogImage: "https://thexyzstudio.ca/assets/og/Services.jpg",
});

export default function ServicesIndexPage() {
  const accent = SITE_CONFIG.accent;

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      {/* Hero */}
      <section aria-labelledby="sv-h1" style={{ background: "#15120F", color: "#FDF9F4" }}>
        <div
          className="xyz-container xyz-hero-pad"
          style={{ paddingTop: "64px", paddingBottom: "80px" }}
        >
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Services" }]} />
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
            Full-service digital studio
          </p>
          <h1
            id="sv-h1"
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
            Everything you need to look credible, get found &amp;{" "}
            <span style={{ color: accent }}>win customers</span>
          </h1>
          <p
            style={{
              margin: "0 0 36px",
              fontSize: "19px",
              color: "#D9D0C6",
              maxWidth: "760px",
            }}
          >
            Pick a single discipline or bundle websites, SEO, social media and paid ads under one accountable team. Every project starts with a written scope and transparent pricing.
          </p>

          <ServicesFinder />
        </div>
      </section>

      <TrustStrip />

      {/* 16-Service Directory by 4 Pillars */}
      <section aria-labelledby="sv-dir" style={{ background: "#FBF4EC", color: "#15120F" }}>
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
            All 16 services
          </p>
          <h2
            id="sv-dir"
            className="xyz-h2-48"
            style={{
              margin: "0 0 32px",
              fontFamily: "var(--font-sora), Sora, sans-serif",
              fontSize: "48px",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Browse by pillar
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
              gap: "18px",
            }}
          >
            {NAV_SERVICES_COLUMNS.map((col, idx) => (
              <div
                key={col.href}
                style={{
                  background: idx === 0 ? "#15120F" : "#FFFFFF",
                  color: idx === 0 ? "#FFFFFF" : "#15120F",
                  borderRadius: "26px",
                  padding: "28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}
              >
                <span style={{ fontSize: "13px", fontWeight: 800, color: accent }}>
                  0{idx + 1}
                </span>
                <Link
                  href={col.href}
                  style={{
                    fontFamily: "var(--font-sora), Sora, sans-serif",
                    fontSize: "24px",
                    fontWeight: 800,
                    textDecoration: "none",
                  }}
                >
                  {col.heading}
                </Link>
                <ul
                  style={{
                    listStyle: "none",
                    margin: 0,
                    padding: 0,
                    display: "grid",
                    gap: "10px",
                  }}
                >
                  {col.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        style={{
                          textDecoration: "none",
                          fontSize: "15px",
                          fontWeight: 600,
                          color: idx === 0 ? "#D9D0C6" : "#4A4038",
                          display: "flex",
                          justifyContent: "space-between",
                        }}
                      >
                        <span>{item.label}</span>
                        <span style={{ color: accent }}>→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparent Pricing Tiers */}
      <ServicesPricingTabs />

      <CtaBanner
        title="Not sure which package fits best?"
        body="Tell us your goals and current bottlenecks. We will audit your site and recommend the smallest high-ROI starting plan."
      />
    </>
  );
}
