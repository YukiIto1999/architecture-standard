# TypeSpec と contract-generator

## 用途

公開契約の意味を記述し、各言語の型、検証付きの構築、codec、操作の提供側と利用側の接続をビルド時に生成する。

## 採用

TypeSpec の compiler と、その emitter である contract-generator の組を既定とする。
前提は、[single-contract-source](../../principles/modeling/single-contract-source.md) が効き、契約の両端の言語が違うこと（両端の言語が同じなら、正本の型を両端で共有すれば足りる）。生成物の置き場と使い方は [generated](../../structure/contracts/generated.md) が持つ。

- 入手: contract-generator のリポジトリのリリースタグが指す Git のコミットを、[vendoring](./vendoring.md) で `libs/contract-generator` へ取り込み、版を固定する。
- 所有: 契約の profile、内部のモデル、各言語の emitter と、それらの仕様と能力の検証は、contract-generator のリポジトリ（`spec.md` と検証入口）が持つ。利用側の置き場、drift の検査、生成器の不足の扱いは [structure/contracts/generated](../../structure/contracts/generated.md) が持つ。
- 投影: OpenAPI と JSON Schema は contract-generator が同じ内部のモデルから出力する投影であり、実行用の型や codec の入力にしない。
- 利用側の言語が生成器に渡す形（TypeScript の `typescript-effect-module` が指す `Effect` の形など）は、各言語の connection（[TypeScript](../../languages/typescript/connection.md) など）が持つ。

## 判断基準

- TypeSpec の既定の emitter と、投影したスキーマからの生成器では、別の役割の型の identity、値の存在状態（未指定、null、値）、すべての生成先で安全な pattern の共通部分集合、提供側と利用側の両端を、一つの解釈済みの意味から C#、Rust、TypeScript へ生成できない。
- contract-generator は compiler の意味情報を、投影で情報が欠ける前に一度だけ解釈して生成する。
- contract-generator は、標準の所有者が上流を保守する機構である。

## 撤回の契機

- contract-generator の保守の停止。
- TypeSpec compiler の emitter の API の破壊的変更に、contract-generator が追随できない。
- 同じ保証を満たす生成器が TypeSpec の ecosystem に現れる。
