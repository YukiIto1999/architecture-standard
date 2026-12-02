# CsCheck

## 用途

入出力の不変量を性質として多くの入力で検査する property-based testing。技法の選択は [verification](../../principles/verification/README.md) が持つ。

## 採用

CsCheck を既定にする。前提は、性質で表せる不変量か状態の遷移を持つことである。状態の遷移は、操作の列を生成して実体とモデルを比べる stateful な形で書く。失敗した seed は回帰のテストに残す。

## 判断基準

- 失敗した入力を最小化し、seed で再現できる。
- 操作の列を生成する stateful な検査を書ける。

## 撤回の契機

- 保守の停止。
