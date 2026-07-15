# テスト記録: Markdown議事録要約CLIツール (minutes-summarizer)

## テスト観点

### 正常系

| No. | 観点 | 検証方法 |
| --- | --- | --- |
| 1 | `meeting.md` → 要約生成 → `summary.md` 書き込みが正しい順序・引数で実行される | `summarizeMeeting.ts` ユニットテスト（モック） |
| 2 | OpenAI API呼び出し時にモデル名 `gpt-4o-mini` とプロンプトが正しく指定される | `openaiClient.ts` ユニットテスト（モック） |
| 3 | `summary.md` が既存の場合は上書きされる | `fileIO.ts` ユニットテスト（実ファイルI/O、一時ディレクトリ） |
| 4 | 実際のコマンド実行で `meeting.md` から `summary.md` が生成される | 手動確認（有効な `OPENAI_API_KEY` が必要） |

### 異常系

| No. | 観点 | 検証方法 |
| --- | --- | --- |
| 5 | `OPENAI_API_KEY` 未設定 → `MissingApiKeyError`、終了コード1 | ユニットテスト（`summarizeMeeting.ts`）＋結合テスト（`cli.test.ts`）＋手動確認 |
| 6 | `meeting.md` 不在 → `FileNotFoundError`、終了コード1 | ユニットテスト（`fileIO.ts`）＋結合テスト（`cli.test.ts`）＋手動確認 |
| 7 | `meeting.md` が空（空白のみ含む） → `EmptyFileError`、終了コード1、API呼び出しなし | ユニットテスト（`summarizeMeeting.ts`）＋結合テスト（`cli.test.ts`）＋手動確認 |
| 8 | OpenAI API呼び出し失敗 → `ApiRequestError`、終了コード1、`summary.md` は書き込まない | ユニットテスト（`openaiClient.ts`, `summarizeMeeting.ts`）＋手動確認（無効なAPIキーで実際に401エラーを発生させ確認） |
| 9 | 異常系条件が複数同時に成立する場合、`OPENAI_API_KEY`未設定が最優先される | ユニットテスト（`summarizeMeeting.ts`: APIキー未設定時に`readMeetingFile`が呼ばれないことを確認）＋手動確認（`meeting.md`が存在するディレクトリでAPIキー未設定にした場合もAPIキーエラーが優先されることを確認） |

### 境界値

| No. | 観点 | 検証方法 |
| --- | --- | --- |
| 10 | `meeting.md` の内容が空白・改行のみの場合も空とみなす | ユニットテスト（`summarizeMeeting.ts`） |
| 11 | OpenAI APIレスポンスに要約内容が含まれない場合 → `ApiRequestError` | ユニットテスト（`openaiClient.ts`） |

## テスト結果

- 自動テスト: `npm test` で16件全て成功（ユニットテスト13件、`cli.ts` 結合テスト3件）
- Lint: `npm run lint` エラーなし
- Build: `npm run build` エラーなし
- 手動確認（`node dist/cli.js` を実際に実行）
  - `OPENAI_API_KEY` 未設定時 → `エラー: 環境変数 OPENAI_API_KEY が設定されていません。` を出力し終了コード1で終了することを確認
  - `meeting.md` が存在するディレクトリでも `OPENAI_API_KEY` 未設定を優先してエラーになることを確認（観点9）
  - 無効な `OPENAI_API_KEY` を設定して実行 → OpenAI APIから401エラーを受け取り、`エラー: 要約の生成に失敗しました（401 Incorrect API key provided...）。` を出力し終了コード1で終了することを確認

## 未実施・既知の制約

- 観点4（有効なAPIキーによる実際の要約生成の成功パス）は、開発環境に有効な `OPENAI_API_KEY` が無いため未実施。正常系の内部ロジック（読み込み→要約生成→書き込みの順序、ファイル書き込み内容）はモックを用いたユニットテストで検証済みだが、OpenAI APIの実際のレスポンス内容・要約品質は未確認。**利用開始前にユーザー側で有効なAPIキーを設定した上での動作確認を推奨する。**
