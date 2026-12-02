# clippy

## 用途

規則の違反を検証入口で止める linter。

## 採用

clippy を既定にする。前提は無く、すべての Rust のコードに適用する。
設定の要点は [inspection](./inspection.md) にある。

## 判断基準

- toolchain に同梱され、workspace の lint の設定ですべての member に同じ規則を課せること。
- 関数の呼び出しの禁止（`disallowed-methods`）を設定で書けること。

## 撤回の契機

- toolchain への同梱の終了。
- 保守の停止。
