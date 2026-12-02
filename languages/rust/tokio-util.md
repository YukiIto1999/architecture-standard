# tokio-util

## 用途

取り消しを処理の木へ伝える `CancellationToken`。

## 採用

tokio-util を既定にする。前提は、取り消しを伝える非同期の処理を Tokio の上で持つこと。
token と期限の使い方は [coordination](./coordination.md)、終了の種類の判定は [deadline-propagation](../../concerns/concurrency/deadline-propagation.md) と [single-termination](../../concerns/concurrency/single-termination.md) が扱う。

## 判断基準

- 採用する runtime と同じ系統で、token の分配と親子の連鎖を担えること。

## 撤回の契機

- 保守の停止。
- 同等の取り消しの機構が Tokio 本体か標準ライブラリに入ること。
