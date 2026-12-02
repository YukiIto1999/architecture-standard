# StackExchange.Redis

## 用途

[Valkey](../../tools/platforms/valkey.md) へ接続するクライアント。

## 採用

StackExchange.Redis を既定にする。前提は、C# の実装単位がセッション、cache、一時データを Valkey に置くことである。接続は組立点で一つ作って共有する。

## 判断基準

- 接続を組立点で共有し、切断の後に再接続する。
- セッション、cache、一時データの読み書きを一つのクライアントに集める。
- 採用している .NET の版を target し、RESP で Valkey へ接続できる。

## 撤回の契機

- 保守の停止、または採用した Valkey の版との接続の互換が壊れる。
- 同じ用途を満たす別のクライアントが安定版になり、採用している .NET の版を target する。
