import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";
import type { LegalPageData } from "@/lib/legal-data";
import { getBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/common/JsonLd";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";

const LEGAL_LINKS = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
  { href: "/cookie-policy", label: "Cookie Policy" },
  { href: "/accessibility", label: "Accessibility" },
];

export default function LegalPageTemplate({
  legal,
}: {
  legal: LegalPageData;
}) {
  const path = `/${legal.slug}`;

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: legal.breadcrumb, path },
        ])}
      />

      {/* Hero */}
      <section aria-labelledby="leg-h1" style={{ background: "#15120F", color: "#FDF9F4" }}>
        <div
          className="xyz-container xyz-hero-pad xyz-gap-32"
          style={{
            paddingTop: "56px",
            paddingBottom: "64px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "32px",
          }}
        >
          <div style={{ flex: "999 1 540px", minWidth: 0 }}>
            <Breadcrumbs
              items={[{ href: "/", label: "Home" }, { label: legal.breadcrumb }]}
            />
            <h1
              id="leg-h1"
              className="xyz-h1-52"
              style={{
                margin: "0 0 18px",
                fontFamily: "Sora, sans-serif",
                fontSize: "52px",
                lineHeight: 1.06,
                letterSpacing: "-0.03em",
                fontWeight: 800,
              }}
            >
              {legal.title}
            </h1>
            <div
              style={{
                background: "#211C18",
                border: "1px solid #3A322B",
                borderRadius: "20px",
                padding: "20px 24px",
                maxWidth: "780px",
              }}
            >
              <p
                style={{
                  margin: "0 0 6px",
                  fontSize: "13px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: SITE_CONFIG.accent,
                }}
              >
                In short
              </p>
              <p style={{ margin: 0, fontSize: "16px", color: "#EFE8E0", lineHeight: 1.6 }}>
                {legal.shortSummary}
              </p>
            </div>
          </div>

          <div
            style={{
              flex: "1 1 300px",
              maxWidth: "380px",
              width: "100%",
              minWidth: 0,
              margin: "0 auto",
            }}
          >
            <div
              className="bob"
              style={{
                position: "relative",
                aspectRatio: "1200 / 896",
                borderRadius: "24px",
                overflow: "hidden",
              }}
            >
              <Image
                src={
                  (
                    {
                      "privacy-policy": "/assets/legal-shield.jpg",
                      terms: "/assets/landing-pages-3d.jpg",
                      "cookie-policy": "/assets/about-hero-3d.jpg",
                      accessibility: "/assets/work-hero-3d.jpg",
                    } as Record<string, string>
                  )[legal.slug] || "/assets/legal-shield.jpg"
                }
                alt={`3D ${legal.breadcrumb} illustration`}
                fill
                sizes="(max-width: 760px) 100vw, 380px"
                priority
                style={{ objectFit: "cover", mixBlendMode: "lighten" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Content + Sticky Sidebar */}
      <section style={{ background: "#FBF4EC", color: "#15120F" }}>
        <div
          className="xyz-container xyz-sec-pad xyz-gap-32"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 260px) minmax(0, 1fr)",
            gap: "40px",
            alignItems: "start",
          }}
        >
          <aside className="xyz-sticky-aside" style={{ position: "sticky", top: "24px" }}>
            <div
              style={{
                background: "#FFFFFF",
                borderRadius: "20px",
                padding: "20px",
                marginBottom: "16px",
              }}
            >
              <p
                style={{
                  margin: "0 0 12px",
                  fontSize: "13px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  color: "#5E544A",
                }}
              >
                On this page
              </p>
              <nav aria-label="Sections" style={{ display: "grid", gap: "8px" }}>
                {legal.sections.map((sec, idx) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    style={{
                      textDecoration: "none",
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "#15120F",
                    }}
                  >
                    {idx + 1}. {sec.heading}
                  </a>
                ))}
              </nav>
            </div>

            <div
              style={{
                background: "#FFFFFF",
                borderRadius: "20px",
                padding: "20px",
              }}
            >
              <p
                style={{
                  margin: "0 0 12px",
                  fontSize: "13px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  color: "#5E544A",
                }}
              >
                Legal policies
              </p>
              <nav aria-label="Legal policies" style={{ display: "grid", gap: "8px" }}>
                {LEGAL_LINKS.map((l) => {
                  const active = l.href === path;
                  return (
                    <Link
                      key={l.href}
                      href={l.href}
                      style={{
                        textDecoration: "none",
                        fontSize: "14px",
                        fontWeight: active ? 800 : 500,
                        color: active ? SITE_CONFIG.accent : "#15120F",
                      }}
                    >
                      {l.label}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </aside>

          <article style={{ minWidth: 0, display: "grid", gap: "28px" }}>
            {legal.sections.map((sec, idx) => (
              <section
                key={sec.id}
                id={sec.id}
                style={{
                  background: "#FFFFFF",
                  borderRadius: "24px",
                  padding: "28px",
                }}
              >
                <h2
                  style={{
                    margin: "0 0 14px",
                    fontFamily: "Sora, sans-serif",
                    fontSize: "26px",
                  }}
                >
                  {idx + 1}. {sec.heading}
                </h2>
                {sec.paragraphs?.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    style={{
                      margin: "0 0 12px",
                      fontSize: "16px",
                      lineHeight: 1.65,
                      color: "#4A4038",
                    }}
                  >
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: "20px",
                      lineHeight: 1.75,
                      fontSize: "16px",
                      color: "#4A4038",
                    }}
                  >
                    {sec.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div
              style={{
                background: "#15120F",
                color: "#FFFFFF",
                borderRadius: "24px",
                padding: "28px",
              }}
            >
              <h2
                style={{
                  margin: "0 0 8px",
                  fontFamily: "Sora, sans-serif",
                  fontSize: "24px",
                }}
              >
                Questions or privacy requests?
              </h2>
              <p style={{ margin: "0 0 14px", color: "#D9D0C6" }}>
                Email{" "}
                <a href={`mailto:${SITE_CONFIG.privacyEmail}`} style={{ color: SITE_CONFIG.accent }}>
                  {SITE_CONFIG.privacyEmail}
                </a>{" "}
                or call {SITE_CONFIG.phoneDisplay}.
              </p>
              <Link
                href="/contact"
                style={{
                  display: "inline-block",
                  background: SITE_CONFIG.accent,
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: 700,
                  padding: "11px 20px",
                  borderRadius: "10px",
                }}
              >
                Contact our team →
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
