# thiserror

## 用途

責務ごとのエラーの enum の表示と変換の導出。

## 採用

thiserror を既定にする。前提は、責務ごとのエラーの enum を持つこと。
`#[error(transparent)]` と `#[from]` は下位のエラーの表示と source を素通しするので、境界の表現には使わない（[translation](./translation.md)）。

## 判断基準

- 表示と変換の定型を導出し、`?` の伝播と組み合わせられること。
- 公開の型に thiserror の型が現れないこと。

## 撤回の契機

- 保守の停止。
