import {
  extractSubmitterEmail,
  extractSubmitterName,
} from "@/lib/email-templates";
import { validateEmail } from "@/lib/form-validation";
import { SITE_CONFIG } from "@/lib/site-config";
import type { SubmissionRecord } from "@/lib/submissions";

export interface StrapiFormSubmissionPayload {
  data: {
    name: string;
    phone: string;
    email?: string;
    website: string;
    message: string;
    formType: string;
    pageUrl: string;
    targetKeywords: string;
  };
}

export interface BackendSyncResult {
  configured: boolean;
  sent: boolean;
  status?: number;
  error?: string;
}

function readStr(data: Record<string, unknown>, key: string): string {
  const val = data[key];
  return typeof val === "string" ? val.trim() : "";
}

function buildPageUrl(sourcePath: string): string {
  const cleanPath = sourcePath.startsWith("/") ? sourcePath : `/${sourcePath}`;
  return `${SITE_CONFIG.domain}${cleanPath}`;
}

function buildTargetKeywords(submission: SubmissionRecord): string {
  const d = submission.data;
  switch (submission.type) {
    case "contact":
    case "home_lead":
      return [readStr(d, "service"), readStr(d, "detail")]
        .filter(Boolean)
        .join(" | ");
    case "quick_plan":
      return [readStr(d, "contextTitle"), readStr(d, "selectedOption")]
        .filter(Boolean)
        .join(" | ");
    case "booking":
      return readStr(d, "callType");
    case "career":
      return readStr(d, "role");
    case "newsletter":
      return "Newsletter subscription";
    case "chat_lead":
      return "Nova chat";
    default:
      return "";
  }
}

export function buildBackendMessage(submission: SubmissionRecord): string {
  const d = submission.data;
  const parts: string[] = [];

  const push = (label: string, value: string) => {
    if (value) parts.push(`${label}: ${value}`);
  };

  switch (submission.type) {
    case "contact":
    case "home_lead": {
      push("Service", readStr(d, "service"));
      push("Focus", readStr(d, "detail"));
      push("Business", readStr(d, "businessName"));
      push("Preferred Contact", readStr(d, "preferredMethod"));
      push("Notes", readStr(d, "notes"));
      if ("marketingConsent" in d) {
        push("Marketing Consent", d.marketingConsent === true ? "Yes" : "No");
      }
      break;
    }
    case "quick_plan": {
      push("Plan Context", readStr(d, "contextTitle"));
      push("Selected Option", readStr(d, "selectedOption"));
      if ("marketingConsent" in d) {
        push("Marketing Consent", d.marketingConsent === true ? "Yes" : "No");
      }
      break;
    }
    case "booking": {
      push("Call Type", readStr(d, "callType"));
      push("Preferred Date", readStr(d, "preferredDate"));
      push("Preferred Time", readStr(d, "preferredTime"));
      push("Notes", readStr(d, "notes"));
      break;
    }
    case "career": {
      push("Role", readStr(d, "role"));
      push("Portfolio / LinkedIn", readStr(d, "portfolioUrl"));
      if (d.resume && typeof d.resume === "object") {
        const fileName = (d.resume as { fileName?: string }).fileName;
        if (fileName) push("Resume", fileName);
      }
      push("Cover Note", readStr(d, "coverNote"));
      break;
    }
    case "newsletter": {
      parts.push(`Newsletter signup from ${submission.sourcePath || "/blog"}`);
      break;
    }
    case "chat_lead": {
      push("Chat Message", readStr(d, "message"));
      break;
    }
  }

  parts.push(`Ref: ${submission.id}`);
  return parts.join("\n");
}

export function buildStrapiPayload(
  submission: SubmissionRecord
): StrapiFormSubmissionPayload {
  const d = submission.data;
  const name = extractSubmitterName(submission) || "Guest User";
  const phone = readStr(d, "phone");
  const rawEmail = extractSubmitterEmail(submission);
  const email = rawEmail && validateEmail(rawEmail) ? rawEmail : undefined;
  const website = readStr(d, "website") || readStr(d, "portfolioUrl");

  return {
    data: {
      name,
      phone,
      ...(email ? { email } : {}),
      website,
      message: buildBackendMessage(submission),
      formType: submission.type,
      pageUrl: buildPageUrl(submission.sourcePath || "/"),
      targetKeywords: buildTargetKeywords(submission),
    },
  };
}

export async function forwardSubmissionToBackend(
  submission: SubmissionRecord
): Promise<BackendSyncResult> {
  const baseUrl = (process.env.NEXT_BACKEND_URL || "").trim().replace(/\/+$/, "");
  if (!baseUrl) {
    return {
      configured: false,
      sent: false,
      error: "NEXT_BACKEND_URL is not configured.",
    };
  }

  const endpoint = `${baseUrl}/api/form-submissions`;
  const payload = buildStrapiPayload(submission);
  const token = (process.env.NEXT_BACKEND_API_TOKEN || "").trim();

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => "");
      console.error(
        `Backend submission failed (${res.status}) for ${submission.id}:`,
        errBody
      );
      return {
        configured: true,
        sent: false,
        status: res.status,
        error: errBody || `HTTP ${res.status}`,
      };
    }

    return {
      configured: true,
      sent: true,
      status: res.status,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`Backend submission error for ${submission.id}:`, message);
    return {
      configured: true,
      sent: false,
      error: message,
    };
  }
}
