# cucumber

## 用途

業務語彙で書いた実行可能な仕様の実行。

## 採用

cucumber の Rust 実装を既定にする。前提は、[executable-specification](../../norms/verification-strategy/executable-specification.md) が Gherkin を選ぶシステム（コードを読まない利害関係者が例を実際に読み書きしている）で、Rust の実装単位が所有する公開インターフェースを業務語彙の仕様で検証することである。
仕様は、公開のエントリポイントを所有する実装単位の言語のランタイムで一度だけ実行する。置き場は [structure/tests/layout](../../structure/tests/layout.md) の conformance である。
フィーチャーファイルのステップ、ステップバインディング、ステップバインディングが呼ぶ公開インターフェースの操作は、それぞれを実体から列挙して対応の欠落と余剰を検査し（[enumerate-required-elements](../../norms/verification-strategy/enumerate-required-elements.md)）、仕様の実行と同じ検証のコマンドで実行する。

## 判断基準

- 業務語彙のシナリオを、公開インターフェース越しに検証できること。

## 撤回の契機

- 保守の停止。
