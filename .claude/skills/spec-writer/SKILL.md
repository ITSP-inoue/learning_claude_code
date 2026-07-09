---
name: spec-writer
description: 新規機能追加の前に .claude/spec/<feature-name>/ 配下へ Requirements.md / Design.md / Tasks.md を作成・更新する。「仕様を書いて」「spec作成」「機能追加の仕様」等のリクエスト時に使用する。
---

# Spec Writer

`CLAUDE.md` の Development Process に定義された仕様書を作成・更新するためのskillです。

## 対象ディレクトリ

```text
.claude/spec/<feature-name>/
├── Requirements.md
├── Design.md
└── Tasks.md
```

`<feature-name>` は機能を表すkebab-caseの名前とする。

## 作成手順

1. 機能名（`<feature-name>`）をユーザーとの会話から決定する。不明な場合は確認する。
2. `Requirements.md` を作成する。
3. `Requirements.md` の内容を踏まえて `Design.md` を作成する。
4. `Design.md` の内容を踏まえて `Tasks.md` を作成する。
5. 実装を開始したら `Tasks.md` のチェックボックスを進捗に応じて更新する。

## 各ファイルの記載方針

### Requirements.md

- **EARS記法**（Easy Approach to Requirements Syntax）で受け入れ条件を書く
  - 例: `WHEN <条件> THE SYSTEM SHALL <振る舞い>`
  - 例: `WHILE <状態> THE SYSTEM SHALL <振る舞い>`
  - 例: `IF <条件> THEN THE SYSTEM SHALL <振る舞い>`
- 機能の目的・スコープ・非対象（Out of Scope）も明記する

### Design.md

- 図を作成する場合は **Mermaid** を使用する
- 情報の整理には適切に表を使用する
- 各用語が文書内で違う意味で使われないよう、用語の定義を統一する
- Requirements.md の受け入れ条件との整合性を保ち、あいまいさのない設計にする
- データ構造、処理フロー、エラーハンドリング方針を含める

### Tasks.md

- **チェックボックス形式**（`- [ ]`）で書く
- 実装単位を最小タスクに分割する（1タスク = 1コミット相当を目安にする）
- タスクは実装順に並べる
