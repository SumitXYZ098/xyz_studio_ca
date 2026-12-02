import Link from "next/link";
import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";
import ThankYouRef from "@/components/interactive/ThankYouRef";

export const metadata = buildMetadata({
  title: "Thank You | XYZ Studio",
  description:
    "Your request has been received by XYZ Studio. Our team will reply within one business day.",
  path: "/thank-you",
  noindex: true,
});

export default function ThankYouPage() {
  const accent = SITE_CONFIG.accent;

  return (
    <section aria-labelledby="ty-h1" style={{ background: "#15120F", color: "#FDF9F4" }}>
      <div
        className="xyz-container-narrow-d xyz-sec-pad"
        style={{ paddingTop: "80px", paddingBottom: "96px" }}
      >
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
          Request received
        </p>
        <h1
          id="ty-h1"
          className="xyz-h1-64"
          style={{
            margin: "0 0 18px",
            fontFamily: "var(--font-sora), Sora, sans-serif",
            fontSize: "64px",
            lineHeight: 1.03,
            letterSpacing: "-0.035em",
            fontWeight: 800,
          }}
        >
          Thanks — we&apos;ve got your <span style={{ color: accent }}>request</span>
        </h1>
        <p style={{ margin: "0 0 24px", fontSize: "19px", color: "#D9D0C6", maxWidth: "680px" }}>
          A real strategist at XYZ Studio will review your details and get back to you within one business day (usually sooner).
        </p>

        <Suspense fallback={null}>
          <ThankYouRef />
        </Suspense>

        <div
          style={{
            background: "#211C18",
            border: "1px solid #3A322B",
            borderRadius: "24px",
            padding: "28px",
            marginBottom: "32px",
          }}
        >
          <h2 style={{ margin: "0 0 16px", fontFamily: "var(--font-sora), Sora, sans-serif", fontSize: "24px" }}>
            What happens next
          </h2>
          <ol style={{ margin: 0, paddingLeft: "20px", lineHeight: 1.85, color: "#EFE8E0" }}>
            <li>
              <strong>Review (Today):</strong> We check your website, Google Business Profile and search visibility.
            </li>
            <li>
              <strong>Action Plan (Within 48h):</strong> You receive clear notes on what is costing you leads and what will move the needle first.
            </li>
            <li>
              <strong>No-pressure chat:</strong> Want to talk live sooner? Book a time or call {SITE_CONFIG.phoneDisplay}.
            </li>
          </ol>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          <Link
            href="/book"
            style={{
              background: accent,
              color: "#15120F",
              textDecoration: "none",
              fontWeight: 700,
              padding: "14px 24px",
              borderRadius: "999px",
            }}
          >
            Book a 30-min call now →
          </Link>
          <Link
            href="/work"
            style={{
              border: "1px solid #3A322B",
              color: "#FFFFFF",
              textDecoration: "none",
              fontWeight: 600,
              padding: "14px 22px",
              borderRadius: "999px",
            }}
          >
            Browse our case studies
          </Link>
          <Link
            href="/"
            style={{
              border: "1px solid #3A322B",
              color: "#FFFFFF",
              textDecoration: "none",
              fontWeight: 600,
              padding: "14px 22px",
              borderRadius: "999px",
            }}
          >
            Back home
          </Link>
        </div>
      </div>
    </section>
  );
}
