# clap

## 用途

CLI の引数の宣言と parse。

## 採用

clap の derive を既定にする。前提は、Rust で console の surface を持つこと。
引数は struct と enum に derive で宣言し、入口で一度だけ parse する。
CLI の入出力の規範は [structure/surfaces/console](../../structure/surfaces/console/layout.md) が扱う。

## 判断基準

- 引数を型で宣言し、境界で一度 parse できること。

## 撤回の契機

- 保守の停止。
