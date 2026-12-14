# tests の構造

root の `tests/` は、複数のパッケージかプロセスをまたぐテストと、root をまたぐ検査の置き場である。
何をどの技法で確かめるかは [norms/verification](../../norms/verification/README.md)、いつどの範囲を実行するかは [process/verification](../../process/verification.md) にある。

## root の tests は区画の下を size で分け、区画も size のフォルダもテストがあるときだけ作る

```
tests/
├─ integration/     複数の実装単位やプロセスを組み合わせるテスト
├─ contract/        契約と生成物の drift、実際の binding を通した両端の往復
├─ conformance/     業務の語彙で書いた受入の例を公開の入口越しに実行する
├─ arch/            依存の向きと参照の禁止の機械検査
├─ e2e/             公開の入口から実際の構成を通して初めて成り立つ性質
└─ performance/     固定した workload と環境での計測と、変更前後の比較
   （各区画の下）
   └─ <small|medium|large>/
```

区画は例であり、閉じていない。列挙に無いテストは、確かめる性質の近い区画に置くか、同じ形（区画の下を size で分ける）で区画を足す。

- 実現する: [consistent-patterns](../../norms/code/consistent-patterns.md)
- 判定: テストの無い区画か size のフォルダがある。

## size はテストが実際に使う資源で決め、同じテストを複数の size に置かない

| size | 使ってよい資源 |
|---|---|
| Small | 同じプロセスの中だけ。ファイルシステム、socket、ネットワーク、別のプロセスを使わない |
| Medium | ローカルホストに閉じた資源（ファイルシステム、Unix socket、localhost、ローカルのプロセス、コンテナ、ブラウザー） |
| Large | ローカルホストの外の資源、または本番に相当する外部の環境 |

複数の資源を使うテストは、最も大きい size に置く。conformance と e2e も、使う資源で Small、Medium、Large のどれにもなりうる。Small の fixture は、テストのプロセスの値として組み込み、テストの本体からリポジトリや一時領域を読まない。

- 実現する: [test-scope-by-failure-causes](../../norms/verification/test-scope-by-failure-causes.md)、[deterministic-tests](../../norms/verification/deterministic-tests.md)
- 判定:
  - Small に置いたテストが、ファイルシステム、ネットワーク、別のプロセスに触れる。
  - size が、技法の名前か所要時間で決められている。

## テストは確かめる性質を壊しうる原因の範囲で置き場を選ぶ

| テスト | 置き場 |
|---|---|
| 同じプロセスで完結する unit と property | 対象のコードと同じ場所 |
| 一つの adapter に閉じるテスト | その adapter の近くの `tests/<small\|medium\|large>/` |
| 複数のパッケージやプロセスをまたぐテスト | root の `tests/<区画>/<size>/` |
| 描画したコンポーネントや page の単位で成り立つ利用者面の性質 | integration |
| route と実際の構成を通して初めて成り立つ利用者面の性質 | e2e |

検証の対象のプロセスは、その成果物の公開の入口と設定で起動する。テストは deploy のスクリプト、配備の設定、配備の secret を起動や接続の部品として参照しない。

- 実現する: [test-scope-by-failure-causes](../../norms/verification/test-scope-by-failure-causes.md)
- 判定:
  - 描画したコンポーネントで確かめられる状態の組み合わせを、e2e で網羅している。
  - テストが、deploy のスクリプトか配備の設定を起動の部品として使っている。

## 性能の計測と構造の静的検査は、機能の合否のテストと別の区画に置く

性能の計測（SLO の確認、操作ごとの経過時間、変更前後の比較）は `performance/` に、依存の向きと参照の禁止の検査は `arch/` に置く。どちらも size の分類はそのまま使い、機能の合否を判定するテストの区画に混ぜない。受入と分析のどちらで走らせるかは [process/verification](../../process/verification.md) が持つ。

