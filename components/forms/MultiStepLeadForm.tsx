"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { validateLeadForm } from "@/lib/form-validation";
import { SITE_CONFIG } from "@/lib/site-config";

interface StepService {
  id: string;
  label: string;
  hint?: string;
  title: string;
  options: string[];
}

const HOME_SERVICES: StepService[] = [
  {
    id: "dev",
    label: "A new or better website",
    title: "What kind of project do you need?",
    options: ["Business website", "Online store / Shopify", "Mobile app", "Custom web app / portal"],
  },
  {
    id: "seo",
    label: "Rank higher on Google & AI",
    title: "What's your biggest SEO priority?",
    options: ["Local SEO & Maps pack", "National / technical SEO", "AEO & GEO (ChatGPT / AI)", "Not sure yet"],
  },
  {
    id: "smo",
    label: "Social media & reels",
    title: "Which platforms matter most?",
    options: ["Instagram & Facebook", "TikTok & YouTube Shorts", "LinkedIn", "All of them"],
  },
  {
    id: "ads",
    label: "Google, Meta or LinkedIn ads",
    title: "Where do you want to advertise?",
    options: ["Google Search & Local Ads", "Meta (Facebook & IG)", "LinkedIn Ads (B2B)", "TikTok Ads"],
  },
  {
    id: "other",
    label: "Not sure yet",
    title: "What's your main goal right now?",
    options: ["More calls & enquiries", "More online sales", "A better brand presence", "Free website audit"],
  },
];

const CONTACT_SERVICES: StepService[] = [
  {
    id: "dev",
    label: "Project development",
    hint: "Website, mobile app or software",
    title: "What do you need built?",
    options: ["A website", "A mobile app", "Custom software", "Not sure yet"],
  },
  {
    id: "seo",
    label: "SEO, AEO & GEO",
    hint: "Rank on Google, Maps and AI",
    title: "Roughly how many keywords do you want to rank for?",
    options: ["Up to 10 keywords", "10–30 keywords", "30–100 keywords", "100+, or not sure"],
  },
  {
    id: "smo",
    label: "Social media",
    hint: "Content, reels and management",
    title: "Which platforms matter most to you?",
    options: ["Instagram & Facebook", "LinkedIn", "TikTok & YouTube Shorts", "All of them"],
  },
  {
    id: "ads",
    label: "Performance marketing",
    hint: "Google, Meta, LinkedIn, TikTok ads",
    title: "Where do you want to advertise?",
    options: ["Google Ads", "Facebook & Instagram", "LinkedIn", "TikTok"],
  },
  {
    id: "other",
    label: "Not sure yet",
    hint: "Help me figure out where to start",
    title: "What's your main goal right now?",
    options: ["More calls & enquiries", "More online sales", "A better brand presence", "Something else"],
  },
];

