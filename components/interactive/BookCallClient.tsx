"use client";

import { useState } from "react";
import { SITE_CONFIG } from "@/lib/site-config";
import { BookingForm } from "@/components/forms/BookingForm";

const CALL_TYPES = [
  {
    id: "discovery",
    badge: "30 min · Free",
    title: "Discovery & Growth Call",
    desc: "Talk through your website, leads, local SEO, social content or ad budget with zero sales pressure.",
    bullets: [
      "Identify your top 2 growth bottlenecks",
      "Clarify realistic timelines & budget ranges",
      "Leave with clear next steps",
    ],
  },
  {
    id: "teardown",
    badge: "25 min · Screen share",
    title: "Live Website & Marketing Teardown",
    desc: "We share our screen and walk line-by-line through your site speed, Google rankings, AI citations and ad funnel.",
    bullets: [
      "Live audit of Google Business Profile & SEO",
      "Conversion & mobile UX fixes",
      "Written action checklist afterward",
    ],
  },
  {
    id: "kickoff",
    badge: "45 min · Scope call",
    title: "Project Scoping & Estimate Call",
    desc: "Ready to build a new website, app or full multi-channel campaign? Let's lock down requirements for a fixed written quote.",
    bullets: [
      "Technical architecture & integration check",
      "Fixed milestone plan & pricing",
      "Target launch schedule",
    ],
  },
];

export default function BookCallClient() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = CALL_TYPES[selectedIdx];

  return (
    <section
      aria-labelledby="bk-types"
      style={{ background: "#FBF4EC", color: "#15120F" }}
    >
      <div
        className="xyz-container xyz-sec-pad"
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          padding: "88px 24px",
          boxSizing: "border-box",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
          gap: "28px",
          alignItems: "start",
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
            Step 1 of 2 · Call type
          </p>
          <h2
            id="bk-types"
            className="xyz-h2-40"
            style={{
              margin: "0 0 20px",
              fontFamily: "Sora, sans-serif",
              fontSize: "40px",
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
            }}
          >
            Choose the call that fits best
          </h2>

          <div style={{ display: "grid", gap: "12px" }}>
            {CALL_TYPES.map((ct, idx) => {
              const on = selectedIdx === idx;
              return (
                <button
                  key={ct.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setSelectedIdx(idx)}
                  style={{
                    textAlign: "left",
                    padding: "22px",
                    borderRadius: "24px",
                    background: on ? "#15120F" : "#FFFFFF",
                    color: on ? "#FFFFFF" : "#15120F",
                    border: on
                      ? `2px solid ${SITE_CONFIG.accent}`
                      : "1px solid #EFE8E0",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "8px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "12px",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        color: SITE_CONFIG.accent,
                      }}
                    >
                      {ct.badge}
                    </span>
                    {on && (
                      <span
                        style={{
                          fontSize: "12px",
                          fontWeight: 700,
                          background: SITE_CONFIG.accent,
                          color: "#15120F",
                          padding: "3px 10px",
                          borderRadius: "999px",
                        }}
                      >
                        Selected
                      </span>
                    )}
                  </div>
                  <div
                    style={{
                      fontFamily: "Sora, sans-serif",
                      fontSize: "20px",
                      fontWeight: 800,
                      marginBottom: "6px",
                    }}
                  >
                    {ct.title}
                  </div>
                  <div
                    style={{
                      fontSize: "14px",
                      color: on ? "#D9D0C6" : "#5E544A",
                      marginBottom: "12px",
                    }}
                  >
                    {ct.desc}
                  </div>
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: "18px",
                      fontSize: "13px",
                      color: on ? "#EFE8E0" : "#4A4038",
                      lineHeight: 1.65,
                    }}
                  >
                    {ct.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>
        </div>

        <BookingForm callTypeLabel={current.title} />
      </div>
    </section>
  );
}
