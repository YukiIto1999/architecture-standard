# Testcontainers for .NET

## 用途

実際の DB などの依存をコンテナで起動し、本物に近い依存で検証する。

## 採用

Testcontainers for .NET を既定にする。前提は、ドライバーや SQL の振る舞いを本物の依存で確かめる結合テストがあることである。割り当てられたホストとポートは `Hostname` と `GetMappedPublicPort` で取得する。起動は `IAsyncInitializer`、破棄は `IAsyncDisposable` に結び付ける。

## 判断基準

- 割り当てられたホストとポートを取得して使える。
- コンテナをテストの終わりに片づけられる。

## 撤回の契機

- 保守が停止する、またはテストの実行環境のコンテナ実行基盤をサポートしなくなる。
