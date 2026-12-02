# Schemathesis

## 用途

OpenAPI から要求を導き、HTTP API が契約どおりに応答するかを property-based に検査する（契約駆動の fuzz）。

## 採用

Schemathesis を既定とする。
前提は、OpenAPI を出力する HTTP API を持つこと。
駆動元は [TypeSpec と contract-generator](./typespec.md) の contract-generator が出力する OpenAPI の投影とし、TypeSpec の既定の emitter の出力を使わない。

## 判断基準

- OpenAPI から入力を生成し、サーバーエラー、宣言に無い status、スキーマに合わない応答を検出できる。
- 実装の言語に依存しない CLI として、検証入口に組み込める。
- 失敗した要求を、再現できる形で出力できる。

## 撤回の契機

- Schemathesis の保守の停止。
- 使う OpenAPI の版への対応の終了。
