# code

code は、コードの書き方と注釈で、意味と理由をどう伝えるかを決める規範の群である。
現在の意味はコードの構造と名前で表し、ドキュメントコメントは宣言の契約を、実装コメントは自然に見える実装を採らない理由を運び、変更の履歴は版管理に置く。
置き場、名前、書き方は、共有の約束と既にある同じ目的の形に揃える。

表現の群は運ぶものを分担する。
名前は業務の概念と要素の役割を（[naming](../naming/README.md)）、コードの構造と本体は現在の振る舞い、責務、不変条件を、コメントは宣言の契約と採らない理由だけを（この群）、文書と Git のコミットの件名はコードに表せない理由と読者向けの説明を（[documentation](../documentation/README.md)）運ぶ。
記法、タグ、検査が存在を求める範囲は、言語ごとに [languages](../../languages/README.md) の conventions が定める。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [現在の意味はコメントでなくコードの構造と名前で表し、名前が示さない副作用を持たせない](./code-as-documentation.md) | 既定 | `寿命: 期限つき / 継続する`。 |
| [置き場、名前、書き方は、共有の約束と既にある同じ目的の形に揃える](./consistent-patterns.md) | 既定 | 同じ目的の置き場、名前、書き方の約束が、プロジェクトかこの標準の手段に既にある。 |
| [ドキュメントコメントは、公開面の宣言と、名前と型から契約が読めない非公開の宣言に、契約を書く](./declaration-contracts.md) | 既定 | `寿命: 期限つき / 継続する`。 |
| [変更の履歴、作業のメモ、コメントアウトしたコードをソースに残さない](./no-history-in-source.md) | 既定 | 版管理と作業の追跡先を持つプロジェクトのソースに効く。 |
| [分割は凝集で決め、大きさのしきい値は見直しの契機に使う](./readability-and-scannability.md) | 既定 | `寿命: 期限つき / 継続する`。 |
| [実装コメントには、自然に見える実装を採らない理由だけを書く](./rejected-alternatives.md) | 既定 | 実装コメントに効き、lint の抑止の理由や unsafe の安全性の根拠のように言語や道具が求める注記も含む。 |

### 手段

