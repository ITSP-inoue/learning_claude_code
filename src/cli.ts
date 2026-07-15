#!/usr/bin/env node
import { Command } from "commander";
import "dotenv/config";
import { summarizeMeeting } from "./summarizeMeeting.js";

const program = new Command();

program
  .name("minutes-summarizer")
  .description("meeting.md をOpenAI GPT-4o miniで要約し、summary.md を生成するCLIツール")
  .action(async () => {
    try {
      const result = await summarizeMeeting(process.cwd());
      console.log(`要約を書き出しました: ${result.outputPath}`);
    } catch (error) {
      console.error(error instanceof Error ? error.message : String(error));
      process.exitCode = 1;
    }
  });

await program.parseAsync(process.argv);
