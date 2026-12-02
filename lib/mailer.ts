import path from "node:path";
import nodemailer, {
  type SendMailOptions,
  type SentMessageInfo,
  type Transporter,
} from "nodemailer";
import {
  buildReceiverNotificationEmail,
  buildSenderThankYouEmail,
  extractSubmitterEmail,
  extractSubmitterName,
} from "@/lib/email-templates";
import { validateEmail, type SubmissionRecord } from "@/lib/submissions";

export interface MailerConfig {
  userEmail: string;
  userPass: string;
  receiverEmails: string[];
}

export interface SubmissionEmailResult {
  configured: boolean;
  receiverSent: boolean;
  senderSent: boolean;
  receiverMessageId?: string;
  senderMessageId?: string;
  receiverError?: string;
  senderError?: string;
  skippedSenderReason?: string;
}

const globalForMailer = globalThis as typeof globalThis & {
  __xyzMailerTransporter?: Transporter;
  __xyzMailerKey?: string;
};

function parseReceiverEmails(raw: string, fallback: string): string[] {
  const seen = new Set<string>();
  const valid: string[] = [];

  for (const part of raw.split(/[,;]/)) {
    const email = part.trim();
    const key = email.toLowerCase();
    if (email && validateEmail(email) && !seen.has(key)) {
      seen.add(key);
      valid.push(email);
    }
  }

  return valid.length > 0 ? valid : [fallback];
}

export function getMailerConfig(): MailerConfig | null {
  const userEmail = (process.env.NEXT_NODEMAILER_USER_EMAIL || "").trim();
  const rawPass = (process.env.NEXT_NODEMAILER_USER_PASS || "").trim();
  const userPass = rawPass.replace(/\s+/g, "");
  const rawReceivers = process.env.NEXT_NODEMAILER_RECEIVER_EMAIL || userEmail;

  if (!userEmail || !userPass || !validateEmail(userEmail)) {
    return null;
  }

  return {
    userEmail,
    userPass,
    receiverEmails: parseReceiverEmails(rawReceivers, userEmail),
  };
}

export function getTransporter(config: MailerConfig): Transporter {
  const cacheKey = `${config.userEmail}:${config.userPass.length}`;
  if (
    globalForMailer.__xyzMailerTransporter &&
    globalForMailer.__xyzMailerKey === cacheKey
  ) {
    return globalForMailer.__xyzMailerTransporter;
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: config.userEmail,
      pass: config.userPass,
    },
  });

  globalForMailer.__xyzMailerTransporter = transporter;
  globalForMailer.__xyzMailerKey = cacheKey;
  return transporter;
}

function resolveResumeAttachment(
  submission: SubmissionRecord
): SendMailOptions["attachments"] {
  if (submission.type !== "career") return undefined;
  const resume = submission.data.resume;
  if (!resume || typeof resume !== "object") return undefined;

  const { savedPath, fileName, mimeType } = resume as {
    savedPath?: string;
    fileName?: string;
    mimeType?: string;
  };
  if (!savedPath || !fileName) return undefined;

  const safeFile = path.basename(savedPath);
  const resumesRoot = path.resolve(
    /*turbopackIgnore: true*/ process.cwd(),
    "data",
    "submissions",
    "resumes"
  );
  const resolved = path.resolve(/*turbopackIgnore: true*/ resumesRoot, safeFile);
  if (!resolved.startsWith(resumesRoot + path.sep)) {
    return undefined;
  }

  return [
    {
      filename: fileName,
      path: resolved,
      contentType: mimeType || "application/octet-stream",
    },
  ];
}

export async function sendMail(options: SendMailOptions) {
  const config = getMailerConfig();
  if (!config) {
    throw new Error(
      "Nodemailer is not configured. Check NEXT_NODEMAILER_USER_EMAIL and NEXT_NODEMAILER_USER_PASS in .env."
    );
  }

  const transporter = getTransporter(config);
  return transporter.sendMail({
    from: options.from || `"XYZ Studio" <${config.userEmail}>`,
    ...options,
  });
}

export async function sendSubmissionEmails(
  submission: SubmissionRecord
): Promise<SubmissionEmailResult> {
  const config = getMailerConfig();
  if (!config) {
    return {
      configured: false,
      receiverSent: false,
      senderSent: false,
      receiverError:
        "Missing or invalid NEXT_NODEMAILER_USER_EMAIL / NEXT_NODEMAILER_USER_PASS.",
    };
  }

  const transporter = getTransporter(config);
  const fromAddress = `"XYZ Studio" <${config.userEmail}>`;
  const submitterEmail = extractSubmitterEmail(submission);
  const submitterName = extractSubmitterName(submission);
  const hasValidSenderEmail = Boolean(
    submitterEmail && validateEmail(submitterEmail)
  );

  const receiverContent = buildReceiverNotificationEmail(submission);
  const receiverMailOptions: SendMailOptions = {
    from: fromAddress,
    to: config.receiverEmails,
    subject: receiverContent.subject,
    html: receiverContent.html,
    text: receiverContent.text,
    replyTo: hasValidSenderEmail
      ? submitterName
        ? `"${submitterName.replace(/"/g, "")}" <${submitterEmail}>`
        : submitterEmail
      : undefined,
    attachments: resolveResumeAttachment(submission),
  };

  const tasks: Promise<SentMessageInfo>[] = [
    transporter.sendMail(receiverMailOptions),
  ];

  if (hasValidSenderEmail) {
    const senderContent = buildSenderThankYouEmail(submission);
    tasks.push(
      transporter.sendMail({
        from: fromAddress,
        to: submitterEmail,
        replyTo: config.receiverEmails[0],
        subject: senderContent.subject,
        html: senderContent.html,
        text: senderContent.text,
      })
    );
  }

  const results = await Promise.allSettled(tasks);
  const receiverRes = results[0];
  const senderRes = results[1];

  const output: SubmissionEmailResult = {
    configured: true,
    receiverSent: receiverRes.status === "fulfilled",
    senderSent: senderRes ? senderRes.status === "fulfilled" : false,
  };

  if (receiverRes.status === "fulfilled") {
    output.receiverMessageId = receiverRes.value.messageId;
  } else {
    output.receiverError =
      receiverRes.reason instanceof Error
        ? receiverRes.reason.message
        : String(receiverRes.reason);
    console.error("Failed to send receiver notification email:", receiverRes.reason);
  }

  if (senderRes) {
    if (senderRes.status === "fulfilled") {
      output.senderMessageId = senderRes.value.messageId;
    } else {
      output.senderError =
        senderRes.reason instanceof Error
          ? senderRes.reason.message
          : String(senderRes.reason);
      console.error("Failed to send sender thank-you email:", senderRes.reason);
    }
  } else {
    output.skippedSenderReason = "No email address provided in submission.";
  }

  return output;
}
