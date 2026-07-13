---
name: spec-writer
description: 新規機能追加の前に docs/working/{YYYYMMDD}_{要件名}/ 配下へ requirements.md / design.md / tasklist.md を作成・更新する。「仕様を書いて」「spec作成」「機能追加の仕様」等のリクエスト時に使用する。
---

# Spec Writer

`CLAUDE.md` の Development Process に定義された開発作業用ドキュメントを作成・更新するためのskillです。

## 対象ディレクトリ

```text
docs/working/{YYYYMMDD}_{要件名}/
├── requirements.md
├── design.md
├── tasklist.md
├── task_{タスクID}.md
└── testing.md
```

- `{YYYYMMDD}` は作成日、`{要件名}` は要件を表すkebab-caseの名前とする。
- `task_{タスクID}.md` は個別タスクの詳細な作業メモが必要な場合のみ作成する。
- `testing.md` はテスト観点・テスト結果を記録する（テスト実施後に作成・更新する）。

完了した開発作業用ドキュメントは `docs/archive/` に移動する。

## 作成手順

1. 要件名をユーザーとの会話から決定する。不明な場合は確認する。作成日（`{YYYYMMDD}`）は当日の日付を使用する。
2. `requirements.md` を作成する。
3. `requirements.md` の内容を踏まえて `design.md` を作成する。
4. `design.md` の内容を踏まえて `tasklist.md` を作成する。
5. 実装を開始したら `tasklist.md` のチェックボックスを進捗に応じて更新する。必要に応じて `task_{タスクID}.md` を作成する。
6. テスト実施後、`testing.md` にテスト観点・結果を記録する。

## 各ファイルの記載方針

### requirements.md

- **EARS記法**（Easy Approach to Requirements Syntax）で受け入れ条件を書く
  - 例: `WHEN <条件> THE SYSTEM SHALL <振る舞い>`
  - 例: `WHILE <状態> THE SYSTEM SHALL <振る舞い>`
  - 例: `IF <条件> THEN THE SYSTEM SHALL <振る舞い>`
- 機能の目的・スコープ・非対象（Out of Scope）も明記する

### design.md

- 図を作成する場合は **Mermaid** を使用する
- 情報の整理には適切に表を使用する
- 各用語が文書内で違う意味で使われないよう、用語の定義を統一する
- requirements.md の受け入れ条件との整合性を保ち、あいまいさのない設計にする
- データ構造、処理フロー、エラーハンドリング方針を含める

### tasklist.md

- **チェックボックス形式**（`- [ ]`）で書く
- 実装単位を最小タスクに分割する（1タスク = 1コミット相当を目安にする）
- タスクは実装順に並べる

### testing.md

- テスト観点（正常系・異常系・境界値）を列挙する
- 実施したテストの結果を記録する
