# Tokio

## 用途

非同期の処理を実行する runtime。

## 採用

Tokio を既定にする。前提は、Rust で非同期の処理を持つこと。
runtime を一つにすること、構造化並行、ブロッキング、共有状態の扱いは [coordination](./coordination.md) が扱う。

## 判断基準

- task の生成、取り消し、channel、timer を一つの runtime で一貫させられること。
- 採用する crate（axum、sqlx、reqwest、apalis）がこの runtime の上で動くこと。

## 撤回の契機

- 保守の停止。
- 採用する crate の主要なものが Tokio の対応を終えること。
