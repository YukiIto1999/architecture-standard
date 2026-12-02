# Wolverine

## 用途

worker の durable な queue と、業務のデータが決める時刻の予約。

## 採用

Wolverine を、PostgreSQL を backend にした queue と予約に限って既定にする。前提は、C# の worker を持ち、永続化の正本が [PostgreSQL](../../tools/platforms/postgresql.md) にあることである。broker、durable workflow、外部のメッセージ bus としては使わない。durable な受信、予約、検証の位置は [publication](./publication.md) が扱う。

## 判断基準

- queue と予約を既存のデータストアに閉じ、外部の broker を開かない。
- 予約したメッセージが停止をまたいで残り、再配送の対象になる。

## 撤回の契機

- PostgreSQL を backend にした queue の支援が終わる。
- 保守の停止、または採用している .NET の版を target しなくなる。
