import Link from "next/link";
import { BrandLogo } from "@/components/common/BrandLogo";
import { PartnerBadges } from "@/components/common/PartnerBadges";
import { SITE_CONFIG } from "@/lib/site-config";

export function Footer() {
  const accent = SITE_CONFIG.accent;

  return (
    <>
      <footer style={{ background: "#0D0B09", color: "#D9D0C6", fontSize: "15px" }}>
        <div
          className="xyz-container xyz-gap-32 xyz-footer-grid"
          style={{
            paddingTop: "56px",
            paddingBottom: "28px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
            gap: "32px",
          }}
        >
          <div className="xyz-footer-brand">
            <div className="xyz-footer-logo" style={{ marginBottom: "14px" }}>
              <Link
                href="/"
                aria-label={`${SITE_CONFIG.brandName} — Home`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  textDecoration: "none",
                }}
              >
                <BrandLogo size="md" />
              </Link>
            </div>
            <address
              className="xyz-footer-address"
              style={{ fontStyle: "normal", lineHeight: 1.7 }}
            >
              <span className="xyz-footer-addr-row">
                <svg
                  className="xyz-footer-icon"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>
                  {SITE_CONFIG.address.street}
                  <span className="xyz-footer-addr-comma">, </span>
                  <br className="xyz-footer-addr-br" />
                  {SITE_CONFIG.address.city}, {SITE_CONFIG.address.region}{" "}
                  {SITE_CONFIG.address.postalCode}
                </span>
              </span>
              <br className="xyz-footer-addr-br" />
              <a
                href={SITE_CONFIG.phoneHref}
                className="xyz-footer-addr-row"
                style={{ color: "#FFFFFF" }}
              >
                <svg
                  className="xyz-footer-icon"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <br className="xyz-footer-addr-br" />
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="xyz-footer-addr-row"
                style={{ color: "#FFFFFF" }}
              >
                <svg
                  className="xyz-footer-icon"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>{SITE_CONFIG.email}</span>
              </a>
            </address>
          </div>

          <div className="xyz-footer-services">
            <h3 style={{ margin: "0 0 12px", fontSize: "15px", color: "#FFFFFF" }}>
              Services
            </h3>
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: "6px",
              }}
            >
              <li>
                <Link href="/services/project-development">Project development</Link>
              </li>
              <li>
                <Link href="/services/seo">SEO, AEO &amp; GEO</Link>
              </li>
              <li>
                <Link href="/services/social-media-marketing">
                  Social media marketing
                </Link>
              </li>
              <li>
                <Link href="/services/performance-marketing">
                  Performance marketing
                </Link>
              </li>
              <li>
                <Link href="/blog">Blog</Link>
              </li>
            </ul>
          </div>

          <div className="xyz-footer-locations">
            <h3 style={{ margin: "0 0 12px", fontSize: "15px", color: "#FFFFFF" }}>
              Locations
            </h3>
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: "6px",
              }}
            >
              <li>
                <Link href="/locations?city=vancouver">Vancouver</Link>
              </li>
              <li>
                <Link href="/locations?city=toronto">Toronto</Link>
              </li>
              <li>
                <Link href="/locations?city=calgary">Calgary</Link>
              </li>
              <li>
                <Link href="/locations">All locations</Link>
              </li>
            </ul>
          </div>

          <div className="xyz-footer-find-us">
            <h3 style={{ margin: "0 0 12px", fontSize: "15px", color: "#FFFFFF" }}>
              Find us
            </h3>
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: "6px",
              }}
            >
              <li>
                <Link href="/contact">Contact us</Link>
              </li>
              <li>
                <Link href="/industries">Industries</Link>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.externalLinks.googleReviews}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google reviews
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.externalLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="xyz-container xyz-footer-partners"
          style={{
            paddingTop: "8px",
            paddingBottom: "24px",
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            alignItems: "center",
          }}
        >
          <span
            className="xyz-footer-partners-label"
            style={{
              fontSize: "13px",
              fontWeight: 700,
              color: "#A89B8E",
              marginRight: "6px",
            }}
          >
            Certified partners
          </span>
          <PartnerBadges badgeClassName="xyz-footer-partner-badge" />
        </div>

        <div
          className="xyz-container xyz-footer-bottom"
          style={{
            paddingTop: "18px",
            paddingBottom: "32px",
            borderTop: "1px solid #2C2520",
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            justifyContent: "space-between",
            fontSize: "14px",
            color: "#A89B8E",
          }}
        >
          <span>
            © 2026 XYZ Studio ·{" "}
            <Link href="/privacy-policy" style={{ color: "#D9D0C6" }}>
              Privacy
            </Link>{" "}
            ·{" "}
            <Link href="/terms" style={{ color: "#D9D0C6" }}>
              Terms
            </Link>{" "}
            ·{" "}
            <Link href="/cookie-policy" style={{ color: "#D9D0C6" }}>
              Cookies
            </Link>{" "}
            ·{" "}
            <Link href="/accessibility" style={{ color: "#D9D0C6" }}>
              Accessibility
            </Link>
          </span>
          <span>
            In India? Visit{" "}
            <a
              href={SITE_CONFIG.externalLinks.indiaSite}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#D9D0C6" }}
            >
              xyz.studio
            </a>
          </span>
        </div>
      </footer>

      {/* Sticky mobile action bar */}
      <div className="m-only">
        <div
          style={{
            position: "sticky",
            bottom: 0,
            zIndex: 50,
            padding: "10px 12px 14px",
            background: "rgba(21, 18, 15, 0.94)",
            borderTop: "1px solid #2C2520",
            display: "flex",
            gap: "10px",
          }}
        >
          <a
            href={SITE_CONFIG.phoneHref}
            style={{
              flex: 1,
              minHeight: "50px",
              borderRadius: "999px",
              border: "1px solid #3A322B",
              color: "#FFFFFF",
              textDecoration: "none",
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            Call us
          </a>
          <Link
            href="/contact"
            style={{
              flex: 2,
              minHeight: "50px",
              borderRadius: "999px",
              background: accent,
              color: "#FFFFFF",
              textDecoration: "none",
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            Get my free audit
          </Link>
        </div>
      </div>
    </>
  );
}
