"use client";

import { useState } from "react";
import { SITE_CONFIG } from "@/lib/site-config";

export function QuickCheckQuiz({
  variant,
  title,
  questions,
  subjectName,
  ctaLabel,
}: {
  variant: "service" | "industry";
  title: string;
  questions: string[];
  subjectName: string;
  ctaLabel?: string;
}) {
  const accent = SITE_CONFIG.accent;
  const ink = SITE_CONFIG.ink;
  const [answers, setAnswers] = useState<Record<number, "yes" | "no">>({});

  const answered = Object.keys(answers).length;
  const nos = Object.values(answers).filter((v) => v === "no").length;

  let verdict = {
    title: "Answer the questions",
    body:
      variant === "service"
        ? `Three quick yes/no questions. We'll tell you honestly whether ${subjectName} is worth it for you right now.`
        : `Three quick yes/no questions for ${subjectName} businesses.`,
  };

  if (answered === questions.length) {
    if (nos >= 2) {
      verdict = {
        title: "Yes, this could make a big difference",
        body: "There are clear gaps here that are likely costing you customers. A free audit will show you exactly where to start.",
      };
    } else if (nos === 1) {
      verdict = {
        title: "You're close, with one gap to fix",
        body: "Most of the basics are in place. Fixing the gap you flagged is usually a quick, high-impact win.",
      };
    } else {
      verdict = {
        title: "You're in good shape",
        body: "You've got strong foundations. We can help you scale further. Ask us what the next level looks like.",
      };
    }
  }

  if (variant === "industry") {
    return (
      <section aria-labelledby="chk-h" style={{ background: "#15120F", color: "#FDF9F4" }}>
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
            30-second check
          </p>
          <h2
            id="chk-h"
            className="xyz-h2-38"
            style={{
              margin: "0 0 22px",
              fontSize: "38px",
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
            }}
          >
            {title}
          </h2>
          <ol
            style={{
              listStyle: "none",
              margin: "0 0 18px",
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {questions.map((text, idx) => {
              const a = answers[idx];
              const isYes = a === "yes";
              const isNo = a === "no";
              return (
                <li
                  key={text}
                  style={{
                    display: "flex",
                    gap: "12px",
                    justifyContent: "space-between",
                    alignItems: "center",
                    background: "#211C18",
                    border: "1px solid #3A322B",
                    borderRadius: "16px",
                    padding: "14px 16px",
                    flexWrap: "wrap",
                  }}
                >
                  <span style={{ fontSize: "16px", fontWeight: 500, flex: "1 1 260px" }}>
                    {text}
                  </span>
                  <span style={{ display: "flex", gap: "6px" }}>
                    <button
                      type="button"
                      onClick={() => setAnswers((p) => ({ ...p, [idx]: "yes" }))}
                      aria-pressed={isYes}
                      style={{
                        minWidth: "60px",
                        minHeight: "44px",
                        borderRadius: "12px",
                        fontWeight: 700,
                        background: isYes ? accent : "transparent",
                        color: "#FFFFFF",
                        border: "1px solid #3A322B",
                      }}
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      onClick={() => setAnswers((p) => ({ ...p, [idx]: "no" }))}
                      aria-pressed={isNo}
                      style={{
                        minWidth: "60px",
                        minHeight: "44px",
                        borderRadius: "12px",
                        fontWeight: 700,
                        background: isNo ? accent : "transparent",
                        color: "#FFFFFF",
                        border: "1px solid #3A322B",
                      }}
                    >
                      No
                    </button>
                  </span>
                </li>
              );
            })}
          </ol>
          <div
            style={{
              background: "#FBF4EC",
              color: ink,
              borderRadius: "18px",
              padding: "18px 20px",
            }}
          >
            <strong
              style={{
                display: "block",
                fontFamily: "var(--font-sora), Sora, sans-serif",
                fontSize: "20px",
                marginBottom: "4px",
              }}
            >
              {verdict.title}
            </strong>
            <span style={{ color: "#4A4038" }}>{verdict.body}</span>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="chk-h">
      <div
        className="xyz-container xyz-sec-pad xyz-gap-32"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "32px",
          alignItems: "stretch",
        }}
      >
        <div style={{ flex: "999 1 520px", minWidth: 0 }}>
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
            30-second check
          </p>
          <h2
            id="chk-h"
            className="xyz-h2-48"
            style={{
              margin: "0 0 24px",
              fontSize: "48px",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            {title}
          </h2>
          <ol
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {questions.map((text, idx) => {
              const a = answers[idx];
              const isYes = a === "yes";
              const isNo = a === "no";
              return (
                <li
                  key={text}
                  style={{
                    display: "flex",
                    gap: "12px",
                    justifyContent: "space-between",
                    alignItems: "center",
                    background: "#211C18",
                    border: "1px solid #3A322B",
                    borderRadius: "16px",
                    padding: "14px 16px",
                    flexWrap: "wrap",
                  }}
                >
                  <span style={{ fontSize: "16px", fontWeight: 500, flex: "1 1 260px" }}>
                    {text}
                  </span>
                  <span style={{ display: "flex", gap: "6px" }}>
                    <button
                      type="button"
                      onClick={() => setAnswers((p) => ({ ...p, [idx]: "yes" }))}
                      aria-pressed={isYes}
                      style={{
                        minWidth: "60px",
                        minHeight: "44px",
                        borderRadius: "12px",
                        fontWeight: 700,
                        background: isYes ? accent : "transparent",
                        color: "#FFFFFF",
                        border: "1px solid #3A322B",
                      }}
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      onClick={() => setAnswers((p) => ({ ...p, [idx]: "no" }))}
                      aria-pressed={isNo}
                      style={{
                        minWidth: "60px",
                        minHeight: "44px",
                        borderRadius: "12px",
                        fontWeight: 700,
                        background: isNo ? accent : "transparent",
                        color: "#FFFFFF",
                        border: "1px solid #3A322B",
                      }}
                    >
                      No
                    </button>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        <div
          className="xyz-card-pad-28"
          style={{
            flex: "1 1 390px",
            minWidth: 0,
            background: accent,
            color: "#FFFFFF",
            borderRadius: "24px",
            padding: "28px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          <span
            style={{
              fontSize: "14px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            Your result
          </span>
          <span
            style={{
              fontFamily: "var(--font-sora), Sora, sans-serif",
              fontSize: "28px",
              fontWeight: 800,
              lineHeight: 1.15,
            }}
          >
            {verdict.title}
          </span>
          <span style={{ fontSize: "16px", color: "#FFFFFF" }}>{verdict.body}</span>
          {(() => {
            const rawCta = ctaLabel || `Get a free ${subjectName} audit →`;
            const hasArrow = rawCta.trimEnd().endsWith("→");
            const ctaText = hasArrow
              ? rawCta.trimEnd().slice(0, -1).trimEnd()
              : rawCta;
            return (
              <a
                href="#contact"
                style={{
                  marginTop: "auto",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  textAlign: "center",
                  background: ink,
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: 700,
                  fontSize: ctaText.length > 32 ? "clamp(11px, 2.9vw, 13px)" : "clamp(12.5px, 3.2vw, 14.5px)",
                  lineHeight: 1.2,
                  whiteSpace: "nowrap",
                  padding: "15px 14px",
                  borderRadius: "999px",
                }}
              >
                <span>{ctaText}</span>
                {hasArrow && (
                  <span aria-hidden="true" style={{ flexShrink: 0 }}>
                    →
                  </span>
                )}
              </a>
            );
          })()}
        </div>
      </div>
    </section>
  );
}
