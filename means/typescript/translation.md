# translation

TypeScript で信頼境界とプロセス境界の外から来た値を内側の型へ入れる手段と、生成した公開契約を利用する側の手段を置く。

## 境界の外の値は `unknown` で受け、生成した codec か所有するスキーマでパースしてから型を与える

受信した値（`postMessage`、拡張のメッセージ、ストレージの読み出し、ファイル、環境変数を含む）は `unknown` で受け、公開契約の値は生成した codec、公開契約の外の値はその境界が所有する [valibot](./valibot.md) のスキーマの `safeParse` でパースする。パースの違反の扱いは [value-origin-classification](../../principles/failures/value-origin-classification.md) に従う。

- 実現する: [parse-at-boundary](../../principles/types/parse-at-boundary.md)
- 判定:
  - 受信した値に、`unknown` でない型（`any` や契約の型）を与えている。
  - 受信値を `as`、`any`、非 `null` アサーションで契約の型にしている（[formation](./formation.md) の許可リストの検査で拒否される）。
  - codec かスキーマのパースを通る前の値が、内側へ渡っている。

## JSON の本文は、標準のデコードと `JSON.parse` を経ずに、拒否できるエントリポイントへ渡す

公開契約の本文は、受信した文字列かバイト列をそのまま生成した codec のデコードに渡す（contract-generator の TypeScript 出力は、重複した項目名、先頭の BOM、不正な Unicode を拒む）。公開契約の外の JSON は、`new TextDecoder("utf-8", { fatal: true, ignoreBOM: true })` でデコードして先頭の U+FEFF を拒み、重複した項目名を報告するパーサーでパースしてから Valibot に渡す。`JSON.parse`、`response.json()`、`response.text()`、既定の `TextDecoder` は、重複した項目名、先頭の BOM、不正な UTF-8、孤立したサロゲートのどれかを黙って通すか置換し、パースした後ではそれが見えないからである。

- 実現する: [parse-at-boundary](../../principles/types/parse-at-boundary.md)
- 判定:
  - 信頼境界を越える本文を、`response.json()` か `JSON.parse` でオブジェクトにしてから codec かスキーマに渡している。
  - 本文のデコードに、`fatal` を付けない `TextDecoder` か `response.text()` を使っている。
  - 文字列の値を、`isWellFormed()` などで孤立したサロゲートを確かめずに受理している。

## 公開契約は生成した型と codec で扱い、手書きでコピーしない

[means/typespec](../typespec.md) が採用するジェネレーター（contract-generator）の TypeScript 出力を、公開契約の型と検証として使う。出力の仕様（項目の有無（presence）の区別、未知のメンバーの扱い、JSON の表現の規約（wire profile）、構築とデコードの結果）は、ジェネレーターのリポジトリの文書に書かれている。ジェネレーターが表せない形の扱いは [generated](../skeleton/contracts/generated.md) にある。生成した型を使うプロジェクトは、`tsconfig.json` で `strictNullChecks` と `exactOptionalPropertyTypes` を有効にする（無効だと、欠落と明示の `undefined` の区別が型から消える）。

- 実現する: [single-contract-source](../../concerns/contracts/single-contract-source.md)
- 前提: 公開契約を contract-generator で生成するプロジェクト。
- 判定:
  - 公開契約のフィールド、バリアント、制約をコピーした Valibot のスキーマや手書きの DTO がある。生成物を生成の後に編集している。
  - 生成した型を使うプロジェクトの `tsconfig.json` で、`strictNullChecks` か `exactOptionalPropertyTypes` が無効になっている。
  - 構築とデコードが返す未知のメンバーの診断（位置とキー）を、通信を所有する host の adapter が記録していないか、業務の入力にしている。

## 生成した契約の型は adapter で業務の型へマッピングし、業務の保証は業務側の構築で検証する

プロバイダー向けに生成したハンドラーは、手書きの adapter が独立した application のインターフェースへ接続する。業務側が新しく保証する性質は、業務側が所有する構築（[formation](./formation.md) のファクトリ）で検証する。

- 実現する: [contract-model-separation](../../concerns/contracts/contract-model-separation.md)
- 判定:
  - domain か application のコードが、生成した型をインポートして業務の型として使っている。
  - 業務の不変条件を、生成した型の検証だけに頼っている。

## 生成した通信処理は host の adapter だけが使い、結果の分類を作り直さない

生成物の純粋なエントリポイント（型、構築、codec）と通信処理（クライアント、プロバイダーのディスパッチ）を分け、通信処理は port を実装する host の adapter と contracts 側の adapter に閉じる。トランスポートは host が注入する。生成した通信処理は `typescript-effect-module` の `Effect` と `deferEffect` を求める（[connection](./connection.md)）。生成したクライアントは、キャンセルされると、シグナルの `reason` を理由にして Promise を拒否する。

- 実現する: [failure-defect-cancellation](../../principles/failures/failure-defect-cancellation.md)、[stable-abstract-dependencies](../../principles/modularity/stable-abstract-dependencies.md)
- 前提: 生成したクライアントかプロバイダーを使うプロジェクト。
- 判定:
  - viewer と extension のインポートの推移的な依存（再エクスポートを含む）に、生成したクライアントかトランスポートがある。型だけの参照を `import type` でなく書いている。
  - 呼び出し側が、生成したクライアントの例外を捕まえて成功へ補償する、ボディをデコードし直す、ステータスコードだけで結果を選び直す、キャンセルによる拒否を失敗の `Result` へ変換する、といった再分類をしている。
  - TLS、プロキシ、呼び出しごとの上限、再試行を、生成物の既定設定に隠している。
