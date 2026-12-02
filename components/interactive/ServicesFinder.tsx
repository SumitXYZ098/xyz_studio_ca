"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE_CONFIG } from "@/lib/site-config";

const PROBLEMS = [
  {
    id: "found",
    label: "Customers can't find me on Google or ChatGPT",
    rec: {
      title: "SEO, AEO & GEO",
      why: "Get onto page one, into the Google Maps pack and into AI answers for the searches your customers make.",
      href: "/services/seo",
    },
  },
  {
    id: "social",
    label: "My social media is quiet or inconsistent",
    rec: {
      title: "Social media marketing (SMO)",
      why: "A content plan, reels and posts every week, and a team managing your community.",
      href: "/services/social-media-marketing",
    },
  },
  {
    id: "ads",
    label: "I spend on ads but get few leads",
    rec: {
      title: "Performance marketing",
      why: "Rebuilt campaigns on Google, Meta, LinkedIn or TikTok, with landing pages and proper tracking.",
      href: "/services/performance-marketing",
    },
  },
  {
    id: "old",
    label: "My website is outdated or slow",
    rec: {
      title: "Website development",
      why: "A fast, mobile-first rebuild with SEO foundations, so it looks great and brings in work.",
      href: "/services/website-development",
    },
  },
  {
    id: "build",
    label: "I want to build an app or software",
    rec: {
      title: "Project development",
      why: "Mobile apps, portals and custom software designed and built by one team.",
      href: "/services/project-development",
    },
  },
] as const;

export function ServicesFinder() {
  const accent = SITE_CONFIG.accent;
  const ink = SITE_CONFIG.ink;
  const [problemId, setProblemId] = useState<string | null>(null);

  const pick = PROBLEMS.find((p) => p.id === problemId) || null;

  return (
    <div
      className="xyz-card-pad-28"
      style={{
        flex: "1 1 400px",
        minWidth: 0,
        background: "#FBF4EC",
        color: ink,
        borderRadius: "24px",
        padding: "28px",
      }}
    >
      <p
        style={{
          margin: "0 0 6px",
          fontSize: "13px",
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          color: "#5E544A",
        }}
      >
        Service finder
      </p>
      <h2 style={{ margin: "0 0 16px", fontSize: "24px", lineHeight: 1.2 }}>
        Not sure what you need? What&apos;s your biggest problem right now?
      </h2>
      <div
        role="group"
        aria-label="Your biggest problem"
        style={{ display: "flex", flexDirection: "column", gap: "8px" }}
      >
        {PROBLEMS.map((pr) => {
          const on = problemId === pr.id;
          return (
            <button
              key={pr.id}
              type="button"
              onClick={() => setProblemId(pr.id)}
              aria-pressed={on}
              style={{
                textAlign: "left",
                minHeight: "48px",
                padding: "12px 16px",
                borderRadius: "14px",
                fontSize: "15px",
                fontWeight: 600,
                background: on ? ink : "#FFFFFF",
                color: on ? "#FFFFFF" : ink,
                border: `1px solid ${on ? ink : "#E2CDB6"}`,
              }}
            >
              {pr.label}
            </button>
          );
        })}
      </div>

      {pick && (
        <div
          style={{
            marginTop: "16px",
            background: ink,
            color: "#FFFFFF",
            borderRadius: "18px",
            padding: "20px",
          }}
        >
          <p
            style={{
              margin: "0 0 6px",
              fontSize: "13px",
              fontWeight: 700,
              color: accent,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            We&apos;d start with
          </p>
          <p
            style={{
              margin: "0 0 8px",
              fontFamily: "var(--font-sora), Sora, sans-serif",
              fontSize: "22px",
              fontWeight: 800,
            }}
          >
            {pick.rec.title}
          </p>
          <p style={{ margin: "0 0 16px", color: "#D9D0C6", fontSize: "15px" }}>
            {pick.rec.why}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <Link
              href={pick.rec.href}
              style={{
                background: accent,
                color: ink,
                textDecoration: "none",
                fontWeight: 700,
                padding: "12px 18px",
                borderRadius: "999px",
              }}
            >
              Learn more →
            </Link>
            <a
              href="#contact"
              style={{
                border: "1px solid #3A322B",
                color: "#FFFFFF",
                textDecoration: "none",
                fontWeight: 700,
                padding: "11px 17px",
                borderRadius: "999px",
              }}
            >
              Get a free audit
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
