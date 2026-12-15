# SolidJS

## 用途

GUI の surface（viewer）を組む骨格。

## 採用

SolidJS 2 系、`@solidjs/web`、`@solidjs/vite-plugin`。アプリをコンポジションルートにしてプロバイダーと ui port を配る。状態、remote の値の読み取り、入力コンポーネントの手段は [viewer](./viewer.md)、後始末は [coordination](./coordination.md) にある。

現行の設定（2026-12-02 確認、solid-js 2.0.4、@solidjs/web 2.0.4、@solidjs/vite-plugin 3.0.1）: SolidJS 2 系は安定版になった。`@solidjs/vite-plugin` 3.0.1 の `peerDependencies` は `solid-js` と `@solidjs/web` の `^2.0.0`、`vite` の `^8.0.0 || ^9.0.0` である。

## 判断基準

viewer、バンドラーのプラグイン、UI コンポーネント（[kobalte](./kobalte.md)）のピアの宣言を同時に満たす一組のバージョンに固定でき、コンポジションルートからプロバイダーと ui port を注入する形で組めること。

## 撤回の契機

保守の停止。SolidJS の次のメジャーバージョン。UI コンポーネントかバンドラーのプラグインが、採用している SolidJS のバージョンをピア依存に含めなくなること。
