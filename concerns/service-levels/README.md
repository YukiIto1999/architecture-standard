# service-levels

service-levels は、利用者から見た可用性と性能の目標を何で決め、どう測って満たすかを決める規範のグループである。
利用者から見た成功、遅延、容量の目標を観測できる比で定めて対策と変更の速さをその目標で決め、利用者と合意した可用性は合意の定義どおりに測って守る。
性能は目標の指標を使って本番に近い負荷で測って限界点を把握し、変更ごとの性能の劣化を測定値のばらつきの幅と照らして見つけ、限界点と需要の見込みから、基盤の上限も含めた容量を用意する。

依存の障害と過負荷への耐え方は [resilience](../resilience/README.md)、観測の形は [observability](../observability/README.md)、目標を使って人を呼ぶアラートは [alerting](../alerting/README.md)、変更を段階的に届けて戻すことは [change](../../principles/change/README.md) が扱う。
[optimize-after-measurement](../../principles/scope/optimize-after-measurement.md) は、この目標と計測の結果を、単純な形を崩す最適化の判断に使う。計測のテストの置き場は [means/skeleton/tests](../../means/skeleton/tests/layout.md) が扱う。
性能の調査の順序は [process/performance](../../process/performance.md) にある。

- 対象: 利用者から見た可用性と性能の目標の決め方、測り方、満たし方
- 前提: 常に

## 語

| 語 | 意味 |
|---|---|
| SLI | 利用者から見た良いイベントの数を全イベントの数で割った比率（成功率、目標時間内に返った割合、鮮度の上限内だった回の比率、期待した入力のうち取り込めた比率） |
| SLO | SLI に置く目標値と、評価のウィンドウ |
| エラーバジェット | ウィンドウの中で目標が許す失敗の量（1 から目標値を引いた比率） |

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [利用者と合意した可用性は、合意の定義どおりに測り、合意より厳しい内部目標と停止の扱いで守る](./availability-agreements.md) | 必須 | `可用性の合意: あり`。 |
| [容量は測った限界点と需要の見込みから余裕を持って用意し、基盤の上限も容量として同じ一覧で扱う](./capacity-headroom.md) | 既定 | `寿命: 継続する` で `利用者: 特定の人 / 不特定多数` が使う、常駐するサービスか定期実行のジョブ。 |
| [性能は目標の指標で、本番に近い負荷の形と状態で測り、目標を外れ始める負荷を知る](./performance-measurement.md) | 既定 | `寿命: 継続する` で、性能か容量の目標を持つシステムか、性能を理由に変更するシステム。 |
| [性能の劣化は、変更の無い実行でのばらつきの幅を測ってから閾値を置き、ばらつきの小さい量だけを受入の判定に使う](./performance-regression-detection.md) | 既定 | `寿命: 継続する` で、性能の目標を持ち、変更を継続的に入れるシステム。 |
| [運用するシステムは、利用者から見た成功、遅延、容量の目標を観測できる比で定め、対策と変更の速さをその目標で決める](./service-level-objectives.md) | 既定 | `寿命: 継続する` で `利用者: 特定の人 / 不特定多数` が使う、常駐するサービスか、定時ジョブとパイプラインの出力。 |

### 手段

- [capacity-headroom](./capacity-headroom.md)
  - [サービスの起動、監督、再起動、リソースの制限、定時の起動は実行基盤の宣言に置き、アプリケーションに再実装しない](../../means/skeleton/deploy/layout.md#サービスの起動監督再起動リソースの制限定時の起動は実行基盤の宣言に置きアプリケーションに再実装しない)（means/skeleton/deploy/layout.md）
- [performance-measurement](./performance-measurement.md)
  - [性能の計測と構造の静的検査は、機能の合否を判定するテストと別の区分に置く](../../means/skeleton/tests/layout.md#性能の計測と構造の静的検査は機能の合否を判定するテストと別の区分に置く)（means/skeleton/tests/layout.md）
- [performance-regression-detection](./performance-regression-detection.md)
  - [性能の計測と構造の静的検査は、機能の合否を判定するテストと別の区分に置く](../../means/skeleton/tests/layout.md#性能の計測と構造の静的検査は機能の合否を判定するテストと別の区分に置く)（means/skeleton/tests/layout.md）
- [service-level-objectives](./service-level-objectives.md)
  - [性能の計測と構造の静的検査は、機能の合否を判定するテストと別の区分に置く](../../means/skeleton/tests/layout.md#性能の計測と構造の静的検査は機能の合否を判定するテストと別の区分に置く)（means/skeleton/tests/layout.md）

<!-- generated:end -->
