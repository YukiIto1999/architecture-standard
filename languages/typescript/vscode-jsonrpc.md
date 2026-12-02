# vscode-jsonrpc

## 用途

extension と、それが接続する core のプロセスの間の JSON-RPC の接続。

## 採用

vscode-jsonrpc。method は `RequestType` と `NotificationType` で型として宣言し、framing と protocol を手書きしない。extension が別プロセスの core に接続するプロジェクトに効く。

## 判断基準

protocol と transport をライブラリが担い、自前で書くのを method の振る舞いだけにできること。

## 撤回の契機

保守の停止。
