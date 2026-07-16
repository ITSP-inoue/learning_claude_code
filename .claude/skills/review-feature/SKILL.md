---
name: review-feature
description: 実装済みの機能に対してレビューを依頼する
---

現在の変更内容（差分）に対してコードレビューを行ってください。

レビュー観点:

- `CLAUDE.md` の Coding Rules に準拠しているか（`any` / `as any` / `@ts-ignore` / `@ts-nocheck` の使用がないか、`strict` 前提の型安全性が保たれているか）
- 関数の責務が適切に分割されているか
- ビジネスロジックを含む関数・分岐があるにもかかわらずテストが不足していないか
- `docs/working/{YYYYMMDD}_{要件名}/` の requirements.md / design.md と実装内容に齟齬がないか
- 既存コードとの一貫性（命名、フォーマット、ESLint / Prettier ルール）が保たれているか

指摘事項は重大度順に列挙し、修正が必要な箇所はファイルパスと行番号を示してください。
