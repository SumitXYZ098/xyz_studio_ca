"use client";

import { useState } from "react";
import { CheckIcon } from "@/components/common/Icons";
import type { ServiceIncludedItem } from "@/lib/services-data";
import { SITE_CONFIG } from "@/lib/site-config";

export function ServiceIncludedTabs({
  title,
  items,
}: {
  title: string;
  items: ServiceIncludedItem[];
}) {
  const accent = SITE_CONFIG.accent;
  const ink = SITE_CONFIG.ink;
  const [tab, setTab] = useState(0);

  const cur = items[tab] || items[0];

  return (
    <section
      id="included"
      aria-labelledby="inc-h"
      style={{ borderTop: "1px solid #2C2520" }}
    >
      <div className="xyz-container xyz-sec-pad">
        <p
          style={{
            margin: "0 0 10px",
            fontSize: "14px",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "#A89B8E",
          }}
        >
          What&apos;s included
        </p>
        <h2
          id="inc-h"
          className="xyz-h2-48"
          style={{
            margin: "0 0 36px",
            fontSize: "48px",
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
          }}
        >
          {title}
        </h2>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "24px",
            alignItems: "stretch",
          }}
        >
          <div
            role="tablist"
            aria-label="Included"
            style={{
              flex: "1 1 340px",
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            {items.map((ic, idx) => {
              const on = tab === idx;
              return (
                <button
                  key={ic.title}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setTab(idx)}
                  style={{
                    textAlign: "left",
                    minHeight: "56px",
                    padding: "14px 18px",
                    borderRadius: "16px",
                    fontSize: "17px",
                    fontWeight: 700,
                    background: on ? accent : "#211C18",
                    color: on ? ink : "#EFE8E0",
                    border: `1px solid ${on ? accent : "#3A322B"}`,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  <span>{ic.title}</span>
                  <span aria-hidden="true">{on ? "→" : "+"}</span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="xyz-card-pad-36"
            style={{
              flex: "999 1 460px",
              minWidth: 0,
              background: "#211C18",
              border: "1px solid #3A322B",
              borderRadius: "24px",
              padding: "36px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            <span
              className="xyz-h1-56"
              style={{
                fontFamily: "var(--font-sora), Sora, sans-serif",
                fontSize: "56px",
                fontWeight: 800,
                color: accent,
                lineHeight: 1,
              }}
            >
              0{tab + 1}
            </span>
            <h3
              className="xyz-h2-32"
              style={{ margin: 0, fontSize: "32px", lineHeight: 1.15 }}
            >
              {cur.title}
            </h3>
            <p style={{ margin: 0, fontSize: "18px", color: "#D9D0C6" }}>
              {cur.body}
            </p>
            <div
              style={{
                marginTop: "auto",
                background: "#15120F",
                borderRadius: "16px",
                padding: "18px 20px",
                display: "flex",
                gap: "12px",
                alignItems: "flex-start",
              }}
            >
              <CheckIcon color={accent} />
              <span>
                <strong>You get:</strong> {cur.get}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
