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

### Spec Directory

仕様書は以下の構成で管理する。

```text
.claude/spec/
└── <feature-name>/
    ├── Requirements.md
    ├── Design.md
    └── Tasks.md
```

- `Requirements.md`: EARS記法で受け入れ条件を書く
- `Design.md`: 図を作成する場合はMermaidを使用し、適切に表を使用する。各言葉が違う意味で使われないようにし、要件との整合性を保ったあいまいさのない設計を書く
- `Tasks.md`: チェックボックス形式で最小タスクに分割して書く
