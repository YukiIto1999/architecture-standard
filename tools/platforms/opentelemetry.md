# OpenTelemetry

## 用途

telemetry（log、metric、trace）の出力の規格と、収集の基盤。

## 採用

OpenTelemetry と、収集の OpenTelemetry Collector を既定とする。
前提は `動き方: 常駐する`、`寿命: 継続する` のサーバーか worker で、telemetry を集めて観測すること。
人が読むための出力（CLI の出力、診断の文）と短命の script には非適用である。

## 判断基準

- log、metric、trace を、一つの規格と相関の文脈で扱える。
- 収集と送り先の切り替えを、業務のプロセスの外（Collector）に置ける。
- 送り先の製品に依存しない。

## 撤回の契機

- 使う signal の仕様か SDK が stable から外れる。
- OpenTelemetry のライセンスかリリースの方針の変更。

## 手段

### 観測は OpenTelemetry の SDK で、semantic conventions の属性と trace の文脈を付けて出す

log、metric、trace は各言語の OpenTelemetry の SDK で出し、属性の名前は semantic conventions にあればそれに揃え、無ければプロジェクトで一つに決める。
log には現在の trace と span の識別子を載せ、要求の境界では trace の文脈を受け取り、下流へ渡す。
送り先、標本化、属性の除去は Collector の設定に置き、業務のプロセスは Collector へ OTLP で送るだけにする。

- 実現する: [structured-events](../../concerns/observability/structured-events.md)
- 判定:
  - log に trace の識別子が無く、log と trace を結べない。
  - 同じ意味の属性に、出力する箇所ごとに違う名前が付いている。
  - 業務のプロセスが、送り先の製品の API へ直接送っている。
