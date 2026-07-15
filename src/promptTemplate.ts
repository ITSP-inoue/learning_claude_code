export interface SummaryPrompt {
  system: string;
  user: string;
}

const SYSTEM_PROMPT = `あなたは日本語の会議議事録を要約するアシスタントです。
入力された議事録を読み、必ず次の見出し構成のMarkdownのみを出力してください（見出し構成以外の文章は含めないこと）。

# 議事録要約

## 概要

## 決定事項

## TODO（アクションアイテム）

- 「決定事項」「TODO（アクションアイテム）」は箇条書きで簡潔に書くこと
- 議事録に記載がない項目は「特になし」と書くこと`;

export function buildSummaryPrompt(meetingText: string): SummaryPrompt {
  return {
    system: SYSTEM_PROMPT,
    user: meetingText,
  };
}
