# @microsoft/tsdoc

## 用途

ドキュメントコメントを TSDoc の構文として parse し、構造検査に渡す。

## 採用

@microsoft/tsdoc を、[typescript-compiler-api](./typescript-compiler-api.md) の構造検査から使う。検査の内容は [conventions](./conventions.md) にある。

## 判断基準

コメントを TSDoc の構文として parse でき、`{@link ErrorType}` を link として読めて、compiler API の semantic model で参照先と throw 式の型を照合できること。

## 撤回の契機

保守の停止。構造検査に使う compiler API のパッケージとの互換の変化。
