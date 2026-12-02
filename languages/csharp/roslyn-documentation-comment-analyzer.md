# Roslyn documentation-comment analyzer

## 用途

ドキュメントコメントの構文、宣言と tag の機械で判定できる対応、最初の一行の形を検査する。どの宣言に書くかは [conventions](./conventions.md) が扱う。

## 採用

Roslyn の documentation-comment analyzer を既定にする。前提は、C# の実装単位がドキュメントコメントを書くことである。

## 判断基準

- 構文、宣言と tag の対応、最初の一行の形を一律に検査し、違反を検証の入口で止められる。

## 撤回の契機

- Roslyn の analyzer が documentation comment の検査を提供しなくなる。
