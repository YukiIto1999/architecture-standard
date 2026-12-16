# code

code が守るのは、読み手がコードとその注釈から現在の意味と理由を正しく読み取れることである。これが壊れると、読み手は古いコメントや残った過去のコードを今の振る舞いと取り違え、誤った変更をする。
最適化するのは、読み手が既にある同じ目的の形を手がかりに、少ない読み取りで変更の場所と書き方を決められることである。

判断の土台は、表現の手段ごとに伝える内容を分けることである。名前は業務の概念と要素の役割を、コードの構造と本体は現在の振る舞い、責務、不変条件を、コメントは宣言の契約と、現在のコードから読み取れない選択の理由と前提だけを、文書と変更の記録の件名はコードに表せない理由と読者向けの説明を伝える。

- 対象: 名前以外のコードの書き方と注釈（識別子の名付け方は naming、コードの単位の分け方と依存の向きは modularity）

## 問い

<!-- generated:begin -->

| 問い | 答え | 強さ | 前提 |
|---|---|---|---|
| 現在の意味を、コメントとコードのどちらで表すか。 | [現在の意味はコメントでなくコードの構造と名前で表し、読めない箇所はコメントを足さずにコードを直す](./code-as-documentation.md) | 既定 | `寿命: 期限つき / 継続する` |
| 別の型の振る舞いを、どう再利用するか。 | [振る舞いの再利用は合成で行い、継承は拡張点として設計した型にだけ許す](./composition-over-inheritance.md) | 既定 | 常に |
| 置き場と書き方を、何に揃えるか。 | [置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](./consistent-patterns.md) | 既定 | 常に |
| ドキュメントコメントを、どの宣言に、何を書くか。 | [ドキュメントコメントは、公開 API の宣言と、名前と型から契約が読めない非公開の宣言に、契約を書く](./declaration-contracts.md) | 既定 | `寿命: 期限つき / 継続する` |
| コード生成とリフレクションを、いつ使うか。 | [コード生成とリフレクションは、手書きの繰り返しを型と関数でまとめられないときだけ使い、実行時のリフレクションよりビルド時の生成を選ぶ](./generate-only-repetition.md) | 既定 | 常に |
| 変更の履歴、作業のメモ、使わないコードを、ソースに残すか。 | [変更の履歴、作業のメモ、コメントアウトしたコードをソースに残さない](./no-history-in-source.md) | 既定 | 常に |
| 実装コメントに、何を書くか。 | [実装コメントには、現在のコードから読み取れない選択の理由と前提だけを書く](./rejected-alternatives.md) | 既定 | 常に |

### 手段

