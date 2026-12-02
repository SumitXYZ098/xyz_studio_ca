"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { SITE_CONFIG } from "@/lib/site-config";

const STORAGE_KEY = "xyz_cookie_consent";
const CONSENT_EVENT = "xyz-cookie-consent-change";

function subscribeConsent(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

function getBannerVisibility() {
  try {
    return !window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return true;
  }
}

export function CookieBanner() {
  const visible = useSyncExternalStore(
    subscribeConsent,
    getBannerVisibility,
    () => false
  );

  const choose = (choice: "all" | "essential") => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ choice, savedAt: new Date().toISOString() })
      );
      window.dispatchEvent(new Event(CONSENT_EVENT));
    } catch {
      // Ignore storage failures
    }
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="xyz-cookie-banner"
      style={{
        background: "#211C18",
        color: "#FFFFFF",
        border: "1px solid #3A322B",
        borderRadius: "20px",
        padding: "18px",
        boxShadow: "0 20px 50px rgba(0,0,0,.4)",
        fontSize: "14px",
        lineHeight: 1.5,
      }}
    >
      <p style={{ margin: "0 0 12px" }}>
        <strong>We use cookies</strong> to run this site and, with your
        permission, to understand visits and measure our ads.{" "}
        <Link href="/cookie-policy" style={{ color: "#FFFFFF" }}>
          Cookie policy
        </Link>
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        <button
          type="button"
          onClick={() => choose("all")}
          style={{
            minHeight: "44px",
            padding: "8px 16px",
            borderRadius: "999px",
            border: 0,
            background: SITE_CONFIG.accent,
            color: "#15120F",
            fontWeight: 700,
          }}
        >
          Accept all
        </button>
        <button
          type="button"
          onClick={() => choose("essential")}
          style={{
            minHeight: "44px",
            padding: "8px 16px",
            borderRadius: "999px",
            border: "1px solid #3A322B",
            background: "transparent",
            color: "#FFFFFF",
            fontWeight: 700,
          }}
        >
          Essential only
        </button>
        <Link
          href="/cookie-policy"
          style={{
            display: "inline-flex",
            alignItems: "center",
            minHeight: "44px",
            padding: "0 8px",
            color: "#D9D0C6",
            fontWeight: 600,
          }}
        >
          Settings
        </Link>
      </div>
    </div>
  );
}
