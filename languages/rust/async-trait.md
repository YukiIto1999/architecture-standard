# async-trait

## 用途

dyn で差し替える非同期の trait。

## 採用

async-trait を既定にする。前提は、実行時に差し替える非同期の port を `Arc<dyn Port>` で渡すこと。
静的に決まる port は native の `async fn` の trait でよい。
dyn にするかと、返る future が `Send` かは別の判断である。`#[async_trait]` は既定で `Send` の future を返すので、その method の future は spawn した子の中で呼べるが、実装は await の向こうへ `!Send` な値を持ち越せない。spawn しない場所でだけ使う port は `#[async_trait(?Send)]` で `Send` を外してよい。native の `async fn` の trait は返る future に `Send` の境界を書けないので、spawn した子の中から generic で呼ぶ port は、`Send` を返す形の宣言（`fn ... -> impl Future<Output = T> + Send`）にする。

## 判断基準

- 非同期の method を持つ trait を dyn で使えること。

## 撤回の契機

- native の `async fn` を持つ trait が dyn に対応すること。
