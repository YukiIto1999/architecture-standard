# delivery

delivery は、変更を稼働する系の利用者へどう段階的に届け、どの条件で進め、どう止めて戻すかを決める規範の群である。
成果物の配備と振る舞いの公開を分け、影響の範囲を段ごとに広げて目標の指標で進退を決める。実行中に配る設定とデータも、コードと同じ検証と段階に載せる。

成果物の出所と改竄の防止、配った成果物へ修正を届けることは [supply-chain](../supply-chain/README.md)、戻すか前進の修正かと変更の刻み方は [change](../change/README.md)、flag と設定の分け方は [configuration](../configuration/README.md)、進退の判断に使う目標は [reliability](../reliability/README.md) が持つ。
配備先へ反映する構成は [structure/deploy](../../structure/deploy/layout.md)、リリースの順序は [process/release](../../process/release.md) にある。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [変更は配備と公開を分け、影響を受ける範囲を段階的に広げ、各段で目標の指標を見て進めるか戻すかを決める](./progressive-exposure.md) | 既定 | `寿命: 継続する` で、`利用者: 限られた組織の人 / 不特定` が使う系へ変更を反映する場合。 |
| [実行中の系へ配る設定とデータは、コードと同じ検証と段階的な公開に載せ、読む側は不正な版を拒んで前の版で動き続ける](./runtime-config-rollout.md) | 既定 | 実行中の系へ、成果物とは別の経路で設定かデータを配る系。 |

<!-- generated:end -->
