# architecture

architecture は、業務のコンテキストと配備の単位をどう切り、単位の間をどうつなぐかを決める規範の群である。
一つの業務操作の成功と確定を一つのコンテキストが決められるように切り、またぐ必要が出たら分割を見直す。

コード（モジュール）の単位の分け方と依存の向きは [modularity](../modularity/README.md)、コンテキストの間の非同期の連携は [messaging](../messaging/README.md)、コミットを分けて進む業務の調整は [workflow](../workflow/README.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [一つの業務操作の成功と業務の確定は一つのコンテキストが決め、またぐ必要が出たら分割を見直す](./context-relationships.md) | 既定 | 系が二つ以上のコンテキストを持つ。 |

### 手段

- [context-relationships](./context-relationships.md)
  - [adapter は一つのコンテキストの公開 use-case か workflow へつなぎ、外部の event と鍵もここで写す](../../structure/contracts/adapters.md#adapter-は一つのコンテキストの公開-use-case-か-workflow-へつなぎ外部の-event-と鍵もここで写す)（structure/contracts/adapters.md）
  - [workflow は独立した進行の責務があるときだけ置き、use-case の公開入口を呼ぶ](../../structure/core/application.md#workflow-は独立した進行の責務があるときだけ置きuse-case-の公開入口を呼ぶ)（structure/core/application.md）
  - [コンテキストのあいだで共有する業務型は、共有を明示した一つの核にだけ置き、業務を知らない技術の共用は libs に置く](../../structure/core/layout.md#コンテキストのあいだで共有する業務型は共有を明示した一つの核にだけ置き業務を知らない技術の共用は-libs-に置く)（structure/core/layout.md）
  - [同じコンテキストの集約を同時に変える業務動作はその use-case に置き、複数のコンテキストの判断を要する操作は分割を見直す](../../structure/core/layout.md#同じコンテキストの集約を同時に変える業務動作はその-use-case-に置き複数のコンテキストの判断を要する操作は分割を見直す)（structure/core/layout.md）
  - [core をコンテキストごとに分け、組み立てを core/composition に置く](../../structure/skeleton.md#core-をコンテキストごとに分け組み立てを-corecomposition-に置く)（structure/skeleton.md）

<!-- generated:end -->
