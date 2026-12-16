# Schemathesis

## 用途

OpenAPI からリクエストを導き、HTTP API が契約どおりに応答するかをプロパティベーステストで検査する（契約駆動のファジング）。

## 採用

Schemathesis を既定とする。
前提は、OpenAPI を出力する HTTP API を持つこと。

## 判断基準

- OpenAPI から入力を生成し、サーバーエラー、宣言に無いステータスコード、スキーマに合わない応答を検出できる。
- 実装の言語に依存しない CLI として、検証のコマンドに組み込める。
- 失敗したリクエストを、再現できる形で出力できる。

## 撤回の契機

- Schemathesis の保守の停止。
- 使う OpenAPI のバージョンへの対応の終了。

## 手段

### Schemathesis の入力は、契約の正本から導いた OpenAPI にする

Schemathesis の入力にする OpenAPI は、契約の正本から生成したものにする。手で書いた OpenAPI や正本と別に保守する OpenAPI を入力にすると、検査はその OpenAPI に照らすだけになり、実装が正本から外れても見つからない。
[TypeSpec と contract-generator](./typespec.md) を採るなら、両端のコードを生成したのと同じ内部のモデルから contract-generator が出力する OpenAPI の投影を使い、TypeSpec の既定のエミッターの出力を使わない。既定のエミッターは別の解釈で出力するので、その出力に照らしても生成したコードとの一致は確かめられない。

- 実現する: [single-contract-source](../concerns/contracts/single-contract-source.md)
- 判定:
  - Schemathesis の入力の OpenAPI が、契約の正本から生成されず、手で書かれているか正本と別に保守されている。
  - TypeSpec と contract-generator を採るプロジェクトで、Schemathesis の入力に TypeSpec の既定のエミッターの出力を使っている。

### 公開する HTTP API は、Schemathesis を検証のコマンドで走らせ、宣言に無い応答を不合格にする

OpenAPI を出力する HTTP API は、Schemathesis を検証のコマンドで実行する。サーバーエラー、宣言に無いステータスコード、スキーマに合わない応答を不合格にし、失敗したリクエストを再現できる形で残す。
提供側の実装が契約の正本から外れた応答を返すと、正本から生成した呼び出し側はその応答を読めない。この検査は、提供側の手書きの部分が正本と食い違っていないかを、実装に要求を送って確かめる。

- 実現する: [single-contract-source](../concerns/contracts/single-contract-source.md)
- 判定:
  - OpenAPI を出力する HTTP API に、Schemathesis を走らせる検証のコマンドが無い。
  - サーバーエラー、宣言に無いステータスコード、スキーマに合わない応答のどれかを、不合格にしていない。
