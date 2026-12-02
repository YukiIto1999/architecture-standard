# StreamJsonRpc

## 用途

extension が接続する core のプロセスとの間で、JSON-RPC の小さい契約だけを外へ出す。

## 採用

StreamJsonRpc を既定にする。前提は、C# の core のプロセスに extension が接続することである。target を attach し、`JsonRpc.Attach<T>` の型付きの proxy で呼ぶ。JSON-RPC と LSP の framing と protocol を再実装しない。

## 判断基準

- protocol と transport を道具が担い、自分で書くのを振る舞いだけにできる。

## 撤回の契機

- 保守の停止。
