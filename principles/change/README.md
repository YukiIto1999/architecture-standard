# change

change は、コードと設定の変更を、どの大きさに刻み、いつ確定させ、利用者へどう段階的に届けて戻せるようにするかを決める規範のグループである。
変更の各ステップは戻せる大きさにし、戻れなくなるステップの前には戻す先と新旧の照合を用意する。
方針を変えたら、同じ知識を表す箇所へ波及させる。触れた範囲は改善し、目的と因果関係のない改善は別の変更に分ける。
変更は短命のブランチからメインブランチへ頻繁に統合し、メインブランチをいつでもリリースできる状態に保つ。稼働中のシステムの置き換えは、旧システムの振る舞いを照合の基準にして機能ごとに移す。
使い捨ての実験は根拠を得るためだけに使い、判定の基準と期限を先に決める。
稼働するシステムへは、成果物のデプロイと振る舞いの公開を分け、影響の範囲をステージごとに広げ、目標の指標で進めるか戻すかを決める。実行中に配る設定とデータも、コードと同じ検証と段階的な公開に載せる。

利用者が依存する形を変えるときに何を保つかは [compatibility](../../concerns/compatibility/README.md) が、保存したデータのスキーマと置き場の移し方は [migration](../../concerns/migration/README.md) が決める。
成果物の出所と改ざんの防止は [dependencies](../dependencies/README.md)、配った成果物へ修正を届けることは [vulnerabilities](../../concerns/vulnerabilities/README.md)、フラグと設定の分け方は [configuration](../../concerns/configuration/README.md)、進退の判断に使う目標は [service-levels](../../concerns/service-levels/README.md) が扱う。
デプロイ先へ反映する構成は [means/skeleton/deploy](../../means/skeleton/deploy/layout.md)、リリースの順序は [process/release](../../process/release.md) にある。

- 対象: コードと設定の変更の刻み方、確定、段階的な反映、戻し方

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [使い捨ての実験は根拠を得るためだけに使い、採る案は設計へ戻して検証し、実験でも承認と信頼境界を緩めない](./throwaway-experiments.md) | 必須 | 決定の根拠を得るための実験を行うとき。 |
| [移行で戻れなくなるステップの前に、戻る先を用意し、新旧の意味と値を照合してから進む](./verify-before-no-return.md) | 必須 | `永続データ: 作り直せない`。 |
| [方針の変更は同じ知識を持つ全箇所へ波及させ、古い方式を残さない](./consistent-propagation.md) | 既定 | 方針を変える変更。 |
| [戻せる決定は速く下し、戻せない決定は、それを固定する実装の直前まで根拠を集めて決める](./defer-decisions.md) | 既定 | 設計の判断を下す場面。 |
| [変更は短命のブランチからメインブランチへ頻繁に統合し、メインブランチをリリースできる状態に保ち、共有した履歴を書き換えない](./frequent-trunk-integration.md) | 既定 | バージョン管理のリポジトリで、変更をメインブランチへ統合する作業。 |
| [触れた範囲は来たときより良くし、目的と因果のない改善は別の変更に分ける](./improve-touched-scope.md) | 既定 | コードに触れる変更。 |
| [変更の各ステップは、セーフティネットの検査が通る状態を保ったまま、そのまま戻せる大きさにする](./incremental-reversible-change.md) | 既定 | 稼働中のシステムか、`永続データ: 作り直せない` のシステムか、`外部の利用者: いる` のシステムに触れる変更。 |
| [稼働中のシステムの置き換えは、旧システムの振る舞いを洗い出して照合の基準にし、忠実さの線を決めてから、機能ごとに経路を切り替えて移す](./legacy-replacement.md) | 既定 | `寿命: 継続する` の稼働中のシステムを、別の実装か基盤で置き換える場面。 |
| [変更はデプロイと公開を分け、影響を受ける範囲を段階的に広げ、各ステージで目標の指標を見て進めるか戻すかを決める](./progressive-exposure.md) | 既定 | `寿命: 継続する` で、`利用者: 特定の人 / 不特定多数` が使うシステムへ変更を反映する場合。 |
| [実行中のシステムへ配る設定とデータは、コードと同じ検証と段階的な公開に載せ、読む側は不正なバージョンを拒んで前のバージョンで動き続ける](./runtime-config-rollout.md) | 既定 | 実行中のシステムへ、成果物とは別の経路で設定かデータを配るシステム。 |

### 手段

- [frequent-trunk-integration](./frequent-trunk-integration.md)
  - [並行して作業する作業者は作業ツリーと短命のブランチを分け、メインブランチへ頻繁に統合する](../../means/git.md#並行して作業する作業者は作業ツリーと短命のブランチを分けメインブランチへ頻繁に統合する)（means/git.md）
  - [公開済みの履歴は書き換えず、やむを得ないときは確かめた古い OID を条件にプッシュする](../../means/git.md#公開済みの履歴は書き換えずやむを得ないときは確かめた古い-oid-を条件にプッシュする)（means/git.md）
  - [誤ってコミットした巨大なファイルは、共有の前なら履歴から除き、共有の後は書き換えのコストと比べて決める](../../means/git.md#誤ってコミットした巨大なファイルは共有の前なら履歴から除き共有の後は書き換えのコストと比べて決める)（means/git.md）
- [improve-touched-scope](./improve-touched-scope.md)
  - [一つのコミットは一つの目的と一つの取り消し理由にし、単独で検証を通す](../../means/git.md#一つのコミットは一つの目的と一つの取り消し理由にし単独で検証を通す)（means/git.md）
- [incremental-reversible-change](./incremental-reversible-change.md)
  - [一つのコミットは一つの目的と一つの取り消し理由にし、単独で検証を通す](../../means/git.md#一つのコミットは一つの目的と一つの取り消し理由にし単独で検証を通す)（means/git.md）
  - [delivery はバージョンを付けた不変の成果物を望ましい状態として反映し、戻すときは前のバージョンの宣言へ戻す](../../means/skeleton/deploy/layout.md#delivery-はバージョンを付けた不変の成果物を望ましい状態として反映し戻すときは前のバージョンの宣言へ戻す)（means/skeleton/deploy/layout.md）
  - [セーフティネットの無い既存のコードは、変える場所の近くの継ぎ目でテストに入れ、現行の振る舞いを観測して固定してから変える](../test-code/characterize-before-change.md)（principles/test-code/characterize-before-change.md）
  - [テストは公開のエントリポイントから外部で観測できる結果を単位にし、一つのテストで一つの結果を確かめる](../test-code/public-behavior-tests.md)（principles/test-code/public-behavior-tests.md）
  - [テストは結果を左右する入力を本文に明示し、失敗したときに期待、実際、入力を出力する](../test-code/self-explaining-tests.md)（principles/test-code/self-explaining-tests.md）
  - [テストダブルは自分の語彙で定義した外部の境界に限って置き、振る舞いを持つ代替の上で得た結果は代替の忠実さに依存する主張として扱う](../test-code/test-doubles-at-external-edges.md)（principles/test-code/test-doubles-at-external-edges.md）
  - [テストが含む範囲は、確かめる性質を壊しうる原因をすべて含む最も小さい範囲にする](../test-code/test-scope-by-failure-causes.md)（principles/test-code/test-scope-by-failure-causes.md）
  - [振る舞いを足すか変えるときは、確かめる場合の一覧を先に作り、一件ずつ使う側から落ちるテストを書いて通し、実装の判断は通った後の整理に分ける](../test-code/tests-before-implementation.md)（principles/test-code/tests-before-implementation.md）

<!-- generated:end -->
