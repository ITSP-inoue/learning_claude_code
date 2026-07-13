# CLAUDE.md

## Project Overview

このプロジェクトはTypeScriptで実装する。

## Coding Rules

- TypeScriptを利用する
- `tsconfig.json` は `strict: true`（`noImplicitAny` 等を含む）を前提とする
- `any` の使用は禁止
- `as any` / `@ts-ignore` / `@ts-nocheck` の使用も禁止
- 関数には適切な責務を持たせる
- ビジネスロジックを含む関数・分岐がある関数には必ずユニットテストを作成する
- ESLint / Prettier のルールに従う
- 既存コードとの整合性を保つ

## Development Process

実装前に仕様を作成すること。ただし、ユーザーが仕様作成を不要と明示した場合はこの限りではない。

参考: https://zenn.dev/third_tech/articles/ai-spec-driven-development

### ドキュメント構成

仕様書・作業ドキュメントは以下の構成で管理する。

#### 永続化ドキュメント（プロジェクト全体で維持する仕様）

```text
docs/steering/
├── 01_product_requirements.md
├── 02_functional_design.md
├── 03_architecture_specifications.md
├── 04_repository_structure.md
├── 05_development_guidelines.md
└── 06_ubiquitous_language.md
```

#### 開発作業用ドキュメント（機能・要件単位）

```text
docs/working/{YYYYMMDD}_{要件名}/
├── requirements.md
├── design.md
├── tasklist.md
├── task_{タスクID}.md
└── testing.md
```

- `requirements.md`: EARS記法で受け入れ条件を書く。機能の目的・スコープ・非対象（Out of Scope）も明記する
- `design.md`: 図を作成する場合はMermaidを使用し、適切に表を使用する。各言葉が違う意味で使われないようにし、要件との整合性を保ったあいまいさのない設計を書く
- `tasklist.md`: チェックボックス形式（`- [ ]`）で最小タスクに分割して書く
- `task_{タスクID}.md`: 個別タスクの詳細な作業メモ（必要な場合のみ作成）
- `testing.md`: テスト観点・テスト結果を記録する

#### アーカイブ

完了した開発作業用ドキュメント（`docs/working/{YYYYMMDD}_{要件名}/`）は `docs/archive/` に移動する。
