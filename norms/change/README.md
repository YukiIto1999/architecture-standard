# change

change は、既にあるものを変えるとき、変更をどの順でどの大きさに刻み、決定をいつ下すかを決める規範の群である。
変更の一段は戻せる大きさにし、戻れなくなる段の前には戻る先と新旧の照合を用意する。
変えた方針は同じ知識を持つ箇所へ波及させ、触れた範囲は改善し、目的と因果のない改善は分ける。
変更は短命の branch から主幹へ頻繁に統合し、主幹を配れる状態に保つ。稼働中の系の置き換えは、旧系の振る舞いを照合の基準にして機能ごとに移す。
使い捨ての実験は根拠を得るためだけに使い、判定の線と期限を先に決める。

利用側が依存する形を変えるときに何を保つかは [compatibility](../compatibility/README.md)、保存の形と置き場の移し方は [migration](../migration/README.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [使い捨ての実験は根拠を得るためだけに使い、採る案は設計へ戻して検証し、実験でも承認と信頼境界を緩めない](./throwaway-experiments.md) | 必須 | 決定の根拠を得るための実験を行うとき。 |
| [移行で戻れなくなる段の前に、戻る先を用意し、新旧の意味と値を照合してから進む](./verify-before-no-return.md) | 必須 | `永続データ: 作り直せない`。 |
| [方針の変更は同じ知識を持つ全箇所へ波及させ、旧い方式を残さない](./consistent-propagation.md) | 既定 | 方針を変える変更。 |
| [戻せる決定は速く下し、戻せない決定は、それを固定する実装の直前まで根拠を集めて決める](./defer-decisions.md) | 既定 | 設計の判断を下す場面。 |
| [変更は短命の branch から主幹へ頻繁に統合し、主幹を配れる状態に保ち、共有した履歴を書き換えない](./frequent-trunk-integration.md) | 既定 | 版管理のリポジトリで、変更を主幹へ統合する作業。 |
| [触れた範囲は来たときより良くし、目的と因果のない改善は別の変更に分ける](./improve-touched-scope.md) | 既定 | コードに触れる変更。 |
| [変更の一段は、安全網の緑を保ったまま、そのまま戻せる大きさにする](./incremental-reversible-change.md) | 既定 | 稼働中の系か、`永続データ: 作り直せない` の系か、`外の利用側: いる` の系に触れる変更。 |
| [稼働中の系の置き換えは、旧系の振る舞いを回収して照合の基準にし、忠実さの線を決めてから、機能ごとに経路を切り替えて移す](./legacy-replacement.md) | 既定 | `寿命: 継続する` の稼働中の系を、別の実装か基盤で置き換える場面。 |

### 手段

- [frequent-trunk-integration](./frequent-trunk-integration.md)
  - [並行の作業者は作業ツリーと短命の branch を分け、主幹へ頻繁に統合する](../../tools/build/git.md#並行の作業者は作業ツリーと短命の-branch-を分け主幹へ頻繁に統合する)（tools/build/git.md）
  - [公開済みの履歴は書き換えず、やむを得ないときは確かめた旧い OID を条件に push する](../../tools/build/git.md#公開済みの履歴は書き換えずやむを得ないときは確かめた旧い-oid-を条件に-push-する)（tools/build/git.md）
  - [誤ってコミットした巨大なファイルは、共有の前なら履歴から除き、共有の後は書き換えの費用と比べて決める](../../tools/build/git.md#誤ってコミットした巨大なファイルは共有の前なら履歴から除き共有の後は書き換えの費用と比べて決める)（tools/build/git.md）
- [improve-touched-scope](./improve-touched-scope.md)
  - [一つのコミットは一つの目的と一つの取り消し理由にし、単独で検証を通す](../../tools/build/git.md#一つのコミットは一つの目的と一つの取り消し理由にし単独で検証を通す)（tools/build/git.md）
- [incremental-reversible-change](./incremental-reversible-change.md)
  - [安全網の無い既存のコードは、変える場所の近くの継ぎ目でテストに入れ、現行の振る舞いを観測して固定してから変える](../verification/characterize-before-change.md)（norms/verification/characterize-before-change.md）
  - [テストは公開の入口から外で観測できる結果を単位にし、一つのテストで一つの結果を確かめる](../verification/public-behavior-tests.md)（norms/verification/public-behavior-tests.md）
  - [テストは結果を左右する入力を本文に明示し、失敗したときに期待、実際、入力を出力する](../verification/self-explaining-tests.md)（norms/verification/self-explaining-tests.md）
  - [テストダブルは自分の語彙の外部の境界に限って置き、振る舞いを持つ代わりの上の結果は代わりの忠実さに依る主張として扱う](../verification/test-doubles-at-external-edges.md)（norms/verification/test-doubles-at-external-edges.md）
  - [テストが含む範囲は、確かめる性質を壊しうる原因をすべて含む最も小さい範囲にする](../verification/test-scope-by-failure-causes.md)（norms/verification/test-scope-by-failure-causes.md）
  - [振る舞いを足すか変えるときは、確かめる場合の一覧を先に作り、一件ずつ使う側から落ちるテストを書いて通し、実装の判断は通った後の整理に分ける](../verification/tests-before-implementation.md)（norms/verification/tests-before-implementation.md）
  - [delivery は版を付けた不変の成果物を desired state として反映し、戻すときは前の版の宣言へ戻す](../../structure/deploy/layout.md#delivery-は版を付けた不変の成果物を-desired-state-として反映し戻すときは前の版の宣言へ戻す)（structure/deploy/layout.md）
  - [一つのコミットは一つの目的と一つの取り消し理由にし、単独で検証を通す](../../tools/build/git.md#一つのコミットは一つの目的と一つの取り消し理由にし単独で検証を通す)（tools/build/git.md）

<!-- generated:end -->
