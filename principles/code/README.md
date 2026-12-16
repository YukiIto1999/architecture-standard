# code

code は、コードの書き方と注釈で、意味と理由をどう伝えるかを決める規範のグループである。
現在の意味はコードの構造と名前で表す。ドキュメントコメントは宣言の契約を、実装コメントは自然に見える実装を採らない理由を伝え、変更の履歴はバージョン管理に置く。
置き場、名前、書き方は、共有の規約と、既にある同じ目的の形に揃える。
コードの単位は凝集度で分け、振る舞いの再利用は合成で行い、コード生成は型と関数でまとめられない繰り返しだけに使う。

表現の手段ごとに、伝える内容を分担する。
名前は業務の概念と要素の役割を（[naming](../naming/README.md)）、コードの構造と本体は現在の振る舞い、責務、不変条件を、コメントは宣言の契約と採らない理由だけを（このグループ）、文書と Git のコミットの件名はコードに表せない理由と読者向けの説明を（[documentation](../documentation/README.md)）伝える。
記法、タグ、検査が存在を求める範囲は、言語ごとに [means](../../means/README.md) の conventions が定める。

- 対象: 名前以外のコードの書き方と注釈

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [現在の意味はコメントでなくコードの構造と名前で表し、読めない箇所はコメントを足さずにコードを直す](./code-as-documentation.md) | 既定 | `寿命: 期限つき / 継続する`。 |
| [振る舞いの再利用は合成で行い、継承は拡張点として設計した型にだけ許す](./composition-over-inheritance.md) | 既定 | 実装の継承を持つ言語で、プロジェクトが定義する型に適用される。 |
| [置き場、名前、書き方は、共有の規約と、同じ目的で既にある書き方に揃える](./consistent-patterns.md) | 既定 | 同じ目的の置き場、名前、書き方の規約が、プロジェクトかこの標準の手段に既にある。 |
| [ドキュメントコメントは、公開 API の宣言と、名前と型から契約が読めない非公開の宣言に、契約を書く](./declaration-contracts.md) | 既定 | `寿命: 期限つき / 継続する`。 |
| [コード生成とリフレクションは、手書きの繰り返しを型と関数でまとめられないときだけ使い、実行時のリフレクションよりビルド時の生成を選ぶ](./generate-only-repetition.md) | 既定 | プロジェクトが自分でジェネレーター、マクロ、リフレクションを書くか選ぶときに適用される。 |
| [変更の履歴、作業のメモ、コメントアウトしたコードをソースに残さない](./no-history-in-source.md) | 既定 | バージョン管理と作業の追跡先があるプロジェクトのソースに適用される。 |
| [実装コメントには、自然に見える実装を採らない理由だけを書く](./rejected-alternatives.md) | 既定 | 実装コメントに適用され、lint の抑制の理由や `unsafe` の安全性の根拠のように言語やツールが求める注記も含む。 |
| [分割は凝集で決め、大きさのしきい値は見直しの契機に使う](./split-by-cohesion.md) | 既定 | `寿命: 期限つき / 継続する`。 |

### 手段

