"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckIcon } from "@/components/common/Icons";
import { HOME_SERVICES_TABS } from "@/lib/home-data";
import { SITE_CONFIG } from "@/lib/site-config";

export function HomeServicesTabs() {
  const accent = SITE_CONFIG.accent;
  const ink = SITE_CONFIG.ink;
  const [activeId, setActiveId] = useState<string>("dev");

  const active =
    HOME_SERVICES_TABS.find((s) => s.id === activeId) || HOME_SERVICES_TABS[0];

  return (
    <section
      id="services"
      aria-labelledby="c-serv"
      style={{ background: "#15120F" }}
    >
      <div className="xyz-container xyz-sec-pad">
        <h2
          id="c-serv"
          className="xyz-h2-48"
          style={{
            margin: "0 0 32px",
            fontSize: "48px",
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
          }}
        >
          Four services. One team.{" "}
          <span style={{ color: accent }}>More customers.</span>
        </h2>

        <div
          role="tablist"
          aria-label="Services"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            marginBottom: "28px",
          }}
        >
          {HOME_SERVICES_TABS.map((sv) => {
            const on = sv.id === activeId;
            return (
              <button
                key={sv.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setActiveId(sv.id)}
                style={{
                  minHeight: "48px",
                  padding: "12px 22px",
                  borderRadius: "14px",
                  fontSize: "16px",
                  fontWeight: 700,
                  background: on ? accent : "#211C18",
                  color: on ? ink : "#EFE8E0",
                  border: `1px solid ${on ? accent : "#3A322B"}`,
                }}
              >
                {sv.label}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          className="xyz-card-pad-40 xyz-gap-40"
          style={{
            background: "#211C18",
            border: "1px solid #3A322B",
            borderRadius: "24px",
            padding: "40px",
            display: "flex",
            flexWrap: "wrap",
            gap: "40px",
          }}
        >
          <div style={{ flex: "999 1 420px", minWidth: 0 }}>
            <h3
              className="xyz-h2-32"
              style={{ margin: "0 0 14px", fontSize: "32px", lineHeight: 1.15 }}
            >
              {active.title}
            </h3>
            <p style={{ margin: "0 0 24px", fontSize: "18px", color: "#D9D0C6" }}>
              {active.body}
            </p>
            <Link
              href={active.href}
              style={{
                display: "inline-block",
                background: accent,
                color: ink,
                textDecoration: "none",
                fontWeight: 700,
                padding: "14px 22px",
                borderRadius: "999px",
              }}
            >
              {active.link} →
            </Link>
          </div>
          <ul
            style={{
              flex: "1 1 320px",
              minWidth: 0,
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            {active.points.map((pt) => (
              <li
                key={pt}
                style={{
                  display: "flex",
                  gap: "12px",
                  alignItems: "flex-start",
                  fontSize: "16px",
                  color: "#EFE8E0",
                }}
              >
                <CheckIcon color={accent} size={22} />
                {pt}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
