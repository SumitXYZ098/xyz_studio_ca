import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { forwardSubmissionToBackend } from "@/lib/backend-sync";
import {
  validateBookingForm,
  validateCareerForm,
  validateChatLeadMessage,
  validateLeadForm,
  validateNewsletterForm,
  validateQuickPlanForm,
} from "@/lib/form-validation";
import { sendSubmissionEmails } from "@/lib/mailer";
import {
  readAllSubmissions,
  saveSubmission,
  type SubmissionRecord,
  type SubmissionType,
} from "@/lib/submissions";

async function finalizeSubmission(
  record: Omit<SubmissionRecord, "id" | "createdAt">,
  message?: string
) {
  const saved = await saveSubmission(record);
  const [emailResult, backendResult] = await Promise.all([
    sendSubmissionEmails(saved),
    forwardSubmissionToBackend(saved),
  ]);

  return NextResponse.json(
    {
      ok: true,
      id: saved.id,
      createdAt: saved.createdAt,
      type: saved.type,
      ...(message ? { message } : {}),
      email: {
        receiverSent: emailResult.receiverSent,
        senderSent: emailResult.senderSent,
      },
      backend: {
        sent: backendResult.sent,
      },
    },
    { status: 201 }
  );
}

const VALID_TYPES = new Set<SubmissionType>([
  "contact",
  "home_lead",
  "quick_plan",
  "career",
  "newsletter",
  "booking",
  "chat_lead",
]);

function str(val: unknown): string {
  return typeof val === "string" ? val.trim() : "";
}

