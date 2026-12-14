# worker の構造

worker は、背景処理と定時実行の surface である。
core を埋め込み、job の要求を [contracts/adapters](../../contracts/adapters.md) の入口へ渡し、自身でプロセスを起動する。
常駐して job を処理する queue と、実行基盤の定時起動が起動する一回実行の schedule を持つ。どちらも、要るときだけ置く。

## worker の単位は jobs、queue、schedule、composition に分ける

```
worker/
├─ jobs/
│  └─ <job>        一つの job。core の操作を呼ぶ。
├─ queue           durable な queue から実行可能な job を取り出して起動する常駐の runner。
├─ schedule        定時起動から一回だけ起動し、予定時刻から導いた冪等の鍵を付けて job を要求する入口。
└─ composition     組立点。core の埋め込み、技術機構の配線、起動。
```

| 単位 | 持つもの | 依存してよいもの |
|---|---|---|
| jobs | payload の受理と adapters の入口の呼び出し | composition から受け取った呼び出し口、generated |
| queue | job の取り出し、予約した時刻の起動、再配送、行き止まり | queue の機構の libs |
| schedule | 予定時刻の導出、冪等の鍵、処理済みの予定時刻の記録 | 冪等の記録の store |
| composition | 組み立て、認証の境界、生存と準備、停止 | すべての単位、core の構築 |

jobs、queue、schedule は composition を参照しない。job は業務判断を持たず、queue の機構の型を core へ持ち込まない。
payload の decode と契約の検証は生成した codec で行い、同じ意味の DTO を手書きしない。
派生した読みモデルの定常・定期の再構築も job として起動する。
サービスの起動、監督、再起動、資源の制限、固定の時刻と間隔による起動は [deploy](../../deploy/layout.md) の手段が実行基盤の宣言に置き、worker はそれを作り直さない。worker が受け持つのは、durable な job の queue、業務のデータが決める時刻の予約、再配送、効果の冪等な反映である。

- 実現する: [consistent-patterns](../../../norms/code/consistent-patterns.md)、[composition-root](../../../norms/modularity/composition-root.md)
- 判定: job が queue の機構の型（job の封筒、ack の handle）を core の入口へ渡している。

## 背景の処理は、要求の処理と資源や停止を分けたいときだけ worker のプロセスに分ける

背景の処理が要求の処理と資源を奪い合うか、要求の処理と別に停止、再起動、拡大したいときは、API server のプロセスに同居させず worker のプロセスで実行する。
処理が小さく、server の停止とともに止まってよいなら、server のプロセスの中で実行し、worker を置かない。

- 実現する: [proportional-mechanisms](../../../norms/scope/proportional-mechanisms.md)、[deployment-units](../../../norms/architecture/deployment-units.md)
- 判定:
  - 重い背景の処理が API server のプロセスの中で動き、要求の応答を遅らせる。
  - 分ける理由の無い小さな背景の処理のために、worker のプロセスと配備の単位がある。

## 業務の時刻の予約は、予約時刻と冪等の鍵を持つ job として durable な queue に置く

業務のデータが決める時刻の予約（注文の確定から三日後の確認など）は、予約時刻を持つ job として queue が durable に保持し、時刻に達した job を runner が起動する。
予約は業務の識別子と種類から導いた冪等の鍵を持ち、同じ業務事実から二度積まれても一つの job にまとまる。
処理し切れなかった予約は、queue の行き止まりに残す。
並行度と順序の保証は [messaging](../../../norms/messaging/README.md) と [concurrency](../../../norms/concurrency/README.md) の規範が持ち、queue の機構の採用は [languages](../../../languages/) が持つ。

- 実現する: [dead-letter-exit](../../../norms/messaging/dead-letter-exit.md)、[idempotent-operations](../../../norms/idempotency/idempotent-operations.md)
- 前提: 業務の時刻の予約を持つ系。
- 判定:
  - 予約がプロセスの記憶か、実行基盤の timer にだけある。
  - 予約の鍵が、queue が付ける job の識別子か投入の時刻から作られている。

## schedule は、起動の宣言が持つ周期の式から予定時刻を得て、予定時刻の鍵と処理済みの予定時刻を冪等の記録の store に置く

周期の式は起動の宣言だけが持ち、実行基盤の timer と schedule の引数を同じ式から作る。
schedule は job の要求に予定時刻から導いた鍵を付け、鍵と処理済みの予定時刻を冪等の記録の store に書く。複数の計算機からの起動の排他も、この記録の一意性で取る。
どの予定時刻を数え上げて実行し、どれを捨てるかは [missed-schedule-recovery](../../../norms/workflow/missed-schedule-recovery.md) が持つ。

- 実現する: [missed-schedule-recovery](../../../norms/workflow/missed-schedule-recovery.md)、[idempotent-operations](../../../norms/idempotency/idempotent-operations.md)
- 判定:
  - timer の周期と schedule の周期を、別々の場所に書いている。
  - 予定時刻の鍵か処理済みの予定時刻が、プロセスの記憶か実行基盤の timer の状態にだけある。
  - 一回だけの起動を、実行基盤の timer の設定か起動する計算機の数に頼っている。

## 非同期の仕事は、投入した要求で検証した tenant を payload に運び、実行時に別の値から決めない

- 実現する: [tenant-isolation](../../../norms/authorization/tenant-isolation.md)
- 判定: job が、payload の tenant でなく設定や既定値や別の照会から tenant を決めている。

## 組み立てと起動

queue の常駐プロセスと schedule の一回実行のプロセスは、同じ composition から起動する。
queue の runner は job の文脈を、schedule は実行環境が渡す起動主体の資格情報を、composition の認証の境界で検証する（[credential-to-subject](../../../norms/authentication/credential-to-subject.md)）。job は payload が指定する主体を信頼せず、検証済みの認証の文脈へ結び付けた adapters の入口を使う。
job の期限、取り消し、相関の実行文脈は、job の実行の入口で新しく作り、投入した要求の期限と取り消しを持ち越さず、認証の文脈と業務入力から分ける。
常駐する queue は生存と準備の面を公開し、一回実行の schedule は終了 status で成否を返して実行基盤が観測する。

- 実現する: [composition-root](../../../norms/modularity/composition-root.md)、[credential-to-subject](../../../norms/authentication/credential-to-subject.md)、[unified-request-context](../../../norms/observability/unified-request-context.md)、[liveness-vs-readiness](../../../norms/lifecycle/liveness-vs-readiness.md)
- 判定:
  - job が、payload の指定した主体を検証せずに操作の主体にしている。
  - job の実行文脈が、投入した要求の期限か取り消しを持ち越している。
  - 常駐する queue の生存の面が、queue の基盤か外部依存の疎通で失敗を返す。
