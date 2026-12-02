# translation

TypeScript で信頼境界とプロセスの境界の外の値を内側の型へ入れる手段と、生成した公開契約を使う側の手段を置く。

## 境界の外の値は unknown で受け、生成した codec か所有するスキーマで parse してから型を与える

受信した値（`postMessage`、拡張のメッセージ、storage の読み出し、ファイル、環境変数を含む）は `unknown` で受け、公開契約の値は生成した codec、公開契約の外の値はその境界が所有する [valibot](./valibot.md) のスキーマの `safeParse` で parse する。parse の違反の扱いは [value-origin-classification](../../concerns/effect/value-origin-classification.md) に従う。

- 実現する: [parse-at-boundary](../../principles/modeling/parse-at-boundary.md)
- 判定:
  - 受信した値に、`unknown` でない型（`any` や契約の型）を与えている。
  - 受信値を `as`、`any`、非 null assertion で契約の型にしている（[formation](./formation.md) の allowlist の検査で拒否される）。
  - codec かスキーマの parse を通る前の値が、内側へ渡っている。

## JSON の本文は、標準の decode と JSON.parse を経ずに、拒否できる入口へ渡す

`JSON.parse`、`response.json()`、`response.text()`、既定の `TextDecoder` は、重複した項目名、先頭の BOM、不正な UTF-8、孤立した surrogate のどれかを黙って通すか置換し、parse した後の object ではそれが見えない。

公開契約の本文は、受信した文字列かバイト列をそのまま生成した codec の decode に渡す（contract-generator の TypeScript 出力は、重複した項目名、先頭の BOM、不正な Unicode を拒む）。公開契約の外の JSON は、`new TextDecoder("utf-8", { fatal: true, ignoreBOM: true })` で decode して先頭の U+FEFF を拒み、重複した項目名を報告するパーサーで parse してから valibot に渡す。

- 実現する: [parse-at-boundary](../../principles/modeling/parse-at-boundary.md)
- 判定:
  - 信頼境界を越える本文を、`response.json()` か `JSON.parse` で object にしてから codec かスキーマに渡している。
  - 本文の decode に、`fatal` を付けない `TextDecoder` か `response.text()` を使っている。
  - 文字列の値を、`isWellFormed()` などで孤立した surrogate を確かめずに受理している。

## 公開契約は生成した型と codec で扱い、手書きで写さない

[tools/build/typespec](../../tools/build/typespec.md) が採用する生成器（contract-generator）の TypeScript 出力を、公開契約の型と検証として使う。出力の仕様（presence の区別、未知のメンバーの扱い、JSON の wire profile、構築と decode の結果）は生成器のリポジトリの文書が持つ。生成器が表せない形の扱いは [generated](../../structure/contracts/generated.md) にある。生成した型を使うプロジェクトは、tsconfig で `strictNullChecks` と `exactOptionalPropertyTypes` を有効にする（無いと欠落と明示の `undefined` の区別が型から消える）。

- 実現する: [single-contract-source](../../principles/modeling/single-contract-source.md)
- 前提: 公開契約を contract-generator で生成するプロジェクト。
- 判定:
  - 公開契約のフィールド、variant、制約を写した Valibot のスキーマや手書きの DTO がある。生成物を生成の後に編集している。
  - 生成した型を使うプロジェクトの tsconfig で、`strictNullChecks` か `exactOptionalPropertyTypes` が無効になっている。
  - 構築と decode が返す未知のメンバーの診断（位置とキー）を、通信を所有する host の adapter が記録していないか、業務の入力にしている。

## 生成した契約の型は adapter で業務の型へ写し、業務の保証は業務側の構築で検証する

provider の生成した handler は、手書きの adapter が独立した application の interface へ接続する。業務側が新しく保証する性質は、業務側が所有する構築（[formation](./formation.md) の factory）で検証する。

- 実現する: [contract-model-separation](../../principles/modeling/contract-model-separation.md)
- 判定:
  - domain か application のコードが、生成した型を import して業務の型として使っている。
  - 業務の不変条件を、生成した型の検証だけに頼っている。

## 生成した通信処理は host の adapter だけが使い、結果の分類を作り直さない

生成物の純粋な入口（型、構築、codec）と通信処理（クライアント、provider の dispatch）を分け、通信処理は port を実装する host の adapter と contracts 側の adapter に閉じる。transport は host が注入する。生成した通信処理は `typescript-effect-module` の `Effect` と `deferEffect` を求める（[connection](./connection.md)）。生成したクライアントは取り消しを signal の reason のまま reject する。

- 実現する: [failure-defect-cancellation](../../concerns/effect/failure-defect-cancellation.md)、[stable-abstract-dependencies](../../principles/separation/stable-abstract-dependencies.md)
- 前提: 生成したクライアントか provider を使うプロジェクト。
- 判定:
  - viewer と extension の import の依存の閉包（再輸出を含む）に、生成したクライアントか transport がある。型だけの参照を `import type` でなく書いている。
  - consumer が、生成したクライアントの例外を捕まえて成功へ補償する、body を decode し直す、status だけで結果を選び直す、取り消しの rejection を失敗の Result へ写す、といった再分類をしている。
  - TLS、proxy、呼び出しごとの上限、再試行を、生成物の既定設定に隠している。
