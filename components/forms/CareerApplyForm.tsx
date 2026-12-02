"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { validateCareerForm, type FieldErrors } from "@/lib/form-validation";
import { SITE_CONFIG } from "@/lib/site-config";

export function CareerApplyForm({
  selectedRole,
  onRoleChange,
  roleTitles,
}: {
  selectedRole: string;
  onRoleChange: (role: string) => void;
  roleTitles: string[];
}) {
  const accent = SITE_CONFIG.accent;
  const ink = SITE_CONFIG.ink;

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [coverNote, setCoverNote] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [sentId, setSentId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const validateField = (
    field: "fullName" | "email" | "portfolioUrl" | "resume" | "coverNote",
    overrides?: Partial<{
      fullName: string;
      email: string;
      portfolioUrl: string;
      coverNote: string;
      resumeFile: File | null;
    }>
  ) => {
    const errors = validateCareerForm({
      fullName,
      email,
      portfolioUrl,
      coverNote,
      resumeFile,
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
    const errors = validateCareerForm({
      fullName,
      email,
      portfolioUrl,
      coverNote,
      resumeFile,
    });
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setErrorMsg("Please check the highlighted fields below.");
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("type", "career");
      formData.append("sourcePath", "/careers");
      formData.append("fullName", fullName);
      formData.append("email", email);
      formData.append("role", selectedRole);
      formData.append("portfolioUrl", portfolioUrl);
      formData.append("coverNote", coverNote);
      if (resumeFile) {
        formData.append("resume", resumeFile);
      }

      const res = await fetch("/api/submissions", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Could not submit your application.");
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
        className="xyz-card-pad-28"
        style={{
          background: "#FFFFFF",
          borderRadius: "24px",
          padding: "28px",
          textAlign: "center",
        }}
      >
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
        <h3 style={{ margin: "0 0 8px", fontSize: "26px" }}>
          Application received!
        </h3>
        <p style={{ margin: "0 0 18px", color: "#4A4038" }}>
          Thanks for applying for <strong>{selectedRole}</strong>. Our team will
          review your application and reach out if there&apos;s a fit. (Ref:{" "}
          {sentId})
        </p>
        <button
          type="button"
          onClick={() => {
            setSentId(null);
            setFullName("");
            setEmail("");
            setPortfolioUrl("");
            setResumeFile(null);
            setCoverNote("");
          }}
          style={{
            background: ink,
            color: "#FFFFFF",
            border: 0,
            fontWeight: 700,
            padding: "13px 22px",
            borderRadius: "999px",
          }}
        >
          Submit another application
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="xyz-card-pad-28"
      style={{
        background: "#FFFFFF",
        borderRadius: "24px",
        padding: "28px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
        gap: "14px",
      }}
    >
      {errorMsg && (
        <div
          role="alert"
          style={{
            gridColumn: "1 / -1",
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

      <label
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "6px",
          fontWeight: 600,
          fontSize: "14px",
        }}
      >
        Full name *
        <input
          type="text"
          required
          autoComplete="name"
          value={fullName}
          onChange={(e) => {
            const v = e.target.value;
            setFullName(v);
            if (fieldErrors.fullName) validateField("fullName", { fullName: v });
          }}
          onBlur={() => validateField("fullName")}
          aria-invalid={!!fieldErrors.fullName}
          style={{
            height: "50px",
            borderRadius: "12px",
            border: `1px solid ${fieldErrors.fullName ? "#DC2626" : "#D9D0C6"}`,
            padding: "0 14px",
            fontWeight: 400,
          }}
        />
        {fieldErrors.fullName && (
          <span style={{ fontSize: "12px", color: "#B91C1C" }}>
            {fieldErrors.fullName}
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
        Role
        <select
          value={selectedRole}
          onChange={(e) => onRoleChange(e.target.value)}
          style={{
            height: "50px",
            borderRadius: "12px",
            border: "1px solid #D9D0C6",
            padding: "0 12px",
            fontWeight: 400,
            background: "#FFFFFF",
          }}
        >
          <option value="General application">General application</option>
          {roleTitles.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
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
        Portfolio or LinkedIn (optional)
        <input
          type="url"
          placeholder="https://linkedin.com/in/..."
          value={portfolioUrl}
          onChange={(e) => {
            const v = e.target.value;
            setPortfolioUrl(v);
            if (fieldErrors.portfolioUrl) {
              validateField("portfolioUrl", { portfolioUrl: v });
            }
          }}
          onBlur={() => validateField("portfolioUrl")}
          aria-invalid={!!fieldErrors.portfolioUrl}
          style={{
            height: "50px",
            borderRadius: "12px",
            border: `1px solid ${fieldErrors.portfolioUrl ? "#DC2626" : "#D9D0C6"}`,
            padding: "0 14px",
            fontWeight: 400,
          }}
        />
        {fieldErrors.portfolioUrl && (
          <span style={{ fontSize: "12px", color: "#B91C1C" }}>
            {fieldErrors.portfolioUrl}
          </span>
        )}
      </label>

      <label
        style={{
          gridColumn: "1 / -1",
          display: "flex",
          flexDirection: "column",
          gap: "6px",
          fontWeight: 600,
          fontSize: "14px",
        }}
      >
        Resume (optional — PDF, DOC, DOCX up to 5 MB)
        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) => {
            const file = e.target.files?.[0] || null;
            setResumeFile(file);
            validateField("resume", { resumeFile: file });
          }}
          aria-invalid={!!fieldErrors.resume}
          style={{
            padding: "12px",
            borderRadius: "12px",
            border: `1px dashed ${fieldErrors.resume ? "#DC2626" : "#D4BBA0"}`,
            fontWeight: 400,
          }}
        />
        {fieldErrors.resume && (
          <span style={{ fontSize: "12px", color: "#B91C1C" }}>
            {fieldErrors.resume}
          </span>
        )}
      </label>

      <label
        style={{
          gridColumn: "1 / -1",
          display: "flex",
          flexDirection: "column",
          gap: "6px",
          fontWeight: 600,
          fontSize: "14px",
        }}
      >
        Why XYZ Studio? (optional)
        <textarea
          rows={3}
          value={coverNote}
          onChange={(e) => {
            const v = e.target.value;
            setCoverNote(v);
            if (fieldErrors.coverNote) validateField("coverNote", { coverNote: v });
          }}
          onBlur={() => validateField("coverNote")}
          aria-invalid={!!fieldErrors.coverNote}
          style={{
            borderRadius: "12px",
            border: `1px solid ${fieldErrors.coverNote ? "#DC2626" : "#D9D0C6"}`,
            padding: "12px 14px",
            fontWeight: 400,
          }}
        />
        {fieldErrors.coverNote && (
          <span style={{ fontSize: "12px", color: "#B91C1C" }}>
            {fieldErrors.coverNote}
          </span>
        )}
      </label>

      <button
        type="submit"
        disabled={submitting}
        style={{
          gridColumn: "1 / -1",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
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
        {submitting ? "Submitting..." : "Send application →"}
      </button>

      <p
        style={{
          gridColumn: "1 / -1",
          margin: 0,
          fontSize: "13px",
          color: "#5E544A",
        }}
      >
        We use your details only to review your application. See our{" "}
        <Link href="/privacy-policy" style={{ color: ink }}>
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
