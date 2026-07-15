# 要件定義: Markdown議事録要約CLIツール (minutes-summarizer)

## 目的

カレントディレクトリに置かれた議事録ファイル `meeting.md` を読み込み、OpenAI GPT-4o mini を用いて要約を生成し、`summary.md` として出力するCLIツールを提供する。手動での議事録要約作業を削減する。

## 用語定義

| 用語 | 定義 |
| --- | --- |
| 議事録ファイル | カレントディレクトリに存在する `meeting.md`。要約対象の入力ファイル。 |
| 要約ファイル | 要約結果を書き込む `summary.md`。カレントディレクトリに出力する。 |
| 要約 | OpenAI GPT-4o mini API呼び出しによって生成される、議事録の概要・決定事項・TODO（アクションアイテム）をまとめたMarkdownテキスト。 |
| コマンド | 本ツールが提供するCLI実行コマンド（例: `minutes-summarizer`）。 |

## スコープ

- カレントディレクトリの `meeting.md` を読み込み、OpenAI GPT-4o mini APIで要約を生成し、カレントディレクトリに `summary.md` として書き出すCLIコマンドを提供する。
- 入出力ファイル名は固定（`meeting.md` / `summary.md`）とし、パス指定オプションは設けない。
- 要約は日本語の議事録を前提とし、日本語で出力する。

## Out of Scope（非対象）

- 複数ファイルの一括処理・ディレクトリ再帰処理
- 入出力ファイルパスをオプション引数で指定する機能
- 過去の要約結果の履歴管理・差分比較
- Web UI / GUI の提供
- OpenAI以外のLLMプロバイダへの切り替え機能
- 音声からの文字起こし
- `summary.md` の上書き前のバックアップ・確認プロンプト

## 受け入れ条件（EARS記法）

### 正常系

- WHEN ユーザーがカレントディレクトリで本コマンドを実行し、かつ `meeting.md` が存在する THE SYSTEM SHALL `meeting.md` の内容を読み込む。
- WHEN `meeting.md` の読み込みが完了した THE SYSTEM SHALL 読み込んだ内容をOpenAI GPT-4o mini APIに送信し、要約を生成する。
- WHEN 要約の生成が完了した THE SYSTEM SHALL 要約結果をMarkdown形式で `summary.md` に書き込む。
- THE SYSTEM SHALL 生成する要約に「概要」「決定事項」「TODO（アクションアイテム）」のセクションを含める。
- WHEN `summary.md` への書き込みが成功した THE SYSTEM SHALL 出力先ファイルパスを含む成功メッセージを標準出力に表示し、正常終了コード（0）で終了する。
- IF カレントディレクトリに `summary.md` が既に存在する THEN THE SYSTEM SHALL 既存の内容を上書きする。

### 異常系

- IF カレントディレクトリに `meeting.md` が存在しない THEN THE SYSTEM SHALL エラーメッセージを標準エラー出力に表示し、非0の終了コードで終了する。
- IF `meeting.md` の内容が空である THEN THE SYSTEM SHALL API呼び出しを行わずにエラーメッセージを標準エラー出力に表示し、非0の終了コードで終了する。
- IF 環境変数 `OPENAI_API_KEY` が設定されていない THEN THE SYSTEM SHALL API呼び出しを行わずにエラーメッセージを標準エラー出力に表示し、非0の終了コードで終了する。
- IF OpenAI API呼び出しがエラー（ネットワークエラー・レート制限・認証エラー等）で失敗した THEN THE SYSTEM SHALL 原因を含むエラーメッセージを標準エラー出力に表示し、非0の終了コードで終了する。この場合 `summary.md` は書き込まない。
- IF 上記の異常系条件のうち複数が同時に成立する THEN THE SYSTEM SHALL 次の優先順位で最初に該当する条件のエラーのみを報告する: (1) `OPENAI_API_KEY` 未設定 (2) `meeting.md` 不在 (3) `meeting.md` が空 (4) API呼び出し失敗。

### 状態系

- WHILE OpenAI API呼び出しが進行中である THE SYSTEM SHALL 処理中であることを示すメッセージを標準出力に表示する。
