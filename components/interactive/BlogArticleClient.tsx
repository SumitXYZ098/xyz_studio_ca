"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import {
  formatBlogDate,
  getBlogBannerUrl,
  parseBlogData,
  type ParsedBlogFaq,
  type StrapiBlogDetail,
} from "@/lib/blog-api";
import {
  BLOG_TOPIC_IMAGES,
  CHATGPT_GUIDE_TOC,
} from "@/lib/blog-data";
import { SITE_CONFIG } from "@/lib/site-config";
import NotFound from "@/app/not-found";

function ArticleFaqList({ faqs }: { faqs: readonly ParsedBlogFaq[] }) {
  const ink = SITE_CONFIG.ink;
  return (
    <>
      <h2
        id="faq"
        className="xyz-h2-34"
        style={{
          margin: "48px 0 16px",
          fontSize: "34px",
          lineHeight: 1.2,
          letterSpacing: "-0.02em",
          color: ink,
        }}
      >
        Frequently asked questions
      </h2>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          margin: "0 0 22px",
        }}
      >
        {faqs.map((f, idx) => (
          <details
            key={f.q}
            open={idx === 0}
            style={{
              background: "#FFFFFF",
              borderRadius: "16px",
              padding: "18px 22px",
            }}
          >
            <summary
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "16px",
                fontWeight: 700,
                fontSize: "17px",
                color: ink,
              }}
            >
              {f.q}
              <span
                className="chev"
                aria-hidden="true"
                style={{
                  fontSize: "24px",
                  lineHeight: 1,
                  transition: "transform .2s",
                }}
              >
                +
              </span>
            </summary>
            <p style={{ margin: "10px 0 0", fontSize: "16px" }}>{f.a}</p>
          </details>
        ))}
      </div>
    </>
  );
}

