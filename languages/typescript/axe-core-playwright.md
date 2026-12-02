# @axe-core/playwright

## 用途

実ブラウザで描画した UI で、機械判定できる accessibility の違反を検出する。

## 採用

@axe-core/playwright を、採用済みの [playwright](./playwright.md) の page に適用する。Playwright で利用者面を検査するプロジェクトに効く。使い方の手段は [inspection](./inspection.md) にある。

## 判断基準

既存の runner と page のまま、コンポーネントと page の描画の検査にも e2e にも加えられ、操作の後の各状態の違反を検証入口で止められること。

## 撤回の契機

保守の停止。Playwright との互換の喪失。
