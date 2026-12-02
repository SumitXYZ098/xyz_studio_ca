import { buildMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";
import { JsonLd } from "@/components/common/JsonLd";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import BookCallClient from "@/components/interactive/BookCallClient";

export const metadata = buildMetadata({
  title: "Book a Strategy Call | XYZ Studio",
  description:
    "Schedule a free 30-minute discovery call or live website and marketing teardown with XYZ Studio.",
  path: "/book",
  ogImage: "https://thexyzstudio.ca/assets/og/Book.jpg",
});

export default function BookPage() {
  const accent = SITE_CONFIG.accent;

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Book a call", path: "/book" },
        ])}
      />

      <section aria-labelledby="bk-h1" style={{ background: "#15120F", color: "#FDF9F4" }}>
        <div
          className="xyz-container xyz-hero-pad"
          style={{ paddingTop: "64px", paddingBottom: "72px" }}
        >
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Book a call" }]} />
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
            Free 30-minute session
          </p>
          <h1
            id="bk-h1"
            className="xyz-h1-64"
            style={{
              margin: "0 0 18px",
              fontFamily: "var(--font-sora), Sora, sans-serif",
              fontSize: "64px",
              lineHeight: 1.03,
              letterSpacing: "-0.035em",
              fontWeight: 800,
              maxWidth: "920px",
            }}
          >
            Pick a call type &amp; <span style={{ color: accent }}>book your slot</span>
          </h1>
          <p style={{ margin: 0, fontSize: "19px", color: "#D9D0C6", maxWidth: "720px" }}>
            No pushy sales scripts. You will speak directly with the strategist who audits your website, rankings, social or ad campaigns.
          </p>
        </div>
      </section>

      <BookCallClient />
    </>
  );
}
