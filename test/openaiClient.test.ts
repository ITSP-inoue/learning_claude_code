import { afterEach, describe, expect, it, vi } from "vitest";

const createMock = vi.fn();

vi.mock("openai", () => {
  return {
    default: vi.fn().mockImplementation(() => ({
      chat: { completions: { create: createMock } },
    })),
  };
});

const { generateSummary, SUMMARY_MODEL } = await import("../src/openaiClient.js");
const { ApiRequestError } = await import("../src/errors.js");

describe("generateSummary", () => {
  afterEach(() => {
    createMock.mockReset();
  });

  it("モデル名とプロンプトを指定してAPIを呼び出し、要約結果を返す", async () => {
    createMock.mockResolvedValue({
      choices: [{ message: { content: "# 議事録要約" } }],
    });

    const result = await generateSummary("議事録本文");

    expect(result).toBe("# 議事録要約");
    expect(createMock).toHaveBeenCalledWith(
      expect.objectContaining({
        model: SUMMARY_MODEL,
        messages: [
          expect.objectContaining({ role: "system" }),
          { role: "user", content: "議事録本文" },
        ],
      }),
    );
  });

  it("API呼び出しが失敗した場合、ApiRequestErrorを投げる", async () => {
    createMock.mockRejectedValue(new Error("network error"));

    await expect(generateSummary("議事録本文")).rejects.toThrow(ApiRequestError);
  });

  it("APIレスポンスに要約内容が含まれない場合、ApiRequestErrorを投げる", async () => {
    createMock.mockResolvedValue({ choices: [{ message: { content: "" } }] });

    await expect(generateSummary("議事録本文")).rejects.toThrow(ApiRequestError);
  });
});