- [code-as-documentation](./code-as-documentation.md)
  - [操作、型、エラーの名前は、契約が表す意味の語彙で付ける](../../structure/contracts/canonical.md#操作型エラーの名前は契約が表す意味の語彙で付ける)（structure/contracts/canonical.md）
  - [操作は資源のパスと標準の method で表し、method の安全と冪等の意味を効果と一致させる](../../structure/contracts/http.md#操作は資源のパスと標準の-method-で表しmethod-の安全と冪等の意味を効果と一致させる)（structure/contracts/http.md）
- [consistent-patterns](./consistent-patterns.md)
  - [識別子は .NET の命名規約、ファイル名は主たる型の名前、整形は CSharpier の既定に揃える](../../languages/csharp/conventions.md#識別子は-net-の命名規約ファイル名は主たる型の名前整形は-csharpier-の既定に揃える)（languages/csharp/conventions.md）
  - [domain は同期の関数に保ち、host が公開する非同期 API は Task を返す](../../languages/csharp/coordination.md#domain-は同期の関数に保ちhost-が公開する非同期-api-は-task-を返す)（languages/csharp/coordination.md）
  - [自作の class と record class は、閉じた階層の基底を除いて sealed で宣言する](../../languages/csharp/formation.md#自作の-class-と-record-class-は閉じた階層の基底を除いて-sealed-で宣言する)（languages/csharp/formation.md）
  - [整形は rustfmt の既定に、命名は rustc の命名規約に揃える](../../languages/rust/conventions.md#整形は-rustfmt-の既定に命名は-rustc-の命名規約に揃える)（languages/rust/conventions.md）
  - [表現の役割の接尾辞は、型名を UpperCamelCase で、変換の関数とモジュールを snake_case で綴る](../../languages/rust/conventions.md#表現の役割の接尾辞は型名を-uppercamelcase-で変換の関数とモジュールを-snake_case-で綴る)（languages/rust/conventions.md）
  - [実装単位の役割と接続の要件で言語を選ぶ](../../languages/selection.md#実装単位の役割と接続の要件で言語を選ぶ)（languages/selection.md）
  - [型は PascalCase、値と関数は camelCase、ファイル名は kebab-case にし、整形は oxfmt の既定に任せる](../../languages/typescript/conventions.md#型は-pascalcase値と関数は-camelcaseファイル名は-kebab-case-にし整形は-oxfmt-の既定に任せる)（languages/typescript/conventions.md）
  - [Vite+ は built-in のコマンドだけを Nx の target から呼び、部品の設定を vite.config.ts に集める](../../languages/typescript/inspection.md#vite-は-built-in-のコマンドだけを-nx-の-target-から呼び部品の設定を-viteconfigts-に集める)（languages/typescript/inspection.md）
  - [テストのファイルの集合を一つに定め、製品のコードの検査から外す](../../languages/typescript/inspection.md#テストのファイルの集合を一つに定め製品のコードの検査から外す)（languages/typescript/inspection.md）
  - [Git のコミットの件名には、変更の対象と、そこで成り立つ結果を書く](../documentation/commit-purpose.md)（norms/documentation/commit-purpose.md）
  - [日本語のラベルは体言止めで句読点を付けず、文書の文は句点で終わる一文一行で書く](../documentation/sentence-endings.md)（norms/documentation/sentence-endings.md）
  - [同じ概念の別の表現の型は、概念の名前に表現の役割の接尾辞を付けて区別する](../naming/representation-suffixes.md)（norms/naming/representation-suffixes.md）
  - [adapter は公開操作ごとに置き、generated と core の公開面の間だけに依存する](../../structure/contracts/adapters.md#adapter-は公開操作ごとに置きgenerated-と-core-の公開面の間だけに依存する)（structure/contracts/adapters.md）
  - [任意の入力の既定値は canonical に書き、提供側の生成した受理で一度だけ適用する](../../structure/contracts/canonical.md#任意の入力の既定値は-canonical-に書き提供側の生成した受理で一度だけ適用する)（structure/contracts/canonical.md）
  - [頁は opaque な cursor、頁の大きさの既定値と上限、安定した並びで表す](../../structure/contracts/canonical.md#頁は-opaque-な-cursor頁の大きさの既定値と上限安定した並びで表す)（structure/contracts/canonical.md）
  - [ヘッダーは標準のものを先に使い、独自のヘッダーは接頭辞なしの構造化した値にする](../../structure/contracts/http.md#ヘッダーは標準のものを先に使い独自のヘッダーは接頭辞なしの構造化した値にする)（structure/contracts/http.md）
  - [contracts と各層は、その層の契機があるときだけ置く](../../structure/contracts/layout.md#contracts-と各層はその層の契機があるときだけ置く)（structure/contracts/layout.md）
  - [use-case は一つの業務動作を一つのファイルに置き、別の use-case を呼ばない](../../structure/core/application.md#use-case-は一つの業務動作を一つのファイルに置き別の-use-case-を呼ばない)（structure/core/application.md）
  - [core の層は要るものだけ置き、コンテキストが二つ以上になったらコンテキストごとに分けて composition を足す](../../structure/core/layout.md#core-の層は要るものだけ置きコンテキストが二つ以上になったらコンテキストごとに分けて-composition-を足す)（structure/core/layout.md）
  - [区画は前提が成り立つものだけ置く](../../structure/deploy/layout.md#区画は前提が成り立つものだけ置く)（structure/deploy/layout.md）
  - [同じ主体のプロジェクトは同じ deploy の形を使い、各プロジェクトの配備の宣言はそのプロジェクトの中に置く](../../structure/deploy/layout.md#同じ主体のプロジェクトは同じ-deploy-の形を使い各プロジェクトの配備の宣言はそのプロジェクトの中に置く)（structure/deploy/layout.md）
  - [自作すると決めた技術契約を、機構ごとのフォルダに要る層だけで置く](../../structure/libs/layout.md#自作すると決めた技術契約を機構ごとのフォルダに要る層だけで置く)（structure/libs/layout.md）
  - [他のプロジェクトへ配るライブラリは、英語の README を正本にし、日本語版を同じ変更で合わせ、CHANGELOG を英語で書く](../../structure/libs/layout.md#他のプロジェクトへ配るライブラリは英語の-readme-を正本にし日本語版を同じ変更で合わせchangelog-を英語で書く)（structure/libs/layout.md）
  - [独立したリポジトリの機構は、origin、固定した Git のコミット、libs/\<mechanism\> のパスで取り込む](../../structure/libs/layout.md#独立したリポジトリの機構はorigin固定した-git-のコミットlibsmechanism-のパスで取り込む)（structure/libs/layout.md）
  - [対象の OS のすべてで同じ viewer と core を動かし、OS ごとの差は adapters と composition に閉じる](../../structure/runtimes/desktop/layout.md#対象の-os-のすべてで同じ-viewer-と-core-を動かしos-ごとの差は-adapters-と-composition-に閉じる)（structure/runtimes/desktop/layout.md）
  - [viewer を共有し、ローカルの core は同じプロセスに組み込む](../../structure/runtimes/mobile/layout.md#viewer-を共有しローカルの-core-は同じプロセスに組み込む)（structure/runtimes/mobile/layout.md）
  - [検証は同じ task 名で、リポジトリの入口の一つのコマンドから走らせる](../../structure/skeleton.md#検証は同じ-task-名でリポジトリの入口の一つのコマンドから走らせる)（structure/skeleton.md）
  - [上の節に当たらない成果物は、変更理由を共有する最も近い単位の内側に置く](../../structure/skeleton.md#上の節に当たらない成果物は変更理由を共有する最も近い単位の内側に置く)（structure/skeleton.md）
  - [console の単位は commands と composition に分け、起動は main から一方向に流す](../../structure/surfaces/console/layout.md#console-の単位は-commands-と-composition-に分け起動は-main-から一方向に流す)（structure/surfaces/console/layout.md）
  - [埋め込み surface の単位は endpoints と composition に分ける](../../structure/surfaces/embedded/layout.md#埋め込み-surface-の単位は-endpoints-と-composition-に分ける)（structure/surfaces/embedded/layout.md）
  - [extension の単位は features、shared、composition に分ける](../../structure/surfaces/extension/layout.md#extension-の単位は-featuressharedcomposition-に分ける)（structure/surfaces/extension/layout.md）
  - [server の単位は routes、authentication、bff、composition に分ける](../../structure/surfaces/server/layout.md#server-の単位は-routesauthenticationbffcomposition-に分ける)（structure/surfaces/server/layout.md）
  - [viewer は app、pages、widgets、features、entities、shared の層に分け、参照を下へだけ向ける](../../structure/surfaces/viewer/layout.md#viewer-は-apppageswidgetsfeaturesentitiesshared-の層に分け参照を下へだけ向ける)（structure/surfaces/viewer/layout.md）
  - [worker の単位は jobs、queue、schedule、composition に分ける](../../structure/surfaces/worker/layout.md#worker-の単位は-jobsqueueschedulecomposition-に分ける)（structure/surfaces/worker/layout.md）
  - [root の tests は区画の下を size で分け、区画も size のフォルダもテストがあるときだけ作る](../../structure/tests/layout.md#root-の-tests-は区画の下を-size-で分け区画も-size-のフォルダもテストがあるときだけ作る)（structure/tests/layout.md）
  - [検証とリリースの手順の正本を root の task 定義に一つにする](../../tools/build/nx.md#検証とリリースの手順の正本を-root-の-task-定義に一つにする)（tools/build/nx.md）
- [declaration-contracts](./declaration-contracts.md)
  - [ドキュメントコメントの要否はレビューで決め、存在を一律に強制せず、書いたコメントの形を analyzer で検査する](../../languages/csharp/conventions.md#ドキュメントコメントの要否はレビューで決め存在を一律に強制せず書いたコメントの形を-analyzer-で検査する)（languages/csharp/conventions.md）
  - [/// の契約は rustdoc の節で書き、Panics と Safety の節の欠落だけを lint で止める](../../languages/rust/conventions.md#-の契約は-rustdoc-の節で書きpanics-と-safety-の節の欠落だけを-lint-で止める)（languages/rust/conventions.md）
  - [ドキュメントコメントは TSDoc で書き、@throws は欠陥だけを link で示す](../../languages/typescript/conventions.md#ドキュメントコメントは-tsdoc-で書きthrows-は欠陥だけを-link-で示す)（languages/typescript/conventions.md）
- [readability-and-scannability](./readability-and-scannability.md)
  - [大きさと複雑さのしきい値を lint で止め、緩めるときは理由を残す](../../languages/typescript/inspection.md#大きさと複雑さのしきい値を-lint-で止め緩めるときは理由を残す)（languages/typescript/inspection.md）

<!-- generated:end -->
