## 期限は入口で一度だけ決めて下流へ渡し、残りの時間は単調な時計で計る

期限は、外からの要求や仕事を受けた入口で一度だけ決め、文脈で下流へ渡す。各層や各試行に相対の時間を配らず、一回の呼び出しの中の再試行も入口で決めた同じ期限を使う。言語や基盤に期限の標準の形があれば、それを使う。受け取った期限より長く待たないことは [cooperative-cancellation](./cooperative-cancellation.md)、超過を誰が想定内の失敗として受け、誰が取り消しとして受けるかは [single-termination](./single-termination.md) が持つ。

プロセスの中では、期限と残りの時間を単調な時計で計り、壁時計で計らない。壁時計は時刻の補正で進むか戻るので、残りの時間が跳ぶ。端末や browser のように停止（suspend）を挟む host では、単調な時計が停止の間に進まないことがあるので、再開の時に停止を含む時計か壁時計で期限を確かめ直す。プロセスの境界を越えるときは、残りの時間として渡し、受け側が自分の単調な時計で期限を作り直す。壁時計の絶対時刻で渡すしかない経路では、送り手と受け手の時計のずれの分だけ短く見積もる。

- 強さ: 既定
- 前提: 期限を持つ処理が、層やプロセスの境界を越えて下流を呼ぶ場合。
- 引き換え: 期限をすべての呼び出しへ通す配線が要る。再試行の上限が残っていても期限が先に切れたら、期限を優先して残りの再試行を行わない。
- 実現する: [cooperative-cancellation](./cooperative-cancellation.md)
- 対立する: [retry-budget](../resilience/retry-budget.md)
- 判定:
  - 各層や各試行に、受け取った期限の代わりに相対の時間の上限を配っている。
  - 期限や経過の時間を、壁時計の時刻の差だけで計っている。
  - 停止を挟む host で、再開の後に期限を確かめ直していない。
  - プロセスの境界を越えて壁時計の絶対時刻で期限を渡し、時計のずれを見込んでいない。

### 依る事実

- POSIX の `CLOCK_MONOTONIC` は `clock_settime()` で設定できず、設定の試みは失敗する（[POSIX.1-2024 clock_getres](https://pubs.opengroup.org/onlinepubs/9799919799/functions/clock_getres.html)、2026-12-15 確認）
- Linux の `CLOCK_MONOTONIC` は system の停止の間を数えず、停止を含む単調な時計は `CLOCK_BOOTTIME` である（[clock_gettime(2)](https://man7.org/linux/man-pages/man2/clock_gettime.2.html)、2026-12-15 確認）
- HTML の timer は、Window では文書が活動している間の時間だけを数える（[HTML Standard, run steps after a timeout](https://html.spec.whatwg.org/multipage/timers-and-user-prompts.html#run-steps-after-a-timeout)、2026-12-15 確認）
- gRPC は期限を `grpc-timeout` の header で残りの時間（値と単位）として送る（[gRPC over HTTP2](https://github.com/grpc/grpc/blob/master/doc/PROTOCOL-HTTP2.md)、2026-12-15 確認）

### 例

各層に相対の時間を配ると、層を越えるたびに起点がずれ、上流が諦めた後も下流が走る。

```text
fetch(url); read(socket, timeout=10); parse(timeout=10)
```

入口で決めた期限を下流へ渡す。別のプロセスへは残りの時間で送る。

```text
entry(request) = withDeadline(monotonicNow() + budget, handle(request, context))
handle(request, context) = call(service, request, timeout = context.deadline - monotonicNow())
```
