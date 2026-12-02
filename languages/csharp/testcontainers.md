# Testcontainers for .NET

## 用途

実依存のコンテナを起動し、本物に近い依存で検証する。

## 採用

Testcontainers for .NET を既定にする。前提は、driver や SQL の振る舞いを実依存で確かめる結合テストを持つことである。接続先の host と port は割り当てられた値を使い、固定で書かない。起動は `IAsyncInitializer`、破棄は `IAsyncDisposable` に結ぶ。

## 判断基準

- 割り当てられた host と port を取得して使える。
- コンテナをテストの終わりに片づけられる。

## 撤回の契機

- 保守の停止、またはテストの実行環境のコンテナ実行基盤を支援しなくなる。
