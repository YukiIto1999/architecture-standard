# Schemathesis

## 用途

OpenAPI からリクエストを導き、HTTP API が契約どおりに応答するかをプロパティベーステストで検査する（契約駆動のファジング）。

## 採用

Schemathesis を既定とする。
前提は、OpenAPI を出力する HTTP API を持つこと。
入力の生成元は [TypeSpec と contract-generator](./typespec.md) の contract-generator が出力する OpenAPI の投影とし、TypeSpec の既定のエミッターの出力を使わない。

## 判断基準

- OpenAPI から入力を生成し、サーバーエラー、宣言に無いステータスコード、スキーマに合わない応答を検出できる。
- 実装の言語に依存しない CLI として、検証のコマンドに組み込める。
- 失敗したリクエストを、再現できる形で出力できる。

## 撤回の契機

- Schemathesis の保守の停止。
- 使う OpenAPI のバージョンへの対応の終了。
