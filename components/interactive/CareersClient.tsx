"use client";

import { useState } from "react";
import { SITE_CONFIG } from "@/lib/site-config";
import { CareerApplyForm } from "@/components/forms/CareerApplyForm";

export interface CareerRole {
  title: string;
  team: string;
  where: string;
  type: string;
  summary: string;
  lookingFor: string[];
}

export const CAREER_ROLES: CareerRole[] = [
  {
    title: "Full-Stack Web & App Developer",
    team: "Project Development",
    where: "Remote / India or BC",
    type: "Full-time",
    summary:
      "Build fast custom websites, React Native mobile apps and internal SaaS platforms for Canadian growth businesses.",
    lookingFor: [
      "Strong Next.js, TypeScript, React and REST/GraphQL API experience",
      "Obsession with semantic HTML, accessibility and Core Web Vitals speed",
      "Comfortable shipping directly with designers and SEO strategists",
    ],
  },
  {
    title: "SEO, AEO & GEO Specialist",
    team: "Organic Growth",
    where: "Vancouver, BC or Remote",
    type: "Full-time",
    summary:
      "Own technical SEO, Google Business Profile growth and AI search citations (ChatGPT, Perplexity, AI Overviews) across client accounts.",
    lookingFor: [
      "Hands-on track record growing local and organic inbound leads",
      "Fluency with Schema.org markup, Search Console and technical audits",
      "Clear written communication with business owners",
    ],
  },
  {
    title: "Social Media & Short-Form Video Creator",
    team: "Social Media (SMO)",
    where: "Vancouver, BC (Hybrid)",
    type: "Full-time / Contract",
    summary:
      "Plan, shoot and edit Reels, TikToks and YouTube Shorts that make local brands unmistakable online.",
    lookingFor: [
      "Portfolio of vertical short-form videos with strong 3-second hooks",
      "Comfortable filming on location with founders, clinics and crews",
      "Sharp copywriting and clean editing turnaround",
    ],
  },
  {
    title: "Performance Marketing Specialist (Google & Meta)",
    team: "Paid Media",
    where: "Remote / Canada",
    type: "Full-time",
    summary:
      "Manage Google Search, Meta, LinkedIn and TikTok campaigns tied directly to qualified leads, bookings and tracked revenue.",
    lookingFor: [
      "Experience structuring conversion tracking (GA4, GTM, CAPI) accurately",
      "Strong creative testing instincts and landing page CRO mindset",
      "Honest reporting habits focused on cost per qualified lead",
    ],
  },
];

export default function CareersClient() {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(0);
  const [selectedRole, setSelectedRole] = useState(CAREER_ROLES[0].title);

  const handleApplyClick = (roleTitle: string) => {
    setSelectedRole(roleTitle);
    const el = document.getElementById("apply");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <section
        id="roles"
        aria-labelledby="cr-roles"
        style={{ background: "#15120F", color: "#FDF9F4" }}
      >
        <div
          className="xyz-container xyz-sec-pad"
          style={{
            maxWidth: "1240px",
            margin: "0 auto",
            padding: "96px 24px",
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
            Open positions
          </p>
          <h2
            id="cr-roles"
            className="xyz-h2-48"
            style={{
              margin: "0 0 32px",
              fontFamily: "Sora, sans-serif",
              fontSize: "48px",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Current openings
          </h2>

          <div style={{ display: "grid", gap: "14px" }}>
            {CAREER_ROLES.map((r, idx) => {
              const isOpen = expandedIdx === idx;
              return (
                <article
                  key={r.title}
                  style={{
                    background: "#211C18",
                    border: isOpen
                      ? `1px solid ${SITE_CONFIG.accent}`
                      : "1px solid #3A322B",
                    borderRadius: "24px",
                    padding: "24px 28px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "16px",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "8px",
                          marginBottom: "8px",
                          fontSize: "13px",
                          fontWeight: 600,
                        }}
                      >
                        <span
                          style={{
                            background: "rgba(241,124,4,0.16)",
                            color: SITE_CONFIG.accent,
                            padding: "4px 12px",
                            borderRadius: "999px",
                          }}
                        >
                          {r.team}
                        </span>
                        <span
                          style={{
                            border: "1px solid #3A322B",
                            color: "#D9D0C6",
                            padding: "4px 12px",
                            borderRadius: "999px",
                          }}
                        >
                          {r.where}
                        </span>
                        <span
                          style={{
                            border: "1px solid #3A322B",
                            color: "#D9D0C6",
                            padding: "4px 12px",
                            borderRadius: "999px",
                          }}
                        >
                          {r.type}
                        </span>
                      </div>
                      <h3
                        style={{
                          margin: 0,
                          fontFamily: "Sora, sans-serif",
                          fontSize: "24px",
                          fontWeight: 800,
                        }}
                      >
                        {r.title}
                      </h3>
                    </div>

                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setExpandedIdx(isOpen ? null : idx)}
                        style={{
                          padding: "11px 18px",
                          borderRadius: "999px",
                          border: "1px solid #3A322B",
                          background: "transparent",
                          color: "#FFFFFF",
                          fontSize: "14px",
                          fontWeight: 600,
                        }}
                      >
                        {isOpen ? "Hide details" : "Role details"}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleApplyClick(r.title)}
                        style={{
                          padding: "11px 20px",
                          borderRadius: "999px",
                          border: 0,
                          background: SITE_CONFIG.accent,
                          color: "#15120F",
                          fontSize: "14px",
                          fontWeight: 700,
                        }}
                      >
                        Apply for this role →
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div
                      style={{
                        marginTop: "20px",
                        paddingTop: "20px",
                        borderTop: "1px solid #3A322B",
                      }}
                    >
                      <p
                        style={{
                          margin: "0 0 14px",
                          fontSize: "16px",
                          color: "#EFE8E0",
                          maxWidth: "780px",
                        }}
                      >
                        {r.summary}
                      </p>
                      <p
                        style={{
                          margin: "0 0 8px",
                          fontSize: "14px",
                          fontWeight: 700,
                          color: SITE_CONFIG.accent,
                        }}
                      >
                        What we look for:
                      </p>
                      <ul
                        style={{
                          margin: 0,
                          paddingLeft: "18px",
                          color: "#D9D0C6",
                          lineHeight: 1.75,
                          fontSize: "15px",
                        }}
                      >
                        {r.lookingFor.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="apply"
        aria-labelledby="cr-apply"
        style={{ background: "#FBF4EC", color: "#15120F" }}
      >
        <div
          className="xyz-container xyz-sec-pad"
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            padding: "96px 24px",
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
            Quick application
          </p>
          <h2
            id="cr-apply"
            className="xyz-h2-48"
            style={{
              margin: "0 0 12px",
              fontFamily: "Sora, sans-serif",
              fontSize: "48px",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Apply in 2 minutes
          </h2>
          <p style={{ margin: "0 0 28px", fontSize: "17px", color: "#4A4038" }}>
            Send us your portfolio, GitHub or resume. Even if none of the open roles are an exact match, we love hearing from sharp builders and marketers.
          </p>

          <CareerApplyForm
            selectedRole={selectedRole}
            onRoleChange={setSelectedRole}
            roleTitles={CAREER_ROLES.map((r) => r.title)}
          />
        </div>
      </section>
    </>
  );
}
