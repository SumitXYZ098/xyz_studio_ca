"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { validateBookingForm, type FieldErrors } from "@/lib/form-validation";
import { SITE_CONFIG } from "@/lib/site-config";

const TIME_SLOTS = [
  "9:30 am Pacific",
  "11:00 am Pacific",
  "1:30 pm Pacific",
  "3:00 pm Pacific",
  "4:30 pm Pacific",
];

export function BookingForm({ callTypeLabel }: { callTypeLabel: string }) {
  const accent = SITE_CONFIG.accent;
  const ink = SITE_CONFIG.ink;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [preferredDate, setPreferredDate] = useState("2026-12-03");
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0]);
  const [website, setWebsite] = useState("");
  const [notes, setNotes] = useState("");

  const dateInputRef = useRef<HTMLInputElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const [sentId, setSentId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  useEffect(() => {
    if (!dateInputRef.current) return;
    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    dateInputRef.current.min = today;
  }, []);

  const validateField = (
    field: "name" | "email" | "preferredDate" | "preferredTime" | "website" | "notes",
    overrides?: Partial<{
      name: string;
      email: string;
      preferredDate: string;
      preferredTime: string;
      website: string;
      notes: string;
    }>
  ) => {
    const errors = validateBookingForm({
      name,
      email,
      preferredDate,
      preferredTime,
      website,
      notes,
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
    const errors = validateBookingForm({
      name,
      email,
      preferredDate,
      preferredTime,
      website,
      notes,
    });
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
          type: "booking",
          sourcePath: "/book",
          callType: callTypeLabel,
          name,
          email,
          preferredDate,
          preferredTime,
          website,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Could not schedule your call.");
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

  if (sentId) {
    return (
      <div
        style={{
          minHeight: "420px",
          background: "#FFFFFF",
          borderRadius: "18px",
          padding: "32px 24px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: "12px",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            width: "60px",
            height: "60px",
            borderRadius: "30px",
            background: accent,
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
        <h3 style={{ margin: 0, fontSize: "24px" }}>Call request confirmed</h3>
        <p style={{ margin: 0, color: "#4A4038", maxWidth: "420px" }}>
          We booked your <strong>{callTypeLabel}</strong> for{" "}
          <strong>{preferredDate}</strong> at <strong>{preferredTime}</strong>.
          Calendar invite sent to {email}. (Ref: {sentId})
        </p>
        <button
          type="button"
          onClick={() => setSentId(null)}
          style={{
            marginTop: "8px",
            background: ink,
            color: "#FFFFFF",
            border: 0,
            fontWeight: 700,
            padding: "12px 20px",
            borderRadius: "999px",
          }}
        >
          Book another time
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      style={{
        background: "#FFFFFF",
        border: "1px solid #E2CDB6",
        borderRadius: "18px",
        padding: "22px",
        display: "flex",
        flexDirection: "column",
        gap: "14px",
      }}
    >
      {errorMsg && (
        <div
          role="alert"
          style={{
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
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))",
          gap: "12px",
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
          Preferred date *
          <input
            ref={dateInputRef}
            type="date"
            required
            value={preferredDate}
            onChange={(e) => {
              const v = e.target.value;
              setPreferredDate(v);
              if (fieldErrors.preferredDate) {
                validateField("preferredDate", { preferredDate: v });
              }
            }}
            onBlur={() => validateField("preferredDate")}
            aria-invalid={!!fieldErrors.preferredDate}
            style={{
              height: "48px",
              borderRadius: "12px",
              border: `1px solid ${fieldErrors.preferredDate ? "#DC2626" : "#D9D0C6"}`,
              padding: "0 14px",
              fontWeight: 400,
            }}
          />
          {fieldErrors.preferredDate && (
            <span style={{ fontSize: "12px", color: "#B91C1C" }}>
              {fieldErrors.preferredDate}
            </span>
          )}
        </label>

        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <span style={{ fontWeight: 600, fontSize: "14px" }}>Time slot *</span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {TIME_SLOTS.map((slot) => {
              const on = preferredTime === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => {
                    setPreferredTime(slot);
                    if (fieldErrors.preferredTime) {
                      validateField("preferredTime", { preferredTime: slot });
                    }
                  }}
                  aria-pressed={on}
                  style={{
                    minHeight: "38px",
                    padding: "6px 12px",
                    borderRadius: "999px",
                    fontSize: "13px",
                    fontWeight: 700,
                    background: on ? ink : "#FBF4EC",
                    color: on ? "#FFFFFF" : ink,
                    border: `1px solid ${on ? ink : "#D9D0C6"}`,
                  }}
                >
                  {slot}
                </button>
              );
            })}
          </div>
          {fieldErrors.preferredTime && (
            <span style={{ fontSize: "12px", color: "#B91C1C" }}>
              {fieldErrors.preferredTime}
            </span>
          )}
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))",
          gap: "12px",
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
          Your name *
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
              height: "48px",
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
              height: "48px",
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
      </div>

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
            height: "48px",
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

      <label
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "6px",
          fontWeight: 600,
          fontSize: "14px",
        }}
      >
        What would you like to cover? (optional)
        <textarea
          rows={2}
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
            padding: "10px 14px",
            fontWeight: 400,
          }}
        />
        {fieldErrors.notes && (
          <span style={{ fontSize: "12px", color: "#B91C1C" }}>
            {fieldErrors.notes}
          </span>
        )}
      </label>

      <button
        type="submit"
        disabled={submitting}
        style={{
          height: "auto",
          border: 0,
          borderRadius: "999px",
          background: ink,
          color: "#FFFFFF",
          fontWeight: 700,
          fontSize: "16px",
          lineHeight: "24px",
          opacity: submitting ? 0.7 : 1,
          padding: "12px 20px"
        }}
      >
        {submitting ? "Booking..." : `Confirm ${callTypeLabel.toLowerCase()} →`}
      </button>
    </form>
  );
}
