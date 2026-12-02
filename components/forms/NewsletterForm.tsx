"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { validateNewsletterForm } from "@/lib/form-validation";
import { SITE_CONFIG } from "@/lib/site-config";

export function NewsletterForm() {
  const accent = SITE_CONFIG.accent;
  const ink = SITE_CONFIG.ink;

  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const validateEmailField = (val: string) => {
    const errors = validateNewsletterForm(val);
    setErrorMsg(errors.email || null);
    return !errors.email;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateEmailField(email)) {
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "newsletter",
          sourcePath: "/blog",
          email,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.fieldErrors?.email || data.error || "Could not subscribe. Please try again."
        );
        setSubmitting(false);
        return;
      }
      setSubscribed(true);
      setSubmitting(false);
    } catch {
      setErrorMsg("Network error. Please try again.");
      setSubmitting(false);
    }
  };

  if (subscribed) {
    return (
      <div
        style={{
          background: ink,
          color: "#FFFFFF",
          borderRadius: "18px",
          padding: "22px",
          display: "flex",
          gap: "14px",
          alignItems: "center",
        }}
      >
        <span
          aria-hidden="true"
          style={{
            width: "44px",
            height: "44px",
            borderRadius: "22px",
            background: accent,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flex: "none",
          }}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke={ink}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
        <span>
          <strong>You&apos;re in!</strong> Check your inbox to confirm your
          subscription.
        </span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {errorMsg && (
        <div
          role="alert"
          style={{
            marginBottom: "10px",
            padding: "10px 12px",
            borderRadius: "10px",
            background: "#FEE2E2",
            color: "#991B1B",
            fontSize: "13px",
            fontWeight: 600,
          }}
        >
          {errorMsg}
        </div>
      )}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            background: "#FFFFFF",
            border: `1px solid ${errorMsg ? "#DC2626" : "#E2CDB6"}`,
            borderRadius: "18px",
            padding: "8px",
          }}
        >
        <label
          htmlFor="bl-email"
          style={{
            position: "absolute",
            width: "1px",
            height: "1px",
            overflow: "hidden",
            clip: "rect(0 0 0 0)",
          }}
        >
          Email
        </label>
        <input
          id="bl-email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@yourbusiness.ca"
          value={email}
          onChange={(e) => {
            const v = e.target.value;
            setEmail(v);
            if (errorMsg) validateEmailField(v);
          }}
          onBlur={() => {
            if (email.trim() || errorMsg) validateEmailField(email);
          }}
          aria-invalid={!!errorMsg}
          style={{
            flex: "999 1 220px",
            minWidth: 0,
            height: "52px",
            border: 0,
            padding: "0 14px",
            fontSize: "16px",
            background: "transparent",
          }}
        />
        <button
          type="submit"
          disabled={submitting}
          style={{
            flex: "1 1 140px",
            height: "52px",
            border: 0,
            borderRadius: "12px",
            background: ink,
            color: "#FFFFFF",
            fontWeight: 700,
            fontSize: "16px",
            opacity: submitting ? 0.7 : 1,
          }}
        >
          {submitting ? "Subscribing..." : "Subscribe"}
        </button>
      </div>
      <p style={{ margin: "10px 0 0", fontSize: "13px", color: "#5E544A" }}>
        By subscribing, you agree to receive XYZ Studio&apos;s monthly email with
        tips and offers. Unsubscribe anytime. See our{" "}
        <Link href="/privacy-policy" style={{ color: ink }}>
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
