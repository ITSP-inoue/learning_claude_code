import OpenAI from "openai";
import { ApiRequestError } from "./errors.js";
import { buildSummaryPrompt } from "./promptTemplate.js";

export const SUMMARY_MODEL = "gpt-4o-mini";

export async function generateSummary(meetingText: string): Promise<string> {
  const client = new OpenAI();
  const prompt = buildSummaryPrompt(meetingText);

  const response = await client.chat.completions
    .create({
      model: SUMMARY_MODEL,
      messages: [
        { role: "system", content: prompt.system },
        { role: "user", content: prompt.user },
      ],
    })
    .catch((error: unknown) => {
      throw new ApiRequestError(error instanceof Error ? error.message : String(error));
    });

  const summary = response.choices[0]?.message?.content;
  if (!summary) {
    throw new ApiRequestError("APIから要約結果を取得できませんでした");
  }
  return summary;
}
