import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
export { validateEmail, validateOptionalUrl } from "@/lib/form-validation";

export type SubmissionType =
  | "contact"
  | "home_lead"
  | "quick_plan"
  | "career"
  | "newsletter"
  | "booking"
  | "chat_lead";

export interface SubmissionRecord {
  id: string;
  type: SubmissionType;
  createdAt: string;
  sourcePath: string;
  data: Record<string, unknown>;
}

const DATA_DIR = path.join(process.cwd(), "data", "submissions");
const LOG_FILE = path.join(DATA_DIR, "submissions.json");

export async function readAllSubmissions(): Promise<SubmissionRecord[]> {
  try {
    const raw = await readFile(LOG_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveSubmission(
  record: Omit<SubmissionRecord, "id" | "createdAt">
): Promise<SubmissionRecord> {
  await mkdir(DATA_DIR, { recursive: true });
  const existing = await readAllSubmissions();
  const entry: SubmissionRecord = {
    id: `sub_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    ...record,
  };
  existing.unshift(entry);
  await writeFile(LOG_FILE, JSON.stringify(existing, null, 2), "utf8");
  return entry;
}
