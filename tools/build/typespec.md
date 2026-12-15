# TypeSpec と contract-generator

## 用途

公開契約の意味を記述し、各言語の型、検証付きの構築、codec、操作の提供側と呼び出し側の接続コードをビルド時に生成する。

## 採用

TypeSpec のコンパイラと、そのエミッターである contract-generator の組を既定とする。
前提は、[single-contract-source](../../norms/contracts/single-contract-source.md) が適用され、契約の両端の言語が違うこと（両端の言語が同じなら、正本の型を両端で共有すれば足りる）。生成物の置き場と使い方は [generated](../../structure/contracts/generated.md) が定める。

- 入手: contract-generator のリポジトリのリリースタグが指す Git のコミットを、[vendoring](./vendoring.md) で `libs/contract-generator` へ取り込み、バージョンを固定する。
- 所有: 契約のプロファイル、内部のモデル、各言語のエミッターと、それらの仕様と能力の検証は、contract-generator のリポジトリ（`spec.md` と検証のコマンド）が持つ。ジェネレーターを使うプロジェクトでの置き場、ドリフトの検査、ジェネレーターの不足の扱いは [structure/contracts/generated](../../structure/contracts/generated.md) が定める。
- 投影: OpenAPI と JSON Schema は contract-generator が同じ内部のモデルから出力する投影であり、実行用の型や codec の入力にしない。
- 使う側の言語がジェネレーターに渡す形（TypeScript の `typescript-effect-module` が指す `Effect` の形など）は、各言語の connection（[TypeScript](../../languages/typescript/connection.md) など）が定める。

## 判断基準

- TypeSpec の既定のエミッターと、投影したスキーマからのジェネレーターでは、別の役割の型の同一性、値の存在状態（未指定、`null`、値）、すべての生成先で安全なパターンの共通部分集合、提供側と呼び出し側の両端を、コンパイラが解決した一つのモデルから C#、Rust、TypeScript へ生成できない。
- contract-generator はコンパイラの意味情報を、投影で情報が欠ける前に一度だけ解釈して生成する。
- contract-generator は、標準の所有者が上流を保守する機構である。

## 撤回の契機

- contract-generator の保守の停止。
- TypeSpec のコンパイラのエミッターの API の破壊的変更に、contract-generator が追随できない。
- 同じ保証を満たすジェネレーターが TypeSpec のエコシステムに現れる。
