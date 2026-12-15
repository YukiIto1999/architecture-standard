# @axe-core/playwright

## 用途

実ブラウザで描画した UI で、自動検査で見つかるアクセシビリティの違反を検出する。

## 採用

@axe-core/playwright を、採用済みの [playwright](./playwright.md) のページに適用する。Playwright で UI を検査するプロジェクトに適用される。使い方の手段は [inspection](./inspection.md) にある。

## 判断基準

既存のランナーとページのまま、コンポーネントやページの描画の検査にも E2E テストにも加えられ、操作後の各状態の違反を検証のコマンドで止められること。

## 撤回の契機

保守の停止。Playwright との互換性の喪失。