export function BlogArticleClient({ post }: { post?: StrapiBlogDetail }) {
  const accent = SITE_CONFIG.accent;
  const ink = SITE_CONFIG.ink;
  const parsed = useMemo(
    () => (post ? parseBlogData(post.blogData) : null),
    [post]
  );
  const toc = useMemo(
    () => (parsed ? parsed.toc : CHATGPT_GUIDE_TOC),
    [parsed]
  );
  const [sec, setSec] = useState<string>(toc[0]?.id || "takeaways");
  const [copied, setCopied] = useState(false);
  const scrollAnimRef = useRef<number | null>(null);
  const isClickScrollingRef = useRef(false);

  useEffect(() => {
    if (toc.length === 0) return;

    const handleScroll = () => {
      if (isClickScrollingRef.current) return;

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) {
        const lastId = toc[toc.length - 1].id;
        setSec((prev) => (prev === lastId ? prev : lastId));
        return;
      }

      const offset = 104;
      let current = toc[0].id;
      for (const item of toc) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = item.id;
        }
      }
      setSec((prev) => (prev === current ? prev : current));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollAnimRef.current !== null) {
        cancelAnimationFrame(scrollAnimRef.current);
      }
    };
  }, [toc]);

  const scrollToHeading = (id: string) => {
    setSec(id);
    const target = document.getElementById(id);
    if (!target) return;

    if (scrollAnimRef.current !== null) {
      cancelAnimationFrame(scrollAnimRef.current);
      scrollAnimRef.current = null;
    }

    const startY = window.scrollY;
    const rawTargetY = target.getBoundingClientRect().top + startY - 88;
    const maxScrollY = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const endY = Math.min(Math.max(0, rawTargetY), maxScrollY);
    const distance = endY - startY;

    if (Math.abs(distance) < 2) {
      window.scrollTo({ top: endY, behavior: "instant" as ScrollBehavior });
      return;
    }

    isClickScrollingRef.current = true;
    const duration = Math.min(650, Math.max(280, Math.abs(distance) * 0.35));
    let startTime: number | null = null;

    const step = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Cubic ease-in-out
      const eased =
        progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      window.scrollTo({
        top: startY + distance * eased,
        behavior: "instant" as ScrollBehavior,
      });

      if (progress < 1) {
        scrollAnimRef.current = requestAnimationFrame(step);
      } else {
        scrollAnimRef.current = null;
        isClickScrollingRef.current = false;
      }
    };

    scrollAnimRef.current = requestAnimationFrame(step);
  };

  const shareUrl = post
    ? `${SITE_CONFIG.domain}/blog/${post.blogSlug}/`
    : `${SITE_CONFIG.domain}/blog/get-recommended-by-chatgpt/`;

  const heroTitle = post
    ? post.title
    : "How to get your business recommended by ChatGPT: a 2026 guide for Canadian businesses";
  const heroSubtitle = post
    ? post.shortDesc
    : "What AI tools look at when they recommend a local business, how to check what they say about you today, and the 7 changes that make the biggest difference.";
  const metaLine = post
    ? [
        formatBlogDate(post.BlogDate || post.publishedAt),
        parsed ? `${parsed.readMinutes} min read` : "",
      ]
        .filter(Boolean)
        .join(" · ")
    : "Updated [DATE] · 9 min read";
  const bannerSrc = post
    ? getBlogBannerUrl(post, BLOG_TOPIC_IMAGES.seo.src)
    : BLOG_TOPIC_IMAGES.ai.src;
  const bannerAlt = post
    ? post.banner?.alternativeText || post.title
    : BLOG_TOPIC_IMAGES.ai.alt;
  const breadcrumbLabel = post ? post.title : "Get recommended by ChatGPT";

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // Fallback ignored
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <>
      <section aria-labelledby="post-h1">
        <div
          className="xyz-container xyz-container-narrow"
          style={{
            paddingTop: "56px",
            paddingBottom: "40px",
          }}
        >
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: breadcrumbLabel },
            ]}
          />
          <h1
            id="post-h1"
            className="xyz-h1-56"
            style={{
              margin: "0 0 18px",
              fontSize: "56px",
              lineHeight: 1.06,
              letterSpacing: "-0.035em",
              fontWeight: 800,
              maxWidth: "960px",
            }}
          >
            {heroTitle}
          </h1>
          <p
            style={{
              margin: "0 0 28px",
              fontSize: "20px",
              color: "#D9D0C6",
              maxWidth: "780px",
            }}
          >
            {heroSubtitle}
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "16px 28px",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "1px solid #2C2520",
              borderBottom: "1px solid #2C2520",
              padding: "16px 0",
            }}
          >
            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <span style={{ fontSize: "15px", lineHeight: 1.4 }}>
                <span style={{ color: "#A89B8E" }}>{metaLine}</span>
              </span>
            </div>
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <button
                type="button"
                onClick={copyLink}
                style={{
                  minHeight: "44px",
                  padding: "10px 16px",
                  borderRadius: "999px",
                  border: "1px solid #3A322B",
                  background: copied ? accent : "#211C18",
                  color: copied ? ink : "#FFFFFF",
                  fontWeight: 700,
                  fontSize: "14px",
                }}
              >
                {copied ? "Link copied ✓" : "Copy link"}
              </button>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                  shareUrl
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on LinkedIn"
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "22px",
                  border: "1px solid #3A322B",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 800,
                  fontSize: "13px",
                  textDecoration: "none",
                }}
              >
                in
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                  shareUrl
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on Facebook"
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "22px",
                  border: "1px solid #3A322B",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 800,
                  fontSize: "14px",
                  textDecoration: "none",
                }}
              >
                f
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                  shareUrl
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on X"
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "22px",
                  border: "1px solid #3A322B",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 800,
                  fontSize: "14px",
                  textDecoration: "none",
                }}
              >
                X
              </a>
            </div>
          </div>
        </div>

        <div className="xyz-container xyz-container-narrow" style={{ paddingBottom: "56px" }}>
          <div className="rounded-xl lg:rounded-4xl"
            style={{
              position: "relative",
              aspectRatio: "21 / 9",
              background: "#211C18",
              border: "1px solid #3A322B",
              overflow: "hidden",
            }}
          >
            <Image
              src={bannerSrc}
              alt={bannerAlt}
              fill
              sizes="(max-width: 1240px) 100vw, 1192px"
              priority
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
      </section>

      <section aria-label="Article" style={{ background: "#FBF4EC", color: ink }}>
        <div
          className="xyz-container xyz-container-narrow"
          style={{
            paddingTop: "64px",
            paddingBottom: "88px",
            display: "flex",
            flexWrap: "wrap",
            gap: "56px",
            alignItems: "flex-start",
          }}
        >
          <aside
            className="xyz-sticky-aside lg:block hidden"
            style={{ flex: "1 1 240px", maxWidth: "300px", minWidth: 0 }}
          >
            {toc.length > 0 && (
              <nav
                aria-label="Table of contents"
                style={{
                  background: "#FFFFFF",
                  borderRadius: "20px",
                  padding: "20px",
                }}
              >
                <p
                  style={{
                    margin: "0 0 12px",
                    fontSize: "13px",
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "#5E544A",
                  }}
                >
                  On this page
                </p>
                <ol
                  style={{
                    listStyle: "none",
                    margin: 0,
                    padding: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                  }}
                >
                  {toc.map((t) => {
                    const on = sec === t.id;
                    return (
                      <li key={t.id}>
                        <a
                          href={`#${t.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            scrollToHeading(t.id);
                          }}
                          aria-current={on ? "location" : undefined}
                          style={{
                            display: "block",
                            textDecoration: "none",
                            padding: "8px 12px",
                            borderRadius: "10px",
                            fontSize: "14px",
                            fontWeight: 600,
                            lineHeight: 1.35,
                            background: on ? ink : "transparent",
                            color: on ? "#FFFFFF" : "#4A4038",
                          }}
                        >
                          {t.label}
                        </a>
                      </li>
                    );
                  })}
                </ol>
              </nav>
            )}

            <div
              style={{
                marginTop: toc.length > 0 ? "14px" : "0",
                background: ink,
                color: "#FFFFFF",
                borderRadius: "20px",
                padding: "20px",
              }}
            >
              <p
                style={{
                  margin: "0 0 8px",
                  fontFamily: "var(--font-sora), Sora, sans-serif",
                  fontWeight: 800,
                  fontSize: "18px",
                }}
              >
                Want us to check for you?
              </p>
              <p style={{ margin: "0 0 14px", fontSize: "14px", color: "#D9D0C6" }}>
                Free AI visibility audit: what ChatGPT and Google AI say about
                your business.
              </p>
              <Link
                href="/contact"
                style={{
                  display: "block",
                  textAlign: "center",
                  background: accent,
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: 700,
                  padding: "12px 14px",
                  borderRadius: "999px",
                  fontSize: "15px",
                }}
              >
                Get my free audit
              </Link>
            </div>
          </aside>

          <article
            style={{
              flex: "1",
              minWidth: 0,
              fontSize: "18px",
              lineHeight: 1.75,
              color: "#2C251F",
            }}
          >
            {parsed ? (
              <>
                <div
                  className="xyz-blog-prose"
                  dangerouslySetInnerHTML={{ __html: parsed.contentHtml }}
                />
                {parsed.faqs.length > 0 && (
                  <ArticleFaqList faqs={parsed.faqs} />
                )}
              </>
            ) : (
              <NotFound/>
            )}
          </article>
        </div>
      </section>
    </>
  );
}
