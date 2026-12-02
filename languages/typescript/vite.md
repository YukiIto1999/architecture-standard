# Vite

## 用途

viewer を載せる host の entry と bundler。

## 採用

Vite と `@solidjs/vite-plugin`。`vite` は [vite-plus](./vite-plus.md) の core へ解決し、ビルドは `vp build`、dev server は `vp dev` で実行する。desktop と mobile の host が同じ viewer を載せる場合も、同じ entry とビルドの成果物を使う。mount の手段は [publication](./publication.md) にある。

## 判断基準

index.html を entry として扱え、`vite` を vite-plus の core へ解決した状態で viewer の機構と bundler の plugin の peer を同時に満たし、ビルドの設定をテストと共有できること。

## 撤回の契機

保守の停止。`@solidjs/vite-plugin` の peer が vite-plus の core の版を受け付けなくなること。
