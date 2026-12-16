# vscode-jsonrpc

## 用途

extension と、extension が接続する core のプロセスとの間の JSON-RPC 接続。

## 採用

vscode-jsonrpc。メソッドは `RequestType` と `NotificationType` で型として宣言し、フレーミングとプロトコルを手書きしない。extension が別プロセスの core に接続するプロジェクトに適用される。

## 判断基準

プロトコルとトランスポートをライブラリが担い、自前で書くのをメソッドの振る舞いだけにできること。

## 撤回の契機

保守の停止。
