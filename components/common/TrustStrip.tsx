import { SITE_CONFIG } from "@/lib/site-config";
import { PartnerBadges } from "@/components/common/PartnerBadges";

export function TrustStrip() {
  return (
    <section
      aria-label="Partners and reviews"
      style={{
        borderTop: "1px solid #2C2520",
        borderBottom: "1px solid #2C2520",
      }}
    >
      <div
        className="xyz-container"
        style={{
          paddingTop: "22px",
          paddingBottom: "22px",
          display: "flex",
          flexWrap: "wrap",
          gap: "12px 16px",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span style={{ fontSize: "14px", fontWeight: 700, color: "#D9D0C6" }}>
          Certified partners &amp; trusted by Canadian businesses
        </span>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            alignItems: "center",
          }}
        >
          <PartnerBadges />
          <span
            style={{
              height: "52px",
              padding: "0 16px",
              border: "1px solid #3A322B",
              borderRadius: "12px",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "14px",
              fontWeight: 700,
            }}
          >
            <span style={{ color: SITE_CONFIG.accent }}>
              ★ {SITE_CONFIG.googleRating}
            </span>{" "}
            Google reviews
          </span>
        </div>
      </div>
    </section>
  );
}
