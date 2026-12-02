"use client";

import { useState } from "react";
import { HOME_TEARDOWN_SPOTS } from "@/lib/home-data";
import { SITE_CONFIG } from "@/lib/site-config";

export function WebsiteTeardown() {
  const accent = SITE_CONFIG.accent;
  const ink = SITE_CONFIG.ink;

  const [selectedSpot, setSelectedSpot] = useState<number>(1);
  const [foundSpots, setFoundSpots] = useState<number[]>([1]);

  const spot =
    HOME_TEARDOWN_SPOTS.find((s) => s.n === selectedSpot) || null;
  const foundCount = foundSpots.length;
  const foundPct = Math.round((foundCount / HOME_TEARDOWN_SPOTS.length) * 100);

  const pickSpot = (n: number) => {
    setSelectedSpot(n);
    setFoundSpots((prev) => (prev.includes(n) ? prev : [...prev, n]));
  };

  return (
    <section
      id="teardown"
      aria-labelledby="d-tear"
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
          Interactive teardown
        </p>
        <h2
          id="d-tear"
          className="xyz-h2-48"
          style={{
            margin: "0 0 14px",
            fontSize: "48px",
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            maxWidth: "820px",
          }}
        >
          Spot the 6 things costing this website customers
        </h2>
        <p
          style={{
            margin: "0 0 40px",
            fontSize: "18px",
            color: "#4A4038",
            maxWidth: "700px",
          }}
        >
          This is what most small business websites look like. Tap each numbered
          dot to see the problem, and how we&apos;d fix it.
        </p>

        <div
          className="xyz-gap-32"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "32px",
            alignItems: "stretch",
          }}
        >
          <div
            style={{
              flex: "999 1 560px",
              minWidth: 0,
              background: "#FFFFFF",
              borderRadius: "20px",
              border: "1px solid #E2CDB6",
              overflow: "hidden",
              boxShadow: "0 24px 60px rgba(21, 18, 15, 0.12)",
            }}
          >
            <div
              style={{
                height: "36px",
                background: "#F1E6D8",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "0 14px",
              }}
            >
              <span
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "5px",
                  background: "#D4BBA0",
                }}
              />
              <span
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "5px",
                  background: "#D4BBA0",
                }}
              />
              <span
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "5px",
                  background: "#D4BBA0",
                }}
              />
              <span
                style={{
                  marginLeft: "12px",
                  flex: 1,
                  height: "20px",
                  borderRadius: "6px",
                  background: "#FFFFFF",
                  fontSize: "12px",
                  color: "#64748B",
                  display: "flex",
                  alignItems: "center",
                  padding: "0 10px",
                }}
              >
                yourbusiness.ca
              </span>
            </div>

            <div style={{ position: "relative" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "16px 22px",
                  borderBottom: "1px solid #EEE",
                }}
              >
                <span
                  style={{
                    width: "110px",
                    height: "22px",
                    borderRadius: "4px",
                    background: "#D9D0C6",
                  }}
                />
                <span style={{ display: "flex", gap: "14px" }}>
                  {[0, 1, 2, 3].map((k) => (
                    <span
                      key={k}
                      style={{
                        width: "46px",
                        height: "8px",
                        borderRadius: "4px",
                        background: "#EFE8E0",
                      }}
                    />
                  ))}
                </span>
              </div>

              <div
                style={{
                  height: "230px",
                  background: "#B8C2CF",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "14px",
                }}
              >
                <span
                  style={{
                    fontFamily: "Georgia, serif",
                    fontSize: "30px",
                    color: "#FFFFFF",
                    textAlign: "center",
                    padding: "0 16px",
                  }}
                >
                  Welcome to our website
                </span>
                <span style={{ display: "flex", gap: "8px" }}>
                  <span
                    style={{
                      width: "9px",
                      height: "9px",
                      borderRadius: "5px",
                      background: "#FFFFFF",
                    }}
                  />
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      style={{
                        width: "9px",
                        height: "9px",
                        borderRadius: "5px",
                        background: "rgba(255,255,255,.5)",
                      }}
                    />
                  ))}
                </span>
              </div>

              <div
                style={{
                  padding: "22px",
                  display: "grid",
                  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                  gap: "14px",
                }}
              >
                {[0, 1, 2].map((b) => (
                  <span
                    key={b}
                    style={{
                      height: "80px",
                      borderRadius: "8px",
                      background: "#F1F5F9",
                    }}
                  />
                ))}
              </div>

              <div
                style={{
                  padding: "0 22px 22px",
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: "8px",
                }}
              >
                {Array.from({ length: 10 }).map((_, idx) => (
                  <span
                    key={idx}
                    style={{
                      height: "14px",
                      borderRadius: "4px",
                      background: "#EEF2F6",
                    }}
                  />
                ))}
              </div>

              <div
                style={{
                  height: "54px",
                  background: "#EFE8E0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span style={{ fontSize: "10px", color: "#64748B" }}>
                  © Your Business · Contact us · 604-xxx-xxxx
                </span>
              </div>

              {HOME_TEARDOWN_SPOTS.map((h) => {
                const active = h.n === selectedSpot;
                const seen = foundSpots.includes(h.n);
                return (
                  <button
                    key={h.n}
                    type="button"
                    onClick={() => pickSpot(h.n)}
                    aria-pressed={active}
                    aria-label={`Issue ${h.n}: ${h.title}`}
                    className={!seen ? "pulse" : undefined}
                    style={{
                      position: "absolute",
                      top: h.top,
                      left: h.left,
                      width: "44px",
                      height: "44px",
                      margin: "-22px 0 0 -22px",
                      borderRadius: "22px",
                      border: "3px solid #FFFFFF",
                      background: active ? accent : seen ? ink : accent,
                      color: active ? ink : "#FFFFFF",
                      fontWeight: 800,
                      fontSize: "16px",
                      boxShadow: "0 6px 16px rgba(21, 18, 15, 0.35)",
                    }}
                  >
                    {h.n}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="xyz-card-pad-30"
            style={{
              flex: "1 1 360px",
              minWidth: 0,
              background: ink,
              color: "#FFFFFF",
              borderRadius: "24px",
              padding: "30px",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontWeight: 700 }}>Found {foundCount} of 6</span>
              <span
                style={{
                  fontFamily: "var(--font-sora), Sora, sans-serif",
                  fontWeight: 800,
                  color: accent,
                }}
              >
                {foundPct}%
              </span>
            </div>
            <div
              style={{
                height: "6px",
                background: "#2C2520",
                borderRadius: "3px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "6px",
                  width: `${foundPct}%`,
                  background: accent,
                  borderRadius: "3px",
                  transition: "width 0.2s ease",
                }}
              />
            </div>

            {spot ? (
              <div>
                <p
                  style={{
                    margin: "0 0 6px",
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "#A89B8E",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  Issue {spot.n}
                </p>
                <h3 style={{ margin: "0 0 12px", fontSize: "26px", lineHeight: 1.2 }}>
                  {spot.title}
                </h3>
                <p style={{ margin: "0 0 14px", color: "#D9D0C6" }}>
                  <strong style={{ color: "#FCA5A5" }}>Problem:</strong>{" "}
                  {spot.problem}
                </p>
                <p style={{ margin: 0, color: "#EFE8E0" }}>
                  <strong style={{ color: accent }}>Our fix:</strong> {spot.fix}
                </p>
              </div>
            ) : (
              <p style={{ margin: 0, fontSize: "18px", color: "#D9D0C6" }}>
                Tap a numbered dot on the website to reveal what&apos;s wrong.
              </p>
            )}

            <div style={{ marginTop: "auto" }}>
              {foundCount === HOME_TEARDOWN_SPOTS.length && (
                <p style={{ margin: "0 0 12px", fontWeight: 700, fontSize: "18px" }}>
                  Nice eye. Does your website have these problems?
                </p>
              )}
              <a
                href="#start"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  width: "100%",
                  background: accent,
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: 700,
                  fontSize: "clamp(13px, 3.5vw, 15px)",
                  lineHeight: 1.2,
                  whiteSpace: "nowrap",
                  padding: "16px 14px",
                  borderRadius: "999px",
                }}
              >
                <span>Tear down my website for free</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
