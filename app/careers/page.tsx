import { buildMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";
import { JsonLd } from "@/components/common/JsonLd";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import CareersClient from "@/components/interactive/CareersClient";

export const metadata = buildMetadata({
  title: "Careers at XYZ Studio | Web, SEO, Social & Ads Jobs",
  description:
    "Join our team of developers, SEO specialists, content creators and performance marketers working with businesses across Canada.",
  path: "/careers",
  ogImage: "https://thexyzstudio.ca/assets/og/Careers.jpg",
});

export default function CareersPage() {
  const accent = SITE_CONFIG.accent;

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
          { name: "Careers", path: "/careers" },
        ])}
      />

      {/* Hero */}
      <section aria-labelledby="cr-h1" style={{ background: "#15120F", color: "#FDF9F4" }}>
        <div
          className="xyz-container xyz-hero-pad"
          style={{ paddingTop: "64px", paddingBottom: "80px" }}
        >
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/about", label: "About" },
              { label: "Careers" },
            ]}
          />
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
            Careers at XYZ Studio
          </p>
          <h1
            id="cr-h1"
            className="xyz-h1-64"
            style={{
              margin: "0 0 20px",
              fontFamily: "var(--font-sora), Sora, sans-serif",
              fontSize: "64px",
              lineHeight: 1.03,
              letterSpacing: "-0.035em",
              fontWeight: 800,
              maxWidth: "980px",
            }}
          >
            Do the best work of your career, for businesses that{" "}
            <span style={{ color: accent }}>feel the difference</span>
          </h1>
          <p
            style={{
              margin: "0 0 28px",
              fontSize: "19px",
              color: "#D9D0C6",
              maxWidth: "740px",
            }}
          >
            We&apos;re a hands-on team of developers, designers, SEO specialists, content creators and ad specialists, working with clients across Canada from BC and our team in India.
          </p>
          <a
            href="#roles"
            style={{
              display: "inline-block",
              background: accent,
              color: "#15120F",
              textDecoration: "none",
              fontWeight: 700,
              padding: "16px 26px",
              borderRadius: "999px",
            }}
          >
            See open roles ↓
          </a>
        </div>
      </section>

      {/* Why people like working here */}
      <section aria-labelledby="cr-why" style={{ background: "#FBF4EC", color: "#15120F" }}>
        <div className="xyz-container xyz-sec-pad">
          <h2
            id="cr-why"
            className="xyz-h2-48"
            style={{
              margin: "0 0 32px",
              fontFamily: "var(--font-sora), Sora, sans-serif",
              fontSize: "48px",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Why people like working here
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
              gap: "16px",
            }}
          >
            <div style={{ background: "#FFFFFF", borderRadius: "24px", padding: "24px" }}>
              <h3 style={{ margin: "0 0 8px", fontFamily: "var(--font-sora), Sora, sans-serif", fontSize: "21px" }}>
                Real ownership
              </h3>
              <p style={{ margin: 0, color: "#4A4038" }}>
                You work directly with clients and see the results of your work.
              </p>
            </div>
            <div style={{ background: "#FFFFFF", borderRadius: "24px", padding: "24px" }}>
              <h3 style={{ margin: "0 0 8px", fontFamily: "var(--font-sora), Sora, sans-serif", fontSize: "21px" }}>
                Learning Fridays
              </h3>
              <p style={{ margin: 0, color: "#4A4038" }}>
                Time every week to test new SEO, AI and marketing tools.
              </p>
            </div>
            <div style={{ background: "#FFFFFF", borderRadius: "24px", padding: "24px" }}>
              <h3 style={{ margin: "0 0 8px", fontFamily: "var(--font-sora), Sora, sans-serif", fontSize: "21px" }}>
                Flexible work
              </h3>
              <p style={{ margin: 0, color: "#4A4038" }}>
                Remote, hybrid or in-studio options tailored to your role.
              </p>
            </div>
            <div
              style={{
                background: "#15120F",
                color: "#FFFFFF",
                borderRadius: "24px",
                padding: "24px",
              }}
            >
              <h3 style={{ margin: "0 0 8px", fontFamily: "var(--font-sora), Sora, sans-serif", fontSize: "21px" }}>
                [Benefit]
              </h3>
              <p style={{ margin: 0, color: "#D9D0C6" }}>
                Health benefits, training budget, paid time off and transparent growth paths.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Open Roles + Interactive Application Form */}
      <CareersClient />
    </>
  );
}
