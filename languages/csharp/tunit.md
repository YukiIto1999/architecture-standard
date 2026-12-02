# TUnit

## 用途

単体、性質、結合、実行可能な仕様のテストの実行系。

## 採用

TUnit を既定にする。前提は、C# の実装単位がテストを持つことである。assertion は await して実行する。[CsCheck](./cscheck.md)、[Reqnroll](./reqnroll.md)、[Testcontainers](./testcontainers.md) のテストも同じ実行系で走らせ、実行系を二つに割らない。

現行の設定（2026-12-02 確認、TUnit 1.90.2）: assertion は awaitable を返すので、await を忘れると CS4014 の警告だけで検査が素通りする。[inspection](./inspection.md) の警告のエラー化で止める。

## 判断基準

- テストの発見と実行を実行時の reflection に頼らずソース生成で行い、速く決定的に回せる。
- テストが一件も見つからない実行を失敗として扱える。

## 撤回の契機

- 保守の停止、または実行基盤（Microsoft.Testing.Platform）との統合が壊れる。
