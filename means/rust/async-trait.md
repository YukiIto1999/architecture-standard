# async-trait

## 用途

`dyn` で差し替える非同期のトレイト。

## 採用

async-trait を既定にする。前提は、実行時に差し替える非同期の port を `Arc<dyn Port>` で渡すこと。
静的に決まる port はネイティブの `async fn` のトレイトでよい。
`dyn` にするかどうかと、返す `Future` が `Send` かどうかは別の判断である。`#[async_trait]` は既定で `Send` の `Future` を返すので、そのメソッドの `Future` は `spawn` した子タスクの中で呼べるが、実装は `!Send` な値を `await` をまたいで保持できない。`spawn` しない場所でだけ使う port は `#[async_trait(?Send)]` で `Send` を外してよい。ネイティブの `async fn` のトレイトは返す `Future` に `Send` の境界を書けないので、`spawn` した子タスクの中からジェネリクスで呼ぶ port は、`Send` の `Future` を返す形の宣言（`fn ... -> impl Future<Output = T> + Send`）にする。

## 判断基準

- 非同期のメソッドを持つトレイトを `dyn` で使えること。

## 撤回の契機

- ネイティブの `async fn` を持つトレイトが `dyn` に対応すること。
