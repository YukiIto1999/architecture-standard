# OpenTelemetry

## 用途

telemetry（log、metric、trace）の出力の規格と、収集の基盤。

## 採用

OpenTelemetry と、収集の OpenTelemetry Collector を既定とする。
前提は `寿命: 継続する` の系で、telemetry を集めて観測すること。`動き方: 常駐する` のサーバーと worker が主で、利用者の環境で動く viewer の trace も同じ Collector へ集める。viewer の計装は experimental の段階にあり、その採用と撤回の契機は [opentelemetry-js](../../languages/typescript/opentelemetry-js.md) が持つ。
人が読むための出力（CLI の出力、診断の文）と短命の script には非適用である。
profile の signal は仕様が Alpha なので採らず、本番の profiler は Collector と別の道具で動かす（[performance-measurement](../../norms/performance/performance-measurement.md)）。
送り先（保存と検索の製品）は SaaS を既定とし、自前で保存するのは、総費用で SaaS を大きく超えるか、データを主体の外へ出せない場合に限る。比べる総費用は、SaaS なら取り込み、保存、検索の料金で、自前なら保存と検索の基盤の計算機と容量（保持の期間の分）と、運用する人の時間を合わせたものである。
Collector の送り先の設定で替わるのは、切り替えより後の送信だけである。旧い送り先に保存したデータと、送り先の製品に固有のダッシュボード、検索、警報の設定は移らないので、切り替えは、それらを作り直す手間か、旧い送り先を保持の期間だけ並べて残す費用を見積もってから行う。

現行の設定（2026-12-15 確認、OpenTelemetry 仕様 v1.63.0、Collector contrib v0.167.0、opentelemetry-js v3.1.2）: 仕様の profiles は Status が Alpha である。Collector の OTTL は traces、metrics、logs で stable、profiles で development である。tail sampling processor は traces で beta で、一つの trace のすべての span が同じ Collector のインスタンスに届かないと正しく判定できない。opentelemetry-js の browser の計装は experimental である。確率による標本化（仕様の Status は Development）は、W3C の `tracestate` の `ot` の `th`（閾値）に捕捉の確率を載せ、記録の重み（adjusted count）はその確率の逆数である。probabilistic sampler processor の `proportional` と `equalizing` のモードは `th` を書く。tail sampling processor が `th` を読み書きするのは feature gate `processor.tailsamplingprocessor.usetracestate`（alpha、既定は無効）を有効にしたときで、`sample_on_first_match` と組み合わせると重みが狂う。`status_code` や `latency` の policy で選んだ trace の捕捉の確率は記録されない。

## 判断基準

- log、metric、trace を、一つの規格と相関の文脈で扱える。
- 収集と送り先の切り替えを、業務のプロセスの外（Collector）に置ける。
- 送り先の製品に依存しない。
- 標本化、属性の除去、変換を、業務のプロセスを変えずに Collector の設定で変えられる。

## 撤回の契機

- 使う signal の仕様か SDK が stable から外れる。
- OpenTelemetry のライセンスかリリースの方針の変更。
- profile の signal が stable になる（採らない範囲を見直す）。

## 手段

### 観測は OpenTelemetry の SDK で、semantic conventions の属性と trace の文脈を付けて出す

log、metric、trace は各言語の OpenTelemetry の SDK で出し、属性の名前は semantic conventions にあればそれに揃え、無ければプロジェクトで一つに決める。
log には現在の trace と span の識別子を載せ、要求の境界では trace の文脈を受け取り、下流へ渡す。
送り先、標本化、属性の除去は Collector の設定に置き、業務のプロセスは Collector へ OTLP で送るだけにする。
tail sampling を使うなら、trace の識別子で振り分ける層を置き、一つの trace の span を同じ Collector のインスタンスへ集める。

- 実現する: [structured-events](../../norms/observability/structured-events.md)
- 判定:
  - log に trace の識別子が無く、log と trace を結べない。
  - 同じ意味の属性に、出力する箇所ごとに違う名前が付いている。
  - 業務のプロセスが、送り先の製品の API へ直接送っている。
  - tail sampling の Collector が複数あり、trace の識別子で振り分けていない。

### 目標の指標は標本化しない metric から数え、trace の標本から数えるなら確率を tracestate で段を通して運ぶ

要求の数、失敗の数、遅延の分布は、SDK の metric（標本化の対象でない）か、Collector で標本化の段より前に置いた spanmetrics connector（SDK の sampler がすべての span を送る構成に限る）で数え、目標の指標と合意の計算はそこから出す。
失敗と遅い trace を残す `status_code` や `latency` の policy は診断のための選択で、捕捉の確率を記録しないので、そこを通った trace から量を数えない。
trace の標本から量を推定するなら、SDK の sampler と Collector の probabilistic sampler processor（`proportional` か `equalizing`）と tail sampling の `probabilistic` の policy（feature gate を有効にし、`sample_on_first_match` を使わない）だけで標本化し、`tracestate` の `th` から求めた重みで数え直す。`th` の無い span は推定に入れない。

- 実現する: [structured-events](../../norms/observability/structured-events.md)
- 判定:
  - 目標の指標か合意の計算を、tail sampling の後の trace から数えている。
  - spanmetrics connector が、標本化の段より後に置かれている。
  - trace の標本から量を推定しているが、`th` の無い span を含めるか、一つの率を全体に掛けている。
