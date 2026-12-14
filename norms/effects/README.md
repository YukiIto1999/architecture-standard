# effects

effects は、副作用をどこに置き、どう表すかを決める規範の群である。
業務の判断は副作用のない核に集めて入出力を外側の殻に置き、処理が核に属するかは推移的な呼び出し先の実際の効果で決める。
値は不変に扱い、処理を変換の合成で組む。
効果システムは必須の機構ではなく、前提が成り立つときの既定のやり方である。

処理の結末（想定内の失敗、欠陥、取り消し）の表し方は [failures](../failures/README.md)、取り消し、期限、合流、資源の意味は [concurrency](../concurrency/README.md) が持つ。

## 語

| 語 | 意味 |
|---|---|
| 実行境界 | host やランタイムが効果を呼び出して実行する入口（プロセスの main、要求の handler、UI の event handler、listener など）。配線を一箇所に集める組立点（[composition-root](../modularity/composition-root.md)）とは別の語で、一つのプロセスに実行境界は複数ありうる |

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [効果システムを採るなら、効果は遅延した記述にして実行境界でだけ実行する](./effect-system.md) | 既定 | 副作用を伴う処理の再試行、合成、資源の安全、依存の差し替えをコードの広い範囲で扱う処理。 |
| [業務の判断を副作用のない核に集め、入出力を外側の殻に置く](./effects-at-boundaries.md) | 既定 | 業務の判断を持つ処理。 |
| [値は不変に扱い、処理を入力から出力を返す変換の合成で組む](./immutable-transformations.md) | 既定 | 業務の意味を持つ値、プロセスや契約の境界を越える値、共有される値。 |
| [処理が核に属するかは、推移的な呼び出し先の実際の効果で決める](./transitive-effect-classification.md) | 既定 | 核と殻を分けるコード。 |

### 手段

