# Lean

## 定理の合格は `#print axioms` の一覧で判定し、前提を満たす具体例も名前のある定理にして同じ判定に掛ける

性質の根拠にする定理ごとに `#print axioms` を実行する。`sorryAx` があれば、その定理か依存先の証明が終わっていない。`propext`、`Classical.choice`、`Quot.sound` のほかの公理は、証明に置いた前提として書き残す。
前提を持つ定理には、前提をすべて満たす値があることの定理（`theorem noStale_premise : ∃ x, …`）を並べ、それにも `#print axioms` を実行する。矛盾する前提は、元の定理の公理の一覧に現れない。`example` は名前が残らず、公理の一覧も `comparator` の照合も掛けられないので使わない。
人が読んでいない証明（AI が書いたものなど）は、定理の文を証明とは別のモジュールに `sorry` で書き、`lake comparator --paranoid` で照らす。`comparator.json` の `challenge_module` に文のモジュール、`solution_module` に証明のモジュール、`theorem_names` に前提の定理も含めた定理、`permitted_axioms` に許す公理を書き、二つのモジュールは `lakefile` のライブラリに入れる。Lean 4.35.0 以降と Linux の bubblewrap を使い、`.lake` の無い作業木で、特権の無いユーザーが実行する。
定理の文、文のモジュールが読み込むもの、`comparator.json`、`lakefile`、`lake-manifest.json` は照合の前提になる。証明を書いた側に変えさせず、文が意図した要求かどうかは人が読む。

- 実現する: [formal-model-scope](../principles/verification/formal-model-scope.md)
- 判定:
  - エラーの無いビルドだけを、性質が成り立つ根拠にしている。
  - 公理の一覧に `sorryAx` がある定理を、証明済みとして扱っている。
  - 前提を持つ定理に、前提をすべて満たす値があることの、名前のある定理が無いか、その公理の一覧を確かめていない。
  - 人が読んでいない証明を、`lake comparator --paranoid` で照らさずに根拠にしている。
  - 前提の定理を `theorem_names` に入れずに、`comparator` の `accepted` を根拠にしている。
  - 定理の文、文のモジュールが読み込むもの、`comparator.json`、`lakefile`、`lake-manifest.json` のどれかを、証明を書いた側が変え、人が読んでいない。

### 根拠となる事実

- エディターの印と `lake build` の成功は、依存先の `sorry` を見つけない。`#print axioms` は、定理と依存先が使う公理を並べ、`sorry` を `sorryAx` として示す（[Lean Language Reference, Validating a Lean Proof](https://lean-lang.org/doc/reference/latest/ValidatingProofs/)、2026-12-25 確認）
- 同じ文書は、レビューしていない AI の証明を、利用者を欺きうる証明に含め、その場合は常に `comparator` で確かめることを勧める。悪意がありうる場合は、独立に書かれた複数のカーネルで確かめる `--paranoid` を常に付ける（同上、2026-12-25 確認）
- `h : j.cancelled = true ∧ j.cancelled = false` を前提に置いた定理は証明でき、公理の一覧は `propext` だけになる。前提を満たす値があることの証明は、同じ前提で失敗する（Lean 4.29.1 で実行、2026-12-25 確認）
- その前提を満たす値があると `sorry` で述べた定理を使うと、`example` は警告なしに通り、元の定理の公理の一覧も変わらない。名前のある定理にすると、公理の一覧に `sorryAx` が出る（同上、2026-12-25 確認）
- カーネルの検査を飛ばす設定（`debug.skipKernelTC`）で、型の合わない証明を定理として足したファイルは、`lake build` が成功し、`#print axioms` も `does not depend on any axioms` と答える。`lake comparator --paranoid` は、すべてのカーネルが拒否して落ちる。依存先の `sorry`、許していない公理、文を変えた定理も落ちる（Lean 4.37.1 と bubblewrap 0.12.0 で実行、2026-12-25 確認）
- 矛盾する前提を持つ定理だけを並べると、`comparator` は `accepted` を返す。前提を満たす値がある定理も並べると、その証明が無いので落ちる（同上、2026-12-25 確認）
- `comparator` の保証は、文のモジュールが読み込むもの、`lakefile`、`lake-manifest.json` とその依存が信頼でき、`.lake` が無い状態から始め、特権ユーザーで実行しないことを前提にする。文が書き手の意図に合うかは判定しない（`lake comparator --help`、Lean 4.37.1、2026-12-25 確認）
- `lake comparator` は Lean 4.35.0 で加わった（[Lean 4.35.0 のリリースノート](https://lean-lang.org/doc/reference/latest/releases/v4.35.0/)、2026-12-25 確認）
