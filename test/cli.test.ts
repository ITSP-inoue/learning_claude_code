import { beforeAll, describe, expect, it } from "vitest";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const execFileAsync = promisify(execFile);
const projectRoot = fileURLToPath(new URL("..", import.meta.url));
const cliDistPath = path.join(projectRoot, "dist", "cli.js");

interface CliResult {
  exitCode: number;
  stdout: string;
  stderr: string;
}

interface ExecFileError {
  code?: number;
  stdout?: string;
  stderr?: string;
}

function isExecFileError(error: unknown): error is ExecFileError {
  return typeof error === "object" && error !== null;
}

async function runCli(cwd: string, env: NodeJS.ProcessEnv): Promise<CliResult> {
  try {
    const { stdout, stderr } = await execFileAsync(process.execPath, [cliDistPath], {
      cwd,
      env,
    });
    return { exitCode: 0, stdout, stderr };
  } catch (error) {
    if (isExecFileError(error)) {
      return {
        exitCode: error.code ?? 1,
        stdout: error.stdout ?? "",
        stderr: error.stderr ?? "",
      };
    }
    throw error;
  }
}

async function createTempDir(): Promise<string> {
  return mkdtemp(path.join(tmpdir(), "minutes-summarizer-"));
}

describe("cli（結合テスト）", () => {
  beforeAll(async () => {
    await execFileAsync("npm", ["run", "build"], { cwd: projectRoot });
  }, 120_000);

  it("OPENAI_API_KEY未設定の場合、終了コード1とエラーメッセージを標準エラー出力する", async () => {
    const cwd = await createTempDir();
    try {
      const env = { ...process.env };
      delete env["OPENAI_API_KEY"];

      const result = await runCli(cwd, env);

      expect(result.exitCode).toBe(1);
      expect(result.stderr).toContain("OPENAI_API_KEY");
    } finally {
      await rm(cwd, { recursive: true, force: true });
    }
  });

  it("meeting.mdが存在しない場合、終了コード1とエラーメッセージを標準エラー出力する", async () => {
    const cwd = await createTempDir();
    try {
      const result = await runCli(cwd, { ...process.env, OPENAI_API_KEY: "dummy-key" });

      expect(result.exitCode).toBe(1);
      expect(result.stderr).toContain("meeting.md");
    } finally {
      await rm(cwd, { recursive: true, force: true });
    }
  });

  it("meeting.mdが空の場合、終了コード1とエラーメッセージを標準エラー出力する", async () => {
    const cwd = await createTempDir();
    try {
      await writeFile(path.join(cwd, "meeting.md"), "", "utf-8");

      const result = await runCli(cwd, { ...process.env, OPENAI_API_KEY: "dummy-key" });

      expect(result.exitCode).toBe(1);
      expect(result.stderr).toContain("meeting.md");
    } finally {
      await rm(cwd, { recursive: true, force: true });
    }
  });
});
