"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { SITE_CONFIG } from "@/lib/site-config";

export default function NotFoundSearch() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/blog?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/blog");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label="Search XYZ Studio guides"
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "10px",
        maxWidth: "520px",
        margin: "0 auto",
      }}
    >
      <label htmlFor="nf-search" className="sr-only">
        Search our guides and articles
      </label>
      <input
        id="nf-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search SEO, AEO, ads, websites..."
        style={{
          flex: "1 1 240px",
          minHeight: "48px",
          padding: "12px 18px",
          borderRadius: "999px",
          border: "1px solid #3A322B",
          background: "#211C18",
          color: "#FFFFFF",
          boxSizing: "border-box",
        }}
      />
      <button
        type="submit"
        style={{
          minHeight: "48px",
          padding: "12px 24px",
          borderRadius: "999px",
          border: 0,
          background: SITE_CONFIG.accent,
          color: "#15120F",
          fontWeight: 700,
        }}
      >
        Search guides
      </button>
    </form>
  );
}
