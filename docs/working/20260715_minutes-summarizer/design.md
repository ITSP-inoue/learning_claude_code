# 設計: Markdown議事録要約CLIツール (minutes-summarizer)

## 用語定義

`requirements.md` の用語定義を引き継ぐ。

## 技術スタック

| 項目 | 選定 |
| --- | --- |
| 言語 | TypeScript（`strict: true`） |
| 実行環境 | Node.js（LTS） |
| CLIフレームワーク | commander |
| OpenAI呼び出し | `openai` 公式npmパッケージ |
| 環境変数読み込み | `dotenv`（`.env` の `OPENAI_API_KEY` を読み込む） |
| テスト | vitest（OpenAIクライアント・ファイルI/Oはモック化） |
| Lint/Format | ESLint / Prettier（CLAUDE.mdのルールに準拠） |

## ディレクトリ構成

```text
src/
├── cli.ts              # エントリーポイント（bin）。引数処理とexit codeの制御のみを担う
├── summarizeMeeting.ts  # ユースケース本体（読み込み→要約生成→書き込みのオーケストレーション）
├── fileIO.ts            # meeting.md読み込み / summary.md書き込み
├── openaiClient.ts       # OpenAI GPT-4o mini呼び出し（generateSummary）
├── errors.ts             # カスタムエラークラス定義
└── promptTemplate.ts     # 要約生成用プロンプトテンプレート
```

- `cli.ts` はエラーを捕捉し、エラークラスに応じたメッセージ表示と `process.exitCode` の設定のみを行う（責務を薄く保つ）。`process.exit()` は標準出力・標準エラー出力のフラッシュ前にプロセスを終了させる可能性があるため使用しない。
- ビジネスロジック（APIキー確認・ファイル存在確認・空チェック・API呼び出し・書き込み）は `summarizeMeeting.ts` に集約し、ユニットテスト対象とする。`OPENAI_API_KEY` の確認は `summarizeMeeting.ts` 内の `ensureApiKey` が行い、`cli.ts` は関与しない。

## 処理フロー

```mermaid
flowchart TD
    A[コマンド実行] --> B{OPENAI_API_KEY が設定されているか}
    B -- なし --> E1[MissingApiKeyError\n標準エラー出力 + 終了コード1]
    B -- あり --> C{meeting.md が存在するか}
    C -- なし --> E2[FileNotFoundError\n標準エラー出力 + 終了コード1]
    C -- あり --> D[meeting.md を読み込む]
    D --> F{内容が空か}
    F -- 空 --> E3[EmptyFileError\n標準エラー出力 + 終了コード1]
    F -- 空でない --> G[処理中メッセージを表示]
    G --> H[OpenAI GPT-4o mini API呼び出し]
    H -- 失敗 --> E4[ApiRequestError\n標準エラー出力 + 終了コード1]
    H -- 成功 --> I[summary.md に要約を書き込む\n既存ファイルは上書き]
    I --> J[成功メッセージを標準出力に表示\n終了コード0]
```

## データ構造

本ツールは複雑なデータモデルを持たず、文字列の受け渡しが中心となる。

| 型/関数 | シグネチャ | 説明 |
| --- | --- | --- |
| `ensureApiKey` | `() => void` | 環境変数 `OPENAI_API_KEY` が設定されているか確認する。未設定の場合は `MissingApiKeyError` を投げる。 |
| `readMeetingFile` | `(cwd: string) => Promise<string>` | `meeting.md` を読み込む。存在しない場合は `FileNotFoundError` を投げる。 |
| `generateSummary` | `(meetingText: string) => Promise<string>` | GPT-4o mini APIを呼び出し、要約Markdown文字列を返す。API失敗時は `ApiRequestError` を投げる。 |
| `writeSummaryFile` | `(cwd: string, content: string) => Promise<void>` | `summary.md` に上書き書き込みする。 |
| `summarizeMeeting` | `(cwd: string) => Promise<{ outputPath: string }>` | `ensureApiKey` → `readMeetingFile` → 空チェック → `generateSummary` → `writeSummaryFile` の順にオーケストレーションするユースケース関数。 |

## 要約フォーマット

`generateSummary` が返すMarkdownは以下の見出し構成に従う（プロンプトテンプレートで指定する）。

```markdown
# 議事録要約

## 概要

...

## 決定事項

- ...

## TODO（アクションアイテム）

- ...
```

## エラーハンドリング方針

すべてのエラーは `errors.ts` で定義するカスタムエラークラスとし、`cli.ts` がキャッチしてメッセージ表示・終了コード制御を行う。`any` 型・`as any` は使用しない。

| エラークラス | 発生条件 | 標準エラー出力メッセージ例 | 終了コード |
| --- | --- | --- | --- |
| `MissingApiKeyError` | `OPENAI_API_KEY` 未設定 | `エラー: 環境変数 OPENAI_API_KEY が設定されていません。` | 1 |
| `FileNotFoundError` | `meeting.md` が存在しない | `エラー: meeting.md が見つかりません。カレントディレクトリを確認してください。` | 1 |
| `EmptyFileError` | `meeting.md` の内容が空 | `エラー: meeting.md の内容が空です。` | 1 |
| `ApiRequestError` | OpenAI API呼び出し失敗（ネットワーク・認証・レート制限等） | `エラー: 要約の生成に失敗しました（<原因>）。` | 1 |

いずれのエラーの場合も `summary.md` への書き込みは行わない。

## requirements.mdとの対応関係

| requirements.md の受け入れ条件 | design.md での対応 |
| --- | --- |
| `meeting.md` 読み込み | `readMeetingFile` |
| GPT-4o mini API呼び出しによる要約生成 | `generateSummary` + `promptTemplate.ts` |
| 「概要」「決定事項」「TODO」を含む要約 | 要約フォーマット節・プロンプトテンプレート |
| `summary.md` への書き込み・上書き | `writeSummaryFile` |
| `meeting.md` 不在時のエラー | `FileNotFoundError` |
| `meeting.md` 空時のエラー | `EmptyFileError` |
| `OPENAI_API_KEY` 未設定時のエラー | `MissingApiKeyError`（`ensureApiKey`） |
| API呼び出し失敗時のエラー | `ApiRequestError` |
| 処理中メッセージの表示 | `summarizeMeeting` が空チェック通過後・`generateSummary` 呼び出し前に標準出力へ表示（フローチャートのノードG） |
| 成功メッセージの表示 | `cli.ts` が `summarizeMeeting` 成功後に標準出力へ表示 |
| 異常系条件が複数同時成立した場合の優先順位 | `summarizeMeeting` 内の実行順序（`ensureApiKey` → `readMeetingFile` → 空チェック → `generateSummary`）がそのまま優先順位となる（処理フロー参照） |

## テスト方針

- `summarizeMeeting.ts` のユニットテストでは `fileIO` と `openaiClient` をモック化し、以下の分岐を検証する。
  - 正常系: 読み込み→要約生成→書き込みが正しい順序・引数で呼ばれること
  - `meeting.md` 不在・空ファイル・APIキー未設定・API失敗の各異常系でそれぞれ正しいエラークラスが投げられること
- `openaiClient.ts` はOpenAI SDKをモック化し、リクエスト内容（モデル名 `gpt-4o-mini` を指定していること等）を検証する。
- `cli.ts` は薄いラッパーのため、エラークラスごとに正しい終了コード・メッセージになることを結合テストレベルで確認する（詳細は `testing.md` に記録する）。
