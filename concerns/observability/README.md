# observability

observability は、何をどの形で観測し、観測を業務とどう切り離すかを決める規範のグループである。
観測（ログ、計測、トレース、エラー報告）は運用のための技術的なイベントで、業務事実（[messaging](../messaging/README.md)）とも、説明責任の証跡（[audit-trail](../audit-trail/README.md)）とも別である。
一つの実行に付随してレイヤーとプロセスを越えるメタデータ（トレース、相関 ID、期限、キャンセルのシグナル）の作り方、伝え方、載せる内容もこのグループで扱う。

期限とキャンセルの意味と下流への伝播は [concurrency](../concurrency/README.md)、観測に載せる個人情報は [minimize-personal-data](../privacy/minimize-personal-data.md)、観測の指標で定める目標と性能の計測は [service-levels](../service-levels/README.md)、人を呼び出すアラートとシステム外部からの監視は [alerting](../alerting/README.md) で扱う。

- 対象: 何をどの形で観測し、観測を業務とどう切り離すか
- 前提: 常に

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [伝播するコンテキストにシークレットと個人情報を載せず、必要な処理へ引数で渡す](./carrier-contents.md) | 必須 | `呼び出し元: 別プロセスか別マシン` か、外部のサービスを呼ぶシステム。 |
| [業務は業務の値だけで判断し、観測の出力は業務から切り離して、出力の成否を業務へ伝えない](./non-invasive-observation.md) | 必須 | 観測（ログ、計測、トレース、エラー報告）を出すシステム。 |
| [観測は名前と型の揃ったフィールドを持つイベントとして出し、事後に絞り込めるコンテキストと相関 ID を載せる](./structured-events.md) | 既定 | `実行形態: 常駐`、`寿命: 継続する`。 |
| [実行のメタデータだけをエントリポイントで一度作り、由来と寿命を保って伝える](./unified-request-context.md) | 既定 | 実行がレイヤー、プロセス、ネットワークのホップを越える場合。 |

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
