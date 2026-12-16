# Reqnroll

## 用途

C# の実装単位が所有する公開インターフェースを、業務語彙で書いた実行可能な仕様で検証する。どの言語のランナーで仕様を実行するかは [structure/tests](../../structure/tests/layout.md) が決める。

## 採用

Reqnroll を、実行基盤に Reqnroll.TUnit を使って既定にする。前提は、[executable-specification](../../norms/verification-strategy/executable-specification.md) が Gherkin を選ぶシステム（コードを読まない利害関係者が例を実際に読み書きしている）で、業務語彙の仕様を C# の公開インターフェースに対して実行することである。フィーチャーファイルの各ステップは、一つのステップバインディングと、それが呼ぶ公開インターフェースの操作に対応させる。

## 判断基準

- 業務語彙のシナリオを公開インターフェース越しに検証できる。
- 独自のランナーを持たず、採用した [TUnit](./tunit.md) に実行を委ねられる。

## 撤回の契機

- 保守が停止する、または TUnit の実行基盤のサポートが終了する。
