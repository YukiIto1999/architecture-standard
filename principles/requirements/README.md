# requirements

requirements は、何を作るかを決める原則を置く。
要件は目的から具体例を通して導き、判断を左右する主張は根拠の種類を分けて推測だけで決めず、要件は観測できる形で書き、仕様そのものの欠陥は実装の合否と別に確かめる。
定めた要件をどの手段で確かめるかは [verification](../verification/README.md) が持つ。

## 規律

- [要件は、候補の手段からでなく目的から具体例を挙げて導く](./purpose-driven-requirements.md) — 既定
- [判断を左右する主張は根拠の種類を分け、推測だけで決めずに確かめてから決める](./evidence-decision-separation.md) — 必須
- [判断を左右する主張を書き残すときは、根拠の種類の語と出典を添える](./evidence-labels.md) — 既定
- [要件と受入条件は、観測できる尺度と判定の基準で書く](./verifiable-requirements.md) — 既定
- [仕様の欠陥は、実装の合否と別に確かめる](./specification-quality.md) — 既定
