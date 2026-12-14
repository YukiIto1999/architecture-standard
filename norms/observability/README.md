# observability

observability は、何をどの形で観測し、観測を業務とどう切り離すかを決める規範の群である。
観測（ログ、計測、トレース、エラー報告）は運用のための技術の事象で、業務の事実（[messaging](../messaging/README.md)）とも、説明責任の証跡（[audit-trail](../audit-trail/README.md)）とも別である。
一つの実行に随伴して層とプロセスを越えるメタデータ（trace、相関の識別子、期限、取り消しの合図）の作り方、運び方、載せるものもこの群が持つ。

期限と取り消しの意味と下流へ渡すことは [concurrency](../concurrency/README.md)、観測に載せる個人情報は [minimize-personal-data](../privacy/minimize-personal-data.md)、観測の指標で定める目標、人を呼ぶ警報、系の外からの監視は [reliability](../reliability/README.md)、性能の計測は [performance](../performance/README.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [伝播する文脈に secret と個人情報を載せず、要る処理へ引数で渡す](./carrier-contents.md) | 必須 | `呼び出し元: 別のプロセスか計算機がある` か、外部のサービスを呼ぶ系。 |
| [業務は業務の値だけで判断し、観測の出力は業務から切り離して、その成否を業務へ伝えない](./non-invasive-observation.md) | 必須 | 観測（ログ、計測、トレース、エラー報告）を出す系。 |
| [観測は名前と型の揃ったフィールドを持つ事象として出し、事後に絞り込める文脈と相関の識別子を載せる](./structured-events.md) | 既定 | `動き方: 常駐する`、`寿命: 継続する`。 |
| [実行のメタデータだけを入口で一度作り、由来と寿命を保って伝える](./unified-request-context.md) | 既定 | 実行が層、プロセス、ネットワークの hop を越える場合。 |

### 手段

- [non-invasive-observation](./non-invasive-observation.md)
  - [viewer の telemetry は ui port の背後で収集し、SDK を host の adapter に閉じる](../../languages/typescript/viewer.md#viewer-の-telemetry-は-ui-port-の背後で収集しsdk-を-host-の-adapter-に閉じる)（languages/typescript/viewer.md）
- [structured-events](./structured-events.md)
  - [環境変数の直読と常駐するプロセスの自由文の出力を、BannedApiAnalyzers で解決の一箇所と出力層の外で止める](../../languages/csharp/inspection.md#環境変数の直読と常駐するプロセスの自由文の出力をbannedapianalyzers-で解決の一箇所と出力層の外で止める)（languages/csharp/inspection.md）
  - [常駐する server と worker の crate では、print 系のマクロを lint で止めて観測を構造化した事象で出す](../../languages/rust/inspection.md#常駐する-server-と-worker-の-crate-ではprint-系のマクロを-lint-で止めて観測を構造化した事象で出す)（languages/rust/inspection.md）
  - [viewer と extension では、console の出力を oxlint で止めて観測を telemetry の port から出す](../../languages/typescript/inspection.md#viewer-と-extension-ではconsole-の出力を-oxlint-で止めて観測を-telemetry-の-port-から出す)（languages/typescript/inspection.md）
  - [観測は OpenTelemetry の SDK で、semantic conventions の属性と trace の文脈を付けて出す](../../tools/platforms/opentelemetry.md#観測は-opentelemetry-の-sdk-でsemantic-conventions-の属性と-trace-の文脈を付けて出す)（tools/platforms/opentelemetry.md）
  - [目標の指標は標本化しない metric から数え、trace の標本から数えるなら確率を tracestate で段を通して運ぶ](../../tools/platforms/opentelemetry.md#目標の指標は標本化しない-metric-から数えtrace-の標本から数えるなら確率を-tracestate-で段を通して運ぶ)（tools/platforms/opentelemetry.md）
- [unified-request-context](./unified-request-context.md)
  - [保護を宣言した操作は、宣言を適用する入口だけを surface と host へ渡す](../../structure/contracts/adapters.md#保護を宣言した操作は宣言を適用する入口だけを-surface-と-host-へ渡す)（structure/contracts/adapters.md）
  - [公開入力の構築は受け取った項目を domain の検証付きの constructor へ通し、保護の適用点を公開入口に持つ](../../structure/core/application.md#公開入力の構築は受け取った項目を-domain-の検証付きの-constructor-へ通し保護の適用点を公開入口に持つ)（structure/core/application.md）
  - [組み立てと起動](../../structure/surfaces/console/layout.md#組み立てと起動)（structure/surfaces/console/layout.md）
  - [host は要求を振り分けるだけで、業務判断と写像を複製しない](../../structure/surfaces/embedded/layout.md#host-は要求を振り分けるだけで業務判断と写像を複製しない)（structure/surfaces/embedded/layout.md）
  - [組み立てと起動](../../structure/surfaces/server/layout.md#組み立てと起動)（structure/surfaces/server/layout.md）
  - [組み立てと起動](../../structure/surfaces/worker/layout.md#組み立てと起動)（structure/surfaces/worker/layout.md）

<!-- generated:end -->
