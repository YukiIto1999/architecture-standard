# tests の構造

ルートの `tests/` は、複数のパッケージかプロセスをまたぐテストと、ルートの単位をまたぐ検査の置き場である。
何をどの技法で確かめるかは [principles/verification](../../../principles/verification/README.md)、テストのコードの範囲と単位は [principles/test-code](../../../principles/test-code/README.md)、いつどの範囲を実行するかは process の契約の [作業中は触れた性質の速い検査だけを実行し、受入は送る候補に一回だけ行う](../../../process/README.md#作業中は触れた性質の速い検査だけを実行し受入は送る候補に一回だけ行う) にある。

## ルートの tests は区分の下をサイズで分け、区分もサイズのフォルダもテストがあるときだけ作る

```
tests/
├─ integration/     複数の実装単位やプロセスを組み合わせるテスト
├─ contract/        契約と生成物の drift、実際の binding を通した両端の往復
├─ conformance/     業務の語彙で書いた受入の例を公開の入口越しに実行する
├─ arch/            依存の向きと参照の禁止の機械検査
├─ e2e/             公開の入口から実際の構成を通して初めて成り立つ性質
└─ performance/     固定した workload と環境での計測と、変更前後の比較
   （各区分の下）
   └─ <small|medium|large>/
```

区分は例であり、これで全部ではない。列挙に無いテストは、確かめる性質が近い区分に置くか、同じ形（区分の下をサイズで分ける）で区分を足す。

- 実現する: [consistent-patterns](../../../principles/code/consistent-patterns.md)
- 判定: テストの無い区分かサイズのフォルダがある。

## サイズはテストが実際に使うリソースで決め、同じテストを複数のサイズに置かない

| サイズ | 使ってよいリソース |
|---|---|
| Small | 同じプロセスの中だけ。ファイルシステム、ソケット、ネットワーク、別のプロセスを使わない |
| Medium | ローカルホストに閉じたリソース（ファイルシステム、Unix ドメインソケット、`localhost`、ローカルのプロセス、コンテナ、ブラウザ） |
| Large | ローカルホストの外のリソース、または本番に相当する外部の環境 |

複数のリソースを使うテストは、最も大きいサイズに置く。conformance と e2e も、使うリソースによって Small、Medium、Large のどれにもなりうる。Small のフィクスチャは、テストのプロセスの値として組み込み、テストの本体からリポジトリや一時ディレクトリを読まない。

- 実現する: [test-scope-by-failure-causes](../../../principles/test-code/test-scope-by-failure-causes.md)、[deterministic-tests](../../../principles/test-code/deterministic-tests.md)
- 判定:
  - Small に置いたテストが、ファイルシステム、ネットワーク、別のプロセスに触れる。
  - サイズが、技法の名前か所要時間で決められている。

## テストの置き場は、確かめる性質を壊しうる原因の範囲で選ぶ

| テスト | 置き場 |
|---|---|
| 同じプロセスで完結する単体テストとプロパティベーステスト | 対象のコードと同じ場所 |
| 一つの adapter に閉じるテスト | その adapter の近くの `tests/<small\|medium\|large>/` |
| 複数のパッケージやプロセスをまたぐテスト | ルートの `tests/<区分>/<size>/` |
| 描画したコンポーネントやページの単位で成り立つ UI の性質 | integration |
| ルーティングと実際の構成を通して初めて成り立つ UI の性質 | e2e |

検証対象のプロセスは、その成果物の公開エントリポイントと設定で起動する。テストは deploy のスクリプト、デプロイの設定、デプロイのシークレットを、起動や接続のコンポーネントとして参照しない。

- 実現する: [test-scope-by-failure-causes](../../../principles/test-code/test-scope-by-failure-causes.md)
- 判定:
  - 描画したコンポーネントで確かめられる状態の組み合わせを、e2e で網羅している。
  - テストが、deploy のスクリプトかデプロイの設定を起動のコンポーネントとして使っている。

## 性能の計測と構造の静的検査は、機能の合否を判定するテストと別の区分に置く

性能の計測（SLO の確認、操作ごとの経過時間、変更前後の比較）は `performance/` に、依存の向きと参照の禁止の検査は `arch/` に置く。どちらもサイズの分類はそのまま使い、機能の合否を判定するテストの区分に混ぜない。受入と分析のどちらで実行するかは [process/checks](../../../process/checks.md#分析は受入から切り離しリソースの上限の中で実行する) で定める。

- 実現する: [test-scope-by-failure-causes](../../../principles/test-code/test-scope-by-failure-causes.md)、[service-level-objectives](../../../concerns/service-levels/service-level-objectives.md)、[performance-measurement](../../../concerns/service-levels/performance-measurement.md)、[performance-regression-detection](../../../concerns/service-levels/performance-regression-detection.md)、[machine-enforced-constraints](../../../principles/verification/machine-enforced-constraints.md)
- 判定:
  - 経過時間を測るテストが、機能の合否を判定する e2e か integration の中にある。
  - 依存の向きの検査が、機能のテストと同じ区分に置かれている。

## 業務の受入の例は conformance に置き、公開エントリポイント越しに実行する

業務の語彙で書いた受入の例（言語のテストの例か表、分けたシステムでは表のデータとランナー、Gherkin を選んだシステムではフィーチャーファイルと binding）を `conformance/` に置く。例と公開エントリポイントとの対応は、テスト、ランナー、binding のいずれかで定義する。

- 実現する: [executable-specification](../../../principles/verification/executable-specification.md)
- 判定: 受入の例が、公開エントリポイントでなく内部のモジュールを直接呼んでいる。

## 一つの対象に閉じるテストダブルとフィクスチャはそのテストの近くに置き、共有するものはルートの tests に置く

libs の機構が提供するテストダブル（testing のパッケージ）は [libs](../libs/layout.md) の置き場に従う。大きなフィクスチャは一つの正本に保ち、ツールごとの形式の違いは正本からの変換で吸収する。

- 実現する: [test-doubles-at-external-edges](../../../principles/test-code/test-doubles-at-external-edges.md)、[self-explaining-tests](../../../principles/test-code/self-explaining-tests.md)
- 判定: 同じフィクスチャが、ツールごとに別々の正本としてコピーされている。

## テストの置き場の外にあるテストオラクルは、ルートの `.gitattributes` に `judge` 属性で宣言する

テストの規約の置き場の外にあるテストオラクル（依存の規則の設定、ベースライン、既知の違反や抑制の一覧、判定のスクリプト、テストランナーの設定）は、リポジトリのルートの `.gitattributes` に `judge` 属性で宣言する。テストの置き場の中にあってテストオラクルでないもの（期待値を持たない入力の生データなど）は `-judge` で外す。
Git の属性はバージョン管理の中にあり、`git diff -- ':(attr:judge)'` で差分から宣言したテストオラクルを選べる。宣言は `--attr-source=<比較元>` で比較元のバージョンのものを使うので、同じ変更で宣言を外しても、比較元で宣言していたテストオラクルの変更は挙がる。変えたテストオラクルの全体は、宣言したテストオラクル、規約の置き場のテストオラクル（比較元で `-judge` としたものを除く）、`.gitattributes` 自体の変更を合わせたものであり、属性で絞った差分だけを全体にしない。宣言するファイルはテストオラクルだけを含むものにし、製品のコードと同じファイルにあるテストオラクル（Rust の `#[cfg(test)]` など）は差分のアサーションで確かめる。新しい様式やレジストリは作らない。

- 実現する: [independent-oracle](../../../principles/verification/independent-oracle.md)
- 判定:
  - テストの置き場の外にあるテストオラクルが `.gitattributes` に宣言されていない。
  - 変えたテストオラクルを、変更後のバージョンの `.gitattributes` で選んでいる。

### 例

```gitattributes
conformance-baseline.json judge
.dependency-cruiser.mjs judge
tools/checks/** judge
tests/**/raw-input/** -judge
```

```sh
# 宣言したテストオラクル（規約の置き場のテストオラクルと .gitattributes の変更は別に挙げる）
git --attr-source="$BASE" diff --name-status "$BASE" -- ':(attr:judge)'
```

## ルートの tests は検証する対象の公開 API だけを参照し、ルートの他の単位と製品のコードはテストを参照しない

| 参照元 | 参照してよいもの |
|---|---|
| ルートの `tests/` | 検証する対象の公開 API、生成したコンシューマー、libs の testing のパッケージ、テスト専用の依存 |

テストの参照と成果物の消費の細目は、[skeleton](../README.md) の「ビルドとテストにだけある依存」の表にある。`arch/` の区分は、この向きと、skeleton と各部の layout が定める依存の向きを機械で検査する。

- 実現する: [stable-abstract-dependencies](../../../principles/modularity/stable-abstract-dependencies.md)、[public-behavior-tests](../../../principles/test-code/public-behavior-tests.md)
- 判定:
  - 製品のコードが、テストかテストダブルをインポートしている。
  - ルートの tests が、対象のパッケージの内部のモジュールを参照している。
