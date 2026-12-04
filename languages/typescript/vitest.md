# Vitest

## 用途

単体、性質、結合のテストの実行系と、テストが実行していない箇所を見つけるカバレッジの計測。

## 採用

[vite-plus](./vite-plus.md) の `vp test` が駆動する Vitest と、Vitest のカバレッジ（v8 provider）。業務語彙の受入の例は、言語のテストの例か表、または表のデータと実行器なら Vitest で、Gherkin を選ぶ系では [cucumber-js](./cucumber-js.md) の前提が成り立つ場合だけ cucumber-js で、UI の E2E smoke と visual は [playwright](./playwright.md) で別に実行する。Vitest を使うことは cucumber-js を求めない。カバレッジの手段は [inspection](./inspection.md) にある。

現行の設定（2026-12-02 確認、vite-plus 1.8.0、vitest 5.1.1）: vite-plus 1.8.0 が同梱する Vitest は 5.1.1 で、カバレッジの provider `@vitest/coverage-v8` も 5.1.1 に固定する。npm の `vitest` の latest（5.1.2）に合わせない。

## 判断基準

ビルドの設定をテストと共有して変換の前提がずれず、watch に入らない一度きりの実行を検証入口で速く決定的に回せ、機械可読のカバレッジを branch まで出せること。

## 撤回の契機

`vite-plus` が同梱する Vitest の major の変化。カバレッジの report の形式、branch を数える設定、runner との統合の方法の変化。保守の停止。
