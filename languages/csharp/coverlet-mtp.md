# coverlet.MTP

## 用途

テストが実行していない箇所を見つけるカバレッジの計測。結果の使い方は [coverage-and-mutation-as-hints](../../principles/verification/coverage-and-mutation-as-hints.md)、計測を使うかどうかは [proportional-verification](../../principles/verification/proportional-verification.md) が持つ。

## 採用

coverlet.MTP を既定にする。前提は、[TUnit](./tunit.md) の実行基盤でテストを走らせることである。branch と line をそれぞれ数え、cobertura の出力を検証の入口の入力にする。

## 判断基準

- 分岐ごとに到達した側と到達しなかった側を数え分ける。
- 採用した実行基盤の拡張として動き、機械可読な report を出す。

## 撤回の契機

- 保守の停止、report の形式の変更、実行基盤との統合の方法の変更。
