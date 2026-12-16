# tsrs

## 用途

Oxlint の型情報を要する規則の違反を、検証のコマンドで止める。

## 採用

[vite-plus](./vite-plus.md) が同梱する tsrs を、`vp check` の型情報を使う lint のバックエンドとして使う。`vite.config.ts` の `lint.options` で `typeAware` を有効にし、警告をエラーにする。`typeCheck` を有効にしてよいが、型検査の正本は TypeScript の `tsc` にする（[inspection](./inspection.md)）。規則の割り当ては各手段の判定にある（例: [formation](./formation.md) の `switch` の網羅）。

現行の設定（2026-12-02 確認、vite-plus 1.8.0、tsrs 7.1.0-beta.tsrs4）:

- tsrs は TypeScript 7 の Rust の移植で、バージョンはベータ版である。Oxlint の型情報を使う lint のバックエンドには tsgolint もあり、両者は同じ CLI と設定で動く。
- 両バックエンドとも TypeScript 7 の設定の規則に従い、`tsconfig.json` の `baseUrl` を受け付けない。`baseUrl` を残すと型情報を要する lint が成り立たない。
- `typescript/switch-exhaustiveness-check` は `pedantic` の区分で、既定では無効である。

## 判断基準

型情報を要する規則を TypeScript の全体に一律に強制し、検証のコマンドで警告をエラーとして扱え、`vp check` から実行できること。

## 撤回の契機

保守の停止。vite-plus が同梱するバックエンドが変わること。tsrs の安定版のリリース（型検査の正本を見直す）。
