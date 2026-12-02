# Npgsql

## 用途

PostgreSQL へ接続し、トランザクションの操作と、制約の違反の判別を担う data provider。

## 採用

Npgsql を既定にする。前提は、C# の実装単位が [PostgreSQL](../../tools/platforms/postgresql.md) に書き込むことである。トランザクションを use-case のスコープに閉じること、コミットの失敗の扱い、制約の違反の識別は [connection](./connection.md) が扱う。PostgreSQL の設計（集約の鍵、時刻の列、冪等の記録、durable inbox）は tools/platforms/postgresql と [transaction](../../concerns/transaction/README.md)、[persistence](../../concerns/persistence/README.md)、[messaging](../../concerns/messaging/README.md) が持ち、Npgsql の上では SQL の文として書くだけである。

## 判断基準

- application が制御するトランザクションのスコープを実装の内側に閉じ、use-case ごとのコミットを一つにできる。
- 一意制約の違反を SqlState と制約の名前で判別できる。

## 撤回の契機

- 保守の停止、または採用している .NET と PostgreSQL の版を支援しなくなる。
