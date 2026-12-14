# contracts

contracts は、外の利用側との契約をどう表し、どこから導くかを決める規範の群である。
契約の型は業務モデルの型と別に持って境界で写し、契約の両端のコードは一つの正本から導き、格納と転送の表現は値の範囲、精度、不在、変種を黙って狭めない。

契約を変えるときに何を保つかは [compatibility](../compatibility/README.md)、呼び出しの面での誤りと頁の意味は [apis](../apis/README.md)、event の契約は [messaging](../messaging/README.md) が持つ。
HTTP での実現は [structure/contracts/http](../../structure/contracts/http.md) が持つ。

## 規範

- [外の利用側との契約の型は業務モデルの型と別に持ち、境界で写す](./contract-model-separation.md) — 既定
- [契約の両端のコードは一つの契約の正本から導き、導いた結果を手で補わない](./single-contract-source.md) — 既定
- [業務の意味のモデルと、格納や転送の表現を分ける](./logical-physical-separation.md) — 既定
- [契約と保存の表現は、値の範囲、精度、不在、変種を業務の値のまま保ち、黙って狭めない](./unambiguous-values.md) — 必須
