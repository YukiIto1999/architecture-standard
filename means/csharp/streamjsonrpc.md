# StreamJsonRpc

## 用途

extension が接続する core のプロセスとの間で、JSON-RPC の小さい契約だけを外部へ公開する。

## 採用

StreamJsonRpc を既定にする。前提は、C# の core のプロセスに extension が接続することである。ターゲットをアタッチし、`JsonRpc.Attach<T>` の型付きのプロキシで呼ぶ。JSON-RPC と LSP のフレーミングとプロトコルを再実装しない。

## 判断基準

- プロトコルとトランスポートをツールが担い、自分で書くのを振る舞いだけにできる。

## 撤回の契機

- 保守の停止。
