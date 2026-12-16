# effects

effects は、副作用をどこに置き、どう表すかを決める規範のグループである。
業務の判断は副作用のないコアに集め、入出力を外側のシェルに置く。処理がコアに属するかは、推移的な呼び出し先が実際に起こす副作用で決める。ここでのコアとシェルは Functional Core, Imperative Shell のコアとシェルであり、structure の単位の core とは別である。
値は不変に扱い、処理を変換の合成で組む。
effect system は必須の機構ではなく、前提が成り立つときの既定のやり方である。

処理の結末（想定内の失敗、欠陥、キャンセル）の表し方は [failures](../failures/README.md) が、キャンセル、期限、待ち合わせ（join）、リソースの意味は [concurrency](../../concerns/concurrency/README.md) が定める。

- 対象: 副作用の置き場と表し方

## 語

| 語 | 意味 |
|---|---|
| エントリポイント | ホストやランタイムが副作用を実行する呼び出しの起点（プロセスの `main`、リクエストのハンドラー、UI のイベントハンドラー、リスナーなど）。配線を一箇所に集めるコンポジションルート（[composition-root](../modularity/composition-root.md)）とは別の語で、一つのプロセスにエントリポイントは複数ありうる |

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [effect system を採るなら、副作用は遅延した記述にしてエントリポイントでだけ実行する](./effect-system.md) | 既定 | 副作用を伴う処理の再試行、合成、リソースの安全、依存の差し替えをコードの広い範囲で扱う処理。 |
| [業務の判断を副作用のないコアに集め、入出力を外側のシェルに置く](./effects-at-boundaries.md) | 既定 | 業務の判断を持つ処理。 |
| [値は不変に扱い、処理を入力から出力を返す変換の合成で組む](./immutable-transformations.md) | 既定 | 業務の意味を持つ値、プロセスや契約の境界を越える値、共有される値。 |
| [処理がコアに属するかは、推移的な呼び出し先が実際に起こす副作用で決める](./transitive-effect-classification.md) | 既定 | コアとシェルを分けるコード。 |

### 手段

