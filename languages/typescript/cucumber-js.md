# cucumber-js

## 用途

TypeScript の実装単位が所有する公開 API を、業務語彙の実行可能な仕様で検証する。

## 採用

Cucumber.js。TypeScript の実装単位が、業務語彙のシナリオで検証される公開 API を所有し、かつ [executable-specification](../../norms/verification-strategy/executable-specification.md) が Gherkin を選ぶシステム（コードを読まない利害関係者が例を実際に読み書きしている）に適用される。公開 API を他の言語（core の Rust など）が所有し、その言語のテストランナーでシナリオを実行するプロジェクトでは非適用である。手段は [inspection](./inspection.md) にある。

## 判断基準

それ自体がテストランナーであり、ブラウザのランナーとは独立に検証のコマンドから起動できること。フィーチャーファイルとステップバインディングを実体から列挙して、公開 API との対応を検査できること。

## 撤回の契機

保守の停止。
