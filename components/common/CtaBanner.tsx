import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export function CtaBanner({
  id = "contact",
  headingId = "cta-h",
  title,
  body,
  primaryLabel = "Get my free audit",
  primaryHref = "/contact",
  secondaryLabel = `Call ${SITE_CONFIG.phoneDisplay}`,
  secondaryHref = SITE_CONFIG.phoneHref,
  secondaryExternal = false,
}: {
  id?: string;
  headingId?: string;
  title: string;
  body: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  secondaryExternal?: boolean;
}) {
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      style={{ background: SITE_CONFIG.accent, color: "#15120F" }}
    >
      <div
        className="xyz-container xyz-cta-pad xyz-gap-32 xyz-cta-wrap"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "32px",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div className="xyz-cta-copy" style={{ flex: "999 1 520px", minWidth: 0 }}>
          <h2
            id={headingId}
            className="xyz-h2-52"
            style={{
              margin: "0 0 12px",
              fontSize: "52px",
              lineHeight: 1.05,
              letterSpacing: "-0.035em",
            }}
          >
            {title}
          </h2>
          <p style={{ margin: 0, fontSize: "18px", color: "#2C251F" }}>{body}</p>
        </div>
        <div className="xyz-cta-actions" style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          <Link
            href={primaryHref}
            className="xyz-cta-btn"
            style={{
              background: "#15120F",
              color: "#FFFFFF",
              textDecoration: "none",
              fontWeight: 700,
              fontSize: "17px",
              padding: "17px 26px",
              borderRadius: "999px",
            }}
          >
            {primaryLabel}
          </Link>
          {secondaryExternal || secondaryHref.startsWith("tel:") ? (
            <a
              href={secondaryHref}
              className="xyz-cta-btn"
              style={{
                border: "1px solid #15120F",
                color: "#15120F",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: "17px",
                padding: "16px 25px",
                borderRadius: "999px",
              }}
            >
              {secondaryLabel}
            </a>
          ) : (
            <Link
              href={secondaryHref}
              className="xyz-cta-btn"
              style={{
                border: "1px solid #15120F",
                color: "#15120F",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: "17px",
                padding: "16px 25px",
                borderRadius: "999px",
              }}
            >
              {secondaryLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
