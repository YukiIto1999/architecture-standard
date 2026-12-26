# Lean

## 決定表、状態遷移図、シナリオは、定理が扱う遷移の関数を実行して出し、未決の組合せを拒否と分けて出す

値を列挙できる状態と操作には、すべての値の一覧と、一覧に漏れが無いことの定理（`theorem states_all (s : State) : s ∈ states`）を置く。証明が扱う `step` をすべての組合せに当て、決定表を Markdown の表で、状態遷移図を Mermaid の `stateDiagram-v2` で書き出す。図は拒否と未決を描かないので、必ず表を添える。シナリオは、操作列を `step` に順に当てて、操作ごとの結果を書き出す。画面に出す業務の語は、状態と操作ごとに一つの関数で決める。
仕様を詰める間は、`step` の戻り値を `Except Refusal State` にし、`Refusal` に `undecided` を持たせて、答えの出ていない組合せを一行ずつ書く。`| _, _ => none` のような既定の枝は、決まっていない組合せを拒否として表に出すので書かない。操作する側が起こせない組合せ（送っていない結果の到着）は、拒否とも未決とも別の値にして理由を書く。拒否にすると実装に無い拒否をテストが求め、未決にすると起こらない場面を要求の持ち主に問うことになる。未決が無くなったら `undecided` を型から消し、残りが無いことをコンパイラに確かめさせる。
数量や金額のように値を列挙しきれないものは、値から区分（結果を分ける条件の組）を決める関数を書き、表の行を区分にして、区分の境界の両側の値で `step` を実行する。漏れが無いことの定理は、値でなく区分の一覧に置く。表を出すために、値の型へ上限を足さない。
列挙できる状態も、行が多くて人が読めなければ、状態から行の名前を決める関数で行にまとめる。書き出す前に、同じ行の状態が、表に出すどの操作でも同じ種類の結果（進む、拒否、起こせない、未決）になることを実行して確かめ、ならなければ書き出しを止める。種類が同じでも進む先か拒否の理由が状態で違う欄には、違う結果をすべて並べる。混ざった行や、代表の一つだけを出した欄は、一方の状態の結果だけを人に判定させる。

- 実現する: [formal-model-as-specification](../principles/requirements/formal-model-as-specification.md)
- 前提: Lean のモデルに、実行できる遷移の関数がある
- 判定:
  - 決定表、状態遷移図、シナリオの結果が、定理が扱う関数と別に書かれている。
  - 列挙できる状態と操作の一覧か、列挙しきれない値の区分の一覧に、漏れが無いことの定理が無い。
  - 未決の組合せが、拒否として表に出ているか、表に出ていない。
  - 起こせない組合せが、拒否か未決として表に出ている。
  - 状態を行にまとめた表に、同じ行の状態が同じ種類の結果になることの検査が無いか、状態で違う結果の一部だけを出した欄がある。
  - 未決が無いとした仕様の `Refusal` に、`undecided` が残っている。

### 根拠となる事実

- 下の例の `step` から、六つの組合せの表と、二つの遷移の図が出て、キャンセル済みの状態に結果が届く組合せは「未決」になる（Lean 4.29.1 で実行、2026-12-26 確認）
- その組合せの行を消すと `Missing cases: State.cancelled, Op.arrive` で、`Refusal` から `undecided` を消すとそれを使う行で、ファイルのコンパイルが落ちる（同上、2026-12-26 確認）
- 状態の一覧から `.cancelled` を抜くと、`states_all` の証明が落ちる（同上、2026-12-26 確認）
- 既存の業務システムの仕様を 196 の状態と 15 の操作で書いたモデルで、確定できる状態とできない状態を一つの行にまとめると、同じ行の結果を比べる検査が書き出しを止めた。2,940 の組合せのうち 448 は起こせない組合せだった（Lean 4.29.1 で実行、2026-12-26 確認）

### 例

```lean
inductive Refusal | notAllowed | undecided

def step : State → Op → Except Refusal State
  | .running, .cancel => .ok .cancelled
  | .running, .arrive => .ok .done
  | .done, .cancel => .error .notAllowed
  | .done, .arrive => .error .notAllowed
  | .cancelled, .cancel => .error .notAllowed
  | .cancelled, .arrive => .error .undecided

def states : List State := [.running, .done, .cancelled]
theorem states_all (s : State) : s ∈ states := by cases s <;> decide

def cell (s : State) (o : Op) : String := match step s o with
  | .ok t => if t = s then "変わらない" else t.label
  | .error .notAllowed => "拒否する"
  | .error .undecided => "未決"
```

