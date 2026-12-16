# clap

## 用途

CLI の引数の宣言とパース。

## 採用

clap の derive API を既定にする。前提は、Rust で console の surface を提供すること。
引数は構造体と `enum` に derive API で宣言し、エントリポイントで一度だけパースする。
CLI の入出力の規範は [means/skeleton/surfaces/console](../skeleton/surfaces/console/layout.md) が扱う。

## 判断基準

- 引数を型で宣言し、境界で一度だけパースできること。

## 撤回の契機

- 保守の停止。
