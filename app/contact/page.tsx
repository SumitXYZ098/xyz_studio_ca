import Link from "next/link";
import { buildMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";
import { JsonLd } from "@/components/common/JsonLd";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { MultiStepLeadForm } from "@/components/forms/MultiStepLeadForm";

export const metadata = buildMetadata({
  title: "Contact XYZ Studio | Free Audit or Project Quote",
  description:
    "Tell us about your website, app, SEO, social media or ads project. We reply within one business day with a plain-English audit or written quote.",
  path: "/contact",
  ogImage: "https://thexyzstudio.ca/assets/og/Contact.jpg",
});

export default function ContactPage() {
  const accent = SITE_CONFIG.accent;

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      {/* Hero + Contact Cards */}
      <section aria-labelledby="ct-h1" style={{ background: "#15120F", color: "#FDF9F4" }}>
        <div
          className="xyz-container xyz-hero-pad"
          style={{ paddingTop: "64px", paddingBottom: "72px" }}
        >
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Contact" }]} />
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
            Contact XYZ Studio
          </p>
          <h1
            id="ct-h1"
            className="xyz-h1-68"
            style={{
              margin: "0 0 20px",
              fontFamily: "var(--font-sora), Sora, sans-serif",
              fontSize: "68px",
              lineHeight: 1.02,
              letterSpacing: "-0.035em",
              fontWeight: 800,
              maxWidth: "960px",
            }}
          >
            Tell us what you want to <span style={{ color: accent }}>build or grow</span>
          </h1>
          <p
            style={{
              margin: "0 0 36px",
              fontSize: "19px",
              color: "#D9D0C6",
              maxWidth: "740px",
            }}
          >
            Ask for a free website and marketing audit, a fixed written quote, or a 30-minute strategy call. We reply within one business day.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
              gap: "16px",
            }}
          >
            <div
              style={{
                background: "#211C18",
                border: "1px solid #3A322B",
                borderRadius: "22px",
                padding: "22px",
              }}
            >
              <p style={{ margin: "0 0 6px", fontSize: "13px", color: accent, fontWeight: 700 }}>
                EMAIL
              </p>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                style={{ fontSize: "18px", fontWeight: 700, textDecoration: "none" }}
              >
                {SITE_CONFIG.email}
              </a>
              <p style={{ margin: "6px 0 0", fontSize: "14px", color: "#A89B8E" }}>
                Replies within 1 business day
              </p>
            </div>
            <div
              style={{
                background: "#211C18",
                border: "1px solid #3A322B",
                borderRadius: "22px",
                padding: "22px",
              }}
            >
              <p style={{ margin: "0 0 6px", fontSize: "13px", color: accent, fontWeight: 700 }}>
                PHONE
              </p>
              <a
                href={SITE_CONFIG.phoneHref}
                style={{ fontSize: "18px", fontWeight: 700, textDecoration: "none" }}
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
              <p style={{ margin: "6px 0 0", fontSize: "14px", color: "#A89B8E" }}>
                {SITE_CONFIG.hours}
              </p>
            </div>
            <div
              style={{
                background: "#211C18",
                border: "1px solid #3A322B",
                borderRadius: "22px",
                padding: "22px",
              }}
            >
              <p style={{ margin: "0 0 6px", fontSize: "13px", color: accent, fontWeight: 700 }}>
                BOOK A CALL
              </p>
              <Link
                href="/book"
                style={{ fontSize: "18px", fontWeight: 700, textDecoration: "none" }}
              >
                Schedule a 30-min video call →
              </Link>
              <p style={{ margin: "6px 0 0", fontSize: "14px", color: "#A89B8E" }}>
                Pick a time slot online
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Multi-Step Form */}
      <MultiStepLeadForm variant="contact" />

      {/* Direct Office / Locations note */}
      <section aria-label="Studio locations" style={{ background: "#F5ECE2", color: "#15120F" }}>
        <div
          className="xyz-container"
          style={{
            paddingTop: "48px",
            paddingBottom: "56px",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div>
            <h2 style={{ margin: "0 0 6px", fontFamily: "var(--font-sora), Sora, sans-serif", fontSize: "24px" }}>
              Working across Canada from Vancouver, BC
            </h2>
            <p style={{ margin: 0, color: "#4A4038" }}>
              {SITE_CONFIG.address.street}, {SITE_CONFIG.address.city},{" "}
              {SITE_CONFIG.address.region} {SITE_CONFIG.address.postalCode} · Remote calls across Canada
            </p>
          </div>
          <Link
            href="/locations"
            style={{
              textDecoration: "none",
              fontWeight: 700,
              padding: "12px 20px",
              borderRadius: "999px",
              background: "#15120F",
              color: "#FFFFFF",
            }}
          >
            See areas we serve →
          </Link>
        </div>
      </section>
    </>
  );
}