export function MultiStepLeadForm({
  variant,
}: {
  variant: "home" | "contact";
}) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const accent = SITE_CONFIG.accent;
  const ink = SITE_CONFIG.ink;
  const services = variant === "home" ? HOME_SERVICES : CONTACT_SERVICES;

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [svcId, setSvcId] = useState<string>("dev");
  const [detail, setDetail] = useState<string>("");
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [notes, setNotes] = useState("");
  const [method, setMethod] = useState("Email");
  const [marketingConsent, setMarketingConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [sentId, setSentId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const currentService = services.find((x) => x.id === svcId) || services[0];

  const validateField = (
    field: "name" | "businessName" | "email" | "phone" | "website" | "notes",
    overrides?: Partial<{
      name: string;
      businessName: string;
      email: string;
      phone: string;
      website: string;
      notes: string;
    }>
  ) => {
    const errors = validateLeadForm(
      {
        name,
        businessName,
        email,
        phone,
        website,
        notes,
        ...overrides,
      },
      variant
    );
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
    const errors = validateLeadForm(
      { name, businessName, email, phone, website, notes },
      variant
    );
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setErrorMsg("Please check the highlighted fields below.");
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: variant === "home" ? "home_lead" : "contact",
          sourcePath: pathname,
          service: currentService.label,
          detail,
          name,
          businessName,
          email,
          phone,
          website,
          notes,
          preferredMethod: method,
          marketingConsent,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Something went wrong. Please try again.");
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setSubmitting(false);
        return;
      }
      setSentId(data.id);
      setSubmitting(false);
      // Optionally navigate to /thank-you with reference query, or show inline confirmation first
      // We keep the rich inline confirmation AND provide a direct /thank-you link; if user prefers thank-you page tracking:
      router.prefetch("/thank-you");
    } catch {
      setErrorMsg("Network error. Please try again.");
      setSubmitting(false);
    }
  };

  const reset = () => {
    setStep(1);
    setSvcId("dev");
    setDetail("");
    setName("");
    setBusinessName("");
    setEmail("");
    setPhone("");
    setWebsite("");
    setNotes("");
    setMethod("Email");
    setMarketingConsent(false);
    setSentId(null);
    setErrorMsg(null);
    setFieldErrors({});
  };

  const isCardCream = variant === "contact";

  return (
    <div
      className="xyz-card-pad-32 max-w-6xl mx-auto my-10"
      style={{
        flex: "999 1 520px",
        minWidth: 0,
        background: isCardCream ? "#FBF4EC" : "#FFFFFF",
        color: ink,
        borderRadius: isCardCream ? "28px" : "24px",
        boxShadow: isCardCream ? undefined : "0 24px 60px rgba(21, 18, 15, 0.18)",
        padding: "32px",
      }}
    >
      {!sentId ? (
        <>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: "14px",
              fontWeight: 600,
              color: "#5E544A",
              marginBottom: "10px",
            }}
          >
            <span>Step {step} of 3</span>
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep((step - 1) as 1 | 2)}
                style={{
                  background: "none",
                  border: 0,
                  fontWeight: 700,
                  color: ink,
                  minHeight: "32px",
                }}
              >
                ← Back
              </button>
            )}
          </div>
          <div
            style={{
              height: "6px",
              background: "#EFDFCD",
              borderRadius: "3px",
              marginBottom: "24px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "6px",
                width: `${(step / 3) * 100}%`,
                background: ink,
                borderRadius: "3px",
                transition: "width 0.2s ease",
              }}
            />
          </div>

          {step === 1 && (
            <>
              <h3
                style={{
                  margin: "0 0 16px",
                  fontSize: variant === "contact" ? "26px" : "24px",
                }}
              >
                {variant === "contact"
                  ? "What can we help you with?"
                  : "What can we help with?"}
              </h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(min(100%, 210px), 1fr))",
                  gap: "12px",
                }}
              >
                {services.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setSvcId(s.id);
                      setDetail("");
                      setStep(2);
                    }}
                    className="lift"
                    style={{
                      textAlign: "left",
                      minHeight: s.hint ? "88px" : "72px",
                      padding: "16px 18px",
                      borderRadius: s.hint ? "18px" : "16px",
                      background: isCardCream ? "#FFFFFF" : "#FBF4EC",
                      border: "1px solid #E2CDB6",
                      fontWeight: 700,
                      fontSize: "16px",
                      color: ink,
                      display: "flex",
                      flexDirection: "column",
                      gap: "4px",
                      justifyContent: "center",
                    }}
                  >
                    <span style={{ fontWeight: s.hint ? 800 : 700, fontSize: s.hint ? "17px" : "16px" }}>
                      {s.label}
                    </span>
                    {s.hint && (
                      <span style={{ fontSize: "14px", fontWeight: 400, color: "#5E544A" }}>
                        {s.hint}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h3
                style={{
                  margin: "0 0 16px",
                  fontSize: variant === "contact" ? "26px" : "24px",
                }}
              >
                {currentService.title}
              </h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(min(100%, 200px), 1fr))",
                  gap: "12px",
                }}
              >
                {currentService.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setDetail(opt);
                      setStep(3);
                    }}
                    className="lift"
                    style={{
                      textAlign: "left",
                      minHeight: variant === "contact" ? "64px" : "72px",
                      padding: "16px 18px",
                      borderRadius: "16px",
                      background: isCardCream ? "#FFFFFF" : "#FBF4EC",
                      border: "1px solid #E2CDB6",
                      fontWeight: 700,
                      fontSize: "16px",
                      color: ink,
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 3 && (
            <form onSubmit={handleSubmit} noValidate>
              <h3
                style={{
                  margin: "0 0 6px",
                  fontSize: variant === "contact" ? "26px" : "24px",
                }}
              >
                {variant === "contact"
                  ? "A few details"
                  : "Where should we send your ideas?"}
              </h3>
              <p style={{ margin: "0 0 18px", color: "#5E544A", fontSize: "15px" }}>
                {currentService.label}
                {detail ? ` · ${detail}` : ""}
              </p>

              {errorMsg && (
                <div
                  role="alert"
                  style={{
                    marginBottom: "14px",
                    padding: "12px 14px",
                    borderRadius: "12px",
                    background: "#FEE2E2",
                    color: "#991B1B",
                    fontSize: "14px",
                    fontWeight: 600,
                  }}
                >
                  {errorMsg}
                </div>
              )}

              {variant === "contact" ? (
                <>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
                      gap: "14px",
                    }}
                  >
                    <label
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                        fontWeight: 600,
                        fontSize: "14px",
                      }}
                    >
                      Name *
                      <input
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          const v = e.target.value;
                          setName(v);
                          if (fieldErrors.name) validateField("name", { name: v });
                        }}
                        onBlur={() => validateField("name")}
                        aria-invalid={!!fieldErrors.name}
                        style={{
                          height: "50px",
                          borderRadius: "12px",
                          border: `1px solid ${fieldErrors.name ? "#DC2626" : "#D9D0C6"}`,
                          padding: "0 14px",
                          fontWeight: 400,
                          background: "#FFFFFF",
                        }}
                      />
                      {fieldErrors.name && (
                        <span style={{ fontSize: "12px", color: "#B91C1C" }}>
                          {fieldErrors.name}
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
                      }}
                    >
                      Business name (optional)
                      <input
                        type="text"
                        autoComplete="organization"
                        value={businessName}
                        onChange={(e) => {
                          const v = e.target.value;
                          setBusinessName(v);
                          if (fieldErrors.businessName) {
                            validateField("businessName", { businessName: v });
                          }
                        }}
                        onBlur={() => validateField("businessName")}
                        aria-invalid={!!fieldErrors.businessName}
                        style={{
                          height: "50px",
                          borderRadius: "12px",
                          border: `1px solid ${fieldErrors.businessName ? "#DC2626" : "#D9D0C6"}`,
                          padding: "0 14px",
                          fontWeight: 400,
                          background: "#FFFFFF",
                        }}
                      />
                      {fieldErrors.businessName && (
                        <span style={{ fontSize: "12px", color: "#B91C1C" }}>
                          {fieldErrors.businessName}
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
                      }}
                    >
                      Phone (optional)
                      <input
                        type="tel"
                        autoComplete="tel"
                        placeholder="+1 (604) 555-0199"
                        value={phone}
                        onChange={(e) => {
                          const v = e.target.value;
                          setPhone(v);
                          if (fieldErrors.phone) validateField("phone", { phone: v });
                        }}
                        onBlur={() => validateField("phone")}
                        aria-invalid={!!fieldErrors.phone}
                        style={{
                          height: "50px",
                          borderRadius: "12px",
                          border: `1px solid ${fieldErrors.phone ? "#DC2626" : "#D9D0C6"}`,
                          padding: "0 14px",
                          fontWeight: 400,
                          background: "#FFFFFF",
                        }}
                      />
                      {fieldErrors.phone && (
                        <span style={{ fontSize: "12px", color: "#B91C1C" }}>
                          {fieldErrors.phone}
                        </span>
                      )}
                    </label>
                  </div>
                  <label
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "6px",
                      fontWeight: 600,
                      fontSize: "14px",
                      marginTop: "14px",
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
                      flexDirection: "column",
                      gap: "6px",
                      fontWeight: 600,
                      fontSize: "14px",
                      marginTop: "14px",
                    }}
                  >
                    Anything else we should know? (optional)
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => {
                        const v = e.target.value;
                        setNotes(v);
                        if (fieldErrors.notes) validateField("notes", { notes: v });
                      }}
                      onBlur={() => validateField("notes")}
                      aria-invalid={!!fieldErrors.notes}
                      style={{
                        borderRadius: "12px",
                        border: `1px solid ${fieldErrors.notes ? "#DC2626" : "#D9D0C6"}`,
                        padding: "12px 14px",
                        fontWeight: 400,
                        resize: "vertical",
                        background: "#FFFFFF",
                      }}
                    />
                    {fieldErrors.notes && (
                      <span style={{ fontSize: "12px", color: "#B91C1C" }}>
                        {fieldErrors.notes}
                      </span>
                    )}
                  </label>
                  <p
                    style={{
                      margin: "16px 0 8px",
                      fontWeight: 600,
                      fontSize: "14px",
                    }}
                  >
                    How should we reach you?
                  </p>
                  <div
                    role="group"
                    aria-label="Preferred contact method"
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px",
                      marginBottom: "18px",
                    }}
                  >
                    {["Email", "Phone call", "Text message"].map((label) => {
                      const on = method === label;
                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={() => setMethod(label)}
                          aria-pressed={on}
                          style={{
                            minHeight: "44px",
                            padding: "10px 18px",
                            borderRadius: "999px",
                            fontWeight: 700,
                            fontSize: "15px",
                            background: on ? ink : "transparent",
                            color: on ? "#FFFFFF" : ink,
                            border: `1px solid ${ink}`,
                          }}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  <label
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "6px",
                      fontWeight: 600,
                      fontSize: "14px",
                    }}
                  >
                    Name *
                    <input
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => {
                        const v = e.target.value;
                        setName(v);
                        if (fieldErrors.name) validateField("name", { name: v });
                      }}
                      onBlur={() => validateField("name")}
                      aria-invalid={!!fieldErrors.name}
                      style={{
                        height: "50px",
                        borderRadius: "12px",
                        border: `1px solid ${fieldErrors.name ? "#DC2626" : "#D9D0C6"}`,
                        padding: "0 14px",
                        fontWeight: 400,
                      }}
                    />
                    {fieldErrors.name && (
                      <span style={{ fontSize: "12px", color: "#B91C1C" }}>
                        {fieldErrors.name}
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
                      }}
                    />
                    {fieldErrors.website && (
                      <span style={{ fontSize: "12px", color: "#B91C1C" }}>
                        {fieldErrors.website}
                      </span>
                    )}
                  </label>
                </div>
              )}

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
                  marginTop: "14px",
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
                  Yes, send me occasional tips and offers from XYZ Studio by
                  email. I can unsubscribe at any time. (Optional)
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
                  height: "56px",
                  border: 0,
                  borderRadius: "999px",
                  background: ink,
                  color: "#FFFFFF",
                  fontWeight: 700,
                  fontSize: "17px",
                  opacity: submitting ? 0.7 : 1,
                }}
              >
                {submitting
                  ? "Sending..."
                  : variant === "contact"
                    ? "Send message →"
                    : "Send it →"}
              </button>

              <p
                style={{
                  margin: "10px 0 0",
                  fontSize: "13px",
                  color: "#5E544A",
                  textAlign: "left",
                }}
              >
                {variant === "contact" ? (
                  <>
                    We&apos;ll only use your details to reply to you. See our{" "}
                    <Link href="/privacy-policy" style={{ color: ink }}>
                      privacy policy
                    </Link>
                    .
                  </>
                ) : (
                  <>
                    By submitting, you agree to our{" "}
                    <Link href="/privacy-policy" style={{ color: ink }}>
                      Privacy Policy
                    </Link>
                    . We only use your details to reply to you.
                  </>
                )}
              </p>
            </form>
          )}
        </>
      ) : (
        <div style={{ padding: variant === "contact" ? "12px 0" : "24px 0", textAlign: variant === "contact" ? "left" : "center" }}>
          <div
            aria-hidden="true"
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "32px",
              background: accent,
              margin: variant === "contact" ? "0 0 18px" : "0 auto 16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              width="30"
              height="30"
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
          <h3
            style={{
              margin: "0 0 8px",
              fontSize: variant === "contact" ? "30px" : "26px",
            }}
          >
            {variant === "contact"
              ? "Thanks! We've got your message."
              : "Got it, thanks!"}
          </h3>
          <p style={{ margin: "0 0 20px", color: "#4A4038", fontSize: "16px" }}>
            You asked about {currentService.label.toLowerCase()}
            {detail ? ` (${detail})` : ""}. We&apos;ll get back to you by{" "}
            {method.toLowerCase()} within one business day. (Ref: {sentId})
          </p>
          {variant === "contact" && (
            <ol
              style={{
                listStyle: "none",
                margin: "0 0 24px",
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <li
                style={{
                  display: "flex",
                  gap: "12px",
                  alignItems: "flex-start",
                  background: "#FFFFFF",
                  borderRadius: "14px",
                  padding: "14px 16px",
                }}
              >
                <strong style={{ fontFamily: "var(--font-sora), Sora, sans-serif" }}>
                  1
                </strong>
                <span>We review your business, website and competitors.</span>
              </li>
              <li
                style={{
                  display: "flex",
                  gap: "12px",
                  alignItems: "flex-start",
                  background: "#FFFFFF",
                  borderRadius: "14px",
                  padding: "14px 16px",
                }}
              >
                <strong style={{ fontFamily: "var(--font-sora), Sora, sans-serif" }}>
                  2
                </strong>
                <span>A team member gets back to you within one business day.</span>
              </li>
              <li
                style={{
                  display: "flex",
                  gap: "12px",
                  alignItems: "flex-start",
                  background: "#FFFFFF",
                  borderRadius: "14px",
                  padding: "14px 16px",
                }}
              >
                <strong style={{ fontFamily: "var(--font-sora), Sora, sans-serif" }}>
                  3
                </strong>
                <span>If it&apos;s a fit, we send a clear plan and a fixed quote.</span>
              </li>
            </ol>
          )}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              justifyContent: variant === "contact" ? "flex-start" : "center",
            }}
          >
            <Link
              href="/book"
              style={{
                background: ink,
                color: "#FFFFFF",
                textDecoration: "none",
                fontWeight: 700,
                padding: "14px 22px",
                borderRadius: "999px",
              }}
            >
              Book a call now
            </Link>
            <Link
              href={`/thank-you?ref=${encodeURIComponent(sentId)}`}
              style={{
                border: `1px solid ${ink}`,
                color: ink,
                textDecoration: "none",
                fontWeight: 700,
                padding: "13px 21px",
                borderRadius: "999px",
              }}
            >
              Confirmation page
            </Link>
          </div>
          <div>
            <button
              type="button"
              onClick={reset}
              style={{
                marginTop: "14px",
                background: "none",
                border: 0,
                color: "#5E544A",
                fontWeight: 600,
                minHeight: "40px",
              }}
            >
              {variant === "contact" ? "Send another message" : "Start over"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
