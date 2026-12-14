# cargo-mutants

## 用途

テストの検出力の弱点を探す mutation の分析。

## 採用

cargo-mutants を既定にする。前提は、プロジェクトが mutation の分析を使うこと。
分析の範囲の選び方と、結果を改善へ返す時点は [process/verification](../../process/verification.md) にある。

## 判断基準

- 検出されなかった mutant と分析の状態を、機械可読の結果と終了コードで報告できること。
- 分析の範囲を変更の diff とパッケージで選べること。

## 撤回の契機

- 保守の停止。
- 機械可読の report の廃止。
