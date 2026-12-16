# oxlint

## 用途

型情報を必要としない lint 規則の違反を、検証のコマンドで止めるリンター。

## 採用

Oxlint。規則の設定は [vite-plus](./vite-plus.md) の `vite.config.ts` の `lint` ブロックに置く。型情報を必要とする規則は [tsrs](./tsrs.md) をバックエンドにして、認知的複雑度は [eslint-plugin-sonarjs](./eslint-plugin-sonarjs.md) の JS プラグインで検査する。

## 判断基準

TypeScript のコード全体に規則を一律に強制し、検証のコマンドで警告をエラーとして扱え、オーバーライドと JS プラグインを一つの設定に置けること。

## 撤回の契機

保守の停止。
