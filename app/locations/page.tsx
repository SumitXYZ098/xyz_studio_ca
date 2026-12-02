import { Suspense } from "react";
import Image from "next/image";
import { buildMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";
import { JsonLd } from "@/components/common/JsonLd";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { CtaBanner } from "@/components/common/CtaBanner";
import LocationsFinderClient from "@/components/interactive/LocationsFinderClient";
import { LocationsHeroVisual } from "@/components/interactive/LocationsHeroVisual";

export const metadata = buildMetadata({
  title: "Locations We Serve Across Canada | XYZ Studio",
  description:
    "Based in BC and serving businesses across Vancouver, the Lower Mainland, Toronto, Calgary, Edmonton and Ottawa with web design, SEO, social media and paid ads.",
  path: "/locations",
  ogImage: "https://thexyzstudio.ca/assets/og/Locations.jpg",
});

export default function LocationsPage() {
  const accent = SITE_CONFIG.accent;

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations" },
        ])}
      />

      <section aria-labelledby="loc-h1" style={{ background: "#15120F", color: "#FDF9F4" }}>
        <div
          className="xyz-container xyz-hero-pad"
          style={{ paddingTop: "64px", paddingBottom: "72px" }}
        >
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Locations" }]} />
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "24px",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ flex: "1 1 520px", minWidth: 0 }}>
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
                Where we work
              </p>
              <h1
                id="loc-h1"
                className="xyz-h1-52"
                style={{
                  margin: "0 0 18px",
                  fontFamily: "var(--font-sora), Sora, sans-serif",
                  fontSize: "52px",
                  lineHeight: 1.06,
                  letterSpacing: "-0.03em",
                  fontWeight: 800,
                }}
              >
                Rooted in <span style={{ color: accent }}>British Columbia</span>, serving businesses across Canada
              </h1>
              <p style={{ margin: "0 0 24px", fontSize: "18px", color: "#D9D0C6", lineHeight: 1.6 }}>
                We meet clients in person across Metro Vancouver and the Fraser Valley, and work remotely over video calls with growing companies in Ontario, Alberta and beyond.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {["Metro Vancouver", "Fraser Valley", "Toronto & GTA", "Calgary & Edmonton", "Remote Canada-wide"].map((hub) => (
                  <span
                    key={hub}
                    style={{
                      padding: "8px 14px",
                      borderRadius: "10px",
                      background: "#211C18",
                      border: "1px solid #3A322B",
                      fontSize: "13px",
                      fontWeight: 600,
                      color: "#EFE8E0",
                    }}
                  >
                    {hub}
                  </span>
                ))}
              </div>
            </div>

            <div
              className="bob"
              style={{
                flex: "0 1 430px",
                width: "100%",
              }}
            >
              <Suspense
                fallback={
                  <Image
                    src="/assets/about-hero-3d.jpg"
                    alt="3D Canada-wide connected digital agency showcase"
                    width={960}
                    height={720}
                    priority
                    sizes="(max-width: 760px) 100vw, 430px"
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                      mixBlendMode: "lighten",
                      maskImage:
                        "radial-gradient(ellipse at center, black 62%, transparent 96%)",
                      WebkitMaskImage:
                        "radial-gradient(ellipse at center, black 62%, transparent 96%)",
                    }}
                  />
                }
              >
                <LocationsHeroVisual />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      <Suspense fallback={null}>
        <LocationsFinderClient />
      </Suspense>

      <CtaBanner
        title="Don't see your city listed?"
        body="We work with businesses across Canada over video calls and tailor local SEO, websites and ad campaigns for any market."
      />
    </>
  );
}
