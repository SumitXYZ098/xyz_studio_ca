"use client";

import Link from "next/link";
import { useState } from "react";
import { SearchIcon } from "@/components/common/Icons";
import { SITE_CONFIG } from "@/lib/site-config";

const INDUSTRY_ITEMS = [
  {
    id: "trades",
    label: "Trades & home services",
    short: "trades",
    n: "01",
    href: "/industries/trades-home-services",
    examples: "Plumbers, electricians, HVAC, roofers, contractors, landscapers, cleaners",
    intro:
      "When something breaks, customers search, call and book within minutes. Being first and easiest to call wins the job.",
    searches: [
      "emergency plumber near me",
      "roof repair cost [your city]",
      "best electrician in [your city]",
    ],
    ai: "“Who's a reliable furnace repair company near me?”",
    plan: {
      dev: "Tap-to-call website with instant quote forms and a page for every service and area.",
      seo: "Local SEO and Google Business Profile to win the Maps pack.",
      smo: "Before-and-after reels and job-site videos that build trust.",
      ads: "Google Search and Local Services Ads for urgent, high-intent jobs.",
    },
    win: "Typical win: [+X%] more quote requests for a [CITY] contractor",
  },
  {
    id: "realestate",
    label: "Real estate",
    short: "real estate",
    n: "02",
    href: "/industries/real-estate",
    examples: "Realtors, teams, brokerages, developers, property managers",
    intro:
      "Buyers and sellers research for months. The agent who shows up with local expertise everywhere they look gets the call.",
    searches: [
      "homes for sale in [neighbourhood]",
      "best realtor in [your city]",
      "what's my home worth [your city]",
    ],
    ai: "“Which realtor knows [neighbourhood] best?”",
    plan: {
      dev: "IDX/MLS® listing sites with saved searches, alerts and home valuation tools.",
      seo: "Neighbourhood guides and listing pages that rank for local searches.",
      smo: "Listing reels, market updates and agent personal branding.",
      ads: "Meta lead ads for buyers and sellers, plus Google Search for valuations.",
    },
    win: "Typical win: [N] new buyer and seller leads a month for [CLIENT]",
  },
  {
    id: "clinics",
    label: "Clinics & wellness",
    short: "clinic",
    n: "03",
    href: "/industries/clinics-wellness",
    examples: "Dental, physio, chiro, massage, med spas, optometry",
    intro:
      "Patients choose clinics they trust and can book easily, often the same day they search.",
    searches: [
      "physio near me open Saturday",
      "dentist accepting new patients [your city]",
      "massage therapy direct billing [your city]",
    ],
    ai: "“What's a good physio clinic near me that direct bills?”",
    plan: {
      dev: "Fast clinic websites with online booking and treatment pages.",
      seo: "Local SEO, reviews and treatment pages patients find and trust.",
      smo: "Educational reels and team introductions that make patients comfortable.",
      ads: "Google Search for treatments and Meta ads for new-patient offers.",
    },
    win: "Typical win: [+X%] more online bookings for [CLIENT]",
  },
  {
    id: "food",
    label: "Restaurants & cafés",
    short: "restaurant",
    n: "04",
    href: "/industries/restaurants-cafes",
    examples: "Restaurants, cafés, bakeries, caterers, food trucks, venues",
    intro:
      "Diners decide where to eat on their phones, in minutes, based on photos, reviews and what's nearby.",
    searches: [
      "best brunch in [your city]",
      "restaurants open late near me",
      "[cuisine] catering [your city]",
    ],
    ai: "“Where should I go for a birthday dinner downtown?”",
    plan: {
      dev: "Mobile menus, reservations and online ordering in one tap.",
      seo: "Google, Yelp and Maps listings kept accurate and review-rich.",
      smo: "Food reels, specials and behind-the-scenes content that fills tables.",
      ads: "Meta and TikTok ads for launches, events and local reach.",
    },
    win: "Typical win: [+X%] more reservations for [CLIENT]",
  },
  {
    id: "fitness",
    label: "Gyms & fitness",
    short: "fitness",
    n: "05",
    href: "/industries/gyms-fitness",
    examples: "Gyms, studios, personal trainers, yoga, martial arts",
    intro:
      "New members join in January, after summer, and whenever motivation strikes. Be the obvious choice when they're ready.",
    searches: [
      "gym near me with classes",
      "yoga studio [your city]",
      "personal trainer [your city]",
    ],
    ai: "“What's the best gym for beginners near me?”",
    plan: {
      dev: "Member apps, class booking and membership sign-up flows.",
      seo: "Local SEO for classes, programs and neighbourhoods.",
      smo: "Workout reels, member stories and challenges that build community.",
      ads: "Meta and TikTok trial offers that convert into memberships.",
    },
    win: "Typical win: [N] new trial sign-ups a month for [CLIENT]",
  },
  {
    id: "pro",
    label: "Professional services",
    short: "professional services",
    n: "06",
    href: "/industries/professional-services",
    examples: "Lawyers, accountants, immigration consultants, insurance, consultants",
    intro:
      "High-value clients compare carefully. Clear expertise, reviews and helpful answers win their trust.",
    searches: [
      "small business accountant near me",
      "immigration consultant [your city]",
      "how much does a lawyer cost in BC",
    ],
    ai: "“Who's a trusted accountant for a small business in [city]?”",
    plan: {
      dev: "Professional websites with practice-area pages and consultation booking.",
      seo: "Content SEO, AEO and GEO that answer clients' real questions.",
      smo: "LinkedIn thought leadership for partners and the firm.",
      ads: "Google Search for high-intent queries and LinkedIn for B2B clients.",
    },
    win: "Typical win: [+X%] more consultation requests for [CLIENT]",
  },
  {
    id: "shop",
    label: "E-commerce & retail",
    short: "e-commerce",
    n: "07",
    href: "/industries/ecommerce-retail",
    examples: "Shopify stores, D2C brands, boutiques, local retailers",
    intro:
      "Shoppers compare prices, reviews and shipping in seconds. Speed, trust and great creative win the sale.",
    searches: [
      "buy [product] online Canada",
      "[product] free shipping Canada",
      "best Canadian [product] brand",
    ],
    ai: "“What's a good Canadian brand for [product]?”",
    plan: {
      dev: "Fast Shopify or headless stores with checkout tuned for conversions.",
      seo: "Product and category SEO, plus schema for rich results.",
      smo: "UGC-style content, product reels and creator collaborations.",
      ads: "Meta, TikTok and Google Shopping campaigns optimized for ROAS.",
    },
    win: "Typical win: [X]× return on ad spend for [CLIENT]",
  },
  {
    id: "tech",
    label: "Startups & tech",
    short: "startup",
    n: "08",
    href: "/industries/startups-tech",
    examples: "SaaS, apps, marketplaces, B2B tech, founders",
    intro: "You need to ship fast, prove demand and grow, often all at once.",
    searches: [
      "[category] software Canada",
      "best [tool] for small business",
      "[competitor] alternative",
    ],
    ai: "“What's a good alternative to [competitor] for small teams?”",
    plan: {
      dev: "MVPs, web apps and mobile apps built to launch and iterate fast.",
      seo: "Comparison and alternative pages, content SEO, AEO and GEO.",
      smo: "Founder-led LinkedIn and product demo videos.",
      ads: "LinkedIn and Google campaigns for sign-ups and demos.",
    },
    win: "Typical win: from idea to launched MVP in [X] weeks for [CLIENT]",
  },
] as const;

