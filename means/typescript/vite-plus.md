# Vite+

## 用途

TypeScript のビルド、開発サーバー、lint、フォーマット、テストを、一つのエントリポイントと一つの設定で駆動する統合ツールチェーン。

## 採用

`vite-plus` をプロジェクトの `devDependencies` に置き、`vp` の組み込みコマンド（`vp build`、`vp dev`、`vp check`、`vp test`）を検証のコマンドと Nx のターゲットから呼ぶ。構成要素ごとの手段は [vite](./vite.md)、[oxlint](./oxlint.md)、[tsrs](./tsrs.md)、[oxfmt](./oxfmt.md)、[vitest](./vitest.md) に、タスクの編成と設定の置き場の手段は [inspection](./inspection.md) にある。

現行の設定（2026-12-02 確認、vite-plus 1.8.0）:

- `vite` を `npm:@voidzero-dev/vite-plus-core@8.3.8001`、`vitest` を 5.1.1、Oxlint を 1.94.0、Oxfmt を 0.79.0 に固定して依存し、型情報を使う lint には tsrs を使う。
- プラグインが別の `vite` や `vitest` の実体を解決しないよう、パッケージマネージャーのオーバーライドで同梱のバージョンに揃える。別の実体が解決されると `instanceof` の判定が正しく動かなくなり、Vitest のモックとランナーの状態が二重になる。
- `engines` は Node.js `^22.18.0 || ^24.11.0 || >=26.0.0` である。
- バージョンを上げるときは `vp toolchain` で同梱のバージョンを確かめ、オーバーライドのバージョンとカバレッジのプロバイダーのバージョンを揃える。

## 判断基準

`vp build` が Rolldown をバンドラーとする Vite を、`vp check` が Oxlint、Oxfmt と型情報を使う lint を、`vp test` が Vitest を、同梱した一組のバージョンで駆動し、各ツールの設定を `vite.config.ts` に置けること。

## 撤回の契機

保守の停止。構成するツールのいずれかが、Vite+ 経由では自身の判断基準を満たせなくなること。
