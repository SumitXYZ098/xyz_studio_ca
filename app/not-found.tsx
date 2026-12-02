import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";
import NotFoundSearch from "@/components/interactive/NotFoundSearch";

const POPULAR_DESTINATIONS = [
  { href: "/services", label: "All Services & Pricing" },
  { href: "/work", label: "Case Studies & Work" },
  { href: "/industries", label: "Industries We Serve" },
  { href: "/blog", label: "Guides & Blog" },
  { href: "/contact", label: "Contact & Free Audit" },
  { href: "/book", label: "Book a Strategy Call" },
];

export default function NotFound() {
  const accent = SITE_CONFIG.accent;

  return (
    <section aria-labelledby="nf-h1" style={{ background: "#15120F", color: "#FDF9F4" }}>
      <div
        className="xyz-container-narrow-d xyz-sec-pad"
        style={{
          paddingTop: "80px",
          paddingBottom: "96px",
          textAlign: "center",
        }}
      >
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
          404 · Page not found
        </p>
        <h1
          id="nf-h1"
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
          This page drifted out of orbit
        </h1>
        <p style={{ margin: "0 auto 30px", fontSize: "18px", color: "#D9D0C6", maxWidth: "600px" }}>
          The link may have moved or the URL might have a typo. Search our guides below or jump to a popular page.
        </p>

        <NotFoundSearch />

        <div
          style={{
            marginTop: "36px",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "10px",
          }}
        >
          {POPULAR_DESTINATIONS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                textDecoration: "none",
                padding: "11px 18px",
                borderRadius: "999px",
                background: "#211C18",
                border: "1px solid #3A322B",
                color: "#FFFFFF",
                fontWeight: 600,
                fontSize: "14px",
              }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
