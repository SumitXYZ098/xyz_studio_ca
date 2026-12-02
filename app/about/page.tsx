import Image from "next/image";
import Link from "next/link";
import { buildMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";
import { JsonLd } from "@/components/common/JsonLd";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { TrustStrip } from "@/components/common/TrustStrip";
import { CtaBanner } from "@/components/common/CtaBanner";
import AboutInteractiveClient from "@/components/interactive/AboutInteractiveClient";

export const metadata = buildMetadata({
  title: "About XYZ Studio | Web, App, SEO & Marketing Agency",
  description:
    "A Vancouver-rooted digital agency paired with an in-house engineering and marketing studio in India — helping Canadian businesses grow without the agency runaround.",
  path: "/about",
  ogImage: "https://thexyzstudio.ca/assets/og/About.jpg",
});

export default function AboutPage() {
  const accent = SITE_CONFIG.accent;

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      {/* Hero */}
      <section aria-labelledby="ab-h1" style={{ background: "#15120F", color: "#FDF9F4" }}>
        <div
          className="xyz-container xyz-hero-pad"
          style={{ paddingTop: "64px", paddingBottom: "80px" }}
        >
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "About" }]} />
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "28px",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "36px",
            }}
          >
            <div style={{ flex: "1.4 1 520px", minWidth: 0 }}>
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
                About XYZ Studio
              </p>
              <h1
                id="ab-h1"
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
                Strategy in Canada, engineering &amp; creative <span style={{ color: accent }}>under one roof</span>
              </h1>
              <p
                style={{
                  margin: 0,
                  fontSize: "19px",
                  color: "#D9D0C6",
                  maxWidth: "640px",
                  lineHeight: 1.6,
                }}
              >
                We started XYZ Studio because local business owners were tired of paying one freelancer for a website, another for SEO, a third for reels, and a fourth for ads — while nobody owned the final result.
              </p>
            </div>

            <div
              className="bob"
              style={{
                flex: "0.8 1 340px",
                maxWidth: "420px",
                width: "100%",
                margin: "0 auto",
              }}
            >
              <Image
                src="/assets/about-hero-3d.jpg"
                alt="3D studio illustration showing strategy in Canada and engineering connected under one roof"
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
              margin: "0 0 36px",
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
                Canadian strategy desk
              </dt>
              <dd style={{ margin: 0, fontFamily: "var(--font-sora), Sora, sans-serif", fontSize: "21px", fontWeight: 800 }}>
                Vancouver, BC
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
                Engineering &amp; growth studio
              </dt>
              <dd style={{ margin: 0, fontFamily: "var(--font-sora), Sora, sans-serif", fontSize: "21px", fontWeight: 800 }}>
                India (xyz.studio)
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
                Client ownership
              </dt>
              <dd style={{ margin: 0, fontFamily: "var(--font-sora), Sora, sans-serif", fontSize: "21px", fontWeight: 800 }}>
                100% yours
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
              <dt style={{ fontSize: "14px", fontWeight: 600, marginBottom: "6px" }}>
                Audit turnaround
              </dt>
              <dd style={{ margin: 0, fontFamily: "var(--font-sora), Sora, sans-serif", fontSize: "21px", fontWeight: 800 }}>
                48 hours
              </dd>
            </div>
          </dl>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <Link
              href="/contact"
              style={{
                background: accent,
                color: "#15120F",
                textDecoration: "none",
                fontWeight: 700,
                padding: "16px 26px",
                borderRadius: "999px",
              }}
            >
              Work with us →
            </Link>
            <Link
              href="/careers"
              style={{
                border: "1px solid #3A322B",
                color: "#FFFFFF",
                textDecoration: "none",
                fontWeight: 600,
                padding: "16px 36px",
                borderRadius: "999px",
              }}
            >
              Join the team
            </Link>
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* Interactive Team, Principles, Process Stepper & Studio Photos */}
      <AboutInteractiveClient />

      <CtaBanner
        title="Ready to meet the people behind your next growth chapter?"
        body="Tell us what you want to fix or launch first. We will review your site and send an honest roadmap in 48 hours."
      />
    </>
  );
}
