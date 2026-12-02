"use client";

import Image from "next/image";
import { useState } from "react";
import { SITE_CONFIG } from "@/lib/site-config";

type TeamDept = "all" | "lead" | "dev" | "seo" | "smo" | "ads";

interface TeamMember {
  name: string;
  role: string;
  dept: Exclude<TeamDept, "all">;
  city: string;
  exp: string;
  bio: string;
  facts: string[];
  tone: string;
  initials: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "[Founder / Lead]",
    role: "Founder & Product Strategist",
    dept: "lead",
    city: "Vancouver, BC",
    exp: "[X]+ years",
    bio: "Leads client strategy, product scoping and growth roadmaps for Canadian businesses, bridging strategy in BC with our engineering and marketing studio in India.",
    facts: [
      "Scopes every project personally",
      "Obsessed with clean, measurable conversion funnels",
      "Works across Pacific & IST time zones",
    ],
    tone: "#EFDFCD",
    initials: "FL",
  },
  {
    name: "[Engineering Lead]",
    role: "Lead Full-Stack Developer",
    dept: "dev",
    city: "India Studio",
    exp: "[X]+ years",
    bio: "Architects websites, mobile apps and custom platforms built for Core Web Vitals speed, clean code ownership and seamless integrations.",
    facts: [
      "Ships Next.js, React Native & PostgreSQL platforms",
      "Never ships bloated page builders",
      "Owns automated testing & uptime",
    ],
    tone: "#D9E2EC",
    initials: "EL",
  },
  {
    name: "[SEO & AEO Lead]",
    role: "Head of SEO, AEO & GEO",
    dept: "seo",
    city: "Vancouver, BC",
    exp: "[X]+ years",
    bio: "Helps local and national businesses rank #1 on Google Search, Google Maps and AI answer engines like ChatGPT, Perplexity and Google AI Overviews.",
    facts: [
      "Technical SEO & Schema.org specialist",
      "AEO & GEO entity citation strategist",
      "Built the BC real estate & local service playbooks",
    ],
    tone: "#DDEBDD",
    initials: "SL",
  },
  {
    name: "[Creative & SMO Lead]",
    role: "Social Media & Content Director",
    dept: "smo",
    city: "Vancouver / India",
    exp: "[X]+ years",
    bio: "Produces short-form Reels, TikToks, brand photography and content calendars that sound genuinely human — never AI-template slop.",
    facts: [
      "Directs shoot days & creator workflows",
      "Specializes in retention hooks for 3s watch time",
      "Builds repeatable content systems",
    ],
    tone: "#E8E3F3",
    initials: "CL",
  },
  {
    name: "[Performance Lead]",
    role: "Head of Paid Media & CRO",
    dept: "ads",
    city: "Vancouver, BC",
    exp: "[X]+ years",
    bio: "Manages Google, Meta, LinkedIn and TikTok ad budgets with server-side tracking, CRM attribution and dedicated landing pages.",
    facts: [
      "Tracks revenue & qualified leads, not vanity clicks",
      "Certified Google & Meta Ads buyer",
      "Pairs every campaign with custom CRO landing pages",
    ],
    tone: "#FCE8DC",
    initials: "PL",
  },
];

const TEAM_FILTERS: { id: TeamDept; label: string }[] = [
  { id: "all", label: "All team" },
  { id: "lead", label: "Strategy" },
  { id: "dev", label: "Development" },
  { id: "seo", label: "SEO & AI search" },
  { id: "smo", label: "Social & content" },
  { id: "ads", label: "Paid ads" },
];

const PRINCIPLES = [
  {
    title: "Revenue first, deliverables second",
    summary:
      "A fast website, #1 ranking or viral Reel only matters if it turns into phone calls, bookings or sales.",
    detail:
      "We start every engagement by mapping how a customer finds, trusts and buys from you. Every sprint or monthly retainer is tied to real conversion events in your CRM or calendar — never vanity impressions.",
  },
  {
    title: "One team, zero hand-off tax",
    summary:
      "Your developers, SEO specialists, content creators and ad buyers sit in the same sprint.",
    detail:
      "Most agencies split dev, SEO and ads across disconnected freelancers or vendors who blame each other when leads stall. At XYZ Studio, landing pages, tracking pixels, content and schema ship together cleanly.",
  },
  {
    title: "You own 100% of everything we build",
    summary:
      "Domains, source code, ad accounts, analytics properties and creative files stay in your name.",
    detail:
      "No proprietary CMS lock-in, no agency-owned ad accounts, no hostage domains. Everything lives in your accounts with clean documentation so you stay with us because the ROI works.",
  },
  {
    title: "Plain English, written quotes",
    summary:
      "Fixed project pricing or clear month-to-month retainers with honest scope before day one.",
    detail:
      "No jargon, no hidden retainers and no surprises. You know exactly what gets delivered each week, what it costs, and how to measure whether it worked.",
  },
];

