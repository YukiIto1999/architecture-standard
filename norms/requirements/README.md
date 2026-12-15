# requirements

requirements は、何を作るかを決める規範のグループである。
要件は候補の手段でなく目的から具体例を通して導き、観測できる尺度と判定の基準で書き、仕様そのものの欠陥は実装の合否と別に確かめる。
利用者の行動を変えるための機能は成果の仮説として扱い、作る前に書いた判定基準で確かめる。

定めた要件をどの技法で確かめるかは [verification](../verification/README.md) で定める。
判断を左右する主張の根拠の扱いは、process の契約の [主張には観測を対応させ、確かめられなかったことは未確認と書く](../../process/README.md#主張には観測を対応させ確かめられなかったことは未確認と書く) で定める。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [利用者の行動を変えるための機能は成果の仮説として扱い、作る前に期待する指標の変化と判定基準を書き、比較できる測り方で判定する](./outcome-hypotheses.md) | 既定 | `寿命: 継続する` で `利用者: 特定の人 / 不特定多数` のシステムに、利用者の行動か業務の結果を変えるための機能を足す場面。 |
| [要件は、候補の手段からでなく目的から具体例を挙げて導く](./purpose-driven-requirements.md) | 既定 | 要件を定めるか見直す場面。 |
| [仕様の欠陥は、実装の合否と別に確かめる](./specification-quality.md) | 既定 | 受入条件や契約を定めるとき、実装が仕様に合格しても目的に合わないとき、どう実装しても受入条件を満たせないときに適用される。 |
| [要件と受入条件は、観測できる尺度と判定の基準で書く](./verifiable-requirements.md) | 既定 | 受入の判定に使う要件。 |

### 手段

- [verifiable-requirements](./verifiable-requirements.md)
  - [業務の受入条件は、拒否と境界値を含めて、テストの前に期待結果を決めた実行可能な例に書き、修正では同じ例を更新する](../verification/executable-specification.md)（norms/verification/executable-specification.md）

<!-- generated:end -->
