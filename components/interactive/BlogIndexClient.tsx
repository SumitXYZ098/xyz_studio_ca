"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import {
  formatBlogDate,
  type StrapiBlogListItem,
  type StrapiBlogListResponse,
  type StrapiPagination,
} from "@/lib/blog-api";
import { BLOG_TOPIC_IMAGES } from "@/lib/blog-data";
import { SITE_CONFIG } from "@/lib/site-config";

const TONES = ["#EFDFCD", "#D9E2EC", "#E8E3F3", "#DDEBDD"];

export function BlogIndexClient({
  initialPosts = [],
  initialPagination = { page: 1, pageSize: 10, pageCount: 1, total: 0 },
}: {
  initialPosts?: StrapiBlogListItem[];
  initialPagination?: StrapiPagination;
}) {
  const accent = SITE_CONFIG.accent;
  const ink = SITE_CONFIG.ink;
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const [posts, setPosts] = useState<StrapiBlogListItem[]>(initialPosts);
  const [pagination, setPagination] = useState<StrapiPagination>(initialPagination);
  const [loadingMore, setLoadingMore] = useState(false);
  const [query, setQuery] = useState<string>(initialQuery);

  const q = query.trim().toLowerCase();
  const featuredPost = posts[0] || null;
  const matched = posts.filter(
    (p) => !q || `${p.title} ${p.shortDesc}`.toLowerCase().includes(q)
  );
  const gridPosts = q ? matched : posts.slice(1);
  const hasMorePages = !q && pagination.page < pagination.pageCount;
  const totalCount = q
    ? matched.length
    : Math.max(0, pagination.total > 0 ? pagination.total - 1 : gridPosts.length);

  const loadMore = async () => {
    if (loadingMore || pagination.page >= pagination.pageCount) return;
    setLoadingMore(true);
    try {
      const nextPage = pagination.page + 1;
      const res = await fetch(
        `/api/blogs?page=${nextPage}&pageSize=${pagination.pageSize}`
      );
      if (res.ok) {
        const json = (await res.json()) as StrapiBlogListResponse;
        setPosts((prev) => {
          const seen = new Set(prev.map((item) => item.id));
          const merged = [...prev];
          for (const item of json.data || []) {
            if (!seen.has(item.id)) {
              seen.add(item.id);
              merged.push(item);
            }
          }
          return merged;
        });
        if (json.meta?.pagination) {
          setPagination(json.meta.pagination);
        }
      }
    } finally {
      setLoadingMore(false);
    }
  };

  return (
    <>
      {/* Hero + search + featured */}
      <section aria-labelledby="bl-h1">
        <div
          className="xyz-container xyz-container-narrow"
          style={{ paddingTop: "64px", paddingBottom: "80px" }}
        >
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "32px",
              alignItems: "flex-end",
              justifyContent: "space-between",
              marginBottom: "48px",
            }}
          >
            <div style={{ flex: "999 1 520px", minWidth: 0 }}>
              <h1
                id="bl-h1"
                className="xyz-h1-64"
                style={{
                  margin: "0 0 18px",
                  fontSize: "64px",
                  lineHeight: 1.03,
                  letterSpacing: "-0.035em",
                  fontWeight: 800,
                }}
              >
                Practical guides to grow{" "}
                <span style={{ color: accent }}>online</span>
              </h1>
              <p
                style={{
                  margin: 0,
                  fontSize: "19px",
                  color: "#D9D0C6",
                  maxWidth: "640px",
                }}
              >
                Plain-English articles on SEO, AI search (AEO &amp; GEO), social
                media, paid ads and websites, written for Canadian small
                businesses.
              </p>
            </div>
            <div style={{ flex: "1 1 320px", minWidth: 0 }}>
              <label
                htmlFor="blog-q"
                style={{
                  display: "block",
                  fontSize: "13px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "#A89B8E",
                  marginBottom: "8px",
                }}
              >
                Search articles
              </label>
              <div
                style={{
                  display: "flex",
                  gap: "8px",
                  alignItems: "center",
                  background: "#211C18",
                  border: "1px solid #3A322B",
                  borderRadius: "999px",
                  padding: "4px 14px",
                }}
              >
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#A89B8E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                <input
                  id="blog-q"
                  type="search"
                  placeholder="Search SEO, ChatGPT, Google Ads…"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                  }}
                  style={{
                    flex: 1,
                    minWidth: 0,
                    height: "46px",
                    border: 0,
                    background: "transparent",
                    color: "#FFFFFF",
                    fontSize: "16px",
                  }}
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                    }}
                    aria-label="Clear search"
                    style={{
                      background: "none",
                      border: 0,
                      color: "#A89B8E",
                      fontSize: "20px",
                      fontWeight: 700,
                    }}
                  >
                    ×
                  </button>
                )}
              </div>
            </div>
          </div>

          {featuredPost && (
            <Link
              href={`/blog/${featuredPost.blogSlug}`}
              className="lift"
              style={{
                textDecoration: "none",
                color: "#FFFFFF",
                background: "#211C18",
                border: "1px solid #3A322B",
                borderRadius: "28px",
                overflow: "hidden",
                display: "flex",
                flexWrap: "wrap",
              }}
            >
              <span
                style={{
                  position: "relative",
                  flex: "1 1 420px",
                  minHeight: "300px",
                  background: "#2C2520",
                  display: "block",
                  overflow: "hidden",
                }}
              >
                <Image
                  src={featuredPost.bannerUrl || BLOG_TOPIC_IMAGES.seo.src}
                  alt={featuredPost.title}
                  fill
                  sizes="(max-width: 900px) 100vw, 560px"
                  priority
                  style={{ objectFit: "cover" }}
                />
              </span>
              <span
                className="xyz-card-pad-36"
                style={{
                  flex: "1 1 460px",
                  padding: "36px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}
              >
                <span
                  className="xyz-h2-32"
                  style={{
                    fontFamily: "var(--font-sora), Sora, sans-serif",
                    fontSize: "32px",
                    fontWeight: 800,
                    lineHeight: 1.15,
                  }}
                >
                  {featuredPost.title}
                </span>
                <span style={{ fontSize: "17px", color: "#D9D0C6" }}>
                  {featuredPost.shortDesc}
                </span>
                <span
                  style={{
                    marginTop: "auto",
                    fontSize: "15px",
                    fontWeight: 700,
                    color: accent,
                  }}
                >
                  {formatBlogDate(featuredPost.BlogDate)
                    ? `${formatBlogDate(featuredPost.BlogDate)} · `
                    : ""}
                  Read article →
                </span>
              </span>
            </Link>
          )}
        </div>
      </section>

      {/* Filter + grid */}
      <section
        id="articles"
        aria-labelledby="bl-all"
        style={{ background: "#FBF4EC", color: ink }}
      >
        <div
          className="xyz-container xyz-container-narrow"
          style={{ paddingTop: "80px", paddingBottom: "96px" }}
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
            <h2
              id="bl-all"
              className="xyz-h2-44"
              style={{
                margin: 0,
                fontSize: "44px",
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
              }}
            >
              Latest articles
            </h2>
            <p style={{ margin: 0, fontSize: "15px", color: "#5E544A" }}>
              {totalCount} {totalCount === 1 ? "article" : "articles"}
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))",
              gap: "20px",
            }}
          >
            {gridPosts.map((p, idx) => {
              const coverSrc = p.bannerUrl || BLOG_TOPIC_IMAGES.seo.src;
              const formattedDate = formatBlogDate(p.BlogDate);
              return (
                <Link
                  key={p.id}
                  href={`/blog/${p.blogSlug}`}
                  className="lift"
                  style={{
                    textDecoration: "none",
                    color: ink,
                    background: "#FFFFFF",
                    borderRadius: "24px",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <span
                    style={{
                      position: "relative",
                      height: "190px",
                      background: TONES[idx % TONES.length],
                      display: "block",
                      overflow: "hidden",
                    }}
                  >
                    <Image
                      src={coverSrc}
                      alt={p.title}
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
                        fontFamily: "var(--font-sora), Sora, sans-serif",
                        fontSize: "21px",
                        fontWeight: 700,
                        lineHeight: 1.25,
                      }}
                    >
                      {p.title}
                    </span>
                    <span style={{ fontSize: "15px", color: "#5E544A" }}>
                      {p.shortDesc}
                    </span>
                    {formattedDate && (
                      <span
                        style={{
                          marginTop: "auto",
                          paddingTop: "10px",
                          fontSize: "13px",
                          color: "#5E544A",
                          fontWeight: 600,
                        }}
                      >
                        {formattedDate}
                      </span>
                    )}
                  </span>
                </Link>
              );
            })}
          </div>

          {gridPosts.length === 0 && (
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
                  margin: "0 0 8px",
                  fontFamily: "var(--font-sora), Sora, sans-serif",
                  fontSize: "22px",
                  fontWeight: 700,
                }}
              >
                {q
                  ? "No articles match that yet."
                  : featuredPost
                    ? "More articles coming soon."
                    : "No articles published yet."}
              </p>
              <p style={{ margin: "0 0 18px", color: "#5E544A" }}>
                {q
                  ? "Tell us what you'd like us to write about. We read every suggestion."
                  : "Check back soon for new guides and articles."}
              </p>
              {q && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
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
                  Show all articles
                </button>
              )}
            </div>
          )}

          {hasMorePages && (
            <div style={{ textAlign: "center", marginTop: "32px" }}>
              <button
                type="button"
                onClick={loadMore}
                disabled={loadingMore}
                className="xyz-filter-btn"
                style={{
                  minHeight: "52px",
                  padding: "12px 28px",
                  fontWeight: 700,
                  fontSize: "16px",
                  opacity: loadingMore ? 0.7 : 1,
                }}
              >
                {loadingMore ? "Loading..." : "Load more articles"}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Start here */}
      <section aria-labelledby="bl-start">
        <div
          className="xyz-container xyz-container-narrow xyz-sec-pad xyz-gap-40"
          style={{ display: "flex", flexWrap: "wrap", gap: "40px" }}
        >
          <div style={{ flex: "1 1 360px", minWidth: 0 }}>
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
              New here?
            </p>
            <h2
              id="bl-start"
              className="xyz-h2-44"
              style={{
                margin: "0 0 14px",
                fontSize: "44px",
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
              }}
            >
              Start with our complete guides
            </h2>
            <p style={{ margin: 0, fontSize: "18px", color: "#D9D0C6" }}>
              In-depth guides that cover each topic from start to finish.
              Bookmark them.
            </p>
          </div>
          <ol
            style={{
              flex: "999 1 560px",
              minWidth: 0,
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {[
              {
                n: "01",
                title: "The complete local SEO guide for Canadian businesses",
                sub: "Google Business Profile, reviews, listings and local pages",
                href: "/services/seo/local-seo",
              },
              {
                n: "02",
                title: "AI search optimization: the beginner's guide to AEO & GEO",
                sub: "How ChatGPT and Google AI choose which businesses to mention",
                href: "/services/seo/aeo-geo",
              },
              {
                n: "03",
                title: "Planning a new website: costs, timelines and what to ask",
                sub: "Everything to know before you hire a web designer in Canada",
                href: "/services/website-development",
              },
              {
                n: "04",
                title: "Social media & ads for small businesses: where to start",
                sub: "Organic content, paid campaigns and how they work together",
                href: "/services/social-media-marketing",
              },
            ].map((g) => (
              <li key={g.n}>
                <Link
                  href={g.href}
                  className="lift"
                  style={{
                    textDecoration: "none",
                    display: "flex",
                    gap: "18px",
                    alignItems: "center",
                    background: "#211C18",
                    border: "1px solid #3A322B",
                    borderRadius: "18px",
                    padding: "18px 22px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-sora), Sora, sans-serif",
                      fontSize: "28px",
                      fontWeight: 800,
                      color: accent,
                    }}
                  >
                    {g.n}
                  </span>
                  <span style={{ flex: 1 }}>
                    <span
                      style={{
                        display: "block",
                        fontWeight: 700,
                        fontSize: "18px",
                      }}
                    >
                      {g.title}
                    </span>
                    <span style={{ fontSize: "14px", color: "#A89B8E" }}>
                      {g.sub}
                    </span>
                  </span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Newsletter */}
      <section
        aria-labelledby="bl-news"
        style={{ background: "#FBF4EC", color: ink }}
      >
        <div
          className="xyz-container xyz-container-narrow xyz-gap-32"
          style={{
            paddingTop: "80px",
            paddingBottom: "80px",
            display: "flex",
            flexWrap: "wrap",
            gap: "32px",
            alignItems: "center",
          }}
        >
          <div style={{ flex: "999 1 480px", minWidth: 0 }}>
            <h2
              id="bl-news"
              className="xyz-h2-40"
              style={{
                margin: "0 0 12px",
                fontSize: "40px",
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
              }}
            >
              One useful email a month
            </h2>
            <p style={{ margin: 0, fontSize: "18px", color: "#4A4038" }}>
              Our best SEO, AI search and website tips for Canadian businesses. No
              fluff, unsubscribe anytime.
            </p>
          </div>
          <div style={{ flex: "1 1 420px", minWidth: 0 }}>
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
