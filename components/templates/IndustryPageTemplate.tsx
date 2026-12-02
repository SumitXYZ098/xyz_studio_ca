import Image from "next/image";
import Link from "next/link";
import { localizeText, SITE_CONFIG } from "@/lib/site-config";
import type { IndustryData } from "@/lib/industries-data";
import { getBreadcrumbSchema, getFaqSchema } from "@/lib/seo";
import { JsonLd } from "@/components/common/JsonLd";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { TrustStrip } from "@/components/common/TrustStrip";
import { FaqSection } from "@/components/common/FaqSection";
import { CtaBanner } from "@/components/common/CtaBanner";
import { QuickPlanForm } from "@/components/forms/QuickPlanForm";
import { QuickCheckQuiz } from "@/components/interactive/QuickCheckQuiz";

const DEFAULT_INDUSTRY_OPTS = [
  "A new or faster website",
  "Local SEO & Google Maps",
  "Social media & content",
  "Google, Meta or TikTok ads",
  "Not sure — audit everything",
];

import type { ProvinceCode } from "@/lib/geo";

export default function IndustryPageTemplate({
  industry,
  nicheLabel,
  nicheSlug,
  geoCity,
  geoProv,
}: {
  industry: IndustryData;
  nicheLabel?: string;
  nicheSlug?: string;
  geoCity?: string;
  geoProv?: ProvinceCode;
}) {
  const city = geoCity ?? industry.city;
  const prov = geoProv ?? industry.prov;
  const loc = (s: string) => localizeText(s, city, prov);

  const canonicalPath = nicheSlug
    ? `/industries/${industry.slug}/${nicheSlug}`
    : industry.seo.path;

  const breadcrumbs = nicheLabel
    ? [
        { href: "/", label: "Home" },
        { href: "/industries", label: "Industries" },
        { href: `/industries/${industry.slug}`, label: industry.bcCurrent },
        { label: nicheLabel },
      ]
    : [
        { href: "/", label: "Home" },
        { href: "/industries", label: "Industries" },
        { label: industry.bcCurrent },
      ];

  const localizedFaqs = industry.faqs.map((f) => ({
    q: loc(f.q),
    a: loc(f.a),
  }));

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema(
          breadcrumbs.map((b) => ({
            name: b.label,
            path: b.href ?? canonicalPath,
          }))
        )}
      />
      <JsonLd data={getFaqSchema(localizedFaqs)} />

      {/* Hero */}
      <section aria-labelledby="ind-h1" style={{ background: "#15120F", color: "#FDF9F4" }}>
        <div
          className="xyz-container xyz-hero-pad xyz-gap-32"
          style={{
            paddingTop: "56px",
            paddingBottom: "80px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
            gap: "36px",
            alignItems: "start",
          }}
        >
          <div>
            <Breadcrumbs items={breadcrumbs} />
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
              {nicheLabel
                ? `Specialized playbook · ${nicheLabel}`
                : loc(industry.eyebrow)}
            </p>
            <h1
              id="ind-h1"
              className="xyz-h1-52"
              style={{
                margin: "0 0 18px",
                fontFamily: "Sora, sans-serif",
                fontSize: "52px",
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                fontWeight: 800,
              }}
            >
              {nicheLabel
                ? `Websites, SEO & Ads for ${nicheLabel} in ${city}`
                : loc(industry.h1)}
            </h1>
            <p
              style={{
                margin: "0 0 24px",
                fontSize: "18px",
                color: "#D9D0C6",
                lineHeight: 1.6,
              }}
            >
              {loc(industry.heroIntro)}
            </p>

            {nicheLabel && (
              <div style={{ marginBottom: "22px" }}>
                <Link
                  href={`/industries/${industry.slug}`}
                  style={{
                    color: SITE_CONFIG.accent,
                    fontWeight: 700,
                    fontSize: "14px",
                    textDecoration: "none",
                  }}
                >
                  ← Back to {industry.bcCurrent} playbook
                </Link>
              </div>
            )}

            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {industry.heroTags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    padding: "7px 14px",
                    borderRadius: "999px",
                    background: "#211C18",
                    border: "1px solid #3A322B",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "#EFE8E0",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <QuickPlanForm
            kicker={loc(industry.formKicker)}
            title={loc(industry.formTitle)}
            options={(industry.opts ?? DEFAULT_INDUSTRY_OPTS).map(loc)}
            contextTitle={
              nicheLabel
                ? `${industry.bcCurrent} — ${nicheLabel}`
                : industry.bcCurrent
            }
            bookHref="/book"
          />
        </div>
      </section>

      <TrustStrip />

      {/* Challenges */}
      <section aria-labelledby="ind-ch" style={{ background: "#FBF4EC", color: "#15120F" }}>
        <div className="xyz-container xyz-sec-pad">
          <h2
            id="ind-ch"
            className="xyz-h2-44"
            style={{
              margin: "0 0 28px",
              fontFamily: "Sora, sans-serif",
              fontSize: "44px",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: "820px",
            }}
          >
            {loc(industry.chTitle)}
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
              gap: "16px",
            }}
          >
            {industry.chCards.map((c) => (
              <div
                key={loc(c.title)}
                style={{
                  background: "#FFFFFF",
                  borderRadius: "24px",
                  padding: "26px",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 8px",
                    fontFamily: "Sora, sans-serif",
                    fontSize: "20px",
                  }}
                >
                  {loc(c.title)}
                </h3>
                <p style={{ margin: 0, fontSize: "15px", color: "#4A4038", lineHeight: 1.6 }}>
                  {loc(c.body)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Search & AI Queries */}
      <section aria-labelledby="ind-search" style={{ background: "#15120F", color: "#FDF9F4" }}>
        <div
          className="xyz-container xyz-sec-pad xyz-gap-32"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
            gap: "32px",
            alignItems: "center",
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
              Google + AI search intent
            </p>
            <h2
              id="ind-search"
              className="xyz-h2-40"
              style={{
                margin: "0 0 14px",
                fontFamily: "Sora, sans-serif",
                fontSize: "40px",
                lineHeight: 1.1,
              }}
            >
              {loc(industry.searchSubTitle)}
            </h2>
            <p style={{ margin: 0, fontSize: "17px", color: "#D9D0C6", lineHeight: 1.6 }}>
              {loc(industry.searchSubDesc)}
            </p>
          </div>

          <div
            style={{
              background: "#211C18",
              border: "1px solid #3A322B",
              borderRadius: "24px",
              padding: "26px",
            }}
          >
            <p
              style={{
                margin: "0 0 12px",
                fontSize: "13px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: SITE_CONFIG.accent,
              }}
            >
              Real buyer searches we rank you for
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "20px" }}>
              {industry.searchQueries.map((q) => (
                <span
                  key={loc(q)}
                  style={{
                    padding: "8px 14px",
                    borderRadius: "999px",
                    background: "#15120F",
                    border: "1px solid #3A322B",
                    fontSize: "14px",
                    color: "#EFE8E0",
                  }}
                >
                  “{loc(q)}”
                </span>
              ))}
            </div>
            <div
              style={{
                background: "#15120F",
                borderRadius: "16px",
                padding: "16px",
                borderLeft: `4px solid ${SITE_CONFIG.accent}`,
              }}
            >
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: 700,
                  color: SITE_CONFIG.accent,
                  marginBottom: "4px",
                }}
              >
                AI prompt example (ChatGPT / Perplexity)
              </div>
              <div style={{ fontSize: "15px", color: "#FFFFFF" }}>
                “{loc(industry.aiPrompt)}”
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Growth Plan Cards */}
      <section aria-labelledby="ind-plan" style={{ background: "#F5ECE2", color: "#15120F" }}>
        <div className="xyz-container xyz-sec-pad">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "32px",
              marginBottom: "36px",
            }}
          >
            <div style={{ flex: "1.35 1 460px", minWidth: 0 }}>
              <h2
                id="ind-plan"
                className="xyz-h2-44"
                style={{
                  margin: "0 0 14px",
                  fontFamily: "Sora, sans-serif",
                  fontSize: "44px",
                  lineHeight: 1.08,
                }}
              >
                {loc(industry.planTitle)}
              </h2>
              <div style={{ color: "#4A4038", fontSize: "17px" }}>
                {industry.planParas.map((p, idx) => (
                  <p key={idx} style={{ margin: "0 0 10px" }}>
                    {loc(p)}
                  </p>
                ))}
              </div>
            </div>

            <div
              className="bob"
              style={{
                flex: "0.85 1 320px",
                maxWidth: "420px",
                width: "100%",
                margin: "0 auto",
              }}
            >
              <Image
                src={
                  (
                    {
                      "trades-home-services": "/assets/work/trades-showcase.jpg",
                      "real-estate": "/assets/work/bcrealestatemarket.png",
                      "clinics-wellness": "/assets/industry-growth-3d.jpg",
                      "restaurants-cafes": "/assets/industry-restaurants-3d.jpg",
                      "gyms-fitness": "/assets/industry-gyms-3d.jpg",
                      "professional-services": "/assets/industry-professional-3d.jpg",
                      "ecommerce-retail": "/assets/work/ecom-showcase.jpg",
                      "startups-tech": "/assets/industry-startups-3d.jpg",
                    } as Record<string, string>
                  )[industry.slug] || "/assets/industry-growth-3d.jpg"
                }
                alt={`3D ${loc(industry.bcCurrent)} digital growth showcase`}
                width={960}
                height={720}
                sizes="(max-width: 760px) 100vw, 420px"
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                  borderRadius: "24px",
                  mixBlendMode: "multiply",
                }}
              />
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 290px), 1fr))",
              gap: "18px",
            }}
          >
            {industry.planCards.map((card, idx) => {
              const isDark = idx % 2 === 0;
              const ctaLabel = loc(card.cta).replace(/\s*→\s*$/, "");
              return (
                <div
                  key={loc(card.title)}
                  style={{
                    background: isDark ? "#15120F" : "#FFFFFF",
                    color: isDark ? "#FFFFFF" : "#15120F",
                    borderRadius: "26px",
                    padding: "28px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "20px",
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontSize: "12px",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        color: SITE_CONFIG.accent,
                      }}
                    >
                      {loc(card.eyebrow)}
                    </span>
                    <h3
                      style={{
                        margin: "8px 0 14px",
                        fontFamily: "Sora, sans-serif",
                        fontSize: "24px",
                      }}
                    >
                      {loc(card.title)}
                    </h3>
                    <ul
                      style={{
                        margin: 0,
                        paddingLeft: "18px",
                        lineHeight: 1.75,
                        fontSize: "15px",
                        color: isDark ? "#D9D0C6" : "#4A4038",
                      }}
                    >
                      {card.points.map((pt) => (
                        <li key={loc(pt)}>{loc(pt)}</li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href={card.href}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                      textAlign: "center",
                      padding: "13px 16px",
                      borderRadius: "999px",
                      background: isDark ? SITE_CONFIG.accent : "#15120F",
                      color: "#FFFFFF",
                      fontWeight: 700,
                      fontSize: "clamp(13.5px, 3.5vw, 15px)",
                      lineHeight: 1.25,
                      textDecoration: "none",
                    }}
                  >
                    <span>{ctaLabel}</span>
                    <span aria-hidden="true" style={{ flexShrink: 0 }}>
                      →
                    </span>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Conversion Features */}
      <section aria-labelledby="ind-ft" style={{ background: "#FBF4EC", color: "#15120F" }}>
        <div className="xyz-container xyz-sec-pad">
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
            {loc(industry.ftEyebrow)}
          </p>
          <h2
            id="ind-ft"
            className="xyz-h2-44"
            style={{
              margin: "0 0 28px",
              fontFamily: "Sora, sans-serif",
              fontSize: "44px",
              lineHeight: 1.08,
            }}
          >
            {loc(industry.ftTitle)}
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
              gap: "16px",
            }}
          >
            {industry.ftCards.map((ft) => (
              <div
                key={loc(ft.title)}
                style={{
                  background: "#FFFFFF",
                  borderRadius: "22px",
                  padding: "24px",
                }}
              >
                <span style={{ fontWeight: 800, color: SITE_CONFIG.accent, fontSize: "14px" }}>
                  {ft.n}
                </span>
                <h3
                  style={{
                    margin: "8px 0 8px",
                    fontFamily: "Sora, sans-serif",
                    fontSize: "20px",
                  }}
                >
                  {loc(ft.title)}
                </h3>
                <p style={{ margin: 0, fontSize: "15px", color: "#4A4038", lineHeight: 1.6 }}>
                  {loc(ft.body)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Case Study */}
      <section aria-labelledby="ind-cs" style={{ background: "#15120F", color: "#FDF9F4" }}>
        <div
          className="xyz-container"
          style={{ paddingTop: "56px", paddingBottom: "56px" }}
        >
          <div
            className="xyz-card-pad-32"
            style={{
              background: "#211C18",
              border: "1px solid #3A322B",
              borderRadius: "24px",
              padding: "32px 36px",
              display: "flex",
              flexWrap: "wrap",
              gap: "24px 48px",
              alignItems: "center",
            }}
          >
            <div style={{ flex: "0 1 240px", minWidth: "180px" }}>
              <p
                style={{
                  margin: "0 0 6px",
                  fontSize: "13px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  color: SITE_CONFIG.accent,
                }}
              >
                {loc(industry.csLabel)}
              </p>
              <div
                style={{
                  fontFamily: "Sora, sans-serif",
                  fontSize: "52px",
                  lineHeight: 1,
                  fontWeight: 800,
                  color: SITE_CONFIG.accent,
                }}
              >
                {loc(industry.csMetric)}
              </div>
            </div>
            <div style={{ flex: "1 1 420px", minWidth: 0 }}>
              <h2
                id="ind-cs"
                style={{
                  margin: "0 0 10px",
                  fontFamily: "Sora, sans-serif",
                  fontSize: "26px",
                  lineHeight: 1.2,
                }}
              >
                {loc(industry.csTitle)}
              </h2>
              <p style={{ margin: "0 0 16px", color: "#D9D0C6", fontSize: "16px", lineHeight: 1.55 }}>
                “{loc(industry.csQuote)}”
              </p>
              <Link
                href="/work"
                style={{
                  color: SITE_CONFIG.accent,
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                Read related case studies →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <QuickCheckQuiz
        variant="industry"
        title={loc(industry.chkTitle)}
        questions={industry.quiz.map(loc)}
        subjectName={nicheLabel ?? industry.indName ?? industry.bcCurrent}
      />

      {/* Niches served */}
      <section
        aria-labelledby="ind-niches"
        style={{
          background: "#F5ECE2",
          color: "#15120F",
          borderTop: "1px solid #EFDFCD",
        }}
      >
        <div className="xyz-container xyz-sec-pad">
          <h2
            id="ind-niches"
            style={{
              margin: "0 0 20px",
              fontFamily: "Sora, sans-serif",
              fontSize: "32px",
            }}
          >
            Specific {industry.indName ?? industry.bcCurrent} niches we help
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "40px" }}>
            {industry.niches.map((n) => {
              const active = nicheSlug === n.nicheSlug;
              return (
                <Link
                  key={n.nicheSlug}
                  href={`/industries/${industry.slug}/${n.nicheSlug}`}
                  aria-current={active ? "page" : undefined}
                  style={{
                    textDecoration: "none",
                    padding: "10px 16px",
                    borderRadius: "999px",
                    background: active ? "#15120F" : "#FFFFFF",
                    color: active ? "#FFFFFF" : "#15120F",
                    fontWeight: 600,
                    fontSize: "14px",
                  }}
                >
                  {loc(n.label)}
                </Link>
              );
            })}
          </div>

          <h3 style={{ margin: "0 0 14px", fontFamily: "Sora, sans-serif", fontSize: "20px" }}>
            Other industries
          </h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {industry.otherIndustries.map((o) => (
              <Link
                key={o.href}
                href={o.href}
                style={{
                  textDecoration: "none",
                  padding: "9px 15px",
                  borderRadius: "999px",
                  border: "1px solid #D9CFC5",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                {o.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqSection title={loc(industry.faqTitle)} faqs={localizedFaqs} />
      <CtaBanner title={loc(industry.ctaTitle)} body={loc(industry.ctaBody)} />
    </>
  );
}