function bool(val: unknown): boolean {
  return val === true || val === "true" || val === "on";
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const typeFilter = searchParams.get("type");
  const idFilter = searchParams.get("id");

  let submissions = await readAllSubmissions();
  if (typeFilter) {
    submissions = submissions.filter((s) => s.type === typeFilter);
  }
  if (idFilter) {
    submissions = submissions.filter((s) => s.id === idFilter);
  }

  return NextResponse.json({
    ok: true,
    count: submissions.length,
    submissions,
  });
}

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get("content-type") || "";
    let raw: Record<string, unknown> = {};
    let uploadedResume: File | null = null;
    let resumeMeta: { fileName: string; size: number; mimeType: string; savedPath?: string } | null = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      for (const [k, v] of formData.entries()) {
        if (v instanceof File) {
          if (v.name || v.size > 0) {
            uploadedResume = v;
          }
        } else {
          raw[k] = v;
        }
      }
    } else {
      raw = (await request.json()) as Record<string, unknown>;
    }

    const type = str(raw.type) as SubmissionType;
    if (!VALID_TYPES.has(type)) {
      return NextResponse.json(
        { ok: false, error: "Invalid submission type." },
        { status: 400 }
      );
    }

    const sourcePath = str(raw.sourcePath) || "/";

    if (type === "contact" || type === "home_lead") {
      const name = str(raw.name);
      const businessName = str(raw.businessName);
      const email = str(raw.email);
      const phone = str(raw.phone);
      const website = str(raw.website);
      const notes = str(raw.notes);

      const fieldErrors = validateLeadForm(
        { name, businessName, email, phone, website, notes },
        type === "home_lead" ? "home" : "contact"
      );

      if (Object.keys(fieldErrors).length > 0) {
        return NextResponse.json(
          { ok: false, error: "Please check the highlighted fields.", fieldErrors },
          { status: 400 }
        );
      }

      return finalizeSubmission(
        {
          type,
          sourcePath,
          data: {
            service: str(raw.service),
            detail: str(raw.detail),
            name,
            businessName,
            email,
            phone,
            website,
            notes,
            preferredMethod: str(raw.preferredMethod) || "Email",
            marketingConsent: bool(raw.marketingConsent),
          },
        },
        "Your enquiry has been received."
      );
    }

    if (type === "quick_plan") {
      const email = str(raw.email);
      const website = str(raw.website);

      const fieldErrors = validateQuickPlanForm({ email, website });

      if (Object.keys(fieldErrors).length > 0) {
        return NextResponse.json(
          { ok: false, error: "Please check the highlighted fields.", fieldErrors },
          { status: 400 }
        );
      }

      return finalizeSubmission(
        {
          type,
          sourcePath,
          data: {
            contextTitle: str(raw.contextTitle),
            selectedOption: str(raw.selectedOption),
            email,
            website,
            marketingConsent: bool(raw.marketingConsent),
          },
        },
        "Your custom plan request has been received."
      );
    }

    if (type === "career") {
      const fullName = str(raw.fullName);
      const email = str(raw.email);
      const role = str(raw.role) || "General application";
      const portfolioUrl = str(raw.portfolioUrl);
      const coverNote = str(raw.coverNote);

      const fieldErrors = validateCareerForm({
        fullName,
        email,
        portfolioUrl,
        coverNote,
        resumeFile: uploadedResume,
      });

      if (Object.keys(fieldErrors).length > 0) {
        return NextResponse.json(
          { ok: false, error: "Please check the highlighted fields.", fieldErrors },
          { status: 400 }
        );
      }

      if (uploadedResume && uploadedResume.size > 0) {
        const safeName = `${Date.now()}_${uploadedResume.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
        const resumesDir = path.join(process.cwd(), "data", "submissions", "resumes");
        await mkdir(resumesDir, { recursive: true });
        const buffer = Buffer.from(await uploadedResume.arrayBuffer());
        const fullPath = path.join(resumesDir, safeName);
        await writeFile(fullPath, buffer);
        resumeMeta = {
          fileName: uploadedResume.name,
          size: uploadedResume.size,
          mimeType: uploadedResume.type || "application/octet-stream",
          savedPath: `data/submissions/resumes/${safeName}`,
        };
      }

      return finalizeSubmission(
        {
          type,
          sourcePath,
          data: {
            fullName,
            email,
            role,
            portfolioUrl,
            coverNote,
            resume: resumeMeta,
          },
        },
        "Application received! Our hiring team will review it shortly."
      );
    }

    if (type === "newsletter") {
      const email = str(raw.email);
      const fieldErrors = validateNewsletterForm(email);
      if (Object.keys(fieldErrors).length > 0) {
        return NextResponse.json(
          {
            ok: false,
            error: fieldErrors.email,
            fieldErrors,
          },
          { status: 400 }
        );
      }

      return finalizeSubmission(
        {
          type,
          sourcePath,
          data: { email },
        },
        "Subscribed! Check your inbox to confirm."
      );
    }

    if (type === "booking") {
      const name = str(raw.name);
      const email = str(raw.email);
      const callType = str(raw.callType);
      const preferredDate = str(raw.preferredDate);
      const preferredTime = str(raw.preferredTime);
      const website = str(raw.website);
      const notes = str(raw.notes);

      const fieldErrors = validateBookingForm({
        name,
        email,
        preferredDate,
        preferredTime,
        website,
        notes,
      });

      if (Object.keys(fieldErrors).length > 0) {
        return NextResponse.json(
          { ok: false, error: "Please check the highlighted fields.", fieldErrors },
          { status: 400 }
        );
      }

      return finalizeSubmission(
        {
          type,
          sourcePath,
          data: {
            name,
            email,
            callType,
            preferredDate,
            preferredTime,
            website,
            notes,
          },
        },
        "Your call request is confirmed! We'll send a calendar invite shortly."
      );
    }

    // chat_lead
    const message = str(raw.message);
    const chatErr = validateChatLeadMessage(message);
    if (chatErr) {
      return NextResponse.json(
        { ok: false, error: chatErr, fieldErrors: { message: chatErr } },
        { status: 400 }
      );
    }

    return finalizeSubmission({
      type: "chat_lead",
      sourcePath,
      data: { message },
    });
  } catch (err) {
    console.error("Submission error:", err);
    return NextResponse.json(
      { ok: false, error: "Could not process your submission. Please try again." },
      { status: 500 }
    );
  }
}
