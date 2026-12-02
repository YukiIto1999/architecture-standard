# legibility

legibility は、読み手がコードから現在の意味を正しく読み取れるようにする原則を置く。
表現の四つの群は、運ぶものを分担する。
名前は業務の概念と要素の役割を（[naming](../naming/README.md)）、コードの構造と本体は現在の振る舞い、責務、不変条件を（この群）、コメントは宣言の契約と採らない理由だけを（[comment](../comment/README.md)）、文書と Git のコミットの件名はコードに表せない理由と読者向けの説明を（[documentation](../documentation/README.md)）運ぶ。
情報の種類ごとの置き場は [information-owners](../documentation/information-owners.md) が定める。

## 規律

- [現在の意味はコメントでなくコードの構造と名前で表し、名前が示さない副作用を持たせない](./code-as-documentation.md) — 既定
- [分割は凝集で決め、大きさのしきい値は見直しの契機に使う](./readability-and-scannability.md) — 既定
