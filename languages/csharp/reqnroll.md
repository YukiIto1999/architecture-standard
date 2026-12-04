# Reqnroll

## 用途

C# の実装単位が所有する公開 interface を、業務語彙の実行可能な仕様で検証する。どの言語の実行系で仕様を走らせるかは [structure/tests](../../structure/tests/layout.md) が決める。

## 採用

Reqnroll を、実行基盤に Reqnroll.TUnit を使って既定にする。前提は、[executable-specification](../../principles/verification/executable-specification.md) が Gherkin を選ぶ系（コードを読まない利害関係者が例を実際に読み書きしている）で、業務語彙の仕様を C# の公開 interface に対して実行することである。feature の各 step は一つの step binding と、それが呼ぶ公開 interface の operation に対応させる。

## 判断基準

- 業務語彙のシナリオを公開 interface 越しに検証できる。
- 自前の実行系を持たず、採用した [TUnit](./tunit.md) に実行を委ねられる。

## 撤回の契機

- 保守の停止、または TUnit の実行基盤の支援が終わる。
