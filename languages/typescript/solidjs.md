# SolidJS

## 用途

GUI の surface（viewer）を組む骨格。

## 採用

SolidJS 2 系、`@solidjs/web`、`@solidjs/vite-plugin`。app を composition root にして provider と ui port を配る。状態、remote の読み口、入力の部品の手段は [viewer](./viewer.md)、後始末は [coordination](./coordination.md) にある。

現行の設定（2026-12-02 確認、solid-js 2.0.4、@solidjs/web 2.0.4、@solidjs/vite-plugin 3.0.1）: SolidJS 2 系は安定版になった。`@solidjs/vite-plugin` 3.0.1 の peer は `solid-js` と `@solidjs/web` の `^2.0.0`、`vite` の `^8.0.0 || ^9.0.0` である。

## 判断基準

viewer、bundler の plugin、UI コンポーネント（[kobalte](./kobalte.md)）の peer の宣言が同時に成り立つ一組の版に固定でき、composition root から provider と ui port を注入する形で組めること。

## 撤回の契機

保守の停止。SolidJS の次の major。UI コンポーネントか bundler の plugin が、採用している SolidJS の版を peer に持たなくなること。
