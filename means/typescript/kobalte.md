# Kobalte

## 用途

見た目を持たず、振る舞いとアクセシビリティだけを提供するヘッドレスの UI コンポーネント。

## 採用

@kobalte/core。見た目は [tailwind](./tailwind.md) のデザイントークンで与える。

現行の設定（2026-12-28 確認、@kobalte/core 2.1.2）: 遅延読み込みした Dialog は、`Dialog.Content` を要素で包み、`useIsRouting()` を使う画面で、開くと落ちる（[#958](https://github.com/kobaltedev/kobalte/issues/958)、未解決）。ピアは `solid-js` と `@solidjs/web` の `^2.0.0` で、`Select`、`Combobox`、`NumberField`、`DateField`、`DatePicker`、`FileField` などを持つ。

## 判断基準

[solidjs](./solidjs.md) と [vite](./vite.md) のプラグインとピアの宣言が同時に成り立つバージョンの組に固定でき、振る舞いと見た目を分けられること。

## 撤回の契機

保守の停止。採用している SolidJS のバージョンがピアの範囲から外れること。