- 実現する: [test-scope-by-failure-causes](../../norms/verification/test-scope-by-failure-causes.md)、[service-level-objectives](../../norms/reliability/service-level-objectives.md)、[performance-measurement](../../norms/performance/performance-measurement.md)、[performance-regression-detection](../../norms/performance/performance-regression-detection.md)、[machine-enforced-constraints](../../norms/verification/machine-enforced-constraints.md)
- 判定:
  - 経過時間を測るテストが、機能の合否を判定する e2e か integration の中にある。
  - 依存の向きの検査が、機能のテストと同じ区画に置かれている。

## 業務の受入の例は conformance に置き、公開の入口越しに実行する

業務の語彙で書いた受入の例（言語のテストの例か表、分けた系では表のデータと実行器、Gherkin を選んだ系では feature と binding）を `conformance/` に置き、例と公開の入口との対応はテストか実行器か binding が持つ。

- 実現する: [executable-specification](../../norms/verification/executable-specification.md)
- 判定: 受入の例が、公開の入口でなく内部のモジュールを直接呼んでいる。

## 一つの対象に閉じるダブルとフィクスチャはそのテストの近くに置き、共有するものは root の tests に置く

libs の機構が提供するダブル（testing のパッケージ）は [libs](../libs/layout.md) の置き場に従う。大きなフィクスチャは一つの正本に保ち、道具ごとの形式の違いは正本からの変換で吸収する。

- 実現する: [test-doubles-at-external-edges](../../norms/verification/test-doubles-at-external-edges.md)、[self-explaining-tests](../../norms/verification/self-explaining-tests.md)
- 判定: 同じフィクスチャが、道具ごとに別々の正本として複写されている。

## テストの置き場の外にある判定器は、root の `.gitattributes` に `judge` 属性で宣言する

テストの規約の置き場の外にある判定器（依存の規則の設定、baseline、既知の違反や抑止の一覧、判定の script、テストランナーの設定）は、リポジトリの root の `.gitattributes` に `judge` 属性で宣言する。テストの置き場の中にあって判定器でないもの（期待値を持たない入力の生データなど）は `-judge` で外す。
Git の属性は版管理の中にあり、`git diff -- ':(attr:judge)'` で差分から宣言した判定器を選べる。宣言は `--attr-source=<比較元>` で比較元の版のものを使うので、同じ変更で宣言を外しても、比較元で宣言していた判定器の変更は挙がる。変えた判定器の全体は、宣言した判定器、規約の置き場の判定器（比較元で `-judge` としたものを除く）、`.gitattributes` 自体の変更を合わせたものであり、属性で絞った差分だけを全体にしない。宣言する file は判定器だけを含むものにし、製品のコードと同じ file にある判定器（Rust の `#[cfg(test)]` など）は差分の assertion で確かめる。新しい様式や registry は作らない。

- 実現する: [protected-judges](../../process/rules/protected-judges.md)
- 判定:
  - テストの置き場の外にある判定器が `.gitattributes` に宣言されていない。
  - 変えた判定器を、変更後の版の `.gitattributes` で選んでいる。

### 例

```gitattributes
conformance-baseline.json judge
.dependency-cruiser.mjs judge
tools/checks/** judge
tests/**/raw-input/** -judge
```

```sh
# 宣言した判定器（規約の置き場の判定器と .gitattributes の変更は別に挙げる）
git --attr-source="$BASE" diff --name-status "$BASE" -- ':(attr:judge)'
```

## root の tests は検証する対象の公開面だけを参照し、他の root と製品のコードはテストを参照しない

| 参照元 | 参照してよいもの |
|---|---|
| root の `tests/` | 検証する対象の公開面、生成した consumer、libs の testing のパッケージ、テスト専用の依存 |

テストの参照と成果物の消費の細目は [skeleton](../skeleton.md) のビルドとテストにだけある依存の表にある。arch の区画は、この向きと skeleton と各部の layout の依存の向きを機械で検査する。

- 実現する: [stable-abstract-dependencies](../../norms/modularity/stable-abstract-dependencies.md)、[public-behavior-tests](../../norms/verification/public-behavior-tests.md)
- 判定:
  - 製品のコードが、テストかダブルを import している。
  - root の tests が、対象のパッケージの内部のモジュールを参照している。
