import { EmptyFileError, MissingApiKeyError } from "./errors.js";
import { MEETING_FILE_NAME, readMeetingFile, writeSummaryFile } from "./fileIO.js";
import { generateSummary } from "./openaiClient.js";

export interface SummarizeMeetingResult {
  outputPath: string;
}

export function ensureApiKey(): void {
  if (!process.env["OPENAI_API_KEY"]) {
    throw new MissingApiKeyError();
  }
}

export async function summarizeMeeting(cwd: string): Promise<SummarizeMeetingResult> {
  ensureApiKey();

  const meetingText = await readMeetingFile(cwd);
  if (meetingText.trim().length === 0) {
    throw new EmptyFileError(MEETING_FILE_NAME);
  }

  console.log("要約を生成中...");

  const summary = await generateSummary(meetingText);
  const outputPath = await writeSummaryFile(cwd, summary);

  return { outputPath };
}
