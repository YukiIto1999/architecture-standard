# cucumber

## 用途

業務語彙で書いた実行可能な仕様の実行。

## 採用

cucumber の Rust 実装を既定にする。前提は、Rust の実装単位が所有する公開 interface を、[executable-specification](../../principles/verification/executable-specification.md) が Gherkin を選ぶ系（コードを読まない利害関係者が例を実際に読み書きしている）の業務語彙の仕様で検証すること。
仕様は公開の入口を所有する実装単位の言語の実行系で一度だけ回し、置き場は [structure/tests/layout](../../structure/tests/layout.md) の conformance である。
feature の step、step の binding、binding が呼ぶ公開 interface の operation は、それぞれを実体から列挙して対応の欠落と余剰を検査し（[machine-enforced-constraints](../../principles/verification/machine-enforced-constraints.md)）、仕様の実行と同じ検証入口で回す。

## 判断基準

- 業務語彙の scenario を、公開 interface 越しに検証できること。

## 撤回の契機

- 保守の停止。