const PROCESS_STAGES = [
  {
    n: "01",
    name: "Audit & Opportunity Map",
    time: "Week 1",
    desc: "We audit your current website, search visibility, AI mentions, social channels, competitors and conversion tracking to pinpoint the highest-leverage fixes.",
    deliverables: [
      "40-point technical & conversion audit",
      "Competitor gap & keyword benchmark",
      "90-day prioritized growth roadmap",
    ],
  },
  {
    n: "02",
    name: "Foundation & Positioning",
    time: "Weeks 2–3",
    desc: "We clarify your offer, messaging and tracking infrastructure so every click is measured accurately before scaling traffic.",
    deliverables: [
      "Offer & conversion messaging hierarchy",
      "GA4, GTM & server-side conversion tracking",
      "UI wireframes or campaign creative brief",
    ],
  },
  {
    n: "03",
    name: "Build, Produce & Configure",
    time: "Weeks 3–6",
    desc: "Development, technical SEO/AEO schema, social production and ad creative come together inside weekly demo check-ins.",
    deliverables: [
      "Staging build, mobile apps or ad campaigns",
      "Local SEO, schema & GBP optimization",
      "Dedicated high-converting landing pages",
    ],
  },
  {
    n: "04",
    name: "Launch & QA",
    time: "Launch Week",
    desc: "We test every form, mobile breakpoint, schema tag, redirect and tracking pixel across devices before anything goes live.",
    deliverables: [
      "Zero-downtime DNS & launch checklist",
      "Live call/form/CRM lead test",
      "Speed & Core Web Vitals verification",
    ],
  },
  {
    n: "05",
    name: "Compound & Scale",
    time: "Ongoing",
    desc: "Weekly optimizations, A/B tests, fresh creative and transparent monthly reporting that connects spend to closed revenue.",
    deliverables: [
      "Plain-English monthly ROI report",
      "Ongoing CRO & ad creative testing",
      "Quarterly roadmap calibration",
    ],
  },
];

type PhotoFilter = "all" | "vancouver" | "india" | "clients";

const STUDIO_PHOTOS: {
  id: number;
  cat: Exclude<PhotoFilter, "all">;
  caption: string;
  tag: string;
  tone: string;
  image: string;
}[] = [
  {
    id: 0,
    cat: "vancouver",
    caption: "Studio desk & strategy session in BC",
    tag: "Vancouver Studio",
    tone: "#EFDFCD",
    image: "/assets/blog/web-development.jpg",
  },
  {
    id: 1,
    cat: "india",
    caption: "Engineering sprint review with the India team",
    tag: "India Team",
    tone: "#D9E2EC",
    image: "/assets/custom-software-3d.jpg",
  },
  {
    id: 2,
    cat: "clients",
    caption: "On-location video & content shoot for a client",
    tag: "Client Shoot",
    tone: "#FCE8DC",
    image: "/assets/content-creation-3d.jpg",
  },
  {
    id: 3,
    cat: "vancouver",
    caption: "Client discovery workshop & whiteboard",
    tag: "Vancouver Studio",
    tone: "#DDEBDD",
    image: "/assets/industry-professional-3d.jpg",
  },
  {
    id: 4,
    cat: "india",
    caption: "Design & QA pairing across mobile devices",
    tag: "India Team",
    tone: "#E8E3F3",
    image: "/assets/work-hero-3d.jpg",
  },
  {
    id: 5,
    cat: "clients",
    caption: "Launch day walkthrough with local founders",
    tag: "Client Launch",
    tone: "#F2E6DA",
    image: "/assets/blog/case-study.jpg",
  },
];

