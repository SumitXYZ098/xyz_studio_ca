import { SITE_CONFIG } from "@/lib/site-config";
import type { SubmissionRecord, SubmissionType } from "@/lib/submissions";

export interface EmailContent {
  subject: string;
  html: string;
  text: string;
}

interface DetailRow {
  label: string;
  value: string;
  href?: string;
}

interface SenderCopy {
  badge: string;
  heading: string;
  preheader: string;
  intro: string;
  steps: { title: string; desc: string }[];
  ctaLabel: string;
  ctaHref: string;
}

const TYPE_META: Record<
  SubmissionType,
  { label: string; adminTitle: string; badgeBg: string; badgeText: string }
> = {
  contact: {
    label: "Contact Enquiry",
    adminTitle: "New Contact Page Enquiry",
    badgeBg: "#FFF0E0",
    badgeText: "#B45309",
  },
  home_lead: {
    label: "Project Lead",
    adminTitle: "New Homepage Project Lead",
    badgeBg: "#FFF0E0",
    badgeText: "#B45309",
  },
  quick_plan: {
    label: "Free Growth Plan",
    adminTitle: "New Free Growth Plan Request",
    badgeBg: "#ECFDF5",
    badgeText: "#047857",
  },
  booking: {
    label: "Call Booking",
    adminTitle: "New Discovery Call Booking",
    badgeBg: "#EFF6FF",
    badgeText: "#1D4ED8",
  },
  career: {
    label: "Career Application",
    adminTitle: "New Career Application",
    badgeBg: "#F5F3FF",
    badgeText: "#6D28D9",
  },
  newsletter: {
    label: "Newsletter Signup",
    adminTitle: "New Newsletter Subscriber",
    badgeBg: "#FEF3C7",
    badgeText: "#92400E",
  },
  chat_lead: {
    label: "Nova Chat Lead",
    adminTitle: "New Message via Nova Chat",
    badgeBg: "#F3F4F6",
    badgeText: "#374151",
  },
};

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function readStr(data: Record<string, unknown>, key: string): string {
  const val = data[key];
  return typeof val === "string" ? val.trim() : "";
}

function readBool(data: Record<string, unknown>, key: string): boolean {
  return data[key] === true;
}

function sanitizeHttpUrl(raw: string): string | undefined {
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
    return undefined;
  } catch {
    return undefined;
  }
}

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-CA", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "America/Vancouver",
    }).format(new Date(iso)) + " PT";
  } catch {
    return iso;
  }
}

export function extractSubmitterName(submission: SubmissionRecord): string {
  const d = submission.data;
  return readStr(d, "name") || readStr(d, "fullName") || "";
}

export function extractSubmitterEmail(submission: SubmissionRecord): string {
  const d = submission.data;
  const direct = readStr(d, "email");
  if (direct) return direct;

  if (submission.type === "chat_lead") {
    const msg = readStr(d, "message");
    const match = msg.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    if (match) return match[0];
  }
  return "";
}

function buildDetailRows(submission: SubmissionRecord): DetailRow[] {
  const d = submission.data;
  const rows: DetailRow[] = [];

  const pushIf = (label: string, value: string, href?: string) => {
    if (value) rows.push({ label, value, href });
  };

  const name = extractSubmitterName(submission);
  const email = extractSubmitterEmail(submission);
  const phone = readStr(d, "phone");
  const website = readStr(d, "website");
  const portfolioUrl = readStr(d, "portfolioUrl");

  pushIf("Name", name);
  pushIf("Business Name", readStr(d, "businessName"));
  pushIf("Email", email, email ? `mailto:${email}` : undefined);
  pushIf("Phone", phone, phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : undefined);
  pushIf("Website", website, sanitizeHttpUrl(website));
  pushIf("Service", readStr(d, "service"));
  pushIf("Focus / Detail", readStr(d, "detail"));
  pushIf("Plan Context", readStr(d, "contextTitle"));
  pushIf("Selected Goal", readStr(d, "selectedOption"));
  pushIf("Preferred Contact", readStr(d, "preferredMethod"));
  pushIf("Call Type", readStr(d, "callType"));
  pushIf("Preferred Date", readStr(d, "preferredDate"));
  pushIf("Preferred Time", readStr(d, "preferredTime"));
  pushIf("Role Applied For", readStr(d, "role"));
  pushIf("Portfolio / LinkedIn", portfolioUrl, sanitizeHttpUrl(portfolioUrl));
  pushIf("Project Notes", readStr(d, "notes"));
  pushIf("Cover Note", readStr(d, "coverNote"));
  pushIf("Chat Message", readStr(d, "message"));

  if (submission.type === "career" && d.resume && typeof d.resume === "object") {
    const resume = d.resume as { fileName?: string; size?: number };
    if (resume.fileName) {
      const kb = resume.size ? ` (${Math.max(1, Math.round(resume.size / 1024))} KB)` : "";
      rows.push({ label: "Resume", value: `${resume.fileName}${kb}` });
    }
  }

  if ("marketingConsent" in d) {
    rows.push({
      label: "Marketing Opt-In",
      value: readBool(d, "marketingConsent") ? "Yes, subscribed to updates" : "No",
    });
  }

  return rows;
}

