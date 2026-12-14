# tools

tools は、言語に依存しない開発とリリースの道具と、自運用の基盤について、用途ごとの既定の採用と、その道具で規範を実現する手段と、使うときに要る知識を持つ。
言語の ecosystem に属する採用は [languages](../languages/) が持つ。

## 採用の読み方

- 採用は既定である。各採用ファイルの `## 採用` に書いた前提が成り立つプロジェクトは、その採用に従う。従わない場合は逸脱として、選んだもの、理由、見直しの契機を残す（[README](../README.md)）。
- 前提が成り立たないプロジェクトには、その採用は非適用であり、記録は要らない。例: 自分で運用する計算機を持たず managed なコンテナ基盤へ配備するプロジェクトに、NixOS は非適用である。
- 逸脱の理由には、技術的制約のほか、費用、規模、期限、組織や顧客による基盤の指定を含めてよい。
- 一覧に無い用途の道具は、プロジェクトが下の「選び方」に照らして選ぶ。一覧に無いことは禁止を意味しない。
- 標準は採用の一覧だけを持ち、試行や保留の段を並べる技術のレーダーを持たない。採用は既定か非適用かのどちらかで、段の見直しは個々の採用ファイルの撤回の契機が担う。採用と違う道具を試すときは、本番の経路に入れずに捨てる前提の試作として行うか、逸脱として選んだもの、理由、見直しの契機を残してから使う。試した結果、ほかのプロジェクトにも既定にすべきと分かったら、[standard-feedback](../skills/standard-feedback/SKILL.md) で採用の追加か差し替えを提案する。

## 採用の一覧

### ビルド（開発とリリースの道具）

| 用途 | 採用 | 前提 |
|---|---|---|
| 開発環境と開発用の依存サービスの再現 | [devenv](./build/devenv.md) | 言語をまたぐ道具か、開発用の依存サービスを揃える |
| task の編成と影響範囲の実行 | [Nx](./build/nx.md) | 言語が二つ以上か、パッケージが二つ以上ある |
| 独立したリポジトリの機構の取り込み | [vendoring](./build/vendoring.md) | 独立したリポジトリの機構をソースで共有する |
| 公開契約の記述と生成 | [TypeSpec と contract-generator](./build/typespec.md) | [single-contract-source](../norms/contracts/single-contract-source.md) が効き、契約の両端の言語が違う |
| SBOM の生成 | [Syft](./build/syft.md) | [deploy](../structure/deploy/layout.md) が SBOM を作ると定める成果物 |
| 依存の既知脆弱性の検査 | [OSV-Scanner](./build/osv-scanner.md) | [known-vulnerabilities](../norms/supply-chain/known-vulnerabilities.md) の前提 |
| ソースと文書の版管理 | [Git](./build/git.md) | ソースか文書を版管理する |
| 成果物の署名と provenance | [Cosign](./build/cosign.md) | [deploy](../structure/deploy/layout.md) の配布形態の表で Cosign を使う形態 |
| 契約駆動の fuzz | [Schemathesis](./build/schemathesis.md) | OpenAPI を出力する HTTP API を持つ |

### platforms（自運用の基盤）

| 用途 | 採用 | 前提 |
|---|---|---|
| server と worker の OS | [NixOS と systemd](./platforms/nixos.md) | 主体が運用する計算機で、常駐するサーバーか worker か定時の仕事を動かす |
| 事実の正本のデータストア | [PostgreSQL](./platforms/postgresql.md) | `同時に書く主体: 複数`、`正本の所在: 系の中` |
| cache と一時データの store | [Valkey](./platforms/valkey.md) | 一時データを複数のプロセスかインスタンスで共有する |
| 関係ベースの認可の engine | [OpenFGA](./platforms/openfga.md) | `権限の差: あり` で、関係を辿って決まる権限を持ち、辿る関係が深いか多いか、同じ関係を複数の系が許可に使う |
| secret の暗号化 | [SOPS と age](./platforms/sops.md) | secret を配備の定義と一緒にリポジトリで管理する |
| telemetry の規格と収集 | [OpenTelemetry](./platforms/opentelemetry.md) | `寿命: 継続する` で、`動き方: 常駐する` のサーバーと worker の観測か、利用者の環境で動く viewer の trace を集める |

### 外部 Web サービス

標準が既定として採る外部 Web サービスは無い。
CI やビルド基盤など、開発と運用に使うサービスはプロジェクトが選ぶ。
製品の要件が名指す連携先と、利用者が複数の提供元から選ぶ機能の提供元は採用の対象ではなく、[structure/core/infrastructure](../structure/core/infrastructure.md) の外部システムとして扱う。

## 製品への依存の閉じ方

norms と structure は性質と保証だけを書き、tools の製品名に依存しない。
製品を採る理由と差し替えの判断は、tools の採用ファイルが持つ。
差し替えの影響は、その製品を実現に使う languages の採用ファイル（PostgreSQL の driver など）と、プロジェクトの設定とコードに及ぶ。

## 採用ファイルの書式

採用物ごとに一つのファイルを置き、`## 用途`、`## 採用`、`## 判断基準`、`## 撤回の契機` の四つの見出しを持つ。
languages の採用ファイルも同じ書式を使う。

- `## 採用` は、既定として採るものと、効く前提を書く。前提はできるだけ README の前提の語彙で書く。
- 版や既定値に依存する事実は、`## 採用` の末尾の「現行の設定（YYYY-MM-DD 確認、名前 版）」に置き、公式の文書かレジストリで確かめた日付と版だけを書く。残す知識は、現行のモデルが誤ると確かめたものと、この環境の決定に限る。
- `## 撤回の契機` は、観測できる契機（保守の停止、EOL、ライセンスの変更、前提の消滅など）だけを書く。
- その道具で規範を実現するやり方は、四つの見出しの後の `## 手段` に、手段の書式（主張の見出し、`- 実現する:`、狭いときだけの `- 前提:`、`- 判定:`）で置く。手段は強さを持たず、規範の主張と理由を言い直さない。採用の前提は手段の前提に書き直さない。
- 標準の所有者が上流を保守する機構（contract-generator など）を採るときは、既存の機構で満たせない不足を判断基準に、版を固定できる入手経路を採用に、保守の停止を撤回の契機に書く。

撤回の契機は、標準の所有者が標準を更新する際に確かめる。
プロジェクトが契機の成立を観測した場合は、[standard-feedback](../skills/standard-feedback/SKILL.md) で報告する。

## 選び方

採用を足すときと、プロジェクトが一覧に無い道具を選ぶときは、作るか足すかを [reuse-before-new](../norms/scope/reuse-before-new.md) で決め、候補と版を [dependency-adoption](../norms/scope/dependency-adoption.md) で選ぶ。
