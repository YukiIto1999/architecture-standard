# Tailwind CSS

## 用途

viewer の styling を組む。

## 採用

Tailwind CSS の Vite plugin を styling の唯一の機構にし、CSS をビルド時に静的に出す。design token の交換形式は、上位の規律が求めないので採らない。規律は [viewer](./viewer.md) にある。

## 判断基準

design token を `@theme` に一元化でき、実行時に style を生成せず CSS をビルド時に出せること。

## 撤回の契機

保守の停止。
