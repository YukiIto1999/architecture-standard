# observability

observability が守るのは、障害の後から、事前に決めていない問いを立てて、どの実行で何が起きたかを絞り込めることと、観測を足しても外しても、出力先が止まっても、業務の結果が変わらないことである。これが壊れると、障害の原因をログの文字列とつながらない断片から推測することになり、観測の出力先の不調が業務の失敗になる。
観測（ログ、計測、トレース、エラー報告）は運用のための技術的なイベントで、業務の事実とも説明責任の証跡とも別のものとして扱う。最適化するのは、観測を名前と型の揃ったイベントにし、一つの実行をレイヤーとプロセスを越えて相関でつなぐことである。

- 対象: 観測の出力の形、観測と業務の切り離し、一つの実行に付随してレイヤーとプロセスを越えるメタデータ（トレース、相関 ID、期限、キャンセルのシグナル）の作り方と伝え方（期限とキャンセルの意味と下流への伝播は concurrency、観測に載せてよい個人情報は privacy、利用者から見た目標の指標と性能の計測は service-levels、人を呼ぶアラートとシステムの外からの監視は alerting、業務の事実は messaging、説明責任の証跡は audit-trail）
- 前提: 常に

## 問い

<!-- generated:begin -->

| 問い | 答え | 強さ | 前提 |
|---|---|---|---|
| プロセスの境界を越えて伝播するコンテキストに、何を載せてはならないか。 | [伝播するコンテキストにシークレットと個人情報を載せず、必要な処理へ引数で渡す](./carrier-contents.md) | 必須 | 常に |
| 観測の有無と、観測の出力の成否が、業務の結果を変えないようにするにはどうするか。 | [業務は業務の値だけで判断し、観測の出力は業務から切り離して、出力の成否を業務へ伝えない](./non-invasive-observation.md) | 必須 | 常に |
| 観測を、どの形で出し、何を載せ、どう間引くか。 | [観測は名前と型の揃ったフィールドを持つイベントとして出し、事後に絞り込めるコンテキストと相関 ID を載せる](./structured-events.md) | 既定 | `実行形態: 常駐`、`寿命: 継続する` |
| 一つの実行に付随するメタデータを、どこで作り、どう下流へ伝えるか。 | [実行のメタデータだけをエントリポイントで一度作り、由来と寿命を保って伝える](./unified-request-context.md) | 既定 | 常に |

### 手段

- [non-invasive-observation](./non-invasive-observation.md)
  - [viewer のテレメトリは ui port の背後で収集し、SDK を host の adapter に閉じる](../../means/typescript/viewer.md#viewer-のテレメトリは-ui-port-の背後で収集しsdk-を-host-の-adapter-に閉じる)（means/typescript/viewer.md）
- [structured-events](./structured-events.md)
  - [環境変数の直接の読み取りと、常駐するプロセスの自由文の出力を、BannedApiAnalyzers で設定の解決箇所と console の commands の外で禁止する](../../means/csharp/inspection.md#環境変数の直接の読み取りと常駐するプロセスの自由文の出力をbannedapianalyzers-で設定の解決箇所と-console-の-commands-の外で禁止する)（means/csharp/inspection.md）
  - [観測データは OpenTelemetry の SDK で、セマンティック規約の属性とトレースのコンテキストを付けて出す](../../means/opentelemetry.md#観測データは-opentelemetry-の-sdk-でセマンティック規約の属性とトレースのコンテキストを付けて出す)（means/opentelemetry.md）
  - [目標の指標はサンプリングしないメトリクスから数え、トレースのサンプルから数えるなら確率を `tracestate` で各ステージに運ぶ](../../means/opentelemetry.md#目標の指標はサンプリングしないメトリクスから数えトレースのサンプルから数えるなら確率を-tracestate-で各ステージに運ぶ)（means/opentelemetry.md）
  - [常駐するサーバーと worker のクレートでは、`print!` 系のマクロを lint で止め、観測は構造化したイベントで出す](../../means/rust/inspection.md#常駐するサーバーと-worker-のクレートではprint-系のマクロを-lint-で止め観測は構造化したイベントで出す)（means/rust/inspection.md）
  - [viewer と extension では、`console` への出力を Oxlint で止め、観測データをテレメトリの port から出す](../../means/typescript/inspection.md#viewer-と-extension-ではconsole-への出力を-oxlint-で止め観測データをテレメトリの-port-から出す)（means/typescript/inspection.md）
- [unified-request-context](./unified-request-context.md)
  - [保護を宣言した操作は、宣言を適用するエントリポイントだけを surface と host へ渡す](../../means/skeleton/contracts/adapters.md#保護を宣言した操作は宣言を適用するエントリポイントだけを-surface-と-host-へ渡す)（means/skeleton/contracts/adapters.md）
  - [公開する入力の型を構築するときは受け取った項目を domain の検証付きコンストラクターに通し、保護を適用する位置を公開エントリポイントに設ける](../../means/skeleton/core/application.md#公開する入力の型を構築するときは受け取った項目を-domain-の検証付きコンストラクターに通し保護を適用する位置を公開エントリポイントに設ける)（means/skeleton/core/application.md）
  - [組み立てと起動](../../means/skeleton/surfaces/console/layout.md#組み立てと起動)（means/skeleton/surfaces/console/layout.md）
  - [host は要求を振り分けるだけで、業務判断とマッピングを重複して持たない](../../means/skeleton/surfaces/embedded/layout.md#host-は要求を振り分けるだけで業務判断とマッピングを重複して持たない)（means/skeleton/surfaces/embedded/layout.md）
  - [組み立てと起動](../../means/skeleton/surfaces/server/layout.md#組み立てと起動)（means/skeleton/surfaces/server/layout.md）
  - [組み立てと起動](../../means/skeleton/surfaces/worker/layout.md#組み立てと起動)（means/skeleton/surfaces/worker/layout.md）

<!-- generated:end -->
