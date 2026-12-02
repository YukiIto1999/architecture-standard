# Kobalte

## 用途

見た目を持たず、振る舞いとアクセシビリティだけを持つ headless の UI コンポーネント。

## 採用

@kobalte/core。入力の部品の手段は [viewer](./viewer.md)、見た目は [tailwind](./tailwind.md) の design token で与える。

現行の設定（2026-12-02 確認、@kobalte/core 2.0.0）: peer は `solid-js` と `@solidjs/web` の `^2.0.0` で、`Select`、`Combobox`、`NumberField`、`DateField`、`DatePicker`、`FileField` などを持つ。

## 判断基準

[solidjs](./solidjs.md) と [vite](./vite.md) の plugin と peer の宣言が同時に成り立つ一組の版に固定でき、振る舞いと見た目を分けられること。

## 撤回の契機

保守の停止。採用している SolidJS の版を peer に持たなくなること。
