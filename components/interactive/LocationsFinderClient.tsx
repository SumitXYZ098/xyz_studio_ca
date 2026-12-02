"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useGeo } from "@/components/providers/GeoProvider";
import { findTargetCity, toCitySlug } from "@/lib/geo";
import {
  LOCATION_PROVINCES,
  LOCATION_SERVICE_LINKS,
} from "@/lib/locations-data";
import { SITE_CONFIG } from "@/lib/site-config";

export default function LocationsFinderClient() {
  const searchParams = useSearchParams();
  const cityParam = (searchParams.get("city") || "").toLowerCase();
  const { geo } = useGeo();

  const paramCityMatch = cityParam ? findTargetCity(cityParam) : null;
  const activeGeoCity = paramCityMatch ? paramCityMatch.city : geo.city;
  const activeGeoProv = paramCityMatch ? paramCityMatch.prov : geo.prov;

  const paramProvIdx = Math.max(
    0,
    LOCATION_PROVINCES.findIndex((p) => p.code === activeGeoProv)
  );
  const paramCity =
    LOCATION_PROVINCES[paramProvIdx].cities.find(
      (c) => toCitySlug(c) === toCitySlug(activeGeoCity)
    ) || LOCATION_PROVINCES[paramProvIdx].cities[0];

  const [manual, setManual] = useState<{
    forKey: string;
    provIdx: number;
    city: string;
  } | null>(null);

  const selectionKey = `${cityParam}|${geo.slug}`;

  const selectedProvinceIdx =
    manual && manual.forKey === selectionKey ? manual.provIdx : paramProvIdx;
  const currentProvince = LOCATION_PROVINCES[selectedProvinceIdx];
  const selectedCity =
    manual && manual.forKey === selectionKey ? manual.city : paramCity;

  const handleProvinceSelect = (idx: number) => {
    const firstCity = LOCATION_PROVINCES[idx].cities[0];
    setManual({
      forKey: selectionKey,
      provIdx: idx,
      city: firstCity,
    });
  };

  const setSelectedCity = (city: string) => {
    setManual({
      forKey: selectionKey,
      provIdx: selectedProvinceIdx,
      city,
    });
  };

  return (
    <section
      aria-labelledby="loc-finder"
      style={{ background: "#FBF4EC", color: "#15120F" }}
    >
      <div
        className="xyz-container xyz-sec-pad"
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          padding: "88px 24px",
          boxSizing: "border-box",
        }}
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
          Canada coverage finder
        </p>
        <h2
          id="loc-finder"
          className="xyz-h2-48"
          style={{
            margin: "0 0 12px",
            fontFamily: "Sora, sans-serif",
            fontSize: "48px",
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
          }}
        >
          Select your province &amp; city
        </h2>
        <p style={{ margin: "0 0 28px", fontSize: "17px", color: "#4A4038", maxWidth: "680px" }}>
          Pick a region below to jump directly to the development, SEO, social media and paid ad services tailored for your local market.
        </p>

        {/* Province tabs */}
        <div
          role="tablist"
          aria-label="Canadian provinces and regions"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
            marginBottom: "22px",
          }}
        >
          {LOCATION_PROVINCES.map((prov, idx) => {
            const on = selectedProvinceIdx === idx;
            return (
              <button
                key={prov.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => handleProvinceSelect(idx)}
                style={{
                  padding: "11px 18px",
                  borderRadius: "10px",
                  border: on ? "0" : "1px solid #D9CFC5",
                  background: on ? "#15120F" : "#FFFFFF",
                  color: on ? "#FFFFFF" : "#15120F",
                  fontSize: "14px",
                  fontWeight: 700,
                }}
              >
                {prov.label} ({prov.id.toUpperCase()})
              </button>
            );
          })}
        </div>

        {/* City picker */}
        <div
          style={{
            background: "#FFFFFF",
            borderRadius: "28px",
            padding: "28px",
            border: "1px solid #EFE8E0",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "12px",
              marginBottom: "18px",
            }}
          >
            <div>
              <h3
                style={{
                  margin: "0 0 4px",
                  fontFamily: "Sora, sans-serif",
                  fontSize: "24px",
                }}
              >
                Cities we serve in {currentProvince.label}
              </h3>
              <p style={{ margin: 0, fontSize: "14px", color: "#5E544A" }}>
                {currentProvince.mode}
              </p>
            </div>
            <span
              style={{
                padding: "6px 14px",
                borderRadius: "999px",
                background: "#FBF4EC",
                fontSize: "13px",
                fontWeight: 700,
              }}
            >
              Active city: {selectedCity}, {currentProvince.id.toUpperCase()}
            </span>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {currentProvince.cities.map((city) => {
              const on = selectedCity === city;
              return (
                <button
                  key={city}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setSelectedCity(city)}
                  style={{
                    padding: "9px 16px",
                    borderRadius: "12px",
                    border: on ? `1px solid ${SITE_CONFIG.accent}` : "1px solid #EFE8E0",
                    background: on ? SITE_CONFIG.accent : "#FBF4EC",
                    color: "#15120F",
                    fontSize: "14px",
                    fontWeight: on ? 700 : 500,
                  }}
                >
                  {city}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Service Links for chosen city */}
        <div className="bg-[#15120F] text-white rounded-3xl md:rounded-4xl p-6 md:p-8">
          <h3
            style={{
              margin: "0 0 8px",
              fontFamily: "Sora, sans-serif",
              fontSize: "28px",
            }}
          >
            Services available in{" "}
            <span style={{ color: SITE_CONFIG.accent }}>
              {selectedCity}, {currentProvince.id.toUpperCase()}
            </span>
          </h3>
          <p style={{ margin: "0 0 22px", fontSize: "15px", color: "#D9D0C6" }}>
            Explore service scopes, timelines and pricing for businesses in {selectedCity}, or book a free strategy call.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
              gap: "12px",
              marginBottom: "24px",
            }}
          >
            {LOCATION_SERVICE_LINKS.map((svc) => (
              <Link
                key={svc.href}
                href={`/${svc.areaPrefix}-${toCitySlug(selectedCity)}`}
                className="lift"
                style={{
                  textDecoration: "none",
                  background: "#211C18",
                  border: "1px solid #3A322B",
                  borderRadius: "16px",
                  padding: "16px 18px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  color: "#FFFFFF",
                  fontSize: "15px",
                  fontWeight: 600,
                }}
              >
                <span>
                  {svc.label} in {selectedCity}
                </span>
                <span style={{ color: SITE_CONFIG.accent }}>→</span>
              </Link>
            ))}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
            <Link
              href="/contact"
              style={{
                background: SITE_CONFIG.accent,
                color: "#FFFFFF",
                textDecoration: "none",
                fontWeight: 700,
                padding: "14px 24px",
                borderRadius: "999px",
              }}
            >
              Get a free {selectedCity} growth audit →
            </Link>
            <Link
              href="/book"
              style={{
                border: "1px solid #3A322B",
                color: "#FFFFFF",
                textDecoration: "none",
                fontWeight: 600,
                padding: "14px 22px",
                borderRadius: "999px",
              }}
            >
              Book a 30-min call
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
