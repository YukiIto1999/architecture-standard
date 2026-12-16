# Vite

## 用途

viewer を載せる host のエントリとバンドラー。

## 採用

Vite と `@solidjs/vite-plugin`。`vite` は [vite-plus](./vite-plus.md) の core へ解決し、ビルドは `vp build`、開発サーバーは `vp dev` で実行する。デスクトップとモバイルの host が同じ viewer を載せる場合も、同じエントリとビルドの成果物を使う。マウントの手段は [publication](./publication.md) にある。

## 判断基準

`index.html` をエントリとして扱えること。`vite` を vite-plus の core へ解決した状態で、viewer の機構とバンドラーのプラグインのピア依存を同時に満たし、ビルドの設定をテストと共有できること。

## 撤回の契機

保守の停止。`@solidjs/vite-plugin` のピア依存が vite-plus の core のバージョンを受け付けなくなること。
