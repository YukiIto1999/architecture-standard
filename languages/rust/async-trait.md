# async-trait

## 用途

dyn で差し替える非同期の trait。

## 採用

async-trait を既定にする。前提は、実行時に差し替える非同期の port を `Arc<dyn Port>` で渡すこと。
静的に決まる port は native の `async fn` の trait でよい。

## 判断基準

- 非同期の method を持つ trait を dyn で使えること。

## 撤回の契機

- native の `async fn` を持つ trait が dyn に対応すること。
