"use client";

import { useState } from "react";
import { CountUp } from "@/components/common/CountUp";
import { HOME_GOALS, HOME_QUIZ_QUESTIONS } from "@/lib/home-data";
import { SITE_CONFIG } from "@/lib/site-config";

export function HomeHeroQuiz() {
  const accent = SITE_CONFIG.accent;
  const ink = SITE_CONFIG.ink;

  const [goalId, setGoalId] = useState<string>("calls");
  const [answers, setAnswers] = useState<Record<number, "yes" | "no">>({});

  const currentGoal =
    HOME_GOALS.find((g) => g.id === goalId) || HOME_GOALS[0];

  const answered = Object.keys(answers).length;
  const yesCount = Object.values(answers).filter((v) => v === "yes").length;
  const quizPct = (answered / HOME_QUIZ_QUESTIONS.length) * 100;
  const quizDone = answered === HOME_QUIZ_QUESTIONS.length;

  let verdict = {
    title: "Needs urgent fixes",
    body: "Visitors are likely leaving before calling. Let's fix the leaks and turn traffic into enquiries.",
  };
  if (yesCount >= 4) {
    verdict = {
      title: "Strong foundation",
      body: "You've got the basics right. Now SEO, AEO/GEO and targeted ads can multiply your enquiries.",
    };
  } else if (yesCount >= 2) {
    verdict = {
      title: "Room to double enquiries",
      body: "A few clear fixes — speed, clearer CTA and visible reviews — will pay off quickly.",
    };
  }

  return (
    <section style={{ background: "#15120F" }}>
      <div
        className="xyz-container xyz-home-hero-pad xyz-gap-48"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "48px",
          alignItems: "flex-start",
        }}
      >
        <div style={{ flex: "999 1 540px", minWidth: 0 }}>
          <p
            style={{
              margin: "0 0 22px",
              display: "inline-flex",
              gap: "10px",
              alignItems: "center",
              fontSize: "14px",
              fontWeight: 600,
              color: "#EFE8E0",
              border: "1px solid #3A322B",
              borderRadius: "999px",
              padding: "8px 14px",
            }}
          >
            <span
              className="pulse"
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "4px",
                background: accent,
              }}
            />
            Development, SEO, social media &amp; ads · Taking new clients for [MONTH]
          </p>
          <h1
            className="xyz-h1-68"
            style={{
              margin: "0 0 22px",
              fontSize: "68px",
              lineHeight: 1.02,
              letterSpacing: "-0.035em",
              fontWeight: 800,
            }}
          >
            Your website should be your{" "}
            <span style={{ color: accent }}>best salesperson.</span>
          </h1>
          <p
            style={{
              margin: "0 0 14px",
              fontSize: "15px",
              fontWeight: 600,
              color: "#A89B8E",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            What do you want more of?
          </p>
          <div
            role="group"
            aria-label="Choose your goal"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              marginBottom: "24px",
            }}
          >
            {HOME_GOALS.map((g) => {
              const on = g.id === goalId;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGoalId(g.id)}
                  aria-pressed={on}
                  style={{
                    minHeight: "46px",
                    padding: "10px 18px",
                    borderRadius: "999px",
                    fontSize: "15px",
                    fontWeight: 600,
                    background: on ? accent : "transparent",
                    color: on ? ink : "#EFE8E0",
                    border: `1px solid ${on ? accent : "#3A322B"}`,
                  }}
                >
                  {g.label}
                </button>
              );
            })}
          </div>
          <p
            style={{
              margin: "0 0 30px",
              fontSize: "19px",
              color: "#D9D0C6",
              maxWidth: "620px",
              minHeight: "90px",
            }}
          >
            {currentGoal.sub}
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "14px",
              alignItems: "center",
            }}
          >
            <a
              href="#start"
              style={{
                background: accent,
                color: "#FFFFFF",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: "17px",
                padding: "17px 28px",
                borderRadius: "999px",
              }}
            >
              {currentGoal.cta} →
            </a>
            <a
              href={SITE_CONFIG.phoneHref}
              style={{
                color: "#FFFFFF",
                fontWeight: 600,
                fontSize: "16px",
                textDecoration: "none",
                padding: "12px 6px",
              }}
            >
              or call {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
          <div
            style={{
              marginTop: "44px",
              display: "flex",
              flexWrap: "wrap",
              gap: "14px 36px",
              color: "#A89B8E",
              fontSize: "14px",
            }}
          >
            <span>
              <strong
                style={{
                  color: "#FFFFFF",
                  fontSize: "22px",
                  fontFamily: "var(--font-sora), Sora, sans-serif",
                }}
              >
                <CountUp end={Number(SITE_CONFIG.googleRating) || 4.9} decimals={1} suffix="★" />
              </strong>
              <br />
              Google rating
            </span>
            <span>
              <strong
                style={{
                  color: "#FFFFFF",
                  fontSize: "22px",
                  fontFamily: "var(--font-sora), Sora, sans-serif",
                }}
              >
                <CountUp end={120} suffix="+" />
              </strong>
              <br />
              Canadian clients
            </span>
            <span>
              <strong
                style={{
                  color: "#FFFFFF",
                  fontSize: "22px",
                  fontFamily: "var(--font-sora), Sora, sans-serif",
                }}
              >
                <CountUp end={3} suffix=" wks" />
              </strong>
              <br />
              typical launch
            </span>
          </div>
        </div>

        {/* Quiz card */}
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
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "6px",
            }}
          >
            <h2 style={{ margin: 0, fontSize: "22px" }}>
              Is your website losing you customers?
            </h2>
          </div>
          <p style={{ margin: "0 0 18px", fontSize: "14px", color: "#5E544A" }}>
            Five quick questions · {answered}/5 answered
          </p>
          <div
            style={{
              height: "6px",
              background: "#EFDFCD",
              borderRadius: "3px",
              marginBottom: "18px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "6px",
                width: `${quizPct}%`,
                background: ink,
                borderRadius: "3px",
                transition: "width 0.2s ease",
              }}
            />
          </div>
          <ol
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            {HOME_QUIZ_QUESTIONS.map((text, idx) => {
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
                    background: "#FFFFFF",
                    borderRadius: "14px",
                    padding: "12px 14px",
                  }}
                >
                  <span style={{ fontSize: "15px", fontWeight: 500 }}>{text}</span>
                  <span style={{ display: "flex", gap: "6px", flex: "none" }}>
                    <button
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [idx]: "yes" }))}
                      aria-pressed={isYes}
                      style={{
                        minWidth: "52px",
                        minHeight: "40px",
                        borderRadius: "10px",
                        fontWeight: 700,
                        fontSize: "14px",
                        background: isYes ? ink : "#FFFFFF",
                        color: isYes ? "#FFFFFF" : ink,
                        border: "1px solid #D9D0C6",
                      }}
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [idx]: "no" }))}
                      aria-pressed={isNo}
                      style={{
                        minWidth: "52px",
                        minHeight: "40px",
                        borderRadius: "10px",
                        fontWeight: 700,
                        fontSize: "14px",
                        background: isNo ? accent : "#FFFFFF",
                        color: ink,
                        border: "1px solid #D9D0C6",
                      }}
                    >
                      No
                    </button>
                  </span>
                </li>
              );
            })}
          </ol>

          {quizDone ? (
            <div
              style={{
                marginTop: "18px",
                background: ink,
                color: "#FFFFFF",
                borderRadius: "16px",
                padding: "20px",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-sora), Sora, sans-serif",
                  fontSize: "30px",
                  fontWeight: 800,
                  color: accent,
                }}
              >
                {yesCount}/5
              </div>
              <p style={{ margin: "4px 0 6px", fontWeight: 700, fontSize: "18px" }}>
                {verdict.title}
              </p>
              <p style={{ margin: "0 0 16px", color: "#D9D0C6", fontSize: "15px" }}>
                {verdict.body}
              </p>
              <a
                href="#start"
                style={{
                  display: "inline-block",
                  background: accent,
                  color: ink,
                  textDecoration: "none",
                  fontWeight: 700,
                  padding: "12px 20px",
                  borderRadius: "999px",
                }}
              >
                Get my free full audit →
              </a>
            </div>
          ) : (
            <p style={{ margin: "16px 0 0", fontSize: "14px", color: "#5E544A" }}>
              Answer all five to see your score.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
