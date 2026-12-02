export type FieldErrors = Record<string, string>;

export const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5 MB
export const ALLOWED_RESUME_EXTENSIONS = [".pdf", ".doc", ".docx"] as const;
export const ALLOWED_RESUME_MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

export function validateEmail(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed || trimmed.length > 254) return false;
  if (trimmed.includes("..")) return false;
  return /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(trimmed);
}

export function validateName(name: string, label = "your name"): string | null {
  const trimmed = name.trim();
  if (!trimmed) return `Please enter ${label}.`;
  if (trimmed.length < 2) return `Please enter at least 2 characters for ${label}.`;
  if (trimmed.length > 100) return `${label[0].toUpperCase()}${label.slice(1)} must be 100 characters or fewer.`;
  if (!/[a-zA-Z\u00C0-\u024F]/.test(trimmed)) {
    return `Please enter a valid name containing letters.`;
  }
  return null;
}

export function validateOptionalBusinessName(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (trimmed.length < 2) {
    return "Business name must be at least 2 characters if provided.";
  }
  if (trimmed.length > 120) {
    return "Business name must be 120 characters or fewer.";
  }
  return null;
}

export function validateOptionalPhone(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (!/^[+\d\s().-]+$/.test(trimmed)) {
    return "Phone number can only contain digits, spaces, +, -, and parentheses.";
  }
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) {
    return "Please enter a valid phone number (7 to 15 digits).";
  }
  return null;
}

export function validateOptionalUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return true;
  if (/\s/.test(trimmed)) return false;

  const lower = trimmed.toLowerCase();
  if (
    lower.startsWith("javascript:") ||
    lower.startsWith("data:") ||
    lower.startsWith("vbscript:") ||
    lower.startsWith("mailto:") ||
    lower.startsWith("tel:")
  ) {
    return false;
  }

  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return false;
    }
    const host = parsed.hostname;
    if (!host || !host.includes(".") || host.startsWith(".") || host.endsWith(".")) {
      return false;
    }
    const tld = host.split(".").pop() || "";
    return /^[a-zA-Z]{2,}$/.test(tld);
  } catch {
    return false;
  }
}

export function validateOptionalUrlField(
  url: string,
  errorMessage = "Please enter a valid website URL (e.g. yourbusiness.ca)."
): string | null {
  if (!url.trim()) return null;
  return validateOptionalUrl(url) ? null : errorMessage;
}

export function validateOptionalText(
  value: string,
  fieldLabel = "This field",
  minLength = 3,
  maxLength = 2000
): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (trimmed.length < minLength) {
    return `${fieldLabel} must be at least ${minLength} characters if provided.`;
  }
  if (trimmed.length > maxLength) {
    return `${fieldLabel} must be ${maxLength} characters or fewer.`;
  }
  return null;
}

export function validateBookingDate(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return "Please pick a preferred date.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return "Please enter a valid date (YYYY-MM-DD).";
  }

  const [y, m, d] = trimmed.split("-").map(Number);
  const parsed = new Date(Date.UTC(y, m - 1, d));
  if (
    parsed.getUTCFullYear() !== y ||
    parsed.getUTCMonth() !== m - 1 ||
    parsed.getUTCDate() !== d
  ) {
    return "Please choose a valid calendar date.";
  }

  const now = new Date();
  const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  if (trimmed < todayStr) {
    return "Preferred date cannot be in the past.";
  }

  const maxDate = new Date(now.getFullYear() + 1, now.getMonth(), now.getDate());
  const maxStr = `${maxDate.getFullYear()}-${String(maxDate.getMonth() + 1).padStart(2, "0")}-${String(maxDate.getDate()).padStart(2, "0")}`;
  if (trimmed > maxStr) {
    return "Please choose a date within the next 12 months.";
  }

  return null;
}

export function validateResumeFileMeta(file: {
  name: string;
  size: number;
  type?: string;
} | null): string | null {
  if (!file) return null;
  const lowerName = file.name.toLowerCase();
  const hasValidExt = ALLOWED_RESUME_EXTENSIONS.some((ext) =>
    lowerName.endsWith(ext)
  );
  const hasValidMime =
    !file.type || ALLOWED_RESUME_MIME_TYPES.has(file.type.toLowerCase());

  if (!hasValidExt || !hasValidMime) {
    return "Resume must be a PDF, DOC, or DOCX file.";
  }
  if (file.size <= 0) {
    return "The selected resume file appears to be empty.";
  }
  if (file.size > MAX_RESUME_BYTES) {
    return "Resume file must be 5 MB or smaller.";
  }
  return null;
}

