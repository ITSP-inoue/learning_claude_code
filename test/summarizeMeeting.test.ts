import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const readMeetingFileMock = vi.fn();
const writeSummaryFileMock = vi.fn();
const generateSummaryMock = vi.fn();

vi.mock("../src/fileIO.js", () => ({
  MEETING_FILE_NAME: "meeting.md",
  readMeetingFile: readMeetingFileMock,
  writeSummaryFile: writeSummaryFileMock,
}));

vi.mock("../src/openaiClient.js", () => ({
  generateSummary: generateSummaryMock,
}));

const { ensureApiKey, summarizeMeeting } = await import("../src/summarizeMeeting.js");
const { EmptyFileError, MissingApiKeyError } = await import("../src/errors.js");

describe("summarizeMeeting", () => {
  const originalApiKey = process.env["OPENAI_API_KEY"];

  beforeEach(() => {
    process.env["OPENAI_API_KEY"] = "dummy-key";
    readMeetingFileMock.mockReset();
    writeSummaryFileMock.mockReset();
    generateSummaryMock.mockReset();
  });

  afterEach(() => {
    if (originalApiKey === undefined) {
      delete process.env["OPENAI_API_KEY"];
    } else {
      process.env["OPENAI_API_KEY"] = originalApiKey;
    }
  });

  it("正常系: 読み込み→要約生成→書き込みの順で呼び出し、出力パスを返す", async () => {
    readMeetingFileMock.mockResolvedValue("議事録本文");
    generateSummaryMock.mockResolvedValue("要約結果");
    writeSummaryFileMock.mockResolvedValue("/tmp/summary.md");

    const result = await summarizeMeeting("/tmp");

    expect(result).toEqual({ outputPath: "/tmp/summary.md" });
    expect(readMeetingFileMock).toHaveBeenCalledWith("/tmp");
    expect(generateSummaryMock).toHaveBeenCalledWith("議事録本文");
    expect(writeSummaryFileMock).toHaveBeenCalledWith("/tmp", "要約結果");

    const readOrder = readMeetingFileMock.mock.invocationCallOrder[0] ?? 0;
    const generateOrder = generateSummaryMock.mock.invocationCallOrder[0] ?? 0;
    const writeOrder = writeSummaryFileMock.mock.invocationCallOrder[0] ?? 0;
    expect(readOrder).toBeLessThan(generateOrder);
    expect(generateOrder).toBeLessThan(writeOrder);
  });

  it("OPENAI_API_KEY未設定の場合、MissingApiKeyErrorを投げファイル読み込みを行わない", async () => {
    delete process.env["OPENAI_API_KEY"];

    await expect(summarizeMeeting("/tmp")).rejects.toThrow(MissingApiKeyError);
    expect(readMeetingFileMock).not.toHaveBeenCalled();
  });

  it("meeting.mdが空（空白のみ含む）の場合、EmptyFileErrorを投げ要約生成を行わない", async () => {
    readMeetingFileMock.mockResolvedValue("   \n");

    await expect(summarizeMeeting("/tmp")).rejects.toThrow(EmptyFileError);
    expect(generateSummaryMock).not.toHaveBeenCalled();
  });

  it("要約生成が失敗した場合、そのエラーをそのまま伝播しファイル書き込みを行わない", async () => {
    readMeetingFileMock.mockResolvedValue("議事録本文");
    const apiError = new Error("api failed");
    generateSummaryMock.mockRejectedValue(apiError);

    await expect(summarizeMeeting("/tmp")).rejects.toThrow(apiError);
    expect(writeSummaryFileMock).not.toHaveBeenCalled();
  });

  it("ensureApiKey: OPENAI_API_KEYが設定されていれば例外を投げない", () => {
    expect(() => ensureApiKey()).not.toThrow();
  });

  it("ensureApiKey: OPENAI_API_KEYが未設定であればMissingApiKeyErrorを投げる", () => {
    delete process.env["OPENAI_API_KEY"];

    expect(() => ensureApiKey()).toThrow(MissingApiKeyError);
  });
});
