import Image from "next/image";
import { buildMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";
import { JsonLd } from "@/components/common/JsonLd";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { CountUp } from "@/components/common/CountUp";
import { TrustStrip } from "@/components/common/TrustStrip";
import { CtaBanner } from "@/components/common/CtaBanner";
import { WorkPortfolioClient } from "@/components/interactive/WorkPortfolioClient";

export const metadata = buildMetadata({
  title: "Our Work: Case Studies & Portfolio | XYZ Studio",
  description:
    "Platforms, websites, apps, SEO, social media and ads campaigns we've delivered for businesses in Canada and beyond. Filter by service or industry.",
  path: "/work",
  ogImage: "https://thexyzstudio.ca/assets/og/Work.jpg",
});

export default function WorkPage() {
  const accent = SITE_CONFIG.accent;

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ])}
      />

      {/* Hero */}
      <section aria-labelledby="wk-h1" style={{ background: "#15120F", color: "#FDF9F4" }}>
        <div
          className="xyz-container xyz-hero-pad"
          style={{ paddingTop: "72px", paddingBottom: "56px" }}
        >
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Work" }]} />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
              gap: "36px",
              alignItems: "center",
              marginBottom: "40px",
            }}
          >
            <div>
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
                Our work
              </p>
              <h1
                id="wk-h1"
                className="xyz-h1-68"
                style={{
                  margin: "0 0 22px",
                  fontFamily: "var(--font-sora), Sora, sans-serif",
                  fontSize: "68px",
                  lineHeight: 1.02,
                  letterSpacing: "-0.035em",
                  fontWeight: 800,
                }}
              >
                Work that brings in <span style={{ color: accent }}>customers</span>, not just compliments
              </h1>
              <p
                style={{
                  margin: 0,
                  fontSize: "19px",
                  color: "#D9D0C6",
                  maxWidth: "640px",
                }}
              >
                Platforms, websites, apps, SEO campaigns, social media and ads we&apos;ve delivered for businesses in Canada and beyond. Filter by service or industry, then open any project for the full story.
              </p>
            </div>

            <div
              className="bob"
              style={{
                maxWidth: "480px",
                width: "100%",
                margin: "0 auto",
              }}
            >
              <Image
                src="/assets/work-hero-3d.jpg"
                alt="3D showcase of websites, apps, and analytics dashboards built by XYZ Studio"
                width={960}
                height={720}
                priority
                sizes="(max-width: 760px) 100vw, 480px"
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                  borderRadius: "24px",
                }}
              />
            </div>
          </div>

          <dl
            style={{
              margin: 0,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))",
              gap: "16px",
            }}
          >
            <div
              style={{
                background: "#211C18",
                border: "1px solid #3A322B",
                borderRadius: "20px",
                padding: "22px",
              }}
            >
              <dt style={{ fontSize: "14px", color: "#A89B8E", marginBottom: "6px" }}>
                Projects delivered
              </dt>
              <dd style={{ margin: 0, fontFamily: "var(--font-sora), Sora, sans-serif", fontSize: "36px", fontWeight: 800 }}>
                <CountUp end={120} suffix="+" />
              </dd>
            </div>
            <div
              style={{
                background: "#211C18",
                border: "1px solid #3A322B",
                borderRadius: "20px",
                padding: "22px",
              }}
            >
              <dt style={{ fontSize: "14px", color: "#A89B8E", marginBottom: "6px" }}>
                Leads generated for clients
              </dt>
              <dd style={{ margin: 0, fontFamily: "var(--font-sora), Sora, sans-serif", fontSize: "36px", fontWeight: 800 }}>
                <CountUp end={25} suffix="k+" />
              </dd>
            </div>
            <div
              style={{
                background: "#211C18",
                border: "1px solid #3A322B",
                borderRadius: "20px",
                padding: "22px",
              }}
            >
              <dt style={{ fontSize: "14px", color: "#A89B8E", marginBottom: "6px" }}>
                Industries served
              </dt>
              <dd style={{ margin: 0, fontFamily: "var(--font-sora), Sora, sans-serif", fontSize: "36px", fontWeight: 800 }}>
                <CountUp end={8} suffix="+" />
              </dd>
            </div>
            <div
              style={{
                background: accent,
                color: "#15120F",
                borderRadius: "20px",
                padding: "22px",
              }}
            >
              <dt style={{ fontSize: "14px", marginBottom: "6px", fontWeight: 600 }}>
                Google rating
              </dt>
              <dd style={{ margin: 0, fontFamily: "var(--font-sora), Sora, sans-serif", fontSize: "36px", fontWeight: 800 }}>
                <CountUp end={Number(SITE_CONFIG.googleRating) || 4.9} decimals={1} suffix="★" />
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <TrustStrip />

      {/* Interactive Portfolio Grid & Detail Drawer */}
      <WorkPortfolioClient />

      <CtaBanner
        title="Want your project here next?"
        body="Tell us what you want to build or grow. You will get an honest recommendation and a fixed quote."
      />
    </>
  );
}
