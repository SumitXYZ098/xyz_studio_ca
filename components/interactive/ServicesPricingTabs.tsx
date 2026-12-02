"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckIcon } from "@/components/common/Icons";
import { SITE_CONFIG } from "@/lib/site-config";

type PlanCategory = "web" | "seo" | "smo" | "ads";

interface PlanItem {
  name: string;
  for: string;
  price: string;
  unit: string;
  popular?: boolean;
  items: string[];
}

const PLAN_SETS: Record<PlanCategory, PlanItem[]> = {
  web: [
    {
      name: "Starter",
      for: "New businesses that need a solid first site.",
      price: "$2,800",
      unit: " one-time",
      items: [
        "Up to 6 pages",
        "Mobile-first custom design",
        "Contact form and tap-to-call",
        "Google Business Profile setup",
        "Basic SEO and schema",
      ],
    },
    {
      name: "Growth",
      for: "Established businesses ready for more leads.",
      price: "$4,800",
      unit: " one-time",
      popular: true,
      items: [
        "Up to 15 pages",
        "Service and city landing pages",
        "Booking or quote system",
        "Full on-page SEO and schema",
        "Call and form tracking (GA4)",
      ],
    },
    {
      name: "Apps & software",
      for: "Mobile apps, portals and platforms.",
      price: "Custom",
      unit: " quote",
      items: [
        "iOS and Android apps",
        "Custom features and integrations",
        "Admin dashboards",
        "Headless CMS (Strapi) options",
        "Priority support",
      ],
    },
  ],
  seo: [
    {
      name: "Local",
      for: "One location, one city.",
      price: "$1,200",
      unit: "/month",
      items: [
        "Google Business Profile management",
        "Up to 25 keywords tracked",
        "Citation building",
        "Review generation",
        "Monthly report",
      ],
    },
    {
      name: "Growth",
      for: "Multiple services or cities.",
      price: "$2,200",
      unit: "/month",
      popular: true,
      items: [
        "Everything in Local",
        "Up to 60 keywords tracked",
        "4 new pages or articles a month",
        "AEO & GEO optimization",
        "Monthly strategy call",
      ],
    },
    {
      name: "Scale",
      for: "Competitive markets, across Canada.",
      price: "$3,500",
      unit: "/month",
      items: [
        "Everything in Growth",
        "120+ keywords tracked",
        "Link building campaigns",
        "AI visibility tracking",
        "Dedicated strategist",
      ],
    },
  ],
  smo: [
    {
      name: "Starter",
      for: "One or two platforms.",
      price: "$1,200",
      unit: "/month",
      items: [
        "2 platforms",
        "8 posts a month",
        "4 reels or short videos",
        "Profile optimization",
        "Monthly report",
      ],
    },
    {
      name: "Growth",
      for: "Building a real following.",
      price: "$2,000",
      unit: "/month",
      popular: true,
      items: [
        "Up to 4 platforms",
        "16 posts a month",
        "8 reels, TikToks or Shorts",
        "Community management",
        "Monthly strategy call",
      ],
    },
    {
      name: "Pro",
      for: "Content-led brands.",
      price: "$3,400",
      unit: "/month",
      items: [
        "All platforms",
        "On-site shoot days",
        "12+ short videos a month",
        "Daily community management",
        "Paid boost strategy",
      ],
    },
  ],
  ads: [
    {
      name: "Launch",
      for: "One platform, getting started.",
      price: "$1,200",
      unit: "/month + ad spend",
      items: [
        "1 ad platform",
        "Campaign setup and tracking",
        "6 ad creatives a month",
        "Monthly optimization",
        "Monthly report",
      ],
    },
    {
      name: "Growth",
      for: "Scaling what works.",
      price: "$2,200",
      unit: "/month + ad spend",
      popular: true,
      items: [
        "Up to 2 platforms",
        "Landing page included",
        "12 ad creatives a month",
        "Weekly optimization",
        "Monthly strategy call",
      ],
    },
    {
      name: "Scale",
      for: "Multi-channel campaigns.",
      price: "$3,800",
      unit: "/month + ad spend",
      items: [
        "Google, Meta, LinkedIn & TikTok",
        "Landing pages & A/B tests",
        "Video ad production",
        "Offline conversion tracking",
        "Dedicated strategist",
      ],
    },
  ],
};

