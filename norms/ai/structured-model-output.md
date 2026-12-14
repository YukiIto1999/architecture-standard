## model の出力は構造で受けて境界で検証し、業務の語へ訳してから業務の判断に使う

model の出力を処理に使うときは、自由文でなく構造（JSON schema、文法、列挙）で受け、受けた側で parse して型に変える（[parse-at-boundary](../types/parse-at-boundary.md)）。生成を schema で縛る機能があっても、値の意味（存在しない識別子、範囲の外の数、矛盾する組）は誤りうるので、境界の検証を省かない。
model とのやりとりは、自分の語と不確かさを持つ別のコンテキストとして扱い、訳す層で業務の語と型に写す（[context-relationships](../architecture/context-relationships.md)）。業務の core は model の応答の形を知らない。
検証に落ちた出力は、誤りを添えて回数の上限の内で再試行し、上限を越えたら想定内の失敗として返す（[typed-expected-failures](../failures/typed-expected-failures.md)）。この再試行は [retry-budget](../resilience/retry-budget.md) の上限に数える。

- 強さ: 既定
- 前提: `確率的な部品: あり` の系で、model の出力を値として処理か業務の判断に使うとき。
- 引き換え: schema と訳す層を保守する手間と、検証で落ちた出力を再試行する費用。
- 詳細化する: [parse-at-boundary](../types/parse-at-boundary.md)
- 判定:
  - model の自由文を、正規表現か文字列の切り出しで値にしている。
  - 生成を schema で縛ったことを理由に、受けた側の検証を省いている。
  - model の応答の型が、業務の core に現れる。
  - 検証に落ちた出力の再試行に上限が無い。
