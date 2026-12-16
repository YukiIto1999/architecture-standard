## 期限はエントリポイントで一度だけ決めて下流へ渡し、残り時間は単調時計で計る

期限は、外部からの要求やジョブを受けたエントリポイントで一度だけ決め、コンテキストで下流へ渡す。各層や各試行に相対的なタイムアウトを配らず、一回の呼び出しの中の再試行もエントリポイントで決めた同じ期限を使う。言語や基盤に期限の標準の形があれば、それを使う。下流は受け取った期限より長く待たず、超過は期限を設けた側と内側の処理で受け取り方が違う（[語](../../principles/failures/README.md#語)）。

プロセスの中では、期限と残り時間を単調時計で計り、壁時計で計らない。壁時計は時刻の補正で進んだり戻ったりするので、残り時間が飛ぶ。端末やブラウザのように停止（suspend）を挟むホストでは、単調時計が停止の間に進まないことがあるので、再開時に停止を含む時計か壁時計で期限を確かめ直す。プロセスの境界を越えるときは残り時間として渡し、受け側が自分の単調時計で期限を作り直す。壁時計の絶対時刻で渡すしかない経路では、送り手と受け手の時計のずれの分だけ短く見積もる。

- 問い: 期限をどこで決め、下流へどう渡し、残り時間を何で計るか。
- 前提: 常に
- 範囲の注: 期限を持つ処理が、層やプロセスの境界を越えて下流を呼ぶ箇所に当たる。
- 強さ: 既定
- トレードオフ: 期限をすべての呼び出しへ渡す配線が要る。再試行の上限が残っていても期限が先に切れたら、期限を優先して残りの再試行を行わない。
- 判定:
  - 各層や各試行に、受け取った期限の代わりに相対的なタイムアウトを配っている。
  - 期限や経過時間を、壁時計の時刻の差だけで計っている。
  - 停止を挟むホストで、再開の後に期限を確かめ直していない。
  - プロセスの境界を越えて壁時計の絶対時刻で期限を渡し、時計のずれを見込んでいない。
- 根拠: [cooperative-cancellation](./cooperative-cancellation.md)、[single-termination](./single-termination.md)
- 対立する: [retry-budget](../resilience/retry-budget.md)

### 根拠となる事実

- POSIX の `CLOCK_MONOTONIC` は `clock_settime()` で設定できず、設定の試みは失敗する（[POSIX.1-2024 clock_getres](https://pubs.opengroup.org/onlinepubs/9799919799/functions/clock_getres.html)、2026-12-15 確認）
- Linux の `CLOCK_MONOTONIC` はシステムの停止中の時間を数えず、停止を含む単調時計は `CLOCK_BOOTTIME` である（[clock_gettime(2)](https://man7.org/linux/man-pages/man2/clock_gettime.2.html)、2026-12-15 確認）
- HTML のタイマーは、Window では文書がアクティブな間の時間だけを数える（[HTML Standard, run steps after a timeout](https://html.spec.whatwg.org/multipage/timers-and-user-prompts.html#run-steps-after-a-timeout)、2026-12-15 確認）
- gRPC は期限を `grpc-timeout` ヘッダーで残り時間（値と単位）として送る（[gRPC over HTTP2](https://github.com/grpc/grpc/blob/master/doc/PROTOCOL-HTTP2.md)、2026-12-15 確認）

### 例

各層に相対的なタイムアウトを配ると、層を越えるたびに起点がずれ、上流が諦めた後も下流が実行され続ける。

```text
fetch(url); read(socket, timeout=10); parse(timeout=10)
```

エントリポイントで決めた期限を下流へ渡す。別のプロセスへは残り時間で送る。

```text
entry(request) = withDeadline(monotonicNow() + budget, handle(request, context))
handle(request, context) = call(service, request, timeout = context.deadline - monotonicNow())
```
