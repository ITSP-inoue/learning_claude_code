# learning_claude_code

Claude Code の使い方を学ぶための勉強会用プロジェクトです。TypeScriptプロジェクトを題材に、仕様駆動開発（Spec-Driven Development）でのClaude Code活用方法を実践します。

## ドキュメント構成

仕様書・開発ドキュメントは以下の構成で管理します（詳細は [CLAUDE.md](./CLAUDE.md) を参照）。

```text
docs/
├── steering/   # プロジェクト全体で維持する永続化ドキュメント（プロダクト要求・設計・アーキテクチャ等）
├── working/    # 機能・要件単位の作業ドキュメント（{YYYYMMDD}_{要件名}/ 配下にrequirements.md等）
└── archive/    # 完了した working ドキュメントの保管先
```

参考: [AI駆動開発におけるディレクトリ構成の一例](https://zenn.dev/third_tech/articles/ai-spec-driven-development)

## minutes-summarizer（議事録要約CLI）

カレントディレクトリの `meeting.md` をOpenAI GPT-4o miniで要約し、`summary.md` として出力するCLIツールです。仕様は [docs/working/20260715_minutes-summarizer/](./docs/working/20260715_minutes-summarizer/) を参照してください。

### セットアップ

1. `.env.example` を `.env` にコピーし、`OPENAI_API_KEY` を設定する
2. 依存パッケージをインストールする

   ```bash
   npm install
   ```

### 実行方法

要約したい議事録を、カレントディレクトリに `meeting.md` という名前で置いた上で実行する。

```bash
# ビルドして実行する場合
npm run build
node dist/cli.js

# ビルドせずに実行する場合
npm run dev
```

実行に成功すると、同じディレクトリに `summary.md` が生成される。

### 開発コマンド

| コマンド | 概要 |
| --- | --- |
| `npm run build` | TypeScriptをビルドする（`dist/` に出力） |
| `npm run dev` | `tsx` でビルドせずに実行する |
| `npm test` | vitestでユニットテスト・結合テストを実行する |
| `npm run lint` | ESLintでコードを検査する |
| `npm run format` | Prettierでコードを整形する |

## Claude Code 設定

### スラッシュコマンド（`.claude/commands/`）

| コマンド | 概要 |
| --- | --- |
| `/create-cli` | Node.js（TypeScript）製CLIを新規作成する際の標準手順を実行する |
| `/review-feature` | 実装済みの機能に対してコードレビューを依頼する |

### スキル（`.claude/skills/`）

| スキル | 概要 |
| --- | --- |
| `spec-writer` | 新規機能追加の前に `docs/working/{YYYYMMDD}_{要件名}/` へ requirements.md / design.md / tasklist.md を作成・更新する |

### MCPサーバー（`.mcp.json`）

| サーバー | 概要 | 必要な環境変数 |
| --- | --- | --- |
| `backlog` | Backlogの課題・Wiki・プルリクエストなどをClaude Codeから操作する | `BACKLOG_DOMAIN`, `BACKLOG_API_KEY`（`.env` に設定。詳細は `.env.example` 参照） |

### サブエージェント（`.claude/agents/`）

| エージェント | 概要 |
| --- | --- |
| `spec-reviewer` | `docs/working/{YYYYMMDD}_{要件名}/` の requirements.md / design.md / tasklist.md をCLAUDE.mdの仕様ルールに照らしてレビューする読み取り専用エージェント |

## セットアップ

1. `.env.example` を `.env` にコピーし、`BACKLOG_DOMAIN` / `BACKLOG_API_KEY` を設定する
2. Dev Containerを起動する
   - VS Code + [Dev Containers拡張機能](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers) を導入した状態でこのリポジトリを開く
   - コマンドパレット（`Cmd/Ctrl+Shift+P`）から `Dev Containers: Reopen in Container` を実行する
   - もしくは GitHub Codespaces でリポジトリを開く（`Code` ボタン → `Codespaces` タブ → `Create codespace on main`）
   - 初回起動時に `postCreateCommand`（`.devcontainer/post_create.sh`）が自動実行され、`@anthropic-ai/claude-code` と `@mermaid-js/mermaid-cli` がインストールされる
