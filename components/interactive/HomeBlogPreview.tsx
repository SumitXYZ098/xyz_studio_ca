"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  BLOG_TOPIC_IMAGES,
  HOME_BLOG_CARDS,
  HOME_BLOG_TABS,
} from "@/lib/blog-data";
import { SITE_CONFIG } from "@/lib/site-config";

export function HomeBlogPreview() {
  const accent = SITE_CONFIG.accent;
  const ink = SITE_CONFIG.ink;
  const [activeTab, setActiveTab] = useState<string>("all");

  const filtered = HOME_BLOG_CARDS.filter(
    (p) => activeTab === "all" || p.cat === activeTab
  ).slice(0, 3);

  const cardStyles = [
    {
      bg: "#FFFFFF",
      fg: ink,
      img: "#EFDFCD",
      imgFg: "#5E544A",
      chipBg: ink,
      chipFg: accent,
    },
    {
      bg: ink,
      fg: "#FFFFFF",
      img: "#2C2520",
      imgFg: "#A89B8E",
      chipBg: accent,
      chipFg: ink,
    },
    {
      bg: "#FFFFFF",
      fg: ink,
      img: "#EFDFCD",
      imgFg: "#5E544A",
      chipBg: ink,
      chipFg: accent,
    },
  ];

  return (
    <section
      id="blog"
      aria-labelledby="hb-h"
      style={{ background: "#FBF4EC", color: ink }}
    >
      <div className="xyz-container xyz-sec-pad">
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
                color: "#5E544A",
              }}
            >
              From the blog
            </p>
            <h2
              id="hb-h"
              className="xyz-h2-48"
              style={{
                margin: 0,
                fontSize: "48px",
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
              }}
            >
              Free guides to grow your business online
            </h2>
          </div>
          <Link href="/blog" style={{ color: ink, fontWeight: 700 }}>
            Visit the blog →
          </Link>
        </div>

        <div
          role="tablist"
          aria-label="Blog topics"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            marginBottom: "28px",
          }}
        >
          {HOME_BLOG_TABS.map((bt) => {
            const on = bt.id === activeTab;
            return (
              <button
                key={bt.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setActiveTab(bt.id)}
                style={{
                  flex: "none",
                  whiteSpace: "nowrap",
                  minHeight: "42px",
                  padding: "9px 18px",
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
                {bt.label}
              </button>
            );
          })}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
            gap: "20px",
          }}
        >
          {filtered.map((bp, idx) => {
            const st = cardStyles[idx % cardStyles.length];
            const cover = BLOG_TOPIC_IMAGES[bp.cat];
            return (
              <Link
                key={bp.title}
                href={bp.href}
                className="lift"
                style={{
                  textDecoration: "none",
                  color: st.fg,
                  background: st.bg,
                  borderRadius: "24px",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <span
                  style={{
                    position: "relative",
                    height: "180px",
                    background: st.img,
                    display: "block",
                    overflow: "hidden",
                  }}
                >
                  <Image
                    src={cover.src}
                    alt={cover.alt}
                    fill
                    sizes="(max-width: 760px) 100vw, 380px"
                    style={{ objectFit: "cover" }}
                  />
                </span>
                <span
                  style={{
                    padding: "22px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    flex: 1,
                  }}
                >
                  <span
                    style={{
                      alignSelf: "flex-start",
                      fontSize: "12px",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      background: st.chipBg,
                      color: st.chipFg,
                      borderRadius: "999px",
                      padding: "5px 10px",
                    }}
                  >
                    {bp.tag}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-sora), Sora, sans-serif",
                      fontSize: "21px",
                      fontWeight: 700,
                      lineHeight: 1.25,
                    }}
                  >
                    {bp.title}
                  </span>
                  <span style={{ fontSize: "15px", opacity: 0.8 }}>
                    {bp.excerpt}
                  </span>
                  <span
                    style={{
                      marginTop: "auto",
                      paddingTop: "10px",
                      fontSize: "14px",
                      fontWeight: 700,
                    }}
                  >
                    Read the guide · {bp.mins} min →
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
