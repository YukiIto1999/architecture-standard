# Vite+

## 用途

TypeScript のビルド、dev server、lint、format、テストを、一つの入口と一つの設定で駆動する統合 toolchain。

## 採用

`vite-plus` をプロジェクトの devDependency に置き、その `vp` の built-in コマンド（`vp build`、`vp dev`、`vp check`、`vp test`）を検証入口と Nx の target から呼ぶ。部品の手段は [vite](./vite.md)、[oxlint](./oxlint.md)、[tsrs](./tsrs.md)、[oxfmt](./oxfmt.md)、[vitest](./vitest.md) にある。task の定義、依存の順序、cache は [nx](../../tools/build/nx.md) が持ち、`vp run` と `vite.config.ts` の `run` block を task の編成に使わない（task の正本が二つになる）。部品の設定は `vite.config.ts` の `lint`、`fmt`、`test` の block に置き、部品ごとの設定ファイル（`.oxlintrc.json`、`.oxfmtrc.json`、`vitest.config.ts` など）を置かない。global の `vp` CLI と `vp env` を前提にしない。

現行の設定（2026-12-02 確認、vite-plus 1.8.0）:

- `vite` を `npm:@voidzero-dev/vite-plus-core@8.3.8001`、`vitest` を 5.1.1、oxlint を 1.94.0、oxfmt を 0.79.0 に固定して依存し、type-aware の lint には tsrs を使う。
- plugin が別の `vite` や `vitest` の実体を解決しないよう、package manager の override で同梱の版に揃える。別の実体が解決されると `instanceof` の判定が破れ、Vitest の mock と runner の状態が二重になる。
- `engines` は Node.js `^22.18.0 || ^24.11.0 || >=26.0.0` である。
- 版を上げるときは `vp toolchain` で同梱の版を確かめ、override とカバレッジの provider の版を揃える。

## 判断基準

`vp build` が Rolldown を bundler とする Vite を、`vp check` が oxlint、oxfmt と type-aware の lint を、`vp test` が Vitest を、同梱した一組の版で駆動し、各部品の設定を `vite.config.ts` に置けること。

## 撤回の契機

保守の停止。構成部品のいずれかが Vite+ 経由では自身の判断基準を満たせなくなること。