## 定理の合格は `#print axioms` の一覧で判定し、前提を満たす具体例も名前のある定理にして同じ判定に掛ける

性質の根拠にする定理ごとに `#print axioms` を実行する。`sorryAx` があれば、その定理か依存先の証明が終わっていない。`propext`、`Classical.choice`、`Quot.sound` のほかの公理は、証明に置いた前提として書き残す。
前提を持つ定理には、前提をすべて満たす値があることの定理（`theorem noStale_premise : ∃ x, …`）を並べ、それにも `#print axioms` を実行する。矛盾する前提は、元の定理の公理の一覧に現れない。`example` は名前が残らず、公理の一覧も `comparator` の照合も掛けられないので使わない。
人が読んでいない証明（AI が書いたものなど）は、定理の文を証明とは別のモジュールに `sorry` で書き、`lake comparator --paranoid` で照らす。`comparator.json` の `challenge_module` に文のモジュール、`solution_module` に証明のモジュール、`theorem_names` に前提の定理も含めた定理、`permitted_axioms` に許す公理を書き、二つのモジュールは `lakefile` のライブラリに入れる。Lean 4.35.0 以降と Linux の bubblewrap を使い、`.lake` の無い作業木で、特権の無いユーザーが実行する。
定理の文、文のモジュールが読み込むもの、`comparator.json`、`lakefile`、`lake-manifest.json` は照合の前提になる。証明を書いた側に変えさせず、文が意図した要求かどうかは人が読む。

- 実現する: [formal-model-scope](../principles/requirements/formal-model-scope.md)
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

## 証明したモデルは実行ファイルにし、実装へ流したのと同じ操作列の観測を比べるテストオラクルに使う

モデルの遷移を、証明が扱う関数そのもの（`def step : State → Op → Option State`）で書き、拒否する操作を `none` で返す。契約が拒否の理由を区別するなら、`Except` で理由を返す。`lean_exe` のエントリポイントは、標準入力の操作列を読んで `step` を順に当て、操作ごとに、結果（受理か拒否）と操作の後の状態を返すだけにする。拒否なら、変わらない状態を返す。実装の言語のプロパティベーステストが操作列を生成し、同じ列を実装と実行ファイルに流して、操作ごとに比べる。

- 実現する: [model-based-state-testing](../principles/verification/model-based-state-testing.md)、[formal-model-as-specification](../principles/requirements/formal-model-as-specification.md)
- 前提: Lean のモデルに、実行できる遷移の関数がある
- 判定:
  - 実装との比較に使う関数が、定理が扱う関数と別に書かれている。
  - 実行ファイルのエントリポイントが、遷移か拒否を自分で判断している。
  - 操作列の最後の状態だけを比べ、操作ごとの観測を比べていない。
  - 拒否を比べて、拒否の後の状態を比べていない。

### 根拠となる事実

- キャンセルしたジョブに結果を反映しないことを証明した `step` を実行ファイルにし、Hypothesis が生成した操作列で Python の実装と比べると、正しい実装は長さ 6 以下の全 127 列で合格し、キャンセルの照合を外した実装は `cancel, arrive` に縮んだ反例で落ちた（Lean 4.37.1 で実行、2026-12-25 確認）
- 二度目のキャンセルを拒否しながら状態を `running` に戻す実装は、拒否の後の状態も比べると `cancel, cancel` で落ちた。結果だけを返す比較では、この列は合格する（同上、2026-12-25 確認）
- Cedar は、Lean のモデルと Rust の実装に同じ入力を流して比べる（[Disselkoen ほか "How We Built Cedar: A Verification-Guided Approach"](https://arxiv.org/abs/2407.01688)、2026-12-25 確認）

### 例

```lean
def step : State → Op → Option State
  | .running, .cancel => some .cancelled
  | .running, .arrive => some .done
  | .cancelled, .arrive => some .cancelled
  | _, _ => none

theorem cancelled_final (op : Op) (s : State) (h : step .cancelled op = some s) : s = .cancelled := by
  cases op <;> simp [step] at h <;> exact h.symm
theorem cancelled_final_premise : ∃ op s, step .cancelled op = some s := ⟨.arrive, .cancelled, rfl⟩
#print axioms cancelled_final
#print axioms cancelled_final_premise
```