- [effect-system](./effect-system.md)
  - [副作用を Effect で記述し、実行境界の EffectRuntime.Run でだけ実行する](../../languages/csharp/connection.md#副作用を-effect-で記述し実行境界の-effectruntimerun-でだけ実行する)（languages/csharp/connection.md）
  - [依存は constructor か能力の interface で受け、プロジェクトの中で一つの形に揃える](../../languages/csharp/connection.md#依存は-constructor-か能力の-interface-で受けプロジェクトの中で一つの形に揃える)（languages/csharp/connection.md）
  - [効果は Future、Result、環境への trait bound で表し、自前の効果の型を重ねない](../../languages/rust/connection.md#効果は-futureresult環境への-trait-bound-で表し自前の効果の型を重ねない)（languages/rust/connection.md）
  - [use-case は依存を環境への trait bound か、port を持つ struct への構成子で受け取る](../../languages/rust/connection.md#use-case-は依存を環境への-trait-bound-かport-を持つ-struct-への構成子で受け取る)（languages/rust/connection.md）
  - [効果の型は、Effect の関数として遅延させ、deferEffect だけで作る](../../languages/typescript/connection.md#効果の型はeffect-の関数として遅延させdefereffect-だけで作る)（languages/typescript/connection.md）
  - [Effect は実行境界で、期限の wrapper を通してだけ実行する](../../languages/typescript/connection.md#effect-は実行境界で期限の-wrapper-を通してだけ実行する)（languages/typescript/connection.md）
- [effects-at-boundaries](./effects-at-boundaries.md)
  - [副作用を Effect で記述し、実行境界の EffectRuntime.Run でだけ実行する](../../languages/csharp/connection.md#副作用を-effect-で記述し実行境界の-effectruntimerun-でだけ実行する)（languages/csharp/connection.md）
  - [domain は同期の関数に保ち、host が公開する非同期 API は Task を返す](../../languages/csharp/coordination.md#domain-は同期の関数に保ちhost-が公開する非同期-api-は-task-を返す)（languages/csharp/coordination.md）
  - [core の domain と application が呼ぶ原始効果を clippy の disallowed_methods で位置ごとに拒む](../../languages/rust/connection.md#core-の-domain-と-application-が呼ぶ原始効果を-clippy-の-disallowed_methods-で位置ごとに拒む)（languages/rust/connection.md）
  - [viewer の telemetry は ui port の背後で収集し、SDK を host の adapter に閉じる](../../languages/typescript/viewer.md#viewer-の-telemetry-は-ui-port-の背後で収集しsdk-を-host-の-adapter-に閉じる)（languages/typescript/viewer.md）
  - [効果システムを採るなら、効果は遅延した記述にして実行境界でだけ実行する](./effect-system.md)（norms/effects/effect-system.md）
  - [外部の副作用は port を通し、停止をまたぐ再試行の状態は進行の状態として port から永続化する](../../structure/core/application.md#外部の副作用は-port-を通し停止をまたぐ再試行の状態は進行の状態として-port-から永続化する)（structure/core/application.md）
  - [観測の仕込みは composition と infrastructure の殻に置く](../../structure/core/composition.md#観測の仕込みは-composition-と-infrastructure-の殻に置く)（structure/core/composition.md）
  - [domain は値と純粋な関数だけで書き、record、wire の型、公開契約の型を参照しない](../../structure/core/domain.md#domain-は値と純粋な関数だけで書きrecordwire-の型公開契約の型を参照しない)（structure/core/domain.md）
  - [adapter は port を実装し、DB driver、HTTP client、ファイルシステム、時刻、乱数、外部 SDK はこの層でだけ使う](../../structure/core/infrastructure.md#adapter-は-port-を実装しdb-driverhttp-clientファイルシステム時刻乱数外部-sdk-はこの層でだけ使う)（structure/core/infrastructure.md）
  - [入口の横断の処理は reverse proxy か gateway の宣言に置いて業務の判断を持たせず、サービスメッシュは各サービスで揃えきれなくなるまで置かない](../../structure/deploy/layout.md#入口の横断の処理は-reverse-proxy-か-gateway-の宣言に置いて業務の判断を持たせずサービスメッシュは各サービスで揃えきれなくなるまで置かない)（structure/deploy/layout.md）
  - [ide は core をプロセス内に組み立てず、ローカルの関心は同梱した埋め込みの surface に任せる](../../structure/runtimes/ide/layout.md#ide-は-core-をプロセス内に組み立てずローカルの関心は同梱した埋め込みの-surface-に任せる)（structure/runtimes/ide/layout.md）
  - [業務の判断を値と純粋な関数に置き、I/O を adapter と入口に置く](../../structure/skeleton.md#業務の判断を値と純粋な関数に置きio-を-adapter-と入口に置く)（structure/skeleton.md）
  - [host は要求を振り分けるだけで、業務判断と写像を複製しない](../../structure/surfaces/embedded/layout.md#host-は要求を振り分けるだけで業務判断と写像を複製しない)（structure/surfaces/embedded/layout.md）
- [immutable-transformations](./immutable-transformations.md)
  - [domain の状態遷移は self を受けて新しい値と起きた事実を返す](../../languages/rust/formation.md#domain-の状態遷移は-self-を受けて新しい値と起きた事実を返す)（languages/rust/formation.md）
  - [値の型は readonly で宣言し、外から受けた可変の object は複製してから保持する](../../languages/typescript/formation.md#値の型は-readonly-で宣言し外から受けた可変の-object-は複製してから保持する)（languages/typescript/formation.md）
  - [集約と値は不変条件を確かめる factory でだけ作り、遷移は新しい状態と出来事の組を返す](../../structure/core/domain.md#集約と値は不変条件を確かめる-factory-でだけ作り遷移は新しい状態と出来事の組を返す)（structure/core/domain.md）
- [transitive-effect-classification](./transitive-effect-classification.md)
  - [core の domain と application が呼ぶ原始効果を clippy の disallowed_methods で位置ごとに拒む](../../languages/rust/connection.md#core-の-domain-と-application-が呼ぶ原始効果を-clippy-の-disallowed_methods-で位置ごとに拒む)（languages/rust/connection.md）
  - [依存は env の型か引数で受け、時刻、乱数、通信の host API は adapter の中でだけ呼ぶ](../../languages/typescript/connection.md#依存は-env-の型か引数で受け時刻乱数通信の-host-api-は-adapter-の中でだけ呼ぶ)（languages/typescript/connection.md）

<!-- generated:end -->