export default function AboutInteractiveClient() {
  const [teamDept, setTeamDept] = useState<TeamDept>("all");
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});
  const [activePrinciple, setActivePrinciple] = useState(0);
  const [activeStage, setActiveStage] = useState(0);
  const [photoFilter, setPhotoFilter] = useState<PhotoFilter>("all");
  const [lightboxId, setLightboxId] = useState<number | null>(null);

  const visibleTeam =
    teamDept === "all"
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((m) => m.dept === teamDept);

  const visiblePhotos =
    photoFilter === "all"
      ? STUDIO_PHOTOS
      : STUDIO_PHOTOS.filter((p) => p.cat === photoFilter);

  const activePhoto =
    lightboxId !== null
      ? STUDIO_PHOTOS.find((p) => p.id === lightboxId) ?? null
      : null;

  return (
    <>
      {/* Team Section */}
      <section
        id="team"
        aria-labelledby="ab-team"
        style={{ background: "#FBF4EC", color: "#15120F" }}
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
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "16px",
              marginBottom: "28px",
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
                The people doing the work
              </p>
              <h2
                id="ab-team"
                className="xyz-h2-48"
                style={{
                  margin: 0,
                  fontFamily: "Sora, sans-serif",
                  fontSize: "48px",
                  lineHeight: 1.08,
                  letterSpacing: "-0.03em",
                }}
              >
                Meet the studio
              </h2>
            </div>
            <p style={{ margin: 0, fontSize: "15px", color: "#5E544A" }}>
              Tap any card to flip between bio and fast facts
            </p>
          </div>

          {/* Filter pills */}
          <div
            role="group"
            aria-label="Filter team by discipline"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              marginBottom: "28px",
            }}
          >
            {TEAM_FILTERS.map((f) => {
              const on = teamDept === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setTeamDept(f.id)}
                  style={{
                    minHeight: "42px",
                    padding: "9px 18px",
                    borderRadius: "10px",
                    border: `1px solid ${on ? SITE_CONFIG.accent : "#DFCBB5"}`,
                    background: on ? SITE_CONFIG.accent : "#FFFFFF",
                    color: on ? "#FFFFFF" : "#15120F",
                    fontSize: "14px",
                    fontWeight: 600,
                    boxShadow: on ? "0 4px 12px rgba(241, 124, 4, 0.25)" : "none",
                    transition: "all 0.15s ease",
                  }}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          {/* Team Cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
              gap: "18px",
            }}
          >
            {visibleTeam.map((m) => {
              const flipped = !!flippedMap[m.role];
              return (
                <article
                  key={m.role}
                  style={{
                    background: flipped ? "#15120F" : "#FFFFFF",
                    color: flipped ? "#FFFFFF" : "#15120F",
                    borderRadius: "24px",
                    padding: "26px",
                    border: flipped ? "1px solid #3A322B" : "1px solid #EFE8E0",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minHeight: "320px",
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "12px",
                        marginBottom: "18px",
                      }}
                    >
                      <div
                        style={{
                          width: "56px",
                          height: "56px",
                          borderRadius: "16px",
                          background: flipped ? SITE_CONFIG.accent : m.tone,
                          color: "#15120F",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: "Sora, sans-serif",
                          fontWeight: 800,
                          fontSize: "18px",
                        }}
                      >
                        {m.initials}
                      </div>
                      <span
                        style={{
                          fontSize: "13px",
                          fontWeight: 600,
                          color: flipped ? "#D9D0C6" : "#5E544A",
                          padding: "4px 12px",
                          borderRadius: "999px",
                          border: flipped
                            ? "1px solid #3A322B"
                            : "1px solid #EFE8E0",
                        }}
                      >
                        {m.city} · {m.exp}
                      </span>
                    </div>
                    <h3
                      style={{
                        margin: "0 0 4px",
                        fontFamily: "Sora, sans-serif",
                        fontSize: "22px",
                        fontWeight: 800,
                      }}
                    >
                      {m.name}
                    </h3>
                    <p
                      style={{
                        margin: "0 0 14px",
                        fontSize: "14px",
                        fontWeight: 700,
                        color: SITE_CONFIG.accent,
                      }}
                    >
                      {m.role}
                    </p>

                    {!flipped ? (
                      <p
                        style={{
                          margin: 0,
                          fontSize: "15px",
                          lineHeight: 1.6,
                          color: "#4A4038",
                        }}
                      >
                        {m.bio}
                      </p>
                    ) : (
                      <ul
                        style={{
                          margin: 0,
                          paddingLeft: "18px",
                          fontSize: "14px",
                          lineHeight: 1.7,
                          color: "#EFE8E0",
                        }}
                      >
                        {m.facts.map((fact) => (
                          <li key={fact}>{fact}</li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setFlippedMap((prev) => ({
                        ...prev,
                        [m.role]: !prev[m.role],
                      }))
                    }
                    style={{
                      marginTop: "20px",
                      alignSelf: "flex-start",
                      padding: "8px 14px",
                      borderRadius: "999px",
                      border: flipped
                        ? "1px solid #3A322B"
                        : "1px solid #D9CFC5",
                      background: "transparent",
                      color: flipped ? "#FFFFFF" : "#15120F",
                      fontSize: "13px",
                      fontWeight: 700,
                    }}
                  >
                    {flipped ? "← Back to bio" : "Fast facts →"}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Operating Principles */}
      <section aria-labelledby="ab-principles" style={{ background: "#15120F", color: "#FDF9F4" }}>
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
            How we think
          </p>
          <h2
            id="ab-principles"
            className="xyz-h2-48"
            style={{
              margin: "0 0 36px",
              fontFamily: "Sora, sans-serif",
              fontSize: "48px",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Principles we never compromise on
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
              gap: "24px",
              alignItems: "start",
            }}
          >
            <div style={{ display: "grid", gap: "10px" }}>
              {PRINCIPLES.map((p, idx) => {
                const on = activePrinciple === idx;
                return (
                  <button
                    key={p.title}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setActivePrinciple(idx)}
                    style={{
                      textAlign: "left",
                      padding: "20px 22px",
                      borderRadius: "20px",
                      background: on ? SITE_CONFIG.accent : "#211C18",
                      color: on ? "#15120F" : "#FFFFFF",
                      border: on ? "0" : "1px solid #3A322B",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "Sora, sans-serif",
                        fontSize: "19px",
                        fontWeight: 800,
                        marginBottom: "4px",
                      }}
                    >
                      0{idx + 1}. {p.title}
                    </div>
                    <div
                      style={{
                        fontSize: "14px",
                        color: on ? "#2B180A" : "#D9D0C6",
                      }}
                    >
                      {p.summary}
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              style={{
                background: "#211C18",
                border: "1px solid #3A322B",
                borderRadius: "28px",
                padding: "36px",
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  padding: "6px 14px",
                  borderRadius: "999px",
                  background: "rgba(241,124,4,0.16)",
                  color: SITE_CONFIG.accent,
                  fontSize: "13px",
                  fontWeight: 700,
                  marginBottom: "16px",
                }}
              >
                Principle 0{activePrinciple + 1} in practice
              </span>
              <h3
                style={{
                  margin: "0 0 14px",
                  fontFamily: "Sora, sans-serif",
                  fontSize: "30px",
                  lineHeight: 1.15,
                }}
              >
                {PRINCIPLES[activePrinciple].title}
              </h3>
              <p
                style={{
                  margin: "0 0 20px",
                  fontSize: "18px",
                  color: "#FFFFFF",
                  fontWeight: 600,
                }}
              >
                {PRINCIPLES[activePrinciple].summary}
              </p>
              <p style={{ margin: 0, fontSize: "16px", lineHeight: 1.65, color: "#D9D0C6" }}>
                {PRINCIPLES[activePrinciple].detail}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 5-stage process stepper */}
      <section aria-labelledby="ab-process" style={{ background: "#FBF4EC", color: "#15120F" }}>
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
            Our workflow
          </p>
          <h2
            id="ab-process"
            className="xyz-h2-48"
            style={{
              margin: "0 0 28px",
              fontFamily: "Sora, sans-serif",
              fontSize: "48px",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            From first call to compounding growth
          </h2>

          <div
            role="tablist"
            aria-label="Studio process stages"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              marginBottom: "24px",
            }}
          >
            {PROCESS_STAGES.map((st, idx) => {
              const on = activeStage === idx;
              return (
                <button
                  key={st.n}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActiveStage(idx)}
                  style={{
                    minHeight: "44px",
                    padding: "10px 18px",
                    borderRadius: "10px",
                    border: `1px solid ${on ? SITE_CONFIG.accent : "#DFCBB5"}`,
                    background: on ? SITE_CONFIG.accent : "#FFFFFF",
                    color: on ? "#FFFFFF" : "#15120F",
                    fontSize: "14px",
                    fontWeight: 700,
                    boxShadow: on ? "0 4px 12px rgba(241, 124, 4, 0.25)" : "none",
                    transition: "all 0.15s ease",
                  }}
                >
                  {st.n} · {st.name}
                </button>
              );
            })}
          </div>

          <div
            style={{
              background: "#FFFFFF",
              borderRadius: "28px",
              padding: "32px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
              gap: "28px",
              alignItems: "center",
            }}
          >
            <div>
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: SITE_CONFIG.accent,
                }}
              >
                Stage {PROCESS_STAGES[activeStage].n} · {PROCESS_STAGES[activeStage].time}
              </span>
              <h3
                style={{
                  margin: "8px 0 12px",
                  fontFamily: "Sora, sans-serif",
                  fontSize: "30px",
                }}
              >
                {PROCESS_STAGES[activeStage].name}
              </h3>
              <p style={{ margin: 0, fontSize: "17px", lineHeight: 1.6, color: "#4A4038" }}>
                {PROCESS_STAGES[activeStage].desc}
              </p>
            </div>
            <div
              style={{
                background: "#15120F",
                color: "#FFFFFF",
                borderRadius: "22px",
                padding: "24px",
              }}
            >
              <p
                style={{
                  margin: "0 0 12px",
                  fontSize: "13px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: SITE_CONFIG.accent,
                }}
              >
                What you get in this stage
              </p>
              <ul style={{ margin: 0, paddingLeft: "18px", lineHeight: 1.9, color: "#EFE8E0" }}>
                {PROCESS_STAGES[activeStage].deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Gallery */}
      <section aria-labelledby="ab-photos" style={{ background: "#15120F", color: "#FDF9F4" }}>
        <div
          className="xyz-container xyz-sec-pad"
          style={{
            maxWidth: "1240px",
            margin: "0 auto",
            padding: "96px 24px",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "16px",
              marginBottom: "24px",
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
                Inside the studio
              </p>
              <h2
                id="ab-photos"
                className="xyz-h2-48"
                style={{
                  margin: 0,
                  fontFamily: "Sora, sans-serif",
                  fontSize: "48px",
                  lineHeight: 1.08,
                  letterSpacing: "-0.03em",
                }}
              >
                Two time zones, one team
              </h2>
            </div>

            <div role="group" aria-label="Filter studio photos" style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {(
                [
                  ["all", "All"],
                  ["vancouver", "Vancouver"],
                  ["india", "India"],
                  ["clients", "With clients"],
                ] as const
              ).map(([id, label]) => {
                const on = photoFilter === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setPhotoFilter(id)}
                    style={{
                      padding: "9px 16px",
                      borderRadius: "999px",
                      border: on ? "0" : "1px solid #3A322B",
                      background: on ? SITE_CONFIG.accent : "#211C18",
                      color: on ? "#15120F" : "#FFFFFF",
                      fontSize: "14px",
                      fontWeight: 600,
                    }}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
              gap: "16px",
            }}
          >
            {visiblePhotos.map((ph) => (
              <button
                key={ph.id}
                type="button"
                onClick={() => setLightboxId(ph.id)}
                className="lift"
                style={{
                  textAlign: "left",
                  border: "1px solid #3A322B",
                  background: "#211C18",
                  borderRadius: "24px",
                  padding: "14px",
                  color: "#FFFFFF",
                }}
              >
                <div
                  style={{
                    height: "210px",
                    borderRadius: "16px",
                    position: "relative",
                    overflow: "hidden",
                    background: ph.tone,
                    marginBottom: "12px",
                  }}
                >
                  <Image
                    src={ph.image}
                    alt={ph.caption}
                    fill
                    sizes="(max-width: 760px) 100vw, 320px"
                    style={{ objectFit: "cover", objectPosition: "center" }}
                  />
                </div>
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: 700,
                    color: SITE_CONFIG.accent,
                  }}
                >
                  {ph.tag} · Expand ↗
                </span>
              </button>
            ))}
          </div>

          {activePhoto && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={activePhoto.caption}
              onClick={() => setLightboxId(null)}
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(21,18,15,.84)",
                zIndex: 100,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "20px",
              }}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                style={{
                  background: "#211C18",
                  border: "1px solid #3A322B",
                  borderRadius: "28px",
                  padding: "28px",
                  maxWidth: "640px",
                  width: "100%",
                  color: "#FFFFFF",
                }}
              >
                <div
                  style={{
                    height: "360px",
                    borderRadius: "20px",
                    position: "relative",
                    overflow: "hidden",
                    background: activePhoto.tone,
                    marginBottom: "18px",
                  }}
                >
                  <Image
                    src={activePhoto.image}
                    alt={activePhoto.caption}
                    fill
                    sizes="(max-width: 760px) 100vw, 600px"
                    style={{ objectFit: "cover", objectPosition: "center" }}
                  />
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: "13px",
                        fontWeight: 700,
                        color: SITE_CONFIG.accent,
                      }}
                    >
                      {activePhoto.tag}
                    </div>
                    <div style={{ fontSize: "16px", fontWeight: 600 }}>
                      {activePhoto.caption}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxId(null)}
                    style={{
                      padding: "10px 18px",
                      borderRadius: "999px",
                      border: 0,
                      background: SITE_CONFIG.accent,
                      color: "#FFFFFF",
                      fontWeight: 700,
                    }}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