- [consistent-patterns](./consistent-patterns.md)
  - [識別子は .NET の命名規約、ファイル名は主たる型の名前、整形は CSharpier の既定に揃える](../../means/csharp/conventions.md#識別子は-net-の命名規約ファイル名は主たる型の名前整形は-csharpier-の既定に揃える)（means/csharp/conventions.md）
  - [domain は同期の関数に保ち、host が公開する非同期 API は Task を返す](../../means/csharp/coordination.md#domain-は同期の関数に保ちhost-が公開する非同期-api-は-task-を返す)（means/csharp/coordination.md）
  - [自作のクラスとレコードクラスは、閉じた階層の基底を除いて `sealed` で宣言する](../../means/csharp/formation.md#自作のクラスとレコードクラスは閉じた階層の基底を除いて-sealed-で宣言する)（means/csharp/formation.md）
  - [コミットの件名には、変更の対象と、そこで成り立つ結果を書く](../../means/git.md#コミットの件名には変更の対象とそこで成り立つ結果を書く)（means/git.md）
  - [ヘッダーは標準のものを先に使い、独自のヘッダーは接頭辞なしの構造化した値にする](../../means/http.md#ヘッダーは標準のものを先に使い独自のヘッダーは接頭辞なしの構造化した値にする)（means/http.md）
  - [実装単位の役割と接続の要件で言語を選ぶ](../../means/languages.md#実装単位の役割と接続の要件で言語を選ぶ)（means/languages.md）
  - [整形は rustfmt の既定に、命名は rustc の命名規約に揃える](../../means/rust/conventions.md#整形は-rustfmt-の既定に命名は-rustc-の命名規約に揃える)（means/rust/conventions.md）
  - [表現の役割の接尾辞は、型名を UpperCamelCase で、変換の関数とモジュールを snake_case で綴る](../../means/rust/conventions.md#表現の役割の接尾辞は型名を-uppercamelcase-で変換の関数とモジュールを-snake_case-で綴る)（means/rust/conventions.md）
  - [検証とリリースのタスクはルートのタスク定義だけに置き、CI、フック、開発シェルから同じタスク名の一つのコマンドで呼ぶ](../../means/skeleton/README.md#検証とリリースのタスクはルートのタスク定義だけに置きciフック開発シェルから同じタスク名の一つのコマンドで呼ぶ)（means/skeleton/README.md）
  - [どの単位の前提にも当たらない成果物は、変更理由を共有する最も近い単位の内側に置く](../../means/skeleton/README.md#どの単位の前提にも当たらない成果物は変更理由を共有する最も近い単位の内側に置く)（means/skeleton/README.md）
  - [adapter は公開する操作ごとに置き、generated と core の公開 API の間だけに依存する](../../means/skeleton/contracts/adapters.md#adapter-は公開する操作ごとに置きgenerated-と-core-の公開-api-の間だけに依存する)（means/skeleton/contracts/adapters.md）
  - [ページは不透明なカーソル、ページの大きさの既定値と上限、安定した並びで表す](../../means/skeleton/contracts/canonical.md#ページは不透明なカーソルページの大きさの既定値と上限安定した並びで表す)（means/skeleton/contracts/canonical.md）
  - [contracts と各層は、その層の契機があるときだけ置く](../../means/skeleton/contracts/layout.md#contracts-と各層はその層の契機があるときだけ置く)（means/skeleton/contracts/layout.md）
  - [use-case は一つの業務操作を一つのファイルに置き、別の use-case を呼ばない](../../means/skeleton/core/application.md#use-case-は一つの業務操作を一つのファイルに置き別の-use-case-を呼ばない)（means/skeleton/core/application.md）
  - [core の層は要るものだけ置き、コンテキストが二つ以上になったらコンテキストごとに分けて composition を足す](../../means/skeleton/core/layout.md#core-の層は要るものだけ置きコンテキストが二つ以上になったらコンテキストごとに分けて-composition-を足す)（means/skeleton/core/layout.md）
  - [ディレクトリは前提が成り立つものだけ置く](../../means/skeleton/deploy/layout.md#ディレクトリは前提が成り立つものだけ置く)（means/skeleton/deploy/layout.md）
  - [同じ所有者のプロジェクトは同じ deploy の形を使い、各プロジェクトのデプロイの宣言はそのプロジェクトの中に置く](../../means/skeleton/deploy/layout.md#同じ所有者のプロジェクトは同じ-deploy-の形を使い各プロジェクトのデプロイの宣言はそのプロジェクトの中に置く)（means/skeleton/deploy/layout.md）
  - [自作すると決めた技術契約を、機構ごとのフォルダに要る層だけで置く](../../means/skeleton/libs/layout.md#自作すると決めた技術契約を機構ごとのフォルダに要る層だけで置く)（means/skeleton/libs/layout.md）
  - [独立したリポジトリの機構は、出所を記録して libs/\<mechanism\> のパスへ取り込む](../../means/skeleton/libs/layout.md#独立したリポジトリの機構は出所を記録して-libsmechanism-のパスへ取り込む)（means/skeleton/libs/layout.md）
  - [各 host は adapters と composition の二つの単位を持ち、host 固有の処理をそこに閉じる](../../means/skeleton/runtimes/README.md#各-host-は-adapters-と-composition-の二つの単位を持ちhost-固有の処理をそこに閉じる)（means/skeleton/runtimes/README.md）
  - [対象の OS のすべてで同じ viewer と core を動かし、OS ごとの差は adapters と composition に閉じる](../../means/skeleton/runtimes/desktop/layout.md#対象の-os-のすべてで同じ-viewer-と-core-を動かしos-ごとの差は-adapters-と-composition-に閉じる)（means/skeleton/runtimes/desktop/layout.md）
  - [viewer を共有し、ローカルの core は同じプロセスに組み込む](../../means/skeleton/runtimes/mobile/layout.md#viewer-を共有しローカルの-core-は同じプロセスに組み込む)（means/skeleton/runtimes/mobile/layout.md）
  - [console の単位は commands と composition に分け、起動は `main` から一方向に流す](../../means/skeleton/surfaces/console/layout.md#console-の単位は-commands-と-composition-に分け起動は-main-から一方向に流す)（means/skeleton/surfaces/console/layout.md）
  - [埋め込み surface の単位は endpoints と composition に分ける](../../means/skeleton/surfaces/embedded/layout.md#埋め込み-surface-の単位は-endpoints-と-composition-に分ける)（means/skeleton/surfaces/embedded/layout.md）
  - [extension の単位は features、shared、composition に分ける](../../means/skeleton/surfaces/extension/layout.md#extension-の単位は-featuressharedcomposition-に分ける)（means/skeleton/surfaces/extension/layout.md）
  - [server の単位は routes、authentication、throttle、bff、composition に分ける](../../means/skeleton/surfaces/server/layout.md#server-の単位は-routesauthenticationthrottlebffcomposition-に分ける)（means/skeleton/surfaces/server/layout.md）
  - [viewer は app、pages、widgets、features、entities、shared の層に分け、参照を下へだけ向ける](../../means/skeleton/surfaces/viewer/layout.md#viewer-は-apppageswidgetsfeaturesentitiesshared-の層に分け参照を下へだけ向ける)（means/skeleton/surfaces/viewer/layout.md）
  - [worker の単位は jobs、queue、schedule、composition に分ける](../../means/skeleton/surfaces/worker/layout.md#worker-の単位は-jobsqueueschedulecomposition-に分ける)（means/skeleton/surfaces/worker/layout.md）
  - [ルートの tests は区分の下をサイズで分け、区分もサイズのフォルダもテストがあるときだけ作る](../../means/skeleton/tests/layout.md#ルートの-tests-は区分の下をサイズで分け区分もサイズのフォルダもテストがあるときだけ作る)（means/skeleton/tests/layout.md）
  - [型は PascalCase、値と関数は camelCase、ファイル名はケバブケースにし、整形は Oxfmt の既定に任せる](../../means/typescript/conventions.md#型は-pascalcase値と関数は-camelcaseファイル名はケバブケースにし整形は-oxfmt-の既定に任せる)（means/typescript/conventions.md）
  - [Vite+ は組み込みのコマンドだけを Nx のターゲットから呼び、コンポーネントの設定を `vite.config.ts` に集める](../../means/typescript/inspection.md#vite-は組み込みのコマンドだけを-nx-のターゲットから呼びコンポーネントの設定を-viteconfigts-に集める)（means/typescript/inspection.md）
  - [テストファイルの集合を一つに定め、製品コードの検査から外す](../../means/typescript/inspection.md#テストファイルの集合を一つに定め製品コードの検査から外す)（means/typescript/inspection.md）
  - [任意の入力の既定値は TypeSpec の項目の既定値で書き、生成した提供側の受け付け処理で適用する](../../means/typespec.md#任意の入力の既定値は-typespec-の項目の既定値で書き生成した提供側の受け付け処理で適用する)（means/typespec.md）
- [declaration-contracts](./declaration-contracts.md)
  - [ドキュメントコメントは存在を一律に強制せず、書いたコメントの形をアナライザーで検査する](../../means/csharp/conventions.md#ドキュメントコメントは存在を一律に強制せず書いたコメントの形をアナライザーで検査する)（means/csharp/conventions.md）
  - [/// の契約は rustdoc の節で書き、Panics と Safety の節の欠落だけを lint で止める](../../means/rust/conventions.md#-の契約は-rustdoc-の節で書きpanics-と-safety-の節の欠落だけを-lint-で止める)（means/rust/conventions.md）
  - [ドキュメントコメントは TSDoc で書き、`@throws` は欠陥だけをリンクで示す](../../means/typescript/conventions.md#ドキュメントコメントは-tsdoc-で書きthrows-は欠陥だけをリンクで示す)（means/typescript/conventions.md）

<!-- generated:end -->
