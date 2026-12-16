# architecture

architecture が守るのは、業務の語が一つの範囲の中で一つの意味に定まり、一つの業務操作の成功と確定を一つの場所で決められることである。これが壊れると、同じ語の別の意味が混ざってデータを取り違え、業務操作が複数の場所の合意を待って途中の状態で止まる。
最適化するのは、デプロイと運用の単位を、求める品質特性が両立する範囲で少なく保ち、単位の間の通信と一貫性のコストを払う所を減らすことである。

- 対象: 業務のコンテキストの境界と関係、処理の間の連携の方式（同期の呼び出しかイベントか、相手のデータストアを使わないこと）、デプロイの単位の切り方（コードの単位の分け方と依存の向きは modularity）

## 問い

<!-- generated:begin -->

| 問い | 答え | 強さ | 前提 |
|---|---|---|---|
| 二つの処理の間の連携を、同期の呼び出し、イベント、相手のデータストアのどれで行うか。 | [同期で完結する連携は同期の呼び出しにし、時間的な分離が要るときだけイベントにし、相手のデータストアを連携に使わない](./async-only-events.md) | 既定 | 常に |
| コンテキストの境界を、どこに引くか。 | [コンテキストの境界は、業務の語が一つの意味に定まり、一つのモデルの一貫性を保てる範囲に引く](./context-boundaries.md) | 既定 | 常に |
| 一つの業務操作の成功と確定を、どのコンテキストが決めるか。 | [一つの業務操作の成功と業務の確定は一つのコンテキストが決め、またぐ必要が出たら分割を見直す](./context-relationships.md) | 既定 | 常に |
| デプロイの単位を、いつ分けるか。 | [デプロイの単位は一つから始め、求める品質特性が部分ごとに違うときだけ分ける](./deployment-units.md) | 既定 | 常に |

### 手段

- [context-boundaries](./context-boundaries.md)
  - [core をコンテキストごとに分け、組み立てを core/composition に置く](../../means/skeleton/README.md#core-をコンテキストごとに分け組み立てを-corecomposition-に置く)（means/skeleton/README.md）
- [context-relationships](./context-relationships.md)
  - [core をコンテキストごとに分け、組み立てを core/composition に置く](../../means/skeleton/README.md#core-をコンテキストごとに分け組み立てを-corecomposition-に置く)（means/skeleton/README.md）
  - [adapter は一つのコンテキストの公開 use-case かワークフローへつなぎ、外部のイベントとキーも adapter でマッピングする](../../means/skeleton/contracts/adapters.md#adapter-は一つのコンテキストの公開-use-case-かワークフローへつなぎ外部のイベントとキーも-adapter-でマッピングする)（means/skeleton/contracts/adapters.md）
  - [ワークフローは独立した進行の責務があるときだけ置き、use-case の公開エントリポイントを呼ぶ](../../means/skeleton/core/application.md#ワークフローは独立した進行の責務があるときだけ置きuse-case-の公開エントリポイントを呼ぶ)（means/skeleton/core/application.md）
  - [コンテキストのあいだで共有する業務の型は、共有を明示した一つのコアにだけ置き、業務を知らない技術の共用は libs に置く](../../means/skeleton/core/layout.md#コンテキストのあいだで共有する業務の型は共有を明示した一つのコアにだけ置き業務を知らない技術の共用は-libs-に置く)（means/skeleton/core/layout.md）
  - [同じコンテキストの集約を同時に変える業務操作はその use-case に置き、複数のコンテキストの判断を揃える調整を port、ワークフロー、composition に置かない](../../means/skeleton/core/layout.md#同じコンテキストの集約を同時に変える業務操作はその-use-case-に置き複数のコンテキストの判断を揃える調整を-portワークフローcomposition-に置かない)（means/skeleton/core/layout.md）
- [deployment-units](./deployment-units.md)
  - [一つのエントリポイントと一つの core から始め、一つのパッケージで足りる間はモジュールで分ける](../../means/skeleton/README.md#一つのエントリポイントと一つの-core-から始め一つのパッケージで足りる間はモジュールで分ける)（means/skeleton/README.md）
  - [バックグラウンド処理は、リクエスト処理と計算資源か停止を分けたいときだけ worker のプロセスに分ける](../../means/skeleton/surfaces/worker/layout.md#バックグラウンド処理はリクエスト処理と計算資源か停止を分けたいときだけ-worker-のプロセスに分ける)（means/skeleton/surfaces/worker/layout.md）

<!-- generated:end -->
