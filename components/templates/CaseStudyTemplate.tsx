import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";
import type { CaseStudyDetail } from "@/lib/work-data";
import { getBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/common/JsonLd";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { CtaBanner } from "@/components/common/CtaBanner";

export default function CaseStudyTemplate({
  study,
}: {
  study: CaseStudyDetail;
}) {
  const path = `/work/${study.slug}`;
  const isExternalLive = study.liveHref.startsWith("http");

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: study.breadcrumbLabel, path },
        ])}
      />

      {/* Hero */}
      <section aria-labelledby="cs-h1" style={{ background: "#15120F", color: "#FDF9F4" }}>
        <div className="xyz-container xyz-hero-pad" style={{ paddingTop: "56px", paddingBottom: "80px" }}>
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/work", label: "Work" },
              { label: study.breadcrumbLabel },
            ]}
          />
          <p
            style={{
              margin: "0 0 12px",
              fontSize: "14px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: SITE_CONFIG.accent,
            }}
          >
            {study.eyebrow}
          </p>
          <h1
            id="cs-h1"
            className="xyz-h1-60"
            style={{
              margin: "0 0 18px",
              fontFamily: "Sora, sans-serif",
              fontSize: "60px",
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              fontWeight: 800,
              maxWidth: "960px",
            }}
          >
            {study.title}
          </h1>
          <p style={{ margin: "0 0 36px", fontSize: "19px", color: "#D9D0C6", maxWidth: "740px" }}>
            {study.subtitle}
          </p>

          <dl
            style={{
              margin: "0 0 36px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 190px), 1fr))",
              gap: "12px",
            }}
          >
            {study.meta.map((m) => (
              <div
                key={m.label}
                style={{
                  background: "#211C18",
                  border: "1px solid #3A322B",
                  borderRadius: "18px",
                  padding: "16px 18px",
                }}
              >
                <dt style={{ fontSize: "13px", color: "#A89B8E", marginBottom: "4px" }}>
                  {m.label}
                </dt>
                <dd style={{ margin: 0, fontWeight: 700, fontSize: "15px" }}>
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>

          <div
            role="img"
            aria-label={study.heroAria}
            style={{
              height: "360px",
              borderRadius: "28px",
              background: "#211C18",
              border: "1px dashed #3A322B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#A89B8E",
              fontWeight: 700,
              fontSize: "16px",
              padding: "24px",
              textAlign: "center",
            }}
          >
            {study.heroSlot}
          </div>
        </div>
      </section>

      {/* Challenge & Goals */}
      <section aria-labelledby="cs-ch" style={{ background: "#FBF4EC", color: "#15120F" }}>
        <div
          className="xyz-container xyz-sec-pad xyz-gap-32"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
            gap: "36px",
          }}
        >
          <div>
            <p
              style={{
                margin: "0 0 10px",
                fontSize: "14px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: SITE_CONFIG.accent,
              }}
            >
              The challenge
            </p>
            <h2
              id="cs-ch"
              className="xyz-h2-40"
              style={{
                margin: "0 0 16px",
                fontFamily: "Sora, sans-serif",
                fontSize: "40px",
                lineHeight: 1.1,
              }}
            >
              {study.challengeHeading}
            </h2>
            <p style={{ margin: 0, fontSize: "17px", color: "#4A4038", lineHeight: 1.65 }}>
              {study.challengeBody}
            </p>
          </div>

          <div
            style={{
              background: "#FFFFFF",
              borderRadius: "24px",
              padding: "28px",
            }}
          >
            <h3 style={{ margin: "0 0 14px", fontFamily: "Sora, sans-serif", fontSize: "22px" }}>
              Project goals
            </h3>
            <ul style={{ margin: 0, paddingLeft: "18px", lineHeight: 1.8, color: "#4A4038" }}>
              {study.goals.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section aria-labelledby="cs-app" style={{ background: "#15120F", color: "#FDF9F4" }}>
        <div className="xyz-container xyz-sec-pad">
          <h2
            id="cs-app"
            className="xyz-h2-40"
            style={{
              margin: "0 0 28px",
              fontFamily: "Sora, sans-serif",
              fontSize: "40px",
            }}
          >
            How we built it
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
              gap: "16px",
            }}
          >
            {study.approachSteps.map((st) => (
              <div
                key={st.n}
                style={{
                  background: "#211C18",
                  border: "1px solid #3A322B",
                  borderRadius: "24px",
                  padding: "24px",
                }}
              >
                <span style={{ color: SITE_CONFIG.accent, fontWeight: 800, fontSize: "14px" }}>
                  {st.n}
                </span>
                <h3 style={{ margin: "8px 0 8px", fontFamily: "Sora, sans-serif", fontSize: "20px" }}>
                  {st.title}
                </h3>
                <p style={{ margin: 0, fontSize: "15px", color: "#D9D0C6" }}>
                  {st.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section aria-labelledby="cs-del" style={{ background: "#FBF4EC", color: "#15120F" }}>
        <div className="xyz-container xyz-sec-pad">
          <h2
            id="cs-del"
            className="xyz-h2-40"
            style={{
              margin: "0 0 28px",
              fontFamily: "Sora, sans-serif",
              fontSize: "40px",
            }}
          >
            What shipped
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
              gap: "16px",
            }}
          >
            {study.deliverables.map((d) => (
              <div
                key={d.title}
                style={{
                  background: "#FFFFFF",
                  borderRadius: "22px",
                  padding: "24px",
                }}
              >
                <h3 style={{ margin: "0 0 8px", fontFamily: "Sora, sans-serif", fontSize: "20px" }}>
                  {d.title}
                </h3>
                <p style={{ margin: 0, fontSize: "15px", color: "#4A4038" }}>
                  {d.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results & Quote */}
      <section aria-labelledby="cs-res" style={{ background: "#15120F", color: "#FDF9F4" }}>
        <div className="xyz-container xyz-sec-pad">
          <h2
            id="cs-res"
            className="xyz-h2-40"
            style={{
              margin: "0 0 28px",
              fontFamily: "Sora, sans-serif",
              fontSize: "40px",
            }}
          >
            Results
          </h2>
          <dl
            style={{
              margin: "0 0 32px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
              gap: "16px",
            }}
          >
            {study.results.map((r) => (
              <div
                key={r.label}
                style={{
                  background: "#211C18",
                  border: "1px solid #3A322B",
                  borderRadius: "22px",
                  padding: "24px",
                }}
              >
                <dd
                  style={{
                    margin: "0 0 6px",
                    fontFamily: "Sora, sans-serif",
                    fontSize: "40px",
                    fontWeight: 800,
                    color: SITE_CONFIG.accent,
                  }}
                >
                  {r.value}
                </dd>
                <dt style={{ fontSize: "14px", color: "#D9D0C6" }}>{r.label}</dt>
              </div>
            ))}
          </dl>

          <blockquote
            style={{
              margin: "0 0 32px",
              background: "#211C18",
              borderRadius: "24px",
              padding: "28px",
              borderLeft: `4px solid ${SITE_CONFIG.accent}`,
            }}
          >
            <p style={{ margin: "0 0 10px", fontSize: "20px", lineHeight: 1.5 }}>
              “{study.quote}”
            </p>
            <footer style={{ fontSize: "14px", color: "#A89B8E", fontWeight: 600 }}>
              — {study.quoteAuthor}
            </footer>
          </blockquote>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "16px",
              paddingTop: "20px",
              borderTop: "1px solid #2C2520",
            }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {study.techTags.map((t) => (
                <span
                  key={t}
                  style={{
                    padding: "6px 12px",
                    borderRadius: "999px",
                    background: "#211C18",
                    fontSize: "13px",
                    color: "#D9D0C6",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              {isExternalLive ? (
                <a
                  href={study.liveHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    padding: "12px 20px",
                    borderRadius: "999px",
                    background: SITE_CONFIG.accent,
                    color: "#15120F",
                    fontWeight: 700,
                    textDecoration: "none",
                  }}
                >
                  {study.liveLabel} ↗
                </a>
              ) : (
                <Link
                  href={study.liveHref}
                  style={{
                    padding: "12px 20px",
                    borderRadius: "999px",
                    background: SITE_CONFIG.accent,
                    color: "#15120F",
                    fontWeight: 700,
                    textDecoration: "none",
                  }}
                >
                  {study.liveLabel} →
                </Link>
              )}
              <Link
                href={study.nextCase.href}
                style={{
                  padding: "12px 20px",
                  borderRadius: "999px",
                  border: "1px solid #3A322B",
                  color: "#FFFFFF",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Next: {study.nextCase.name} →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Want results like this for your business?"
        body="Tell us what you are building or trying to grow. We will send a plain-English roadmap within 48 hours."
      />
    </>
  );
}
