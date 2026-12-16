# TypeSpec と contract-generator

## 用途

公開契約の意味を記述し、各言語の型、検証付きの構築、codec、操作の提供側と呼び出し側の接続コードをビルド時に生成する。

## 採用

TypeSpec のコンパイラと、そのエミッターである contract-generator の組を既定とする。
前提は、契約の正本を一つにし（[single-contract-source](../concerns/contracts/single-contract-source.md)）、契約の両端の言語が違うこと（両端の言語が同じなら、正本の型を両端で共有すれば足りる）。

- 入手: contract-generator のリポジトリのリリースタグが指す Git のコミットを、[vendoring](./vendoring.md) で `libs/contract-generator` へ取り込み、バージョンを固定する。
- 所有: 契約のプロファイル、内部のモデル、各言語のエミッターと、それらの仕様と能力の検証は、contract-generator のリポジトリ（`spec.md` と検証のコマンド）が持つ。
- 投影: OpenAPI と JSON Schema は contract-generator が同じ内部のモデルから出力する投影であり、実行用の型や codec の入力にしない。

## 判断基準

- TypeSpec の既定のエミッターと、投影したスキーマからのジェネレーターでは、別の役割の型の同一性、値の存在状態（未指定、`null`、値）、すべての生成先で安全なパターンの共通部分集合、提供側と呼び出し側の両端を、コンパイラが解決した一つのモデルから C#、Rust、TypeScript へ生成できない。
- contract-generator はコンパイラの意味情報を、投影で情報が欠ける前に一度だけ解釈して生成する。
- contract-generator は、標準の所有者が上流を保守する機構である。

## 撤回の契機

- contract-generator の保守の停止。
- TypeSpec のコンパイラのエミッターの API の破壊的変更に、contract-generator が追随できない。
- 同じ保証を満たすジェネレーターが TypeSpec のエコシステムに現れる。

## 手段

### 契約の正本は TypeSpec で書き、両端の型、codec、接続を contract-generator で生成し、投影を生成の入力にしない

契約の両端の言語が違う契約は、TypeSpec で正本を書き、contract-generator で各言語の型、検証付きの構築、codec、提供側と呼び出し側の接続を生成する。
contract-generator が出力する OpenAPI と JSON Schema は、文書と外部のツールに渡す投影であり、実行用の型や codec を別のジェネレーターでそこから作らない。投影から作ると、投影で欠けた情報（別の役割の型の同一性、値の存在状態）が両端で食い違う。

- 実現する: [single-contract-source](../concerns/contracts/single-contract-source.md)
- 判定:
  - 両端の言語が違う契約に、TypeSpec の正本が無いか、片方の端の型を手書きしている。
  - OpenAPI か JSON Schema の投影から、別のジェネレーターで実行用の型か codec を作っている。

### 値の範囲と精度はスカラーと制約のデコレーターで書き、直和型は判別子付きの union で書く

数値と日時は、範囲と精度の決まるスカラー（`int32`、`decimal128`、`utcDateTime` など）か、それを `scalar` で絞ったものにし、受理範囲を `@minValue`、`@maxValue`、`@maxLength`、`@pattern` で書く。上限の無い `numeric` や `integer` は、生成先の既定型へ黙って狭められる。
直和型は `@discriminated` を付けた union で書き、判別子と各バリアントの対応を定義に持たせる。

- 実現する: [unambiguous-values](../principles/types/unambiguous-values.md)
- 判定:
  - 公開する数値か日時が、`numeric`、`integer`、`float` のように範囲か精度の決まらないスカラーのまま、制約のデコレーターも無い。
  - 判別子の無い union がある。

### 項目の省略は `?` で、`null` は `| null` で、別々に書く

省略できることは項目の `?` で表し、値が無いことを指定させるなら型に `| null` を足す。既定値を持つ任意の入力は `?` を付け、`| null` を付けない。部分更新の操作では、未指定、`null`、削除を別の表現にする。

- 実現する: [unambiguous-values](../principles/types/unambiguous-values.md)
- 判定:
  - 省略できることを `| null` で表すか、`null` を許すことを `?` だけで表している。
  - 部分更新の操作で、未指定と `null` と削除が同じ表現になっている。

### 任意の入力の既定値は TypeSpec の項目の既定値で書き、生成した提供側の受け付け処理で適用する

既定値は `limit?: int32 = 20` のように定義に書き、contract-generator が生成する提供側の受け付け処理が未指定のときに一度だけ適用する。生成した codec とクライアントは既定値を補わず、未指定のまま送る。

- 実現する: [consistent-patterns](../principles/code/consistent-patterns.md)
- 判定: 既定値が TypeSpec の定義に無く、クライアントの実装か、提供側の手書きの複数の箇所にある。

### 取り違えを拒みたい役割は `scalar` で別の型にし、同じ意味の別名は `alias` にする

識別子や量のように同じ表現で役割の違う値は、`scalar UserId extends string;` のように別のスカラーとして宣言し、生成先でも別の型にする。`alias` は生成先で元の型と同じ型になるので、同じ意味の別名にだけ使う。

- 実現する: [meaning-in-types](../principles/types/meaning-in-types.md)
- 判定:
  - 役割の違う識別子が同じスカラーか `alias` で公開され、取り違えた要求が生成した検証を通る。
  - 意味の同じ別名に、`scalar` で変換の要る別の型が作られている。