export interface LeadFormInput {
  name: string;
  businessName?: string;
  email: string;
  phone?: string;
  website?: string;
  notes?: string;
}

export function validateLeadForm(
  input: LeadFormInput,
  variant: "home" | "contact"
): FieldErrors {
  const errors: FieldErrors = {};

  const nameErr = validateName(input.name, "your name");
  if (nameErr) errors.name = nameErr;

  if (!input.email.trim() || !validateEmail(input.email)) {
    errors.email = "Please enter a valid email address.";
  }

  const websiteErr = validateOptionalUrlField(
    input.website || "",
    "Please enter a valid website URL (e.g. yourbusiness.ca)."
  );
  if (websiteErr) errors.website = websiteErr;

  if (variant === "contact") {
    const bizErr = validateOptionalBusinessName(input.businessName || "");
    if (bizErr) errors.businessName = bizErr;

    const phoneErr = validateOptionalPhone(input.phone || "");
    if (phoneErr) errors.phone = phoneErr;

    const notesErr = validateOptionalText(input.notes || "", "Project notes", 5, 2000);
    if (notesErr) errors.notes = notesErr;
  }

  return errors;
}

export function validateQuickPlanForm(input: {
  email: string;
  website?: string;
}): FieldErrors {
  const errors: FieldErrors = {};
  if (!input.email.trim() || !validateEmail(input.email)) {
    errors.email = "Please enter a valid email address.";
  }
  const websiteErr = validateOptionalUrlField(
    input.website || "",
    "Please enter a valid website URL (e.g. yourbusiness.ca)."
  );
  if (websiteErr) errors.website = websiteErr;
  return errors;
}

export function validateBookingForm(input: {
  name: string;
  email: string;
  preferredDate: string;
  preferredTime: string;
  website?: string;
  notes?: string;
}): FieldErrors {
  const errors: FieldErrors = {};

  const nameErr = validateName(input.name, "your name");
  if (nameErr) errors.name = nameErr;

  if (!input.email.trim() || !validateEmail(input.email)) {
    errors.email = "Please enter a valid email address.";
  }

  const dateErr = validateBookingDate(input.preferredDate);
  if (dateErr) errors.preferredDate = dateErr;

  if (!input.preferredTime.trim()) {
    errors.preferredTime = "Please pick a time slot.";
  }

  const websiteErr = validateOptionalUrlField(
    input.website || "",
    "Please enter a valid website URL (e.g. yourbusiness.ca)."
  );
  if (websiteErr) errors.website = websiteErr;

  const notesErr = validateOptionalText(input.notes || "", "Call notes", 5, 2000);
  if (notesErr) errors.notes = notesErr;

  return errors;
}

export function validateCareerForm(input: {
  fullName: string;
  email: string;
  portfolioUrl?: string;
  coverNote?: string;
  resumeFile?: { name: string; size: number; type?: string } | null;
}): FieldErrors {
  const errors: FieldErrors = {};

  const nameErr = validateName(input.fullName, "your full name");
  if (nameErr) errors.fullName = nameErr;

  if (!input.email.trim() || !validateEmail(input.email)) {
    errors.email = "Please enter a valid email address.";
  }

  const portfolioErr = validateOptionalUrlField(
    input.portfolioUrl || "",
    "Please enter a valid portfolio or LinkedIn URL (e.g. https://linkedin.com/in/you)."
  );
  if (portfolioErr) errors.portfolioUrl = portfolioErr;

  const resumeErr = validateResumeFileMeta(input.resumeFile || null);
  if (resumeErr) errors.resume = resumeErr;

  const coverErr = validateOptionalText(input.coverNote || "", "Cover note", 10, 3000);
  if (coverErr) errors.coverNote = coverErr;

  return errors;
}

export function validateNewsletterForm(email: string): FieldErrors {
  const errors: FieldErrors = {};
  if (!email.trim() || !validateEmail(email)) {
    errors.email = "Please enter a valid email address.";
  }
  return errors;
}

export function validateChatLeadMessage(message: string): string | null {
  const trimmed = message.trim();
  if (!trimmed) return "Please type a message before sending.";
  if (trimmed.length < 2) return "Please enter at least 2 characters.";
  if (trimmed.length > 1000) return "Message must be 1000 characters or fewer.";
  return null;
}
