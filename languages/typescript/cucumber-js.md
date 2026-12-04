# cucumber-js

## 用途

TypeScript の実装単位が所有する公開面 を、業務語彙の executable spec で検証する。

## 採用

cucumber-js。TypeScript の実装単位が、業務語彙の scenario で検証される公開面 を所有し、[executable-specification](../../principles/verification/executable-specification.md) が Gherkin を選ぶ系（コードを読まない利害関係者が例を実際に読み書きしている）に効く。公開面 を他の言語（core の Rust など）が所有し、その言語の実行系で scenario を実行するプロジェクトでは非適用である。手段は [inspection](./inspection.md) にある。

## 判断基準

自身が実行系で、ブラウザの runner と独立に検証入口から起動でき、feature と step binding を実体から列挙して公開面 との対応を検査できること。

## 撤回の契機

保守の停止。
