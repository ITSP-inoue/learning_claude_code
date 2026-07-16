---
name: create-cli
description: Node.js製CLIを新規作成する際の標準手順を実行する
---

Node.js（TypeScript）で新しいCLIツールを作成してください。以下の標準手順に従ってください。

1. **仕様確認**
   - `CLAUDE.md` の Development Process に従い、`docs/working/{YYYYMMDD}_{要件名}/` に requirements.md / design.md / tasklist.md が無ければ作成する
   - CLIの目的、コマンド体系（サブコマンド・オプション・引数）、入出力仕様を明確にする

2. **プロジェクト構成**
   - `package.json` に `bin` フィールドを設定し、CLIのエントリポイントを定義する
   - TypeScriptでの実装とし、`tsconfig.json` は `strict: true` とする
   - CLI引数のパースには実績のあるライブラリ（例: `commander` や `yargs`）を利用する

3. **実装**
   - エントリポイント（例: `src/cli.ts`）とロジック本体を分離し、ロジックはテスト可能な単位で関数化する
   - `any` / `as any` / `@ts-ignore` / `@ts-nocheck` を使用しない
   - エラー発生時は適切な終了コード（`process.exitCode`）とエラーメッセージを出力する

4. **テスト**
   - ビジネスロジックを含む関数・分岐がある関数には必ずユニットテストを作成する
   - CLIとしての実行結果（標準出力・終了コード）を検証する統合テストを用意する

5. **ビルド・配布設定**
   - `npm run build` でトランスパイルできるようにする
   - ローカル動作確認は `npm link` または `npx ts-node` で行う

6. **ドキュメント**
   - 使い方（インストール方法、コマンド例、オプション一覧）を `README.md` に記載する

各手順の完了後、`docs/working/{YYYYMMDD}_{要件名}/tasklist.md` のチェックボックスを更新してください。