- [effect-system](./effect-system.md)
  - [副作用を Effect で記述し、エントリポイントの EffectRuntime.Run でだけ実行する](../../means/csharp/connection.md#副作用を-effect-で記述しエントリポイントの-effectruntimerun-でだけ実行する)（means/csharp/connection.md）
  - [依存はコンストラクターか能力のインターフェースで受け、プロジェクトの中で一つの形に揃える](../../means/csharp/connection.md#依存はコンストラクターか能力のインターフェースで受けプロジェクトの中で一つの形に揃える)（means/csharp/connection.md）
  - [副作用は Future、Result、型引数のトレイト境界で表し、自前の Effect 型を重ねない](../../means/rust/connection.md#副作用は-futureresult型引数のトレイト境界で表し自前の-effect-型を重ねない)（means/rust/connection.md）
  - [use-case は依存を、型引数のトレイト境界か、port を持つ構造体のコンストラクターで受け取る](../../means/rust/connection.md#use-case-は依存を型引数のトレイト境界かport-を持つ構造体のコンストラクターで受け取る)（means/rust/connection.md）
  - [Effect 型は、`Effect` の関数として遅延させ、`deferEffect` だけで作る](../../means/typescript/connection.md#effect-型はeffect-の関数として遅延させdefereffect-だけで作る)（means/typescript/connection.md）
  - [`Effect` はエントリポイントで、期限のラッパーを通してだけ実行する](../../means/typescript/connection.md#effect-はエントリポイントで期限のラッパーを通してだけ実行する)（means/typescript/connection.md）
- [effects-at-boundaries](./effects-at-boundaries.md)
  - [副作用を Effect で記述し、エントリポイントの EffectRuntime.Run でだけ実行する](../../means/csharp/connection.md#副作用を-effect-で記述しエントリポイントの-effectruntimerun-でだけ実行する)（means/csharp/connection.md）
  - [domain は同期の関数に保ち、host が公開する非同期 API は Task を返す](../../means/csharp/coordination.md#domain-は同期の関数に保ちhost-が公開する非同期-api-は-task-を返す)（means/csharp/coordination.md）
  - [core の domain と application が呼ぶ、副作用を直接起こす API を Clippy の `disallowed_methods` で位置ごとに拒む](../../means/rust/connection.md#core-の-domain-と-application-が呼ぶ副作用を直接起こす-api-を-clippy-の-disallowed_methods-で位置ごとに拒む)（means/rust/connection.md）
  - [業務の判断を値と純粋な関数に置き、I/O を adapter とエントリポイントに置く](../../means/skeleton/README.md#業務の判断を値と純粋な関数に置きio-を-adapter-とエントリポイントに置く)（means/skeleton/README.md）
  - [外部の副作用は port を通し、停止をまたぐ再試行の状態は進行の状態として port から永続化する](../../means/skeleton/core/application.md#外部の副作用は-port-を通し停止をまたぐ再試行の状態は進行の状態として-port-から永続化する)（means/skeleton/core/application.md）
  - [観測の計装は composition と infrastructure のシェルに置く](../../means/skeleton/core/composition.md#観測の計装は-composition-と-infrastructure-のシェルに置く)（means/skeleton/core/composition.md）
  - [一つの集約に属さない業務の規則は、domain の純粋な関数に置き、use-case はその結果で手順を進める](../../means/skeleton/core/domain.md#一つの集約に属さない業務の規則はdomain-の純粋な関数に置きuse-case-はその結果で手順を進める)（means/skeleton/core/domain.md）
  - [domain は値と純粋な関数だけで書き、レコード、wire の型、公開契約の型を参照しない](../../means/skeleton/core/domain.md#domain-は値と純粋な関数だけで書きレコードwire-の型公開契約の型を参照しない)（means/skeleton/core/domain.md）
  - [adapter は port を実装し、DB ドライバー、HTTP クライアント、ファイルシステム、時刻、乱数、外部 SDK はこの層でだけ使う](../../means/skeleton/core/infrastructure.md#adapter-は-port-を実装しdb-ドライバーhttp-クライアントファイルシステム時刻乱数外部-sdk-はこの層でだけ使う)（means/skeleton/core/infrastructure.md）
  - [入口の横断的な処理はリバースプロキシかゲートウェイの宣言に置いて業務の判断を持たせず、サービスメッシュは各サービスで揃えきれなくなるまで導入しない](../../means/skeleton/deploy/layout.md#入口の横断的な処理はリバースプロキシかゲートウェイの宣言に置いて業務の判断を持たせずサービスメッシュは各サービスで揃えきれなくなるまで導入しない)（means/skeleton/deploy/layout.md）
  - [ide は core をプロセス内に組み立てず、ローカルの関心は同梱した埋め込みの surface に任せる](../../means/skeleton/runtimes/README.md#ide-は-core-をプロセス内に組み立てずローカルの関心は同梱した埋め込みの-surface-に任せる)（means/skeleton/runtimes/README.md）
  - [エントリポイントは業務判断を持たず、core の公開エントリポイントか remote の操作へ渡す](../../means/skeleton/surfaces/README.md#エントリポイントは業務判断を持たずcore-の公開エントリポイントか-remote-の操作へ渡す)（means/skeleton/surfaces/README.md）
  - [host は要求を振り分けるだけで、業務判断とマッピングを重複して持たない](../../means/skeleton/surfaces/embedded/layout.md#host-は要求を振り分けるだけで業務判断とマッピングを重複して持たない)（means/skeleton/surfaces/embedded/layout.md）
  - [viewer のテレメトリは ui port の背後で収集し、SDK を host の adapter に閉じる](../../means/typescript/viewer.md#viewer-のテレメトリは-ui-port-の背後で収集しsdk-を-host-の-adapter-に閉じる)（means/typescript/viewer.md）
  - [effect system を採るなら、副作用は遅延した記述にしてエントリポイントでだけ実行する](./effect-system.md)（principles/effects/effect-system.md）
- [immutable-transformations](./immutable-transformations.md)
  - [domain の状態遷移は `self` を受けて新しい値と起きた事実を返す](../../means/rust/formation.md#domain-の状態遷移は-self-を受けて新しい値と起きた事実を返す)（means/rust/formation.md）
  - [集約と値は不変条件を確かめるファクトリでだけ作り、遷移は新しい状態とイベントの組を返す](../../means/skeleton/core/domain.md#集約と値は不変条件を確かめるファクトリでだけ作り遷移は新しい状態とイベントの組を返す)（means/skeleton/core/domain.md）
  - [値の型は `readonly` で宣言し、外から受けた可変のオブジェクトはコピーしてから保持する](../../means/typescript/formation.md#値の型は-readonly-で宣言し外から受けた可変のオブジェクトはコピーしてから保持する)（means/typescript/formation.md）
- [transitive-effect-classification](./transitive-effect-classification.md)
  - [core の domain と application が呼ぶ、副作用を直接起こす API を Clippy の `disallowed_methods` で位置ごとに拒む](../../means/rust/connection.md#core-の-domain-と-application-が呼ぶ副作用を直接起こす-api-を-clippy-の-disallowed_methods-で位置ごとに拒む)（means/rust/connection.md）
  - [依存は `env` の型か引数で受け、時刻、乱数、通信の host API は adapter の中でだけ呼ぶ](../../means/typescript/connection.md#依存は-env-の型か引数で受け時刻乱数通信の-host-api-は-adapter-の中でだけ呼ぶ)（means/typescript/connection.md）

<!-- generated:end -->
