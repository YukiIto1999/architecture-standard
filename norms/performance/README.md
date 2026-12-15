# performance

performance は、性能をどの負荷と状態で測るか、性能の劣化をどう見つけるか、容量をどれだけ用意するかを決める規範のグループである。
目標の指標を使って本番に近い負荷で測定して限界点を把握し、変更ごとの性能の劣化を測定値のばらつきの幅と照らして見つけ、限界点と需要の見込みから、基盤の上限も含めた容量を用意する。

性能、レイテンシ、容量の目標値は [reliability](../reliability/README.md)、計測の結果に基づいて単純な形を崩す最適化を入れる判断は [optimize-after-measurement](../scope/optimize-after-measurement.md)、計測のテストの置き場は [structure/tests](../../structure/tests/layout.md) が扱う。
性能の調査の順序は [process/performance](../../process/performance.md) にある。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [容量は測った限界点と需要の見込みから余裕を持って用意し、基盤の上限も容量として同じ一覧で扱う](./capacity-headroom.md) | 既定 | `寿命: 継続する` で `利用者: 特定の人 / 不特定多数` が使う、常駐するサービスか定期実行のジョブ。 |
| [性能は目標の指標で、本番に近い負荷の形と状態で測り、目標を外れ始める負荷を知る](./performance-measurement.md) | 既定 | `寿命: 継続する` で、性能か容量の目標を持つシステムか、性能を理由に変更するシステム。 |
| [性能の劣化は、変更の無い実行でのばらつきの幅を測ってから閾値を置き、ばらつきの小さい量だけを受入の判定に使う](./performance-regression-detection.md) | 既定 | `寿命: 継続する` で、性能の目標を持ち、変更を継続的に入れるシステム。 |

### 手段

- [capacity-headroom](./capacity-headroom.md)
  - [サービスの起動、監督、再起動、リソースの制限、定時の起動は実行基盤の宣言に置き、アプリケーションに再実装しない](../../structure/deploy/layout.md#サービスの起動監督再起動リソースの制限定時の起動は実行基盤の宣言に置きアプリケーションに再実装しない)（structure/deploy/layout.md）
- [performance-measurement](./performance-measurement.md)
  - [性能の計測と構造の静的検査は、機能の合否を判定するテストと別の区分に置く](../../structure/tests/layout.md#性能の計測と構造の静的検査は機能の合否を判定するテストと別の区分に置く)（structure/tests/layout.md）
- [performance-regression-detection](./performance-regression-detection.md)
  - [性能の計測と構造の静的検査は、機能の合否を判定するテストと別の区分に置く](../../structure/tests/layout.md#性能の計測と構造の静的検査は機能の合否を判定するテストと別の区分に置く)（structure/tests/layout.md）

<!-- generated:end -->
