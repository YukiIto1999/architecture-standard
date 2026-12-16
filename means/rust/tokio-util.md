# tokio-util

## 用途

キャンセルを処理のツリーへ伝える `CancellationToken`。

## 採用

tokio-util を既定にする。前提は、キャンセルを伝える非同期処理を Tokio の上で実装すること。
トークンと期限の使い方は [coordination](./coordination.md) が、終了の種類の判定は [single-termination](../../concerns/concurrency/single-termination.md) が扱う。

## 判断基準

- 採用するランタイムと同じ系統で、トークンの分配と親子の連鎖を担えること。

## 撤回の契機

- 保守の停止。
- 同等のキャンセルの機構が Tokio 本体か標準ライブラリに入ること。
