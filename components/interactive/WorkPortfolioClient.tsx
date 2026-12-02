"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { WORK_PROJECTS } from "@/lib/work-data";
import { SITE_CONFIG } from "@/lib/site-config";

const SVC_FILTERS = [
  ["all", "All"],
  ["dev", "Project development"],
  ["seo", "SEO, AEO & GEO"],
  ["smo", "Social media"],
  ["ads", "Performance marketing"],
] as const;

const IND_FILTERS = [
  ["all", "All industries"],
  ["realestate", "Real estate"],
  ["trades", "Trades"],
  ["clinics", "Clinics"],
  ["fitness", "Fitness"],
  ["ecom", "E-commerce"],
  ["tech", "Music & tech"],
] as const;

export function WorkPortfolioClient() {
  const accent = SITE_CONFIG.accent;
  const ink = SITE_CONFIG.ink;
  const [svc, setSvc] = useState<string>("all");
  const [ind, setInd] = useState<string>("all");
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const detailRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (openIdx !== null && detailRef.current) {
      detailRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [openIdx]);

  const filtered = WORK_PROJECTS.map((p, idx) => ({ ...p, idx })).filter(
    (p) =>
      (svc === "all" || p.svcs.includes(svc)) &&
      (ind === "all" || p.ind === ind)
  );

  const openProject =
    openIdx !== null
      ? WORK_PROJECTS[openIdx] || null
      : null;

  const nextProject = () => {
    if (!filtered.length) return;
    const pos = filtered.findIndex((p) => p.idx === openIdx);
    const next = filtered[(pos + 1) % filtered.length];
    setOpenIdx(next.idx);
  };

  return (
    <section aria-labelledby="wk-grid" style={{ background: "#FBF4EC", color: ink }}>
      <div className="xyz-container xyz-sec-pad">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "16px",
            marginBottom: "22px",
          }}
        >
          <h2
            id="wk-grid"
            className="xyz-h2-44"
            style={{
              margin: 0,
              fontSize: "44px",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            All projects
          </h2>
          <p style={{ margin: 0, fontSize: "15px", color: "#5E544A" }}>
            Showing {filtered.length} of {WORK_PROJECTS.length} projects
          </p>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px 24px",
            alignItems: "center",
            marginBottom: "12px",
          }}
        >
          <span
            style={{
              fontSize: "13px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#5E544A",
              minWidth: "72px",
            }}
          >
            Service
          </span>
          <div
            role="group"
            aria-label="Filter by service"
            style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}
          >
            {SVC_FILTERS.map(([id, label]) => {
              const on = svc === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setSvc(id);
                    setOpenIdx(null);
                  }}
                  aria-pressed={on}
                  style={{
                    minHeight: "42px",
                    padding: "9px 16px",
                    borderRadius: "10px",
                    fontSize: "14px",
                    fontWeight: 600,
                    background: on ? ink : "#FFFFFF",
                    color: on ? "#FFFFFF" : ink,
                    border: `1px solid ${on ? ink : "#E2D5C8"}`,
                    boxShadow: on ? "0 4px 12px rgba(21, 18, 15, 0.14)" : "none",
                    transition: "all 0.15s ease",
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
            display: "flex",
            flexWrap: "wrap",
            gap: "10px 24px",
            alignItems: "center",
            marginBottom: "32px",
          }}
        >
          <span
            style={{
              fontSize: "13px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#5E544A",
              minWidth: "72px",
            }}
          >
            Industry
          </span>
          <div
            role="group"
            aria-label="Filter by industry"
            style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}
          >
            {IND_FILTERS.map(([id, label]) => {
              const on = ind === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setInd(id);
                    setOpenIdx(null);
                  }}
                  aria-pressed={on}
                  style={{
                    minHeight: "38px",
                    padding: "8px 14px",
                    borderRadius: "10px",
                    fontSize: "14px",
                    fontWeight: 600,
                    background: on ? accent : "#F5ECE2",
                    color: on ? "#FFFFFF" : ink,
                    border: `1px solid ${on ? accent : "#DFCBB5"}`,
                    boxShadow: on ? "0 4px 12px rgba(241, 124, 4, 0.25)" : "none",
                    transition: "all 0.15s ease",
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {openProject && (
          <article
            ref={detailRef}
            aria-labelledby="wk-open"
            style={{
              scrollMarginTop: "96px",
              background: ink,
              color: "#FFFFFF",
              borderRadius: "28px",
              overflow: "hidden",
              marginBottom: "28px",
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                flex: "1 1 460px",
                minHeight: "340px",
                padding: "24px",
                background: openProject.tone,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#5E544A",
                fontWeight: 700,
              }}
            >
              {openProject.image ? (
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "16 / 10",
                    borderRadius: "16px",
                    overflow: "hidden",
                    boxShadow: "0 18px 40px rgba(21, 18, 15, 0.14)",
                    background: "#FFFFFF",
                  }}
                >
                  <Image
                    src={openProject.image}
                    alt={openProject.name}
                    fill
                    sizes="(max-width: 760px) 100vw, 50vw"
                    style={{ objectFit: "contain", objectPosition: "center" }}
                  />
                </div>
              ) : (
                openProject.img
              )}
            </div>
            <div
              className="xyz-card-pad-36"
              style={{
                flex: "1 1 480px",
                padding: "36px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "12px",
                  alignItems: "flex-start",
                }}
              >
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "#A89B8E",
                  }}
                >
                  {openProject.industry} · {openProject.where}
                </span>
                <button
                  type="button"
                  onClick={() => setOpenIdx(null)}
                  aria-label="Close project"
                  style={{
                    flex: "none",
                    width: "44px",
                    height: "44px",
                    borderRadius: "22px",
                    border: "1px solid #3A322B",
                    background: "transparent",
                    color: "#FFFFFF",
                    fontSize: "20px",
                    fontWeight: 700,
                  }}
                >
                  ×
                </button>
              </div>
              <h3
                id="wk-open"
                className="xyz-h2-34"
                style={{ margin: 0, fontSize: "34px", lineHeight: 1.15 }}
              >
                {openProject.name}
              </h3>
              <p style={{ margin: 0, fontSize: "18px", color: "#D9D0C6" }}>
                {openProject.summary}
              </p>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                  gap: "10px",
                }}
              >
                {openProject.stats.map((st) => (
                  <div
                    key={st.l}
                    style={{
                      background: "#211C18",
                      border: "1px solid #3A322B",
                      borderRadius: "16px",
                      padding: "14px",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "var(--font-sora), Sora, sans-serif",
                        fontSize: "26px",
                        fontWeight: 800,
                        color: accent,
                      }}
                    >
                      {st.v}
                    </div>
                    <div style={{ fontSize: "13px", color: "#A89B8E" }}>{st.l}</div>
                  </div>
                ))}
              </div>
              <div>
                <p style={{ margin: "0 0 4px", fontWeight: 700, color: accent }}>
                  The challenge
                </p>
                <p style={{ margin: 0, color: "#EFE8E0" }}>
                  {openProject.challenge}
                </p>
              </div>
              <div>
                <p style={{ margin: "0 0 4px", fontWeight: 700, color: accent }}>
                  What we did
                </p>
                <p style={{ margin: 0, color: "#EFE8E0" }}>
                  {openProject.solution}
                </p>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {openProject.tags.map((tg) => (
                  <span
                    key={tg}
                    style={{
                      border: "1px solid #3A322B",
                      borderRadius: "999px",
                      padding: "6px 12px",
                      fontSize: "13px",
                      fontWeight: 600,
                    }}
                  >
                    {tg}
                  </span>
                ))}
              </div>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "10px",
                  marginTop: "auto",
                }}
              >
                {openProject.caseHref && (
                  <Link
                    href={openProject.caseHref}
                    style={{
                      background: accent,
                      color: "#FFFFFF",
                      textDecoration: "none",
                      fontWeight: 700,
                      fontSize: "14px",
                      padding: "11px 16px",
                      borderRadius: "999px",
                    }}
                  >
                    Read the full case study →
                  </Link>
                )}
                {openProject.link.startsWith("http") ? (
                  <a
                    href={openProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      border: "1px solid #3A322B",
                      color: "#FFFFFF",
                      textDecoration: "none",
                      fontWeight: 700,
                      fontSize: "14px",
                      padding: "11px 16px",
                      borderRadius: "999px",
                    }}
                  >
                    {openProject.linkLabel}
                  </a>
                ) : (
                  <Link
                    href={openProject.link}
                    style={{
                      border: "1px solid #3A322B",
                      color: "#FFFFFF",
                      textDecoration: "none",
                      fontWeight: 700,
                      fontSize: "14px",
                      padding: "11px 16px",
                      borderRadius: "999px",
                    }}
                  >
                    {openProject.linkLabel}
                  </Link>
                )}
                <button
                  type="button"
                  onClick={nextProject}
                  style={{
                    minHeight: "42px",
                    padding: "11px 16px",
                    borderRadius: "999px",
                    border: "1px solid #3A322B",
                    background: "transparent",
                    color: "#FFFFFF",
                    fontSize: "14px",
                    fontWeight: 700,
                  }}
                >
                  Next project →
                </button>
              </div>
            </div>
          </article>
        )}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 360px), 1fr))",
            gap: "20px",
          }}
        >
          {filtered.map((p) => {
            const on = openIdx === p.idx;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setOpenIdx(on ? null : p.idx)}
                aria-label={`Inspect ${p.name}`}
                className="lift"
                style={{
                  textAlign: "left",
                  padding: 0,
                  border: 0,
                  background: on ? ink : "#FFFFFF",
                  color: on ? "#FFFFFF" : ink,
                  borderRadius: "24px",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <span
                  style={{
                    width: "100%",
                    height: "230px",
                    position: "relative",
                    overflow: "hidden",
                    background: p.tone,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#5E544A",
                    fontWeight: 700,
                    fontSize: "14px",
                  }}
                >
                  {p.image ? (
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes="(max-width: 760px) 100vw, 400px"
                      style={{ objectFit: "contain", objectPosition: "center" }}
                    />
                  ) : (
                    p.img
                  )}
                </span>
                <span
                  style={{
                    padding: "22px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    width: "100%",
                    flex: 1,
                  }}
                >
                  <span
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "10px",
                      fontSize: "13px",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      opacity: 0.75,
                    }}
                  >
                    <span>{p.industry}</span>
                    <span>{p.where}</span>
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-sora), Sora, sans-serif",
                      fontSize: "24px",
                      fontWeight: 800,
                      lineHeight: 1.2,
                    }}
                  >
                    {p.name}
                  </span>
                  <span style={{ fontSize: "15px", opacity: 0.85 }}>
                    {p.short}
                  </span>
                  <span
                    style={{
                      marginTop: "auto",
                      paddingTop: "12px",
                      width: "100%",
                      display: "block",
                    }}
                  >
                    <span
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "100%",
                        padding: "11px 16px",
                        borderRadius: "10px",
                        background: on ? accent : "#F5ECE2",
                        color: on ? "#FFFFFF" : ink,
                        fontWeight: 700,
                        fontSize: "14px",
                        transition: "all 0.15s ease",
                      }}
                    >
                      View project →
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div
            className="xyz-card-pad-40"
            style={{
              background: "#FFFFFF",
              borderRadius: "24px",
              padding: "40px",
              textAlign: "center",
            }}
          >
            <p
              style={{
                margin: "0 0 14px",
                fontFamily: "var(--font-sora), Sora, sans-serif",
                fontSize: "22px",
                fontWeight: 700,
              }}
            >
              No projects match those filters yet.
            </p>
            <button
              type="button"
              onClick={() => {
                setSvc("all");
                setInd("all");
              }}
              style={{
                minHeight: "46px",
                padding: "10px 20px",
                borderRadius: "999px",
                border: 0,
                background: ink,
                color: "#FFFFFF",
                fontWeight: 700,
              }}
            >
              Show all projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
