"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckIcon, SearchIcon } from "@/components/common/Icons";
import { HOME_INDUSTRIES } from "@/lib/home-data";
import { SITE_CONFIG } from "@/lib/site-config";

export function HomeIndustryPlaybook() {
  const accent = SITE_CONFIG.accent;
  const ink = SITE_CONFIG.ink;
  const [indId, setIndId] = useState<string>("trades");

  const current =
    HOME_INDUSTRIES.find((i) => i.id === indId) || HOME_INDUSTRIES[0];

  return (
    <section
      id="industries"
      aria-labelledby="d-ind"
      style={{ background: "#FBF4EC", color: ink }}
    >
      <div className="xyz-container xyz-sec-pad">
        <p
          style={{
            margin: "0 0 10px",
            fontSize: "14px",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "#5E544A",
          }}
        >
          Your growth playbook
        </p>
        <h2
          id="d-ind"
          className="xyz-h2-48"
          style={{
            margin: "0 0 14px",
            fontSize: "48px",
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            maxWidth: "820px",
          }}
        >
          What kind of business do you run?
        </h2>
        <p
          style={{
            margin: "0 0 28px",
            fontSize: "18px",
            color: "#4A4038",
            maxWidth: "680px",
          }}
        >
          Pick yours to see what your customers are searching for, and what
          we&apos;d build to win them.
        </p>

        <div
          role="group"
          aria-label="Choose your industry"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            marginBottom: "28px",
          }}
        >
          {HOME_INDUSTRIES.map((i) => {
            const on = i.id === indId;
            return (
              <button
                key={i.id}
                type="button"
                onClick={() => setIndId(i.id)}
                aria-pressed={on}
                style={{
                  minHeight: "44px",
                  padding: "10px 18px",
                  borderRadius: "10px",
                  fontSize: "15px",
                  fontWeight: 600,
                  background: on ? accent : "#FFFFFF",
                  color: on ? "#FFFFFF" : ink,
                  border: `1px solid ${on ? accent : "#E2D5C8"}`,
                  boxShadow: on ? "0 4px 12px rgba(241, 124, 4, 0.25)" : "none",
                  transition: "all 0.15s ease",
                }}
              >
                {i.label}
              </button>
            );
          })}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
            gap: "20px",
          }}
        >
          <div
            className="xyz-card-pad-28"
            style={{
              background: "#FFFFFF",
              borderRadius: "24px",
              padding: "28px",
            }}
          >
            <h3
              style={{
                margin: "0 0 16px",
                fontSize: "14px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "#5E544A",
                fontFamily: "var(--font-inter), Inter, sans-serif",
              }}
            >
              Your customers are searching
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {current.searches.map((q) => (
                <div
                  key={q}
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                    border: "1px solid #E2CDB6",
                    borderRadius: "999px",
                    padding: "12px 16px",
                    fontSize: "15px",
                  }}
                >
                  <SearchIcon />
                  {q}
                </div>
              ))}
              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "center",
                  background: ink,
                  color: "#FFFFFF",
                  borderRadius: "16px",
                  padding: "12px 16px",
                  fontSize: "15px",
                }}
              >
                <span style={{ fontWeight: 800, color: accent, flex: "none" }}>
                  AI
                </span>
                {current.ai}
              </div>
            </div>
          </div>

          <div
            className="xyz-card-pad-28"
            style={{
              background: ink,
              color: "#FFFFFF",
              borderRadius: "24px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <h3
              style={{
                margin: "0 0 16px",
                fontSize: "14px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "#A89B8E",
                fontFamily: "var(--font-inter), Inter, sans-serif",
              }}
            >
              What we&apos;d build for you
            </h3>
            <ul
              style={{
                listStyle: "none",
                margin: "0 0 24px",
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              {current.build.map((b) => (
                <li
                  key={b}
                  style={{
                    display: "flex",
                    gap: "12px",
                    alignItems: "flex-start",
                    fontSize: "16px",
                  }}
                >
                  <CheckIcon color={accent} size={22} />
                  {b}
                </li>
              ))}
            </ul>
            <Link
              href={current.href}
              style={{ marginTop: "auto", color: accent, fontWeight: 700 }}
            >
              See the full {current.short} playbook →
            </Link>
          </div>

          <div
            className="xyz-card-pad-28"
            style={{
              background: accent,
              color: ink,
              borderRadius: "24px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <h3
              style={{
                margin: 0,
                fontSize: "14px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                fontFamily: "var(--font-inter), Inter, sans-serif",
              }}
            >
              A {current.short} win
            </h3>
            <div
              className="xyz-h1-56"
              style={{
                fontFamily: "var(--font-sora), Sora, sans-serif",
                fontSize: "56px",
                fontWeight: 800,
                lineHeight: 1,
              }}
            >
              [+X%]
            </div>
            <p style={{ margin: 0, fontSize: "17px", fontWeight: 600 }}>
              {current.win}
            </p>
            <a
              href="#start"
              style={{
                marginTop: "auto",
                display: "block",
                textAlign: "center",
                background: ink,
                color: "#FFFFFF",
                textDecoration: "none",
                fontWeight: 700,
                padding: "15px 18px",
                borderRadius: "999px",
              }}
            >
              Get a free {current.short} audit →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
