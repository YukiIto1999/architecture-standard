# SolidJS

## 用途

GUI の surface（viewer）を組む骨格。

## 採用

SolidJS 2 系、`@solidjs/web`、`@solidjs/vite-plugin`。アプリをコンポジションルートにしてプロバイダーと ui port を配る。

現行の設定（2026-12-28 確認、solid-js 2.0.6、@solidjs/web 2.0.6、@solidjs/router 2.0.1、@solidjs/vite-plugin 3.0.1）: SolidJS 2 系は安定版である。`@solidjs/web` 2.0.6 のピアは `solid-js` の `^2.0.6` なので、二つは同時に上げる。`@solidjs/vite-plugin` 3.0.1 の `peerDependencies` は `solid-js` と `@solidjs/web` の `^2.0.0`、`vite` の `^8.0.0 || ^9.0.0` である。シグナルへの書き込みは次のマイクロタスクか `flush()` でまとめて反映され、それまでシグナルも DOM も前の値を返す。書き込みが再実行させた非同期の計算を待つ間は、`flush()` を呼んでもその書き込みは反映されない。`isPending` は、入力の変更による再計算と、`affects` に続く `refresh` で真になり、`refresh` だけでは真にならない。同じテンプレートの動的な属性はまとめて更新され、`value` は同じ値でも更新のたびに書き直される。

## 判断基準

viewer、バンドラーのプラグイン、UI コンポーネント（[kobalte](./kobalte.md)）のピアの宣言を同時に満たす一組のバージョンに固定でき、コンポジションルートからプロバイダーと ui port を注入する形で組めること。

## 撤回の契機

保守の停止。SolidJS の次のメジャーバージョン。UI コンポーネントかバンドラーのプラグインが、採用している SolidJS のバージョンをピア依存に含めなくなること。
