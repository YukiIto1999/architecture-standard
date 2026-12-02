# oxlint

## 用途

型情報を要さない lint の規則の違反を、検証入口で止める linter。

## 採用

oxlint。規則の設定は [vite-plus](./vite-plus.md) の `vite.config.ts` の `lint` block に置く。型情報を要する規則の backend は [tsrs](./tsrs.md)、cognitive complexity は [eslint-plugin-sonarjs](./eslint-plugin-sonarjs.md) が担う。規則の割り当ては各手段の判定にある。

## 判断基準

TypeScript の全体に規則を一律に強制し、警告を検証入口でエラーとして扱え、override と JS plugin を一つの設定に置けること。

## 撤回の契機

保守の停止。