export const INDUSTRIES_LIST = INDUSTRY_ITEMS;

export function IndustriesExplorer() {
  const accent = SITE_CONFIG.accent;
  const ink = SITE_CONFIG.ink;
  const [indId, setIndId] = useState<string>("trades");

  const cur =
    INDUSTRY_ITEMS.find((x) => x.id === indId) || INDUSTRY_ITEMS[0];

  const planMeta = [
    { key: "dev" as const, svc: "Project development", title: "Build it right", href: "/services/project-development" },
    { key: "seo" as const, svc: "SEO, AEO & GEO", title: "Get found", href: "/services/seo" },
    { key: "smo" as const, svc: "Social media", title: "Build trust", href: "/services/social-media-marketing" },
    { key: "ads" as const, svc: "Performance marketing", title: "Get leads now", href: "/services/performance-marketing" },
  ];

  return (
    <section aria-labelledby="in-exp" style={{ borderTop: "1px solid #2C2520" }}>
      <div className="xyz-container" style={{ paddingTop: "64px", paddingBottom: "96px" }}>
        <h2
          id="in-exp"
          className="xyz-h2-40"
          style={{
            margin: "0 0 10px",
            fontSize: "40px",
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
          }}
        >
          Pick your industry, see your growth plan
        </h2>
        <p style={{ margin: "0 0 24px", fontSize: "17px", color: "#A89B8E" }}>
          What your customers search for, and what we&apos;d do across all four
          services.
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
          {INDUSTRY_ITEMS.map((i) => {
            const on = i.id === indId;
            return (
              <button
                key={i.id}
                type="button"
                onClick={() => setIndId(i.id)}
                aria-pressed={on}
                style={{
                  minHeight: "46px",
                  padding: "11px 18px",
                  borderRadius: "999px",
                  fontSize: "15px",
                  fontWeight: 700,
                  background: on ? accent : "transparent",
                  color: on ? ink : "#EFE8E0",
                  border: `1px solid ${on ? accent : "#3A322B"}`,
                }}
              >
                {i.label}
              </button>
            );
          })}
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            alignItems: "stretch",
          }}
        >
          <div
            className="xyz-card-pad-28"
            style={{
              flex: "1 1 340px",
              minWidth: 0,
              background: "#FBF4EC",
              color: ink,
              borderRadius: "24px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <h3 style={{ margin: "0 0 4px", fontSize: "26px", lineHeight: 1.15 }}>
              {cur.label}
            </h3>
            <p style={{ margin: "0 0 8px", color: "#4A4038" }}>{cur.intro}</p>
            <p
              style={{
                margin: 0,
                fontSize: "13px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "#5E544A",
              }}
            >
              Your customers search
            </p>
            {cur.searches.map((q) => (
              <div
                key={q}
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "center",
                  background: "#FFFFFF",
                  border: "1px solid #E2CDB6",
                  borderRadius: "999px",
                  padding: "11px 16px",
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
              {cur.ai}
            </div>
            <Link
              href={cur.href}
              style={{ marginTop: "auto", color: ink, fontWeight: 700 }}
            >
              See the full {cur.short} page →
            </Link>
          </div>

          <div
            style={{
              flex: "999 1 560px",
              minWidth: 0,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
              gap: "14px",
            }}
          >
            {planMeta.map((pl, idx) => {
              const dark = idx % 3 === 0;
              return (
                <Link
                  key={pl.key}
                  href={pl.href}
                  className="lift"
                  style={{
                    textDecoration: "none",
                    color: dark ? "#FFFFFF" : ink,
                    background: dark ? "#211C18" : "#FBF4EC",
                    border: `1px solid ${dark ? "#3A322B" : "#FBF4EC"}`,
                    borderRadius: "22px",
                    padding: "22px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "13px",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      opacity: 0.75,
                    }}
                  >
                    {pl.svc}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-sora), Sora, sans-serif",
                      fontSize: "20px",
                      fontWeight: 700,
                      lineHeight: 1.25,
                    }}
                  >
                    {pl.title}
                  </span>
                  <span style={{ fontSize: "15px", opacity: 0.85 }}>
                    {cur.plan[pl.key]}
                  </span>
                  <span style={{ marginTop: "auto", fontWeight: 700, fontSize: "14px" }}>
                    Learn more →
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        <div
          style={{
            marginTop: "20px",
            background: accent,
            color: ink,
            borderRadius: "24px",
            padding: "24px 28px",
            display: "flex",
            flexWrap: "wrap",
            gap: "16px",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-sora), Sora, sans-serif",
              fontSize: "22px",
              fontWeight: 800,
            }}
          >
            {cur.win}
          </span>
          <Link
            href="/contact"
            style={{
              background: ink,
              color: "#FFFFFF",
              textDecoration: "none",
              fontWeight: 700,
              padding: "14px 22px",
              borderRadius: "999px",
            }}
          >
            Get a free {cur.short} audit →
          </Link>
        </div>
      </div>
    </section>
  );
}
