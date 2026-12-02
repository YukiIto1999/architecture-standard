# tsrs

## 用途

oxlint の型情報を要する規則の違反を、検証入口で止める。

## 採用

[vite-plus](./vite-plus.md) が同梱する tsrs を、`vp check` の type-aware の lint の backend として使う。`vite.config.ts` の `lint.options` で `typeAware` を有効にし、警告をエラーにする。`typeCheck` を有効にしてよいが、型検査の正本は TypeScript の `tsc` にする（[inspection](./inspection.md)）。規則の割り当ては各手段の判定にある（例: [formation](./formation.md) の switch の網羅）。

現行の設定（2026-12-02 確認、vite-plus 1.8.0、tsrs 7.1.0-beta.tsrs4）:

- tsrs は TypeScript 7 の Rust の移植で、版は beta である。oxlint の type-aware の backend には tsgolint もあり、両者は同じ CLI と設定で動く。
- 両 backend とも TypeScript 7 の設定の規則に従い、tsconfig の `baseUrl` を受け付けない。`baseUrl` を残すと型情報を要する lint が成り立たない。
- `typescript/switch-exhaustiveness-check` は pedantic の区分で、既定では無効である。

## 判断基準

型情報を要する規則を TypeScript の全体に一律に強制し、警告を検証入口でエラーとして扱え、`vp check` から実行できること。

## 撤回の契機

保守の停止。vite-plus が同梱する backend が変わること。tsrs の安定版の到達（型検査の正本を見直す）。
