import { afterEach, describe, expect, it } from "vitest";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import {
  MEETING_FILE_NAME,
  SUMMARY_FILE_NAME,
  readMeetingFile,
  writeSummaryFile,
} from "../src/fileIO.js";
import { FileNotFoundError } from "../src/errors.js";

describe("fileIO", () => {
  let tmpDir: string | undefined;

  afterEach(async () => {
    if (tmpDir) {
      await rm(tmpDir, { recursive: true, force: true });
      tmpDir = undefined;
    }
  });

  it("meeting.mdの内容を読み込める", async () => {
    tmpDir = await mkdtemp(path.join(tmpdir(), "minutes-summarizer-"));
    await writeFile(path.join(tmpDir, MEETING_FILE_NAME), "議事録本文", "utf-8");

    const content = await readMeetingFile(tmpDir);

    expect(content).toBe("議事録本文");
  });

  it("meeting.mdが存在しない場合、FileNotFoundErrorを投げる", async () => {
    tmpDir = await mkdtemp(path.join(tmpdir(), "minutes-summarizer-"));

    await expect(readMeetingFile(tmpDir)).rejects.toThrow(FileNotFoundError);
  });

  it("summary.mdを新規作成し、書き込み先パスを返す", async () => {
    tmpDir = await mkdtemp(path.join(tmpdir(), "minutes-summarizer-"));

    const outputPath = await writeSummaryFile(tmpDir, "要約結果");

    expect(outputPath).toBe(path.join(tmpDir, SUMMARY_FILE_NAME));
    expect(await readFile(outputPath, "utf-8")).toBe("要約結果");
  });

  it("既存のsummary.mdを上書きする", async () => {
    tmpDir = await mkdtemp(path.join(tmpdir(), "minutes-summarizer-"));
    const outputPath = path.join(tmpDir, SUMMARY_FILE_NAME);
    await writeFile(outputPath, "古い要約", "utf-8");

    await writeSummaryFile(tmpDir, "新しい要約");

    expect(await readFile(outputPath, "utf-8")).toBe("新しい要約");
  });
});
