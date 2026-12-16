# OpenTelemetry

## 用途

テレメトリ（ログ、メトリクス、トレース）の出力の規格と、収集の基盤。

## 採用

OpenTelemetry と、収集の OpenTelemetry Collector を既定とする。
前提は `寿命: 継続する` のシステムで、テレメトリを集めて観測すること。`実行形態: 常駐` のサーバーと worker が主で、利用者の環境で動く viewer のトレースも同じ Collector へ集める。viewer の計装は実験的な段階にあり、その採用と撤回の契機は [opentelemetry-js](../../languages/typescript/opentelemetry-js.md) で定める。
人が読むための出力（CLI の出力、診断の文）と短命のスクリプトには非適用である。
プロファイルのシグナルは仕様が Alpha なので採らず、本番のプロファイラーは Collector と別のツールで動かす（[performance-measurement](../../norms/service-levels/performance-measurement.md)）。
送り先（保存と検索の製品）は SaaS を既定とし、自前で保存するのは、総コストで SaaS を大きく超えるか、データを外部のサービスへ出せない場合に限る。比べる総コストは、SaaS なら取り込み、保存、検索の料金で、自前なら保存と検索の基盤のマシンと容量（保持期間の分）と、運用する人の時間を合わせたものである。
Collector の送り先の設定で替わるのは、切り替えより後の送信だけである。古い送り先に保存したデータと、送り先の製品に固有のダッシュボード、検索、アラートの設定は移らないので、切り替えは、それらを作り直す手間か、古い送り先を保持期間だけ並行して残すコストを見積もってから行う。

現行の設定（2026-12-15 確認、OpenTelemetry 仕様 v1.63.0、Collector contrib v0.167.0、opentelemetry-js v3.1.2）: 仕様のプロファイルは Status が Alpha である。Collector の OTTL はトレース、メトリクス、ログで Stable、プロファイルで Development である。テールサンプリングプロセッサーはトレースで Beta で、一つのトレースのすべてのスパンが同じ Collector のインスタンスに届かないと正しく判定できない。opentelemetry-js のブラウザの計装は実験的である。確率によるサンプリング（仕様の Status は Development）は、W3C の `tracestate` の `ot` の `th`（閾値）にサンプリングの確率を載せ、記録の重み（adjusted count）はその確率の逆数である。確率的サンプラープロセッサーの `proportional` と `equalizing` のモードは `th` を書く。テールサンプリングプロセッサーが `th` を読み書きするのはフィーチャーゲート `processor.tailsamplingprocessor.usetracestate`（Alpha、既定は無効）を有効にしたときで、`sample_on_first_match` と組み合わせると重みが狂う。`status_code` や `latency` のポリシーで選んだトレースのサンプリングの確率は記録されない。

## 判断基準

- ログ、メトリクス、トレースを、一つの規格と相関のコンテキストで扱える。
- 収集と送り先の切り替えを、業務のプロセスの外（Collector）に置ける。
- 送り先の製品に依存しない。
- サンプリング、属性の除去、変換を、業務のプロセスを変えずに Collector の設定で変えられる。

## 撤回の契機

- 使うシグナルの仕様か SDK が Stable から外れる。
- OpenTelemetry のライセンスかリリースの方針の変更。
- プロファイルのシグナルが Stable になる（採らない範囲を見直す）。

## 手段

### 観測データは OpenTelemetry の SDK で、セマンティック規約の属性とトレースのコンテキストを付けて出す

ログ、メトリクス、トレースは各言語の OpenTelemetry の SDK で出し、属性の名前はセマンティック規約にあればそれに揃え、無ければプロジェクトで一つに決める。
ログには現在のトレースとスパンの ID を載せ、リクエストの境界ではトレースのコンテキストを受け取り、下流へ渡す。
送り先、サンプリング、属性の除去は Collector の設定に置き、業務のプロセスは Collector へ OTLP で送るだけにする。
テールサンプリングを使うなら、トレース ID で振り分けるレイヤーを置き、一つのトレースのスパンを同じ Collector のインスタンスへ集める。

- 実現する: [structured-events](../../norms/observability/structured-events.md)
- 判定:
  - ログにトレース ID が無く、ログとトレースを関連付けられない。
  - 同じ意味の属性に、出力する箇所ごとに違う名前が付いている。
  - 業務のプロセスが、送り先の製品の API へ直接送っている。
  - テールサンプリングの Collector が複数あり、トレース ID で振り分けていない。

### 目標の指標はサンプリングしないメトリクスから数え、トレースのサンプルから数えるなら確率を `tracestate` で各ステージに運ぶ

リクエスト数、失敗数、遅延の分布は、SDK のメトリクス（サンプリングの対象でない）か、Collector でサンプリングのステージより前に置いた `spanmetrics` コネクター（SDK のサンプラーがすべてのスパンを送る構成に限る）で数え、目標の指標と合意の計算はそこから出す。
失敗したトレースと遅いトレースを残す `status_code` や `latency` のポリシーは診断のための選択で、サンプリングの確率を記録しないので、そこを通ったトレースから量を数えない。
トレースのサンプルから量を推定するなら、SDK のサンプラーと Collector の probabilistic sampler processor（`proportional` か `equalizing`）とテールサンプリングの `probabilistic` のポリシー（feature gate を有効にし、`sample_on_first_match` を使わない）だけでサンプリングし、`tracestate` の `th` から求めた重みで数え直す。`th` の無いスパンは推定に入れない。

- 実現する: [structured-events](../../norms/observability/structured-events.md)
- 判定:
  - 目標の指標か合意の計算を、テールサンプリングの後のトレースから数えている。
  - `spanmetrics` コネクターが、サンプリングのステージより後に置かれている。
  - トレースのサンプルから量を推定しているが、`th` の無いスパンを含めるか、一つの率を全体に掛けている。