const TABS: { id: PlanCategory; label: string }[] = [
  { id: "web", label: "Websites" },
  { id: "seo", label: "SEO" },
  { id: "smo", label: "Social media" },
  { id: "ads", label: "Ads management" },
];

export function ServicesPricingTabs() {
  const accent = SITE_CONFIG.accent;
  const ink = SITE_CONFIG.ink;
  const [plan, setPlan] = useState<PlanCategory>("web");

  const plans = PLAN_SETS[plan];

  return (
    <section
      id="pricing"
      aria-labelledby="sv-price"
      style={{ background: "#FBF4EC", color: ink }}
    >
      <div className="xyz-container xyz-sec-pad">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "20px",
            marginBottom: "36px",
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
                color: "#5E544A",
              }}
            >
              Packages &amp; pricing
            </p>
            <h2
              id="sv-price"
              className="xyz-h2-48"
              style={{
                margin: 0,
                fontSize: "48px",
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
              }}
            >
              Clear prices, in Canadian dollars
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Package type"
            style={{
              display: "inline-flex",
              flexWrap: "wrap",
              background: "#FFFFFF",
              border: "1px solid #E2CDB6",
              borderRadius: "999px",
              padding: "5px",
            }}
          >
            {TABS.map((pt) => {
              const on = plan === pt.id;
              return (
                <button
                  key={pt.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setPlan(pt.id)}
                  style={{
                    minHeight: "44px",
                    padding: "10px 20px",
                    borderRadius: "999px",
                    border: 0,
                    fontSize: "15px",
                    fontWeight: 700,
                    background: on ? ink : "transparent",
                    color: on ? "#FFFFFF" : ink,
                  }}
                >
                  {pt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
            gap: "18px",
          }}
        >
          {plans.map((pl) => {
            const hot = !!pl.popular;
            return (
              <article
                key={pl.name}
                className="xyz-card-pad-28"
                style={{
                  background: hot ? ink : "#FFFFFF",
                  color: hot ? "#FFFFFF" : ink,
                  border: `1px solid ${hot ? ink : "#E2CDB6"}`,
                  borderRadius: "24px",
                  padding: "28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <h3 style={{ margin: 0, fontSize: "22px" }}>{pl.name}</h3>
                  {hot && (
                    <span
                      style={{
                        background: accent,
                        color: ink,
                        borderRadius: "999px",
                        padding: "5px 12px",
                        fontSize: "12px",
                        fontWeight: 800,
                      }}
                    >
                      Most popular
                    </span>
                  )}
                </div>
                <p style={{ margin: 0, fontSize: "15px", opacity: 0.85 }}>{pl.for}</p>
                <div>
                  <span
                    className="xyz-h2-40"
                    style={{
                      fontFamily: "var(--font-sora), Sora, sans-serif",
                      fontSize: "40px",
                      fontWeight: 800,
                    }}
                  >
                    {pl.price}
                  </span>
                  <span style={{ fontSize: "15px", opacity: 0.75 }}>{pl.unit}</span>
                </div>
                <ul
                  style={{
                    listStyle: "none",
                    margin: 0,
                    padding: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "9px",
                  }}
                >
                  {pl.items.map((it) => (
                    <li
                      key={it}
                      style={{
                        display: "flex",
                        gap: "10px",
                        alignItems: "flex-start",
                        fontSize: "15px",
                      }}
                    >
                      <CheckIcon color={hot ? accent : ink} />
                      {it}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  style={{
                    marginTop: "auto",
                    display: "block",
                    textAlign: "center",
                    background: hot ? accent : ink,
                    color: hot ? ink : "#FFFFFF",
                    textDecoration: "none",
                    fontWeight: 700,
                    padding: "15px 18px",
                    borderRadius: "999px",
                  }}
                >
                  Get a quote for {pl.name}
                </Link>
              </article>
            );
          })}
        </div>

        <p style={{ margin: "18px 0 0", fontSize: "14px", color: "#5E544A" }}>
          Prices in CAD, plus GST/PST where applicable. Every project gets a
          fixed written quote first. [Adjust packages to your offer.]
        </p>
      </div>
    </section>
  );
}
