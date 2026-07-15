export class MissingApiKeyError extends Error {
  constructor() {
    super("エラー: 環境変数 OPENAI_API_KEY が設定されていません。");
    this.name = "MissingApiKeyError";
  }
}

export class FileNotFoundError extends Error {
  constructor(fileName: string) {
    super(`エラー: ${fileName} が見つかりません。カレントディレクトリを確認してください。`);
    this.name = "FileNotFoundError";
  }
}

export class EmptyFileError extends Error {
  constructor(fileName: string) {
    super(`エラー: ${fileName} の内容が空です。`);
    this.name = "EmptyFileError";
  }
}

export class ApiRequestError extends Error {
  constructor(cause: string) {
    super(`エラー: 要約の生成に失敗しました（${cause}）。`);
    this.name = "ApiRequestError";
  }
}
