## 起動した子プロセスは、出力を並行に読み切り、プロセスグループごと止め、終了を回収する

子プロセスを起動した処理は、その子の所有者になる（[structured-concurrency](./structured-concurrency.md)）。
標準出力と標準エラーを pipe で受けるなら、両方を並行に読み切る。片方を読み終えてから他方を読むと、読まれない側の pipe が満ちて子が書き込みで止まり、親は子の終了を待って止まる。
時間切れや取り消しで止めるときは、子を自分のプロセスグループで起動しておき、グループごとに signal を送る。子だけを止めると、子が起動した孫が残って効果を起こし続ける。
止めた後も含め、子の終了をどの経路でも待って回収する。回収しない子は、終了しても状態が残り続ける。
終了の状態は、終了の値による終了と signal による終了を分けて読み、signal で止めた子を終了の値の失敗として扱わない。

- 強さ: 必須
- 前提: 子プロセスを起動する処理。
- 守るもの: 正しさ。pipe が満ちて親と子が互いを待って止まり、止めたはずの孫が外部効果を続け、回収しない子の状態がプロセスの表を埋めて新しいプロセスを起動できなくなる。
- 詳細化する: [structured-concurrency](./structured-concurrency.md)
- 判定:
  - 標準出力と標準エラーを pipe で受け、一方を読み終えてから他方を読んでいる。
  - 時間切れで止めるときに、子のプロセスだけに signal を送っている。
  - 子の終了を待たない経路（時間切れ、例外、取り消し）がある。
  - signal による終了を、終了の値として読んでいる。

### 依る事実

- 終了した子プロセスは、親がその状態を受け取るまで zombie として残る（[POSIX.1-2024 Base Definitions 3.426 Zombie Process](https://pubs.opengroup.org/onlinepubs/9799919799/basedefs/V1_chap03.html)、2026-12-15 確認）
- `waitpid()` の状態は `WIFEXITED` と `WIFSIGNALED` で終了の値による終了と signal による終了を分ける（[POSIX.1-2024 wait](https://pubs.opengroup.org/onlinepubs/9799919799/functions/waitpid.html)、2026-12-15 確認）
- `kill()` に -1 以外の負の pid を渡すと、その絶対値をプロセスグループの ID とするすべてのプロセスへ signal を送る（[POSIX.1-2024 kill](https://pubs.opengroup.org/onlinepubs/9799919799/functions/kill.html)、2026-12-15 確認）
- pipe が受け入れられないとき、`O_NONBLOCK` でない `write()` は受け入れられるまで止まる。容量は実装ごとに違う（[POSIX.1-2024 write](https://pubs.opengroup.org/onlinepubs/9799919799/functions/write.html)、[pipe(7)](https://man7.org/linux/man-pages/man7/pipe.7.html)、2026-12-15 確認）