function renderDetailTable(rows: DetailRow[]): string {
  if (rows.length === 0) return "";
  const items = rows
    .map((row, idx) => {
      const borderTop = idx === 0 ? "none" : "1px solid #EFE4D6";
      const safeValue = escapeHtml(row.value).replace(/\n/g, "<br />");
      const valueHtml = row.href
        ? `<a href="${escapeHtml(row.href)}" style="color:#D96B00;font-weight:600;text-decoration:underline;word-break:break-word;">${safeValue}</a>`
        : `<span style="color:#15120F;font-weight:500;word-break:break-word;">${safeValue}</span>`;

      return `
        <tr>
          <td style="padding:12px 16px;border-top:${borderTop};width:36%;vertical-align:top;font-family:'Inter',Arial,sans-serif;font-size:13px;font-weight:700;color:#5E544A;text-transform:uppercase;letter-spacing:0.04em;">
            ${escapeHtml(row.label)}
          </td>
          <td style="padding:12px 16px;border-top:${borderTop};width:64%;vertical-align:top;font-family:'Inter',Arial,sans-serif;font-size:14px;line-height:1.5;color:#15120F;">
            ${valueHtml}
          </td>
        </tr>
      `;
    })
    .join("");

  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FFFFFF;border:1px solid #E2CDB6;border-radius:16px;overflow:hidden;border-collapse:separate;">
      ${items}
    </table>
  `;
}

function renderEmailShell({
  preheader,
  badgeText,
  badgeBg,
  badgeColor,
  headline,
  subheadline,
  bodyHtml,
}: {
  preheader: string;
  badgeText: string;
  badgeBg: string;
  badgeColor: string;
  headline: string;
  subheadline: string;
  bodyHtml: string;
}): string {
  const { address, phoneDisplay, phoneHref, hours, domain, externalLinks, email } = SITE_CONFIG;
  const fullAddress = `${address.street}, ${address.city}, ${address.region} ${address.postalCode}`;

  return `<!DOCTYPE html>
<html lang="en-CA">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="light" />
  <title>${escapeHtml(headline)}</title>
  <style>
    @media only screen and (max-width: 620px) {
      .xyz-container { width: 100% !important; }
      .xyz-pad { padding: 24px 18px !important; }
      .xyz-header-pad { padding: 22px 18px !important; }
      .xyz-h1 { font-size: 24px !important; line-height: 1.25 !important; }
      .xyz-stack { display: block !important; width: 100% !important; padding-bottom: 10px !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#F4ECE2;font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#15120F;-webkit-font-smoothing:antialiased;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
    ${escapeHtml(preheader)}
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F4ECE2;padding:28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" class="xyz-container" width="620" cellpadding="0" cellspacing="0" border="0" style="width:620px;max-width:620px;background-color:#FBF4EC;border-radius:24px;overflow:hidden;border:1px solid #E2CDB6;box-shadow:0 12px 36px rgba(21,18,15,0.08);">
          <!-- Top Brand Header -->
          <tr>
            <td class="xyz-header-pad" style="background-color:#15120F;padding:26px 32px;border-bottom:3px solid #F17C04;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="left" valign="middle">
                    <a href="${escapeHtml(domain)}" style="text-decoration:none;font-family:'Sora','Inter',Arial,sans-serif;font-size:24px;font-weight:800;letter-spacing:-0.02em;color:#FDF9F4;">
                      xyz<span style="color:#F17C04;">studio</span>
                    </a>
                  </td>
                  <td align="right" valign="middle">
                    <span style="display:inline-block;padding:6px 12px;border-radius:999px;background-color:${badgeBg};color:${badgeColor};font-size:12px;font-weight:700;letter-spacing:0.03em;text-transform:uppercase;">
                      ${escapeHtml(badgeText)}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Hero Intro Banner -->
          <tr>
            <td class="xyz-pad" style="padding:32px 32px 20px;background-color:#FBF4EC;">
              <h1 class="xyz-h1" style="margin:0 0 10px;font-family:'Sora','Inter',Arial,sans-serif;font-size:28px;line-height:1.22;font-weight:800;color:#15120F;letter-spacing:-0.02em;">
                ${escapeHtml(headline)}
              </h1>
              <p style="margin:0;font-size:16px;line-height:1.6;color:#4A4038;">
                ${escapeHtml(subheadline)}
              </p>
            </td>
          </tr>

          <!-- Main Body -->
          <tr>
            <td class="xyz-pad" style="padding:4px 32px 32px;background-color:#FBF4EC;">
              ${bodyHtml}
            </td>
          </tr>

          <!-- Dark Brand Footer -->
          <tr>
            <td class="xyz-pad" style="background-color:#15120F;padding:28px 32px;color:#D9D0C6;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="padding-bottom:14px;">
                    <span style="font-family:'Sora','Inter',Arial,sans-serif;font-size:18px;font-weight:800;color:#FDF9F4;">
                      xyz<span style="color:#F17C04;">studio</span>
                    </span>
                    <span style="font-size:13px;color:#A89B8E;"> &middot; Web, SEO, Social &amp; Performance Marketing</span>
                  </td>
                </tr>
                <tr>
                  <td style="font-size:13px;line-height:1.65;color:#A89B8E;padding-bottom:16px;">
                    ${escapeHtml(fullAddress)}<br />
                    ${escapeHtml(hours)} &middot;
                    <a href="${escapeHtml(phoneHref)}" style="color:#FDF9F4;text-decoration:none;font-weight:600;">${escapeHtml(phoneDisplay)}</a> &middot;
                    <a href="mailto:${escapeHtml(email)}" style="color:#F17C04;text-decoration:none;font-weight:600;">${escapeHtml(email)}</a>
                  </td>
                </tr>
                <tr>
                  <td style="border-top:1px solid #2C2520;padding-top:14px;font-size:12px;color:#A89B8E;">
                    <a href="${escapeHtml(domain)}" style="color:#FDF9F4;text-decoration:none;font-weight:600;">Website</a>
                    &nbsp;&nbsp;&bull;&nbsp;&nbsp;
                    <a href="${escapeHtml(externalLinks.linkedin)}" style="color:#FDF9F4;text-decoration:none;font-weight:600;">LinkedIn</a>
                    &nbsp;&nbsp;&bull;&nbsp;&nbsp;
                    <a href="${escapeHtml(externalLinks.instagram)}" style="color:#FDF9F4;text-decoration:none;font-weight:600;">Instagram</a>
                    &nbsp;&nbsp;&bull;&nbsp;&nbsp;
                    <a href="${escapeHtml(`${domain}/book`)}" style="color:#F17C04;text-decoration:none;font-weight:700;">Book a Call &rarr;</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function getSenderCopy(submission: SubmissionRecord): SenderCopy {
  const firstName = extractSubmitterName(submission).split(/\s+/)[0];
  const greetingName = firstName ? `, ${firstName}` : "";
  const d = submission.data;
  const domain = SITE_CONFIG.domain;

  switch (submission.type) {
    case "booking": {
      const callType = readStr(d, "callType") || "Discovery Call";
      const date = readStr(d, "preferredDate");
      const time = readStr(d, "preferredTime");
      return {
        badge: "Call Confirmed",
        heading: `Your ${callType.toLowerCase()} is requested${greetingName}!`,
        preheader: `We received your ${callType} request for ${date} at ${time}.`,
        intro: `Thanks for booking time with XYZ Studio. We have reserved your preferred slot (${date} at ${time}) and will send a calendar invite to your inbox shortly.`,
        steps: [
          {
            title: "Calendar invite on the way",
            desc: "Watch your inbox for a Google Meet / calendar invitation with a direct join link.",
          },
          {
            title: "Pre-call review",
            desc: "If you shared your website, our strategist will audit your site and search presence beforehand.",
          },
          {
            title: "Clear action plan",
            desc: "You will leave the call with practical recommendations and a transparent written quote if you want to move forward.",
          },
        ],
        ctaLabel: "Explore our recent work",
        ctaHref: `${domain}/work`,
      };
    }

    case "quick_plan": {
      const selected = readStr(d, "selectedOption");
      const context = readStr(d, "contextTitle");
      const focusNote = selected
        ? ` tailored around "${selected}"${context ? ` (${context})` : ""}`
        : "";
      return {
        badge: "Growth Plan",
        heading: `Thank you${greetingName} — your custom plan is on the way!`,
        preheader: "We received your growth plan request and will reply within one business day.",
        intro: `We have received your request for a free custom growth plan${focusNote}. Our Vancouver team is reviewing your goals and will send a personalized roadmap within 1 business day.`,
        steps: [
          {
            title: "Tailored audit & benchmarks",
            desc: "We review your current online presence, local visibility, and conversion opportunities.",
          },
          {
            title: "Actionable roadmap in your inbox",
            desc: "Within 1 business day you will receive concrete next steps — no fluff or generic templates.",
          },
          {
            title: "Optional 15-minute walkthrough",
            desc: "Want to discuss the plan live? You can book a quick call anytime using the button below.",
          },
        ],
        ctaLabel: "Book a 15-min walkthrough",
        ctaHref: `${domain}/book`,
      };
    }

    case "career": {
      const role = readStr(d, "role") || "General application";
      return {
        badge: "Application Received",
        heading: `Thanks for applying${greetingName}!`,
        preheader: `We received your application for ${role} at XYZ Studio.`,
        intro: `Thank you for your interest in joining XYZ Studio as ${role}. Our hiring team has received your details and will carefully review your background.`,
        steps: [
          {
            title: "Application review",
            desc: "Our leads review every application and portfolio personally — no automated black-hole rejections.",
          },
          {
            title: "Intro conversation",
            desc: "If your experience matches what we need right now, we will reach out to schedule a friendly 20-minute chat.",
          },
          {
            title: "Stay connected",
            desc: "Feel free to explore our studio projects and culture while our team reviews your submission.",
          },
        ],
        ctaLabel: "See our studio work",
        ctaHref: `${domain}/work`,
      };
    }

    case "newsletter":
      return {
        badge: "Subscribed",
        heading: `Welcome to XYZ Studio's newsletter!`,
        preheader: "You are subscribed to practical web, SEO, AI search, and paid growth insights.",
        intro: `Thank you for subscribing! Once a month, we share practical playbooks on websites, local SEO, AEO/GEO (AI search), social content, and high-ROI advertising — zero spam.`,
        steps: [
          {
            title: "Monthly tactical playbooks",
            desc: "Real lessons from Canadian campaigns, conversion experiments, and search updates.",
          },
          {
            title: "Priority audit invites",
            desc: "Subscribers get early access to free website, SEO, and ad-account teardown slots.",
          },
          {
            title: "Full control anytime",
            desc: "You can unsubscribe or update your preferences with one click at any time.",
          },
        ],
        ctaLabel: "Read our latest articles",
        ctaHref: `${domain}/blog`,
      };

    case "chat_lead":
      return {
        badge: "Nova Follow-Up",
        heading: `Thanks for chatting with us${greetingName}!`,
        preheader: "We received your message from Nova and will follow up shortly.",
        intro: `We received the message you left with Nova on our website. A real strategist from our Vancouver team will follow up with you personally.`,
        steps: [
          {
            title: "Human review",
            desc: "A team member is reviewing your note so you get a helpful, specific answer.",
          },
          {
            title: "Fast response",
            desc: "Expect a personal reply within 1 business day (Mon–Fri, 9 am–6 pm Pacific).",
          },
        ],
        ctaLabel: "Book a direct call",
        ctaHref: `${domain}/book`,
      };

    case "home_lead":
    case "contact":
    default: {
      const preferred = readStr(d, "preferredMethod") || "Email";
      const service = readStr(d, "service");
      const serviceText = service ? ` regarding ${service}` : "";
      return {
        badge: "Enquiry Received",
        heading: `Thank you for reaching out${greetingName}!`,
        preheader: "We received your enquiry and will reply within one business day.",
        intro: `We've received your enquiry${serviceText} and appreciate you contacting XYZ Studio. A strategist from our Vancouver team will reach out via ${preferred} within 1 business day.`,
        steps: [
          {
            title: "We review your project details",
            desc: "Your goals, website, and notes go directly to our senior team — not a call center.",
          },
          {
            title: "Personal reply within 1 business day",
            desc: `We'll connect via ${preferred} with initial ideas, timeline clarity, and relevant examples.`,
          },
          {
            title: "Transparent fixed quote",
            desc: "Every project starts with clear deliverables and upfront pricing before you commit.",
          },
        ],
        ctaLabel: "Book a call right now",
        ctaHref: `${domain}/book`,
      };
    }
  }
}

export function buildSenderThankYouEmail(submission: SubmissionRecord): EmailContent {
  const copy = getSenderCopy(submission);
  const rows = buildDetailRows(submission).filter(
    (r) => r.label !== "Marketing Opt-In"
  );
  const formattedTime = formatDate(submission.createdAt);

  const stepsHtml = copy.steps
    .map(
      (step, idx) => `
      <tr>
        <td style="padding:${idx === 0 ? "0" : "12px"} 0 0;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td width="32" valign="top" style="padding-top:2px;">
                <span style="display:inline-block;width:24px;height:24px;line-height:24px;text-align:center;border-radius:12px;background-color:#F17C04;color:#15120F;font-weight:800;font-size:12px;">
                  ${idx + 1}
                </span>
              </td>
              <td valign="top">
                <div style="font-weight:700;font-size:14px;color:#15120F;margin-bottom:2px;">
                  ${escapeHtml(step.title)}
                </div>
                <div style="font-size:13px;line-height:1.5;color:#5E544A;">
                  ${escapeHtml(step.desc)}
                </div>
              </td>
            </tr>
          </table>
        </td>
      </tr>`
    )
    .join("");

  const summaryBlock =
    rows.length > 0
      ? `
      <div style="margin:24px 0 0;">
        <div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:#5E544A;margin-bottom:10px;">
          Your Submission Summary
        </div>
        ${renderDetailTable(rows)}
      </div>`
      : "";

  const bodyHtml = `
    <!-- Reference & Timestamp Pill Strip -->
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:22px;background:#FFFFFF;border:1px solid #E2CDB6;border-radius:14px;">
      <tr>
        <td style="padding:14px 16px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td class="xyz-stack" style="font-size:12px;color:#5E544A;">
                <strong style="color:#15120F;">Reference ID:</strong>
                <span style="font-family:monospace;background:#FBF4EC;padding:2px 6px;border-radius:6px;border:1px solid #E2CDB6;color:#15120F;">${escapeHtml(submission.id)}</span>
              </td>
              <td class="xyz-stack" align="right" style="font-size:12px;color:#5E544A;">
                <strong style="color:#15120F;">Submitted:</strong> ${escapeHtml(formattedTime)}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>

    <!-- What Happens Next Card -->
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FFFFFF;border:1px solid #E2CDB6;border-radius:16px;padding:20px;">
      <tr>
        <td style="padding:20px;">
          <div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:#D96B00;margin-bottom:12px;">
            What Happens Next
          </div>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
            ${stepsHtml}
          </table>
        </td>
      </tr>
    </table>

    ${summaryBlock}

    <!-- CTA Button -->
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:26px;">
      <tr>
        <td align="center">
          <a href="${escapeHtml(copy.ctaHref)}" style="display:inline-block;background-color:#15120F;color:#FDF9F4;font-family:'Poppins','Inter',Arial,sans-serif;font-size:15px;font-weight:700;text-decoration:none;padding:14px 28px;border-radius:999px;border:2px solid #15120F;">
            ${escapeHtml(copy.ctaLabel)} &rarr;
          </a>
        </td>
      </tr>
      <tr>
        <td align="center" style="padding-top:12px;font-size:13px;color:#5E544A;">
          Need immediate help? Call us at
          <a href="${escapeHtml(SITE_CONFIG.phoneHref)}" style="color:#15120F;font-weight:700;text-decoration:underline;">${escapeHtml(SITE_CONFIG.phoneDisplay)}</a>
          or simply reply to this email.
        </td>
      </tr>
    </table>
  `;

  const html = renderEmailShell({
    preheader: copy.preheader,
    badgeText: copy.badge,
    badgeBg: "#F17C04",
    badgeColor: "#15120F",
    headline: copy.heading,
    subheadline: copy.intro,
    bodyHtml,
  });

  const textLines = [
    copy.heading,
    "",
    copy.intro,
    "",
    `Reference ID: ${submission.id}`,
    `Submitted: ${formattedTime}`,
    "",
    "What Happens Next:",
    ...copy.steps.map((s, i) => `${i + 1}. ${s.title} — ${s.desc}`),
    "",
    ...(rows.length > 0
      ? ["Your Submission Summary:", ...rows.map((r) => `- ${r.label}: ${r.value}`), ""]
      : []),
    `${copy.ctaLabel}: ${copy.ctaHref}`,
    `Phone: ${SITE_CONFIG.phoneDisplay} | Website: ${SITE_CONFIG.domain}`,
  ];

  return {
    subject: `${copy.heading} [Ref: ${submission.id}]`,
    html,
    text: textLines.join("\n"),
  };
}

export function buildReceiverNotificationEmail(
  submission: SubmissionRecord
): EmailContent {
  const meta = TYPE_META[submission.type];
  const submitterName = extractSubmitterName(submission);
  const submitterEmail = extractSubmitterEmail(submission);
  const rows = buildDetailRows(submission);
  const formattedTime = formatDate(submission.createdAt);
  const sourceUrl = `${SITE_CONFIG.domain}${submission.sourcePath.startsWith("/") ? submission.sourcePath : `/${submission.sourcePath}`}`;

  const whoLabel = submitterName || submitterEmail || "Website Visitor";
  const subject = `[XYZ Studio · ${meta.label}] ${whoLabel} (${submission.id})`;

  const quickActions = submitterEmail
    ? `
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:24px;">
        <tr>
          <td align="center">
            <a href="mailto:${escapeHtml(submitterEmail)}?subject=${encodeURIComponent(`Re: Your ${meta.label} with XYZ Studio (${submission.id})`)}" style="display:inline-block;background-color:#F17C04;color:#15120F;font-family:'Poppins','Inter',Arial,sans-serif;font-size:15px;font-weight:700;text-decoration:none;padding:14px 26px;border-radius:999px;margin:4px;">
              Reply to ${escapeHtml(submitterName || submitterEmail)} &rarr;
            </a>
            <a href="${escapeHtml(sourceUrl)}" style="display:inline-block;background-color:#15120F;color:#FDF9F4;font-family:'Poppins','Inter',Arial,sans-serif;font-size:14px;font-weight:700;text-decoration:none;padding:14px 22px;border-radius:999px;margin:4px;">
              View Source Page
            </a>
          </td>
        </tr>
      </table>`
    : `
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:24px;">
        <tr>
          <td align="center">
            <a href="${escapeHtml(sourceUrl)}" style="display:inline-block;background-color:#15120F;color:#FDF9F4;font-family:'Poppins','Inter',Arial,sans-serif;font-size:14px;font-weight:700;text-decoration:none;padding:14px 22px;border-radius:999px;">
              View Source Page (${escapeHtml(submission.sourcePath)})
            </a>
          </td>
        </tr>
      </table>`;

  const bodyHtml = `
    <!-- Metadata Strip -->
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:20px;background:#211C18;border-radius:14px;color:#FDF9F4;">
      <tr>
        <td style="padding:16px 18px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td class="xyz-stack" style="font-size:12px;color:#D9D0C6;line-height:1.6;">
                <strong style="color:#F17C04;">ID:</strong> <span style="font-family:monospace;">${escapeHtml(submission.id)}</span><br />
                <strong style="color:#F17C04;">Source:</strong> ${escapeHtml(submission.sourcePath)}
              </td>
              <td class="xyz-stack" align="right" valign="top" style="font-size:12px;color:#D9D0C6;line-height:1.6;">
                <strong style="color:#F17C04;">Received:</strong><br />
                ${escapeHtml(formattedTime)}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>

    <!-- Full Submission Payload -->
    <div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:#5E544A;margin-bottom:10px;">
      Submitted Details
    </div>
    ${renderDetailTable(rows)}

    ${quickActions}
  `;

  const html = renderEmailShell({
    preheader: `${meta.adminTitle} from ${whoLabel} on ${submission.sourcePath}`,
    badgeText: meta.label,
    badgeBg: meta.badgeBg,
    badgeColor: meta.badgeText,
    headline: meta.adminTitle,
    subheadline: `Submitted by ${whoLabel} from ${submission.sourcePath}.`,
    bodyHtml,
  });

  const textLines = [
    meta.adminTitle,
    `Type: ${meta.label}`,
    `Reference ID: ${submission.id}`,
    `Source Page: ${submission.sourcePath}`,
    `Received: ${formattedTime}`,
    "",
    "Submitted Details:",
    ...rows.map((r) => `- ${r.label}: ${r.value}`),
  ];

  return {
    subject,
    html,
    text: textLines.join("\n"),
  };
}
