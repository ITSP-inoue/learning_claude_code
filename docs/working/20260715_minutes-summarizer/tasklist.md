# タスクリスト: Markdown議事録要約CLIツール (minutes-summarizer)

## セットアップ

- [x] `create-cli` コマンドの標準手順に従い、TypeScript製CLIプロジェクトの雛形（`package.json` / `tsconfig.json`（`strict: true`） / ESLint / Prettier / vitest）を作成する
- [x] 依存パッケージ（`commander`, `openai`, `dotenv`）を追加する
- [x] `.env.example` に `OPENAI_API_KEY=` を追記する

## 実装

- [x] `src/errors.ts` にカスタムエラークラス（`MissingApiKeyError` / `FileNotFoundError` / `EmptyFileError` / `ApiRequestError`）を実装する
- [x] `src/fileIO.ts` に `readMeetingFile` / `writeSummaryFile` を実装する
- [x] `src/promptTemplate.ts` に要約生成用プロンプトテンプレート（概要・決定事項・TODOの見出しを指定）を実装する
- [x] `src/openaiClient.ts` に `generateSummary`（GPT-4o mini呼び出し、失敗時は `ApiRequestError` を投げる）を実装する
- [x] `src/summarizeMeeting.ts` に `ensureApiKey`（`OPENAI_API_KEY` 未設定チェック）と、読み込み→空チェック→要約生成→書き込みをオーケストレーションする `summarizeMeeting` を実装する
- [x] `src/cli.ts` にエントリーポイントを実装する（`summarizeMeeting` 呼び出し→処理中/成功/エラーメッセージ表示→`process.exitCode` 設定。`OPENAI_API_KEY` チェックは行わない）
- [x] `package.json` の `bin` フィールドにコマンド（`minutes-summarizer`）を登録する

## テスト

- [x] `summarizeMeeting.ts` のユニットテストを作成する（正常系・APIキー未設定・`meeting.md`不在・空ファイル・API失敗の各異常系、および複数条件同時成立時に優先順位どおりのエラーになること）
- [x] `openaiClient.ts` のユニットテストを作成する（OpenAI SDKをモック化し、モデル名・プロンプト内容を検証）
- [x] `fileIO.ts` のユニットテストを作成する
- [x] `cli.ts` の結合テストを作成する（各エラークラスに対応する終了コード・標準エラー出力メッセージ、正常系の標準出力メッセージを検証）

## 動作確認

- [ ] サンプルの `meeting.md` を用意し、実際にコマンドを実行して `summary.md` が期待通り生成されることを確認する（※有効な `OPENAI_API_KEY` が必要。開発環境に未設定のため未実施。ユーザー側での確認待ち）
- [x] `meeting.md` 不在・空ファイル・`OPENAI_API_KEY` 未設定の各異常系を実際に実行して確認する
- [x] `testing.md` にテスト観点・結果を記録する

## ドキュメント

- [x] `README.md` にコマンドの使い方（`meeting.md` の配置、`OPENAI_API_KEY` の設定、実行コマンド）を追記する
