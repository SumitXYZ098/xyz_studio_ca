"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type FormEvent } from "react";
import { validateQuickPlanForm, type FieldErrors } from "@/lib/form-validation";
import { SITE_CONFIG } from "@/lib/site-config";

export function QuickPlanForm({
  kicker,
  title,
  options,
  contextTitle,
  bookHref = "/book",
  showFooterNote = false,
}: {
  kicker: string;
  title: string;
  options: string[];
  contextTitle: string;
  bookHref?: string;
  showFooterNote?: boolean;
}) {
  const pathname = usePathname() || "/";
  const accent = SITE_CONFIG.accent;
  const ink = SITE_CONFIG.ink;

  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [marketingConsent, setMarketingConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [sentId, setSentId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const validateField = (
    field: "email" | "website",
    overrides?: Partial<{ email: string; website: string }>
  ) => {
    const errors = validateQuickPlanForm({
      email,
      website,
      ...overrides,
    });
    setFieldErrors((prev) => {
      const next = { ...prev };
      if (errors[field]) {
        next[field] = errors[field];
      } else {
        delete next[field];
      }
      return next;
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const errors = validateQuickPlanForm({ email, website });
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setErrorMsg("Please check the highlighted fields.");
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "quick_plan",
          sourcePath: pathname,
          contextTitle,
          selectedOption: selectedOption || options[0] || "",
          email,
          website,
          marketingConsent,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Could not submit. Please try again.");
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setSubmitting(false);
        return;
      }
      setSentId(data.id);
      setSubmitting(false);
    } catch {
      setErrorMsg("Network error. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <div
      className="xyz-card-pad-28"
      style={{
        flex: "1 1 380px",
        minWidth: 0,
        background: "#FBF4EC",
        color: ink,
        borderRadius: "24px",
        padding: "28px",
      }}
    >
      {!sentId ? (
        <form onSubmit={handleSubmit} noValidate>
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
            {kicker}
          </p>
          <h2
            style={{
              margin: "0 0 16px",
              fontSize: "22px",
              lineHeight: 1.25,
            }}
          >
            {title}
          </h2>
          <div
            role="group"
            aria-label={title}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: "8px",
              marginBottom: "16px",
            }}
          >
            {options.map((label) => {
              const on = selectedOption === label;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => setSelectedOption(label)}
                  aria-pressed={on}
                  style={{
                    minHeight: "52px",
                    padding: "10px 12px",
                    borderRadius: "14px",
                    fontSize: "14px",
                    fontWeight: 700,
                    background: on ? ink : "#FFFFFF",
                    color: on ? "#FFFFFF" : ink,
                    border: `1px solid ${on ? ink : "#E2CDB6"}`,
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>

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

          <label
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "6px",
              fontWeight: 600,
              fontSize: "14px",
              marginBottom: "10px",
            }}
          >
            Email *
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => {
                const v = e.target.value;
                setEmail(v);
                if (fieldErrors.email) validateField("email", { email: v });
              }}
              onBlur={() => validateField("email")}
              aria-invalid={!!fieldErrors.email}
              style={{
                height: "50px",
                borderRadius: "12px",
                border: `1px solid ${fieldErrors.email ? "#DC2626" : "#D9D0C6"}`,
                padding: "0 14px",
                fontWeight: 400,
                background: "#FFFFFF",
              }}
            />
            {fieldErrors.email && (
              <span style={{ fontSize: "12px", color: "#B91C1C" }}>
                {fieldErrors.email}
              </span>
            )}
          </label>
          <label
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "6px",
              fontWeight: 600,
              fontSize: "14px",
              marginBottom: "14px",
            }}
          >
            Website (optional)
            <input
              type="url"
              placeholder="yourbusiness.ca"
              value={website}
              onChange={(e) => {
                const v = e.target.value;
                setWebsite(v);
                if (fieldErrors.website) validateField("website", { website: v });
              }}
              onBlur={() => validateField("website")}
              aria-invalid={!!fieldErrors.website}
              style={{
                height: "50px",
                borderRadius: "12px",
                border: `1px solid ${fieldErrors.website ? "#DC2626" : "#D9D0C6"}`,
                padding: "0 14px",
                fontWeight: 400,
                background: "#FFFFFF",
              }}
            />
            {fieldErrors.website && (
              <span style={{ fontSize: "12px", color: "#B91C1C" }}>
                {fieldErrors.website}
              </span>
            )}
          </label>
          <label
            style={{
              display: "flex",
              gap: "10px",
              alignItems: "flex-start",
              fontSize: "13px",
              lineHeight: 1.5,
              color: "#5E544A",
              textAlign: "left",
              fontWeight: 400,
              marginBottom: "14px",
            }}
          >
            <input
              type="checkbox"
              name="marketing_consent"
              checked={marketingConsent}
              onChange={(e) => setMarketingConsent(e.target.checked)}
              style={{
                width: "20px",
                height: "20px",
                margin: 0,
                flex: "none",
                accentColor: ink,
              }}
            />
            <span>
              Yes, send me occasional tips and offers from XYZ Studio by email.
              I can unsubscribe at any time. (Optional)
            </span>
          </label>
          <button
            type="submit"
            disabled={submitting}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              height: "54px",
              border: 0,
              borderRadius: "999px",
              background: ink,
              color: "#FFFFFF",
              fontWeight: 700,
              fontSize: "16px",
              opacity: submitting ? 0.7 : 1,
            }}
          >
            {submitting ? "Sending..." : "Get my free plan →"}
          </button>
          <p
            style={{
              margin: "10px 0 0",
              fontSize: "12px",
              color: "#5E544A",
              textAlign: "left",
            }}
          >
            By submitting, you agree to our{" "}
            <Link href="/privacy-policy" style={{ color: ink }}>
              Privacy Policy
            </Link>
            . We only use your details to reply to you.
          </p>
          {showFooterNote && (
            <p style={{ margin: "10px 0 0", fontSize: "13px", color: "#5E544A" }}>
              Personal reply within one business day. No spam.
            </p>
          )}
        </form>
      ) : (
        <div style={{ textAlign: "center", padding: "24px 0" }}>
          <div
            aria-hidden="true"
            style={{
              width: "60px",
              height: "60px",
              borderRadius: "30px",
              background: accent,
              margin: "0 auto 14px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke={ink}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
          <h2 style={{ margin: "0 0 8px", fontSize: "24px" }}>
            Thanks! Your plan is on its way.
          </h2>
          <p style={{ margin: "0 0 18px", color: "#5E544A" }}>
            {selectedOption
              ? `You told us: ${selectedOption}. We'll tailor your plan to that.`
              : "We'll be in touch within one business day."}{" "}
            (Ref: {sentId})
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center" }}>
            <Link
              href={bookHref}
              style={{
                display: "inline-block",
                background: ink,
                color: "#FFFFFF",
                textDecoration: "none",
                fontWeight: 700,
                padding: "13px 20px",
                borderRadius: "999px",
              }}
            >
              Book a call now
            </Link>
            <button
              type="button"
              onClick={() => {
                setSentId(null);
                setEmail("");
                setWebsite("");
              }}
              style={{
                background: "none",
                border: `1px solid ${ink}`,
                color: ink,
                fontWeight: 700,
                padding: "12px 18px",
                borderRadius: "999px",
              }}
            >
              Send another
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
