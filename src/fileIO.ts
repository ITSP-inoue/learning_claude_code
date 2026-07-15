import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { FileNotFoundError } from "./errors.js";

export const MEETING_FILE_NAME = "meeting.md";
export const SUMMARY_FILE_NAME = "summary.md";

export async function readMeetingFile(cwd: string): Promise<string> {
  const filePath = path.join(cwd, MEETING_FILE_NAME);
  try {
    return await readFile(filePath, "utf-8");
  } catch (error) {
    if (isEnoentError(error)) {
      throw new FileNotFoundError(MEETING_FILE_NAME);
    }
    throw error;
  }
}

export async function writeSummaryFile(cwd: string, content: string): Promise<string> {
  const filePath = path.join(cwd, SUMMARY_FILE_NAME);
  await writeFile(filePath, content, "utf-8");
  return filePath;
}

function isEnoentError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: unknown }).code === "ENOENT"
  );
}
