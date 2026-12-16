# worker の構造

worker は、バックグラウンド処理と定時実行を担う surface である。
core を埋め込み、ジョブの要求を [contracts/adapters](../../contracts/adapters.md) のエントリポイントへ渡し、自身でプロセスを起動する。
常駐してジョブを処理する queue と、実行基盤が定時に起動し、一回実行して終わる schedule を持つ。どちらも、必要なときだけ置く。

## worker の単位は jobs、queue、schedule、composition に分ける

```
worker/
├─ jobs/
│  └─ <job>        一つの job。core の操作を呼ぶ。
├─ queue           durable な queue から実行可能な job を取り出して起動する常駐の runner。
├─ schedule        定時起動から一回だけ起動し、予定時刻から導いた冪等の鍵を付けて job を要求する入口。
└─ composition     コンポジションルート。core の埋め込み、技術機構の配線、起動。
```

| 単位 | 持つもの | 依存してよいもの |
|---|---|---|
| jobs | ペイロードの受理と adapters のエントリポイントの呼び出し | composition から受け取ったエントリポイント、generated |
| queue | ジョブの取り出し、予約した時刻での起動、再配信、デッドレターキュー | キューの機構を提供する libs |
| schedule | 予定時刻の導出、冪等キー、処理済みの予定時刻の記録 | 冪等性を記録するストア |
| composition | 組み立て、認証の境界、liveness と readiness、停止 | すべての単位、core の構築 |

jobs、queue、schedule は composition を参照しない。ジョブは業務判断を持たず、キューの機構の型を core へ持ち込まない。
ペイロードのデコードと契約の検証は生成した codec で行い、同じ意味の DTO を手書きしない。
読み取りモデルの定常的・定期的な再構築もジョブとして起動する。
サービスの起動、監督、再起動、リソースの制限、固定の時刻や間隔での起動は、[deploy](../../deploy/layout.md) の手段が実行基盤の宣言に置き、worker はそれを作り直さない。worker が受け持つのは、ジョブを永続化したキュー、業務のデータが決める時刻の予約、再配信、副作用の冪等な反映である。

- 実現する: [consistent-patterns](../../../../principles/code/consistent-patterns.md)、[composition-root](../../../../principles/modularity/composition-root.md)
- 判定: ジョブが、キューの機構の型（ジョブのエンベロープ、ACK のハンドル）を core のエントリポイントへ渡している。

## バックグラウンド処理は、リクエスト処理とリソースや停止を分けたいときだけ worker のプロセスに分ける

バックグラウンド処理がリクエスト処理とリソースを奪い合う場合や、リクエスト処理とは別に停止、再起動、スケールしたい場合は、API サーバーのプロセスに同居させず worker のプロセスで実行する。
処理が小さく、API サーバーの停止とともに止まってよいなら、API サーバーのプロセスの中で実行し、worker を置かない。

- 実現する: [proportional-mechanisms](../../../../principles/scope/proportional-mechanisms.md)、[deployment-units](../../../../principles/architecture/deployment-units.md)
- 判定:
  - 重いバックグラウンド処理が API サーバーのプロセスの中で動き、リクエストへの応答を遅らせる。
  - 分ける理由のない小さなバックグラウンド処理のために、worker のプロセスとデプロイ単位がある。

## 業務上の時刻の予約は、予約時刻と冪等キーを持つジョブとして永続化したキューに置く

業務のデータが決める時刻の予約（注文の確定から三日後の確認など）は、予約時刻を持つジョブとして queue が永続化して保持し、時刻に達したジョブをランナーが起動する。
予約は業務の識別子と種類から導いた冪等キーを持ち、同じ業務事実から二度投入されても一つのジョブにまとまる。
処理し切れなかった予約は、デッドレターキューに残す。
並行度と順序の保証は [messaging](../../../../concerns/messaging/README.md) と [concurrency](../../../../concerns/concurrency/README.md) の規範が定め、キューの機構の採用は [means](../../../README.md) が定める。

- 実現する: [dead-letter-exit](../../../../concerns/messaging/dead-letter-exit.md)、[idempotent-operations](../../../../concerns/idempotency/idempotent-operations.md)
- 前提: 業務上の時刻の予約を持つシステム。
- 判定:
  - 予約がプロセスのメモリか、実行基盤のタイマーにだけある。
  - 予約のキーが、キューが付けるジョブの識別子か投入時刻から作られている。

## schedule は、起動の宣言にある周期の式から予定時刻を得て、予定時刻のキーと処理済みの予定時刻を冪等性を記録するストアに置く

周期の式は起動の宣言だけに書き、実行基盤のタイマーと schedule の引数を同じ式から作る。
schedule はジョブの要求に予定時刻から導いたキーを付け、キーと処理済みの予定時刻を冪等性を記録するストアに書く。複数のマシンから起動されたときの排他も、この記録の一意性で実現する。
どの予定時刻を数え上げて実行し、どれを捨てるかは [missed-schedule-recovery](../../../../concerns/workflow/missed-schedule-recovery.md) が定める。

- 実現する: [missed-schedule-recovery](../../../../concerns/workflow/missed-schedule-recovery.md)、[idempotent-operations](../../../../concerns/idempotency/idempotent-operations.md)
- 判定:
  - タイマーの周期と schedule の周期を、別々の場所に書いている。
  - 予定時刻のキーか処理済みの予定時刻が、プロセスのメモリか実行基盤のタイマーの状態にだけある。
  - 一回だけの起動を、実行基盤のタイマーの設定か起動するマシンの数に頼っている。

## 非同期のジョブは、投入時のリクエストで検証したテナントをペイロードで運び、実行時に別の値から決めない

- 実現する: [tenant-isolation](../../../../concerns/tenancy/tenant-isolation.md)
- 判定: ジョブが、ペイロードのテナントでなく、設定、既定値、別の照会のいずれかからテナントを決めている。

## 組み立てと起動

queue の常駐プロセスと schedule の一回実行のプロセスは、同じ composition から起動する。
queue のランナーはジョブの文脈を、schedule は実行環境が渡す起動主体の資格情報を、composition の認証の境界で検証する（[credential-to-subject](../../../../concerns/authentication/credential-to-subject.md)）。ジョブはペイロードが指定する主体を信頼せず、検証済みの認証の文脈に結び付けた adapters のエントリポイントを使う。
ジョブの期限、キャンセル、相関を含む実行コンテキストは、ジョブ実行のエントリポイントで新しく作る。投入時のリクエストの期限とキャンセルは持ち越さず、実行コンテキストを認証の文脈や業務入力と分ける。
常駐する queue は liveness と readiness のエンドポイントを公開し、一回実行の schedule は終了ステータスで成否を返し、それを実行基盤が観測する。

- 実現する: [composition-root](../../../../principles/modularity/composition-root.md)、[credential-to-subject](../../../../concerns/authentication/credential-to-subject.md)、[unified-request-context](../../../../concerns/observability/unified-request-context.md)、[liveness-vs-readiness](../../../../concerns/lifecycle/liveness-vs-readiness.md)
- 判定:
  - ジョブが、ペイロードで指定された主体を検証せずに操作の主体にしている。
  - ジョブの実行コンテキストが、投入時のリクエストの期限かキャンセルを持ち越している。
  - 常駐する queue の liveness のエンドポイントが、キューの基盤か外部依存の疎通で失敗を返す。
