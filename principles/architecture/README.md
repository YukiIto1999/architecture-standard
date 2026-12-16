# architecture

architecture は、業務のコンテキストとデプロイの単位をどう切り、単位の間をどうつなぐかを決める規範のグループである。
コンテキストの境界は、業務の語が一つの意味に定まる範囲に引く。一つの業務操作の成功と確定を一つのコンテキストが決められるように切り、複数のコンテキストをまたぐ必要が出たら分割を見直す。
デプロイの単位は一つから始め、求める品質特性が部分ごとに両立しないときだけ分ける。

コード（モジュール）の単位の分け方と依存の向きは [modularity](../modularity/README.md)、コンテキスト間の非同期の連携は [messaging](../../concerns/messaging/README.md)、複数のコミットに分けて進む業務の調整は [workflow](../../concerns/workflow/README.md) が扱う。

- 対象: 業務のコンテキストとデプロイの単位の切り方と、単位の間のつなぎ方

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [コンテキストの境界は、業務の語が一つの意味に定まり、一つのモデルの一貫性を保てる範囲に引く](./context-boundaries.md) | 既定 | 業務の規則を持つシステムで、コンテキストを分けるか境界を引き直す。 |
| [一つの業務操作の成功と業務の確定は一つのコンテキストが決め、またぐ必要が出たら分割を見直す](./context-relationships.md) | 既定 | システムが二つ以上のコンテキストを持つ。 |
| [デプロイの単位は一つから始め、求める品質特性が部分ごとに違うときだけ分ける](./deployment-units.md) | 既定 | システムのデプロイの形を決めるか変える。 |

### 手段

- [context-boundaries](./context-boundaries.md)
  - [core をコンテキストごとに分け、組み立てを core/composition に置く](../../means/skeleton/README.md#core-をコンテキストごとに分け組み立てを-corecomposition-に置く)（means/skeleton/README.md）
- [context-relationships](./context-relationships.md)
  - [core をコンテキストごとに分け、組み立てを core/composition に置く](../../means/skeleton/README.md#core-をコンテキストごとに分け組み立てを-corecomposition-に置く)（means/skeleton/README.md）
  - [adapter は一つのコンテキストの公開 use-case かワークフローへつなぎ、外部のイベントとキーもここでマッピングする](../../means/skeleton/contracts/adapters.md#adapter-は一つのコンテキストの公開-use-case-かワークフローへつなぎ外部のイベントとキーもここでマッピングする)（means/skeleton/contracts/adapters.md）
  - [ワークフローは独立した進行の責務があるときだけ置き、use-case の公開エントリポイントを呼ぶ](../../means/skeleton/core/application.md#ワークフローは独立した進行の責務があるときだけ置きuse-case-の公開エントリポイントを呼ぶ)（means/skeleton/core/application.md）
  - [コンテキストのあいだで共有する業務の型は、共有を明示した一つのコアにだけ置き、業務を知らない技術の共用は libs に置く](../../means/skeleton/core/layout.md#コンテキストのあいだで共有する業務の型は共有を明示した一つのコアにだけ置き業務を知らない技術の共用は-libs-に置く)（means/skeleton/core/layout.md）
  - [同じコンテキストの集約を同時に変える業務操作はその use-case に置き、複数のコンテキストの判断を要する操作は分割を見直す](../../means/skeleton/core/layout.md#同じコンテキストの集約を同時に変える業務操作はその-use-case-に置き複数のコンテキストの判断を要する操作は分割を見直す)（means/skeleton/core/layout.md）
- [deployment-units](./deployment-units.md)
  - [一つのエントリポイントと一つの core から始め、一つのパッケージで足りる間はモジュールで分ける](../../means/skeleton/README.md#一つのエントリポイントと一つの-core-から始め一つのパッケージで足りる間はモジュールで分ける)（means/skeleton/README.md）
  - [バックグラウンド処理は、リクエスト処理とリソースや停止を分けたいときだけ worker のプロセスに分ける](../../means/skeleton/surfaces/worker/layout.md#バックグラウンド処理はリクエスト処理とリソースや停止を分けたいときだけ-worker-のプロセスに分ける)（means/skeleton/surfaces/worker/layout.md）

<!-- generated:end -->
