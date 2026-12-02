import Image from "next/image";
import Link from "next/link";
import { localizeText, SITE_CONFIG } from "@/lib/site-config";
import { TARGET_CITIES, type ProvinceCode } from "@/lib/geo";
import {
  type ServiceData,
  VANCOUVER_NEIGHBOURHOODS,
} from "@/lib/services-data";
import { getBreadcrumbSchema, getFaqSchema } from "@/lib/seo";
import { JsonLd } from "@/components/common/JsonLd";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { TrustStrip } from "@/components/common/TrustStrip";
import { FaqSection } from "@/components/common/FaqSection";
import { AuthorCard } from "@/components/common/AuthorCard";
import { CtaBanner } from "@/components/common/CtaBanner";
import { QuickPlanForm } from "@/components/forms/QuickPlanForm";
import { ServiceIncludedTabs } from "@/components/interactive/ServiceIncludedTabs";
import { QuickCheckQuiz } from "@/components/interactive/QuickCheckQuiz";

export default function ServicePageTemplate({
  service,
  areaName,
  areaSlug,
  areaProv,
  geoCity,
  geoProv,
}: {
  service: ServiceData;
  areaName?: string;
  areaSlug?: string;
  areaProv?: ProvinceCode;
  geoCity?: string;
  geoProv?: ProvinceCode;
}) {
  const city = areaName ?? geoCity ?? service.city;
  const prov = areaProv ?? geoProv ?? service.prov;
  const loc = (s: string) => localizeText(s, city, prov);

  const canonicalPath = areaSlug ? `/${service.areaPrefix}-${areaSlug}` : service.seo.path;
  const breadcrumbs = [
    ...service.breadcrumbs,
    ...(areaName
      ? [
          { href: service.seo.path, label: service.bcCurrent },
          { label: areaName },
        ]
      : [{ label: service.bcCurrent }]),
  ];

  const schemaBreadcrumbs = breadcrumbs.map((b) => ({
    name: b.label,
    path: "href" in b && b.href ? b.href : canonicalPath,
  }));

  const localizedFaqs = service.faqs.map((f) => ({
    q: loc(f.q),
    a: loc(f.a),
  }));

  const localizedIncl = service.incl.map((item) => ({
    title: loc(item.title),
    body: loc(item.body),
    get: loc(item.get),
  }));

  const isMobileShowcase = service.slug === "mobile-app-development";
  const isWebsiteShowcase = service.slug === "website-development";
  const isCustomSoftwareShowcase = service.slug === "custom-software";
  const isLocalSeoShowcase = service.seo.path === "/services/seo/local-seo";
  const isAeoGeoShowcase = service.seo.path === "/services/seo/aeo-geo";
  const isSocialManagementShowcase =
    service.seo.path === "/services/social-media-marketing/management";
  const isPerformanceMarketingShowcase =
    service.seo.path === "/services/performance-marketing";
  const isContentCreationShowcase =
    service.seo.path === "/services/social-media-marketing/content-creation";
  const isGoogleAdsShowcase =
    service.seo.path === "/services/performance-marketing/google-ads";
  const isMetaAdsShowcase =
    service.seo.path === "/services/performance-marketing/meta-ads";
  const isLinkedinAdsShowcase =
    service.seo.path === "/services/performance-marketing/linkedin-ads";
  const isTiktokAdsShowcase =
    service.seo.path === "/services/performance-marketing/tiktok-ads";
  const isLandingPagesShowcase =
    service.seo.path === "/services/performance-marketing/landing-pages";
  const hasAreaShowcase =
    isMobileShowcase ||
    isWebsiteShowcase ||
    isCustomSoftwareShowcase ||
    isLocalSeoShowcase ||
    isAeoGeoShowcase ||
    isSocialManagementShowcase ||
    isPerformanceMarketingShowcase ||
    isContentCreationShowcase ||
    isGoogleAdsShowcase ||
    isMetaAdsShowcase ||
    isLinkedinAdsShowcase ||
    isTiktokAdsShowcase ||
    isLandingPagesShowcase;

  return (
    <>
      <JsonLd data={getBreadcrumbSchema(schemaBreadcrumbs)} />
      <JsonLd data={getFaqSchema(localizedFaqs)} />

      {/* Hero */}
      <section aria-labelledby="svc-h1" style={{ background: "#15120F", color: "#FDF9F4" }}>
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
              {loc(service.eyebrow)}
            </p>
            <h1
              id="svc-h1"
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
              {areaName
                ? `${loc(service.bcCurrent)} in ${areaName}, ${prov}`
                : loc(service.h1)}
            </h1>
            <p
              style={{
                margin: "0 0 28px",
                fontSize: "18px",
                color: "#D9D0C6",
                lineHeight: 1.6,
              }}
            >
              {loc(service.heroIntro)}
            </p>

            {areaName && (
              <div style={{ marginBottom: "22px" }}>
                <Link
                  href={service.seo.path}
                  style={{
                    fontSize: "14px",
                    fontWeight: 700,
                    color: SITE_CONFIG.accent,
                    textDecoration: "none",
                  }}
                >
                  ← View full {service.bcCurrent} overview
                </Link>
              </div>
            )}

            <dl
              style={{
                margin: 0,
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 150px), 1fr))",
                gap: "12px",
              }}
            >
              {service.heroStats.map((st, idx) => (
                <div
                  key={`${st.label}-${idx}`}
                  style={{
                    background: "#211C18",
                    border: "1px solid #3A322B",
                    borderRadius: "18px",
                    padding: "16px 18px",
                  }}
                >
                  <dd
                    style={{
                      margin: "0 0 4px",
                      fontFamily: "Sora, sans-serif",
                      fontSize: "22px",
                      lineHeight: 1.2,
                      fontWeight: 800,
                      color: idx === 0 ? SITE_CONFIG.accent : "#FFFFFF",
                    }}
                  >
                    {loc(st.value)}
                  </dd>
                  <dt style={{ fontSize: "13px", color: "#A89B8E" }}>
                    {loc(st.label)}
                  </dt>
                </div>
              ))}
            </dl>
          </div>

          <QuickPlanForm
            kicker={loc(service.formKicker)}
            title={loc(service.formTitle)}
            options={service.opts.map(loc)}
            contextTitle={`${service.bcCurrent} (${city})`}
            bookHref="/book"
          />
        </div>
      </section>

      <TrustStrip />

      {/* On-this-page jump bar */}
      <nav
        aria-label="On this page"
        style={{
          background: "#F5ECE2",
          color: "#15120F",
          borderBottom: "1px solid #EFDFCD",
        }}
      >
        <div
          className="xyz-container"
          style={{
            paddingTop: "14px",
            paddingBottom: "14px",
            display: "flex",
            flexWrap: "wrap",
            gap: "10px 24px",
            fontSize: "14px",
            fontWeight: 600,
          }}
        >
          <span style={{ color: "#5E544A" }}>On this page:</span>
          <a href="#overview" style={{ textDecoration: "none" }}>
            Overview
          </a>
          <a href="#areas" style={{ textDecoration: "none" }}>
            Local areas
          </a>
          <a href="#included" style={{ textDecoration: "none" }}>
            What&apos;s included
          </a>
          <a href="#process" style={{ textDecoration: "none" }}>
            Process
          </a>
          <a href="#results" style={{ textDecoration: "none" }}>
            Results &amp; pricing
          </a>
          <a href="#faq" style={{ textDecoration: "none" }}>
            FAQ
          </a>
        </div>
      </nav>

      {/* Overview + Quick Facts Table */}
      <section
        id="overview"
        aria-labelledby="svc-ov"
        style={{ background: "#FBF4EC", color: "#15120F" }}
      >
        <div
          className="xyz-container xyz-sec-pad xyz-gap-32"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
            gap: "36px",
            alignItems: "start",
          }}
        >
          <div>
            <h2
              id="svc-ov"
              className="xyz-h2-40"
              style={{
                margin: "0 0 18px",
                fontFamily: "Sora, sans-serif",
                fontSize: "40px",
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
              }}
            >
              {loc(service.ovTitle)}
            </h2>
            <div style={{ display: "grid", gap: "14px", fontSize: "17px", lineHeight: 1.65, color: "#4A4038" }}>
              {service.ovParas.map((p, idx) => (
                <p key={idx} style={{ margin: 0 }}>
                  {loc(p)}
                </p>
              ))}
            </div>
          </div>

          <div
            style={{
              background: "#FFFFFF",
              borderRadius: "24px",
              padding: "24px",
              border: "1px solid #EFDFCD",
            }}
          >
            <h3
              style={{
                margin: "0 0 16px",
                fontFamily: "Sora, sans-serif",
                fontSize: "20px",
              }}
            >
              {loc(service.tableTitle)}
            </h3>
            <dl style={{ margin: 0, display: "grid", gap: "10px" }}>
              {service.tableRows.map((row) => (
                <div
                  key={loc(row.label)}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "12px",
                    paddingBottom: "10px",
                    borderBottom: "1px solid #F5ECE2",
                    fontSize: "15px",
                  }}
                >
                  <dt style={{ color: "#5E544A", fontWeight: 500 }}>
                    {loc(row.label)}
                  </dt>
                  <dd style={{ margin: 0, fontWeight: 700, textAlign: "right" }}>
                    {loc(row.value)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Pain Points */}
      <section
        aria-labelledby="svc-pain"
        style={{
          background: "#F5ECE2",
          color: "#15120F",
          borderTop: "1px solid #EFDFCD",
        }}
      >
        <div className="xyz-container xyz-sec-pad">
          <h2
            id="svc-pain"
            className="xyz-h2-40"
            style={{
              margin: "0 0 28px",
              fontFamily: "Sora, sans-serif",
              fontSize: "40px",
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              maxWidth: "820px",
            }}
          >
            {loc(service.painTitle)}
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
              gap: "16px",
            }}
          >
            {service.painCards.map((c) => (
              <div
                key={loc(c.title)}
                style={{
                  background: "#FFFFFF",
                  borderRadius: "22px",
                  padding: "24px",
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

      {/* Local market & Neighbourhood links */}
      <section
        id="areas"
        aria-labelledby="svc-loc"
        style={{ background: "#15120F", color: "#FDF9F4" }}
      >
        <div className="xyz-container xyz-sec-pad">
          <div
            className={hasAreaShowcase ? "xyz-gap-32" : undefined}
            style={
              hasAreaShowcase
                ? {
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "40px",
                  }
                : undefined
            }
          >
            <div
              style={
                hasAreaShowcase
                  ? { flex: "999 1 520px", minWidth: 0 }
                  : undefined
              }
            >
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
                {loc(service.locEyebrow)}
              </p>
              <h2
                id="svc-loc"
                className="xyz-h2-44"
                style={{
                  margin: "0 0 16px",
                  fontFamily: "Sora, sans-serif",
                  fontSize: "44px",
                  lineHeight: 1.08,
                  letterSpacing: "-0.03em",
                  maxWidth: "820px",
                }}
              >
                {loc(service.locTitle)}
              </h2>
              <div
                style={{
                  display: "grid",
                  gap: "12px",
                  fontSize: "17px",
                  color: "#D9D0C6",
                  maxWidth: "780px",
                }}
              >
                {service.locParas.map((p, idx) => (
                  <p key={idx} style={{ margin: 0 }}>
                    {loc(p)}
                  </p>
                ))}
              </div>
            </div>

            {isMobileShowcase && (
              <div
                style={{
                  flex: "1 1 320px",
                  maxWidth: "430px",
                  width: "100%",
                  minWidth: 0,
                  margin: "0 auto",
                  padding: "16px 0",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "14px",
                  alignItems: "center",
                }}
              >
                <div className="xyz-phone-float-a">
                  <Image
                    src="/assets/mobile-phone-left.png"
                    alt="Custom mobile service booking and discovery app UI"
                    width={323}
                    height={725}
                    sizes="(max-width: 760px) 44vw, 208px"
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                      filter: "drop-shadow(0 24px 40px rgba(0, 0, 0, 0.55))",
                    }}
                  />
                </div>
                <div className="xyz-phone-float-b">
                  <Image
                    src="/assets/mobile-phone-right.png"
                    alt="Custom mobile analytics and revenue overview app UI"
                    width={323}
                    height={714}
                    sizes="(max-width: 760px) 44vw, 208px"
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                      filter: "drop-shadow(0 24px 40px rgba(0, 0, 0, 0.55))",
                    }}
                  />
                </div>
              </div>
            )}

            {isWebsiteShowcase && (
              <div
                style={{
                  flex: "1 1 340px",
                  maxWidth: "460px",
                  width: "100%",
                  minWidth: 0,
                  margin: "0 auto",
                  padding: "12px 0",
                }}
              >
                <div className="bob">
                  <Image
                    src="/assets/website-mac-showcase.png"
                    alt="Custom high-converting Canadian business website displayed inside a MacBook Pro"
                    width={893}
                    height={658}
                    sizes="(max-width: 760px) 100vw, 460px"
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                      filter: "drop-shadow(0 28px 48px rgba(0, 0, 0, 0.55))",
                    }}
                  />
                </div>
              </div>
            )}

            {isCustomSoftwareShowcase && (
              <div
                style={{
                  flex: "1 1 340px",
                  maxWidth: "460px",
                  width: "100%",
                  minWidth: 0,
                  margin: "0 auto",
                  padding: "12px 0",
                }}
              >
                <div className="bob">
                  <Image
                    src="/assets/custom-software-3d.jpg"
                    alt="3D custom software and web application architecture showcase"
                    width={960}
                    height={720}
                    sizes="(max-width: 760px) 100vw, 460px"
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                      borderRadius: "24px",
                    }}
                  />
                </div>
              </div>
            )}

            {isLocalSeoShowcase && (
              <div
                style={{
                  flex: "1 1 340px",
                  maxWidth: "460px",
                  width: "100%",
                  minWidth: 0,
                  margin: "0 auto",
                  padding: "12px 0",
                }}
              >
                <div className="bob">
                  <Image
                    src="/assets/local-seo-3d.jpg"
                    alt="3D Local SEO and Google Maps ranking showcase"
                    width={960}
                    height={720}
                    sizes="(max-width: 760px) 100vw, 460px"
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                      borderRadius: "24px",
                    }}
                  />
                </div>
              </div>
            )}

            {isAeoGeoShowcase && (
              <div
                style={{
                  flex: "1 1 340px",
                  maxWidth: "460px",
                  width: "100%",
                  minWidth: 0,
                  margin: "0 auto",
                  padding: "12px 0",
                }}
              >
                <div className="bob">
                  <Image
                    src="/assets/blog/ai-search-geo.jpg"
                    alt="AI Search AEO and GEO optimization showcase"
                    width={960}
                    height={720}
                    sizes="(max-width: 760px) 100vw, 460px"
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                      borderRadius: "24px",
                    }}
                  />
                </div>
              </div>
            )}

            {isSocialManagementShowcase && (
              <div
                style={{
                  flex: "1 1 340px",
                  maxWidth: "460px",
                  width: "100%",
                  minWidth: 0,
                  margin: "0 auto",
                  padding: "12px 0",
                }}
              >
                <div className="bob">
                  <Image
                    src="/assets/blog/social-media.jpg"
                    alt="Social media management showcase"
                    width={960}
                    height={720}
                    sizes="(max-width: 760px) 100vw, 460px"
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                      borderRadius: "24px",
                    }}
                  />
                </div>
              </div>
            )}

            {isPerformanceMarketingShowcase && (
              <div
                style={{
                  flex: "1 1 340px",
                  maxWidth: "460px",
                  width: "100%",
                  minWidth: 0,
                  margin: "0 auto",
                  padding: "12px 0",
                }}
              >
                <div className="bob">
                  <Image
                    src="/assets/performance-marketing-3d.jpg"
                    alt="3D Performance Marketing and Paid Ads ROI showcase"
                    width={960}
                    height={720}
                    sizes="(max-width: 760px) 100vw, 460px"
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                      borderRadius: "24px",
                    }}
                  />
                </div>
              </div>
            )}

            {isContentCreationShowcase && (
              <div
                style={{
                  flex: "1 1 340px",
                  maxWidth: "460px",
                  width: "100%",
                  minWidth: 0,
                  margin: "0 auto",
                  padding: "12px 0",
                }}
              >
                <div className="bob">
                  <Image
                    src="/assets/content-creation-3d.jpg"
                    alt="3D Content Creation and Short-Form Video showcase"
                    width={960}
                    height={720}
                    sizes="(max-width: 760px) 100vw, 460px"
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                      borderRadius: "24px",
                    }}
                  />
                </div>
              </div>
            )}

            {isGoogleAdsShowcase && (
              <div
                style={{
                  flex: "1 1 340px",
                  maxWidth: "460px",
                  width: "100%",
                  minWidth: 0,
                  margin: "0 auto",
                  padding: "12px 0",
                }}
              >
                <div className="bob">
                  <Image
                    src="/assets/google-ads-3d.jpg"
                    alt="3D Google Ads and Search Campaign showcase"
                    width={960}
                    height={720}
                    sizes="(max-width: 760px) 100vw, 460px"
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                      borderRadius: "24px",
                    }}
                  />
                </div>
              </div>
            )}

            {isMetaAdsShowcase && (
              <div
                style={{
                  flex: "1 1 340px",
                  maxWidth: "460px",
                  width: "100%",
                  minWidth: 0,
                  margin: "0 auto",
                  padding: "12px 0",
                }}
              >
                <div className="bob">
                  <Image
                    src="/assets/meta-ads-3d.jpg"
                    alt="3D Meta Ads Instagram and Facebook advertising showcase"
                    width={960}
                    height={720}
                    sizes="(max-width: 760px) 100vw, 460px"
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                      borderRadius: "24px",
                    }}
                  />
                </div>
              </div>
            )}

            {isLinkedinAdsShowcase && (
              <div
                style={{
                  flex: "1 1 340px",
                  maxWidth: "460px",
                  width: "100%",
                  minWidth: 0,
                  margin: "0 auto",
                  padding: "12px 0",
                }}
              >
                <div className="bob">
                  <Image
                    src="/assets/linkedin-ads-3d.jpg"
                    alt="3D LinkedIn Ads B2B lead generation showcase"
                    width={960}
                    height={720}
                    sizes="(max-width: 760px) 100vw, 460px"
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                      borderRadius: "24px",
                    }}
                  />
                </div>
              </div>
            )}

            {isTiktokAdsShowcase && (
              <div
                style={{
                  flex: "1 1 340px",
                  maxWidth: "460px",
                  width: "100%",
                  minWidth: 0,
                  margin: "0 auto",
                  padding: "12px 0",
                }}
              >
                <div className="bob">
                  <Image
                    src="/assets/tiktok-ads-3d.jpg"
                    alt="3D TikTok Ads short-form video advertising showcase"
                    width={960}
                    height={720}
                    sizes="(max-width: 760px) 100vw, 460px"
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                      borderRadius: "24px",
                    }}
                  />
                </div>
              </div>
            )}

            {isLandingPagesShowcase && (
              <div
                style={{
                  flex: "1 1 340px",
                  maxWidth: "460px",
                  width: "100%",
                  minWidth: 0,
                  margin: "0 auto",
                  padding: "12px 0",
                }}
              >
                <div className="bob">
                  <Image
                    src="/assets/landing-pages-3d.jpg"
                    alt="3D Landing Pages and Conversion Rate Optimization showcase"
                    width={960}
                    height={720}
                    sizes="(max-width: 760px) 100vw, 460px"
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                      borderRadius: "24px",
                    }}
                  />
                </div>
              </div>
            )}

          </div>

          <div
            style={{
              marginTop: "32px",
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
            }}
          >
            {(prov === "BC"
              ? VANCOUVER_NEIGHBOURHOODS.map((a) => ({ slug: a.slug, name: a.name }))
              : TARGET_CITIES.filter((c) => c.prov === prov)
                  .slice(0, 8)
                  .map((c) => ({ slug: c.slug, name: c.city }))
            ).map((area) => {
              const href = `/${service.areaPrefix}-${area.slug}`;
              const isCurrent = areaSlug === area.slug;
              return (
                <Link
                  key={area.slug}
                  href={href}
                  aria-current={isCurrent ? "page" : undefined}
                  style={{
                    textDecoration: "none",
                    padding: "10px 16px",
                    borderRadius: "999px",
                    background: isCurrent ? SITE_CONFIG.accent : "#211C18",
                    color: "#FFFFFF",
                    border: isCurrent ? "0" : "1px solid #3A322B",
                    fontSize: "14px",
                    fontWeight: 600,
                  }}
                >
                  {service.bcCurrent} in {area.name}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Types */}
      <section
        aria-labelledby="svc-types"
        style={{ background: "#FBF4EC", color: "#15120F" }}
      >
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
            {loc(service.typesEyebrow)}
          </p>
          <h2
            id="svc-types"
            className="xyz-h2-44"
            style={{
              margin: "0 0 28px",
              fontFamily: "Sora, sans-serif",
              fontSize: "44px",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            {loc(service.typesTitle)}
          </h2>
          <div className="xyz-types-grid">
            {service.typesCards.map((card) => (
              <div
                key={loc(card.title)}
                className="xyz-card-pad-28"
                style={{
                  minWidth: 0,
                  background: "#FFFFFF",
                  border: "1px solid #E8D9C8",
                  borderRadius: "24px",
                  padding: "28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  boxShadow: "0 6px 20px rgba(21, 18, 15, 0.04)",
                }}
              >
                <div>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      padding: "4px 10px",
                      borderRadius: "8px",
                      background: "#FAF3EB",
                      fontFamily: "var(--font-sora), Sora, sans-serif",
                      fontSize: "13px",
                      fontWeight: 800,
                      color: SITE_CONFIG.accent,
                    }}
                  >
                    {card.n}
                  </span>
                  <h3
                    style={{
                      margin: "14px 0 8px",
                      fontFamily: "var(--font-sora), Sora, sans-serif",
                      fontSize: "21px",
                      lineHeight: 1.25,
                      color: "#15120F",
                    }}
                  >
                    {loc(card.title)}
                  </h3>
                  <p style={{ margin: 0, fontSize: "15px", color: "#4A4038", lineHeight: 1.6 }}>
                    {loc(card.body)}
                  </p>
                </div>
                {card.href && card.cta && (
                  <Link
                    href={card.href}
                    style={{
                      marginTop: "auto",
                      paddingTop: "6px",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      fontWeight: 700,
                      fontSize: "14.5px",
                      color: SITE_CONFIG.accent,
                      textDecoration: "none",
                    }}
                  >
                    <span>{loc(card.cta).replace(/\s*→\s*$/, "")}</span>
                    <span aria-hidden="true" style={{ flexShrink: 0 }}>
                      →
                    </span>
                  </Link>
                )}
              </div>
            ))}
            {service.typesCards.length % 3 === 2 && (
              <div
                className="xyz-card-pad-28"
                style={{
                  minWidth: 0,
                  background: "#15120F",
                  color: "#FFFFFF",
                  borderRadius: "24px",
                  padding: "28px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "18px",
                }}
              >
                <div>
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: 800,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      color: SITE_CONFIG.accent,
                    }}
                  >
                    Custom plan
                  </span>
                  <h3
                    style={{
                      margin: "12px 0 8px",
                      fontFamily: "var(--font-sora), Sora, sans-serif",
                      fontSize: "21px",
                      lineHeight: 1.25,
                      color: "#FFFFFF",
                    }}
                  >
                    Not sure which mix fits best?
                  </h3>
                  <p style={{ margin: 0, fontSize: "15px", color: "#D9D0C6", lineHeight: 1.6 }}>
                    Tell us your goals and we&apos;ll map the exact deliverables and budget for your market.
                  </p>
                </div>
                <a
                  href="#contact"
                  style={{
                    marginTop: "auto",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    background: SITE_CONFIG.accent,
                    color: "#FFFFFF",
                    textDecoration: "none",
                    fontWeight: 700,
                    fontSize: "14.5px",
                    padding: "13px 18px",
                    borderRadius: "999px",
                  }}
                >
                  <span>Get a custom plan</span>
                  <span aria-hidden="true" style={{ flexShrink: 0 }}>
                    →
                  </span>
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* What's Included Tabs */}
      <ServiceIncludedTabs title={loc(service.incTitle)} items={localizedIncl} />

      {/* Process */}
      <section
        id="process"
        aria-labelledby="svc-proc"
        style={{ background: "#15120F", color: "#FDF9F4" }}
      >
        <div className="xyz-container xyz-sec-pad">
          <h2
            id="svc-proc"
            className="xyz-h2-44"
            style={{
              margin: "0 0 32px",
              fontFamily: "Sora, sans-serif",
              fontSize: "44px",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            {loc(service.procTitle)}
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
              gap: "16px",
            }}
          >
            {service.procSteps.map((st) => (
              <div
                key={st.n}
                style={{
                  background: "#211C18",
                  border: "1px solid #3A322B",
                  borderRadius: "24px",
                  padding: "26px",
                }}
              >
                <div
                  style={{
                    fontFamily: "Sora, sans-serif",
                    fontSize: "14px",
                    fontWeight: 800,
                    color: SITE_CONFIG.accent,
                    marginBottom: "10px",
                  }}
                >
                  Step {st.n}
                </div>
                <h3
                  style={{
                    margin: "0 0 10px",
                    fontFamily: "Sora, sans-serif",
                    fontSize: "21px",
                  }}
                >
                  {loc(st.title)}
                </h3>
                <p style={{ margin: 0, fontSize: "15px", color: "#D9D0C6", lineHeight: 1.6 }}>
                  {loc(st.body)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Check Quiz */}
      <QuickCheckQuiz
        variant="service"
        title={loc(service.chkTitle)}
        questions={service.quiz.map(loc)}
        subjectName={loc(service.serviceShortName)}
        ctaLabel={loc(service.chkCta)}
      />

      {/* Why Us */}
      <section aria-labelledby="svc-why" style={{ background: "#F5ECE2", color: "#15120F" }}>
        <div className="xyz-container xyz-sec-pad">
          <h2
            id="svc-why"
            className="xyz-h2-44"
            style={{
              margin: "0 0 10px",
              fontFamily: "Sora, sans-serif",
              fontSize: "44px",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            {loc(service.whyTitle)}
          </h2>
          <p style={{ margin: "0 0 28px", fontSize: "17px", color: "#4A4038", maxWidth: "700px" }}>
            {loc(service.whySub)}
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
              gap: "16px",
            }}
          >
            {service.whyCards.map((c) => (
              <div
                key={loc(c.title)}
                style={{
                  background: "#FFFFFF",
                  borderRadius: "22px",
                  padding: "24px",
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

      {/* Results & Pricing */}
      <section id="results" aria-labelledby="svc-res" style={{ background: "#15120F", color: "#FDF9F4" }}>
        <div
          className="xyz-container xyz-sec-pad xyz-gap-32"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
            gap: "24px",
            alignItems: "stretch",
          }}
        >
          <div
            style={{
              background: "#211C18",
              border: "1px solid #3A322B",
              borderRadius: "28px",
              padding: "32px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <p
                style={{
                  margin: "0 0 8px",
                  fontSize: "13px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: SITE_CONFIG.accent,
                }}
              >
                Client proof
              </p>
              <div
                style={{
                  fontFamily: "Sora, sans-serif",
                  fontSize: "48px",
                  fontWeight: 800,
                  color: SITE_CONFIG.accent,
                  marginBottom: "8px",
                }}
              >
                {loc(service.csMetric)}
              </div>
              <h2
                id="svc-res"
                style={{
                  margin: "0 0 14px",
                  fontFamily: "Sora, sans-serif",
                  fontSize: "28px",
                  lineHeight: 1.15,
                }}
              >
                {loc(service.csTitle)}
              </h2>
              <p style={{ margin: 0, fontSize: "16px", color: "#D9D0C6", lineHeight: 1.6 }}>
                “{loc(service.csQuote)}”
              </p>
            </div>
            <div style={{ marginTop: "24px" }}>
              <Link
                href="/work"
                style={{
                  color: "#FFFFFF",
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                Explore all case studies →
              </Link>
            </div>
          </div>

          <div
            style={{
              background: "#FBF4EC",
              color: "#15120F",
              borderRadius: "28px",
              padding: "32px",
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
              {loc(service.priceLabel)}
            </p>
            <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginBottom: "18px" }}>
              <span
                style={{
                  fontFamily: "Sora, sans-serif",
                  fontSize: "44px",
                  fontWeight: 800,
                }}
              >
                {loc(service.priceAmount)}
              </span>
              <span style={{ fontSize: "16px", color: "#5E544A", fontWeight: 600 }}>
                {loc(service.priceUnit)}
              </span>
            </div>
            <ul
              style={{
                margin: "0 0 24px",
                paddingLeft: "18px",
                lineHeight: 1.75,
                color: "#4A4038",
                fontSize: "15px",
              }}
            >
              {service.priceFactors.map((pf) => (
                <li key={loc(pf)}>{loc(pf)}</li>
              ))}
            </ul>
            <Link
              href="/contact"
              style={{
                display: "inline-block",
                background: SITE_CONFIG.accent,
                color: "#FFFFFF",
                textDecoration: "none",
                fontWeight: 700,
                padding: "14px 24px",
                borderRadius: "999px",
              }}
            >
              Get a fixed written quote →
            </Link>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section aria-labelledby="svc-rel" style={{ background: "#FBF4EC", color: "#15120F" }}>
        <div className="xyz-container" style={{ paddingTop: "72px", paddingBottom: "24px" }}>
          <h2
            id="svc-rel"
            style={{
              margin: "0 0 20px",
              fontFamily: "Sora, sans-serif",
              fontSize: "28px",
            }}
          >
            Works even better alongside
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
              gap: "14px",
            }}
          >
            {service.related.map((rel) => (
              <Link
                key={rel.href}
                href={rel.href}
                className="lift"
                style={{
                  textDecoration: "none",
                  background: "#FFFFFF",
                  borderRadius: "22px",
                  padding: "22px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "10px",
                }}
              >
                <div>
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      color: SITE_CONFIG.accent,
                    }}
                  >
                    {loc(rel.tag)}
                  </span>
                  <h3
                    style={{
                      margin: "6px 0 0",
                      fontFamily: "Sora, sans-serif",
                      fontSize: "20px",
                    }}
                  >
                    {loc(rel.title)}
                  </h3>
                </div>
                <span style={{ fontWeight: 700, fontSize: "14px" }}>
                  {loc(rel.cta).replace(/\s*→\s*$/, "")} →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqSection title={loc(service.faqTitle)} faqs={localizedFaqs} />
      <AuthorCard text={loc(service.authorText)} />
      <CtaBanner title={loc(service.ctaTitle)} body={loc(service.ctaBody)} />
    </>
  );
}