- [consistent-patterns](./consistent-patterns.md)
  - [識別子は .NET の命名規約、ファイル名は主たる型の名前、整形は CSharpier の既定に揃える](../../means/csharp/conventions.md#識別子は-net-の命名規約ファイル名は主たる型の名前整形は-csharpier-の既定に揃える)（means/csharp/conventions.md）
  - [domain は同期の関数に保ち、host が公開する非同期 API は Task を返す](../../means/csharp/coordination.md#domain-は同期の関数に保ちhost-が公開する非同期-api-は-task-を返す)（means/csharp/coordination.md）
  - [自作のクラスとレコードクラスは、閉じた階層の基底を除いて `sealed` で宣言する](../../means/csharp/formation.md#自作のクラスとレコードクラスは閉じた階層の基底を除いて-sealed-で宣言する)（means/csharp/formation.md）
  - [コミットの件名には、変更の対象と、そこで成り立つ結果を書く](../../means/git.md#コミットの件名には変更の対象とそこで成り立つ結果を書く)（means/git.md）
  - [実装単位の役割と接続の要件で言語を選ぶ](../../means/languages.md#実装単位の役割と接続の要件で言語を選ぶ)（means/languages.md）
  - [検証とリリースの手順の正本をルートのタスク定義に一つにする](../../means/nx.md#検証とリリースの手順の正本をルートのタスク定義に一つにする)（means/nx.md）
  - [整形は rustfmt の既定に、命名は rustc の命名規約に揃える](../../means/rust/conventions.md#整形は-rustfmt-の既定に命名は-rustc-の命名規約に揃える)（means/rust/conventions.md）
  - [表現の役割の接尾辞は、型名を UpperCamelCase で、変換の関数とモジュールを snake_case で綴る](../../means/rust/conventions.md#表現の役割の接尾辞は型名を-uppercamelcase-で変換の関数とモジュールを-snake_case-で綴る)（means/rust/conventions.md）
  - [検証は同じタスク名で、リポジトリの一つのコマンドから実行する](../../means/skeleton/README.md#検証は同じタスク名でリポジトリの一つのコマンドから実行する)（means/skeleton/README.md）
  - [上の節に当たらない成果物は、変更理由を共有する最も近い単位の内側に置く](../../means/skeleton/README.md#上の節に当たらない成果物は変更理由を共有する最も近い単位の内側に置く)（means/skeleton/README.md）
  - [adapter は公開する操作ごとに置き、generated と core の公開 API の間だけに依存する](../../means/skeleton/contracts/adapters.md#adapter-は公開する操作ごとに置きgenerated-と-core-の公開-api-の間だけに依存する)（means/skeleton/contracts/adapters.md）
  - [任意の入力の既定値は canonical に書き、提供側で生成した受け付け処理で一度だけ適用する](../../means/skeleton/contracts/canonical.md#任意の入力の既定値は-canonical-に書き提供側で生成した受け付け処理で一度だけ適用する)（means/skeleton/contracts/canonical.md）
  - [ページは不透明なカーソル、ページの大きさの既定値と上限、安定した並びで表す](../../means/skeleton/contracts/canonical.md#ページは不透明なカーソルページの大きさの既定値と上限安定した並びで表す)（means/skeleton/contracts/canonical.md）
  - [ヘッダーは標準のものを先に使い、独自のヘッダーは接頭辞なしの構造化した値にする](../../means/skeleton/contracts/http.md#ヘッダーは標準のものを先に使い独自のヘッダーは接頭辞なしの構造化した値にする)（means/skeleton/contracts/http.md）
  - [contracts と各層は、その層の契機があるときだけ置く](../../means/skeleton/contracts/layout.md#contracts-と各層はその層の契機があるときだけ置く)（means/skeleton/contracts/layout.md）
  - [use-case は一つの業務操作を一つのファイルに置き、別の use-case を呼ばない](../../means/skeleton/core/application.md#use-case-は一つの業務操作を一つのファイルに置き別の-use-case-を呼ばない)（means/skeleton/core/application.md）
  - [core の層は要るものだけ置き、コンテキストが二つ以上になったらコンテキストごとに分けて composition を足す](../../means/skeleton/core/layout.md#core-の層は要るものだけ置きコンテキストが二つ以上になったらコンテキストごとに分けて-composition-を足す)（means/skeleton/core/layout.md）
  - [ディレクトリは前提が成り立つものだけ置く](../../means/skeleton/deploy/layout.md#ディレクトリは前提が成り立つものだけ置く)（means/skeleton/deploy/layout.md）
  - [同じ所有者のプロジェクトは同じ deploy の形を使い、各プロジェクトのデプロイの宣言はそのプロジェクトの中に置く](../../means/skeleton/deploy/layout.md#同じ所有者のプロジェクトは同じ-deploy-の形を使い各プロジェクトのデプロイの宣言はそのプロジェクトの中に置く)（means/skeleton/deploy/layout.md）
  - [自作すると決めた技術契約を、機構ごとのフォルダに要る層だけで置く](../../means/skeleton/libs/layout.md#自作すると決めた技術契約を機構ごとのフォルダに要る層だけで置く)（means/skeleton/libs/layout.md）
  - [独立したリポジトリの機構は、出所、固定した Git のコミット、libs/\<mechanism\> のパスで取り込む](../../means/skeleton/libs/layout.md#独立したリポジトリの機構は出所固定した-git-のコミットlibsmechanism-のパスで取り込む)（means/skeleton/libs/layout.md）
  - [各 host は adapters と composition の二つの単位を持ち、host 固有の処理をそこに閉じる](../../means/skeleton/runtimes/README.md#各-host-は-adapters-と-composition-の二つの単位を持ちhost-固有の処理をそこに閉じる)（means/skeleton/runtimes/README.md）
  - [対象の OS のすべてで同じ viewer と core を動かし、OS ごとの差は adapters と composition に閉じる](../../means/skeleton/runtimes/desktop/layout.md#対象の-os-のすべてで同じ-viewer-と-core-を動かしos-ごとの差は-adapters-と-composition-に閉じる)（means/skeleton/runtimes/desktop/layout.md）
  - [viewer を共有し、ローカルの core は同じプロセスに組み込む](../../means/skeleton/runtimes/mobile/layout.md#viewer-を共有しローカルの-core-は同じプロセスに組み込む)（means/skeleton/runtimes/mobile/layout.md）
  - [console の単位は commands と composition に分け、起動は `main` から一方向に流す](../../means/skeleton/surfaces/console/layout.md#console-の単位は-commands-と-composition-に分け起動は-main-から一方向に流す)（means/skeleton/surfaces/console/layout.md）
  - [埋め込み surface の単位は endpoints と composition に分ける](../../means/skeleton/surfaces/embedded/layout.md#埋め込み-surface-の単位は-endpoints-と-composition-に分ける)（means/skeleton/surfaces/embedded/layout.md）
  - [extension の単位は features、shared、composition に分ける](../../means/skeleton/surfaces/extension/layout.md#extension-の単位は-featuressharedcomposition-に分ける)（means/skeleton/surfaces/extension/layout.md）
  - [server の単位は routes、authentication、bff、composition に分ける](../../means/skeleton/surfaces/server/layout.md#server-の単位は-routesauthenticationbffcomposition-に分ける)（means/skeleton/surfaces/server/layout.md）
  - [viewer は app、pages、widgets、features、entities、shared の層に分け、参照を下へだけ向ける](../../means/skeleton/surfaces/viewer/layout.md#viewer-は-apppageswidgetsfeaturesentitiesshared-の層に分け参照を下へだけ向ける)（means/skeleton/surfaces/viewer/layout.md）
  - [worker の単位は jobs、queue、schedule、composition に分ける](../../means/skeleton/surfaces/worker/layout.md#worker-の単位は-jobsqueueschedulecomposition-に分ける)（means/skeleton/surfaces/worker/layout.md）
  - [ルートの tests は区分の下をサイズで分け、区分もサイズのフォルダもテストがあるときだけ作る](../../means/skeleton/tests/layout.md#ルートの-tests-は区分の下をサイズで分け区分もサイズのフォルダもテストがあるときだけ作る)（means/skeleton/tests/layout.md）
  - [型は PascalCase、値と関数は camelCase、ファイル名はケバブケースにし、整形は Oxfmt の既定に任せる](../../means/typescript/conventions.md#型は-pascalcase値と関数は-camelcaseファイル名はケバブケースにし整形は-oxfmt-の既定に任せる)（means/typescript/conventions.md）
  - [Vite+ は組み込みのコマンドだけを Nx のターゲットから呼び、コンポーネントの設定を `vite.config.ts` に集める](../../means/typescript/inspection.md#vite-は組み込みのコマンドだけを-nx-のターゲットから呼びコンポーネントの設定を-viteconfigts-に集める)（means/typescript/inspection.md）
  - [テストファイルの集合を一つに定め、製品コードの検査から外す](../../means/typescript/inspection.md#テストファイルの集合を一つに定め製品コードの検査から外す)（means/typescript/inspection.md）
  - [日本語のラベルは体言止めで句読点を付けず、文書の文は句点で終わる一文一行で書く](../documentation/sentence-endings.md)（principles/documentation/sentence-endings.md）
  - [同じ概念の別の表現の型は、概念の名前に表現の役割の接尾辞を付けて区別する](../naming/representation-suffixes.md)（principles/naming/representation-suffixes.md）
- [declaration-contracts](./declaration-contracts.md)
  - [ドキュメントコメントの要否はレビューで決め、存在を一律に強制せず、書いたコメントの形をアナライザーで検査する](../../means/csharp/conventions.md#ドキュメントコメントの要否はレビューで決め存在を一律に強制せず書いたコメントの形をアナライザーで検査する)（means/csharp/conventions.md）
  - [/// の契約は rustdoc の節で書き、Panics と Safety の節の欠落だけを lint で止める](../../means/rust/conventions.md#-の契約は-rustdoc-の節で書きpanics-と-safety-の節の欠落だけを-lint-で止める)（means/rust/conventions.md）
  - [ドキュメントコメントは TSDoc で書き、`@throws` は欠陥だけをリンクで示す](../../means/typescript/conventions.md#ドキュメントコメントは-tsdoc-で書きthrows-は欠陥だけをリンクで示す)（means/typescript/conventions.md）
- [split-by-cohesion](./split-by-cohesion.md)
  - [大きさと複雑さのしきい値を lint で止め、緩めるときは理由を残す](../../means/typescript/inspection.md#大きさと複雑さのしきい値を-lint-で止め緩めるときは理由を残す)（means/typescript/inspection.md）

<!-- generated:end -->
