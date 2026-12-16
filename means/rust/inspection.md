# inspection

Rust の検査ツールの設定を置く。各規範の検査の兆候は、その手段の「判定」にある。
テストツールの設定は、[cargo-nextest](./cargo-nextest.md)、[proptest](./proptest.md)、[testcontainers](./testcontainers.md)、[cargo-llvm-cov](./cargo-llvm-cov.md)、[cargo-mutants](./cargo-mutants.md)、[cucumber](./cucumber.md) の採用ファイルにある。

## 依存の向きはワークスペースのクレート依存で強制し、クレートに乗らない規則は syn で検査する

skeleton の境界をワークスペースのクレートに分け、Cargo の依存で向きを強制する。クレートの依存で表せない規則（レイヤー間の参照の禁止、公開 API、配置）は、ルートの `tests/` に置く [syn](./syn.md) の構造検査で確かめる。
`cargo metadata` の `dep_kinds` にある `normal`、`dev`、`build` は Cargo における参照の種類であって、成果物の段階ではない。`normal` の参照先が手続き的マクロのクレートなら、コンパイル時のビルドの依存として数える。

- 実現する: [stable-abstract-dependencies](../../principles/modularity/stable-abstract-dependencies.md)、[machine-enforced-constraints](../../principles/verification/machine-enforced-constraints.md)
- 前提: 複数のクレートを持つワークスペース。一つのクレートで足りる対象は、モジュールの可視性と構造検査だけでよい。
- 判定:
  - 本番の成果物におけるランタイムの推移的な依存の全体に、ビルド用かテスト用のクレートが入っても構造検査が通る。
  - 依存の向きの規則が、コメントやレビューだけで守られている。

## ワークスペースの lint をすべてのメンバーに継承させ、警告が出たら検証のコマンドを失敗にする

lint は `[workspace.lints]` に一か所で置き、すべてのメンバーの `Cargo.toml` に `[lints] workspace = true` を書く。この行が無いメンバーはワークスペースの lint を継承しない。
`Cargo.toml` の `[lints]` はターゲットごとに上書きできないので、テストだけの緩和は `clippy.toml` の `allow-*-in-tests` で行う。しきい値を既定から緩めるときは逸脱として記録する。

- 実現する: [machine-enforced-constraints](../../principles/verification/machine-enforced-constraints.md)
- 判定:
  - `[lints] workspace = true` の無いメンバーがあり、構造検査が拒否しない。
  - rustc か Clippy の警告が出ても、検証のコマンドが通る。

### 例

```toml
[workspace.lints.rust]
warnings = "deny"
unsafe_code = "deny"
unsafe_op_in_unsafe_fn = "deny"
unreachable_pub = "warn"

[workspace.lints.clippy]
unwrap_used = "deny"
expect_used = "deny"
missing_panics_doc = "deny"
missing_safety_doc = "deny"
undocumented_unsafe_blocks = "deny"
multiple_unsafe_ops_per_block = "deny"
too_many_lines = "warn"
excessive_nesting = "warn"
cognitive_complexity = "warn"
```

```toml
allow-unwrap-in-tests = true
allow-expect-in-tests = true
excessive-nesting-threshold = 4
cognitive-complexity-threshold = 15
disallowed-names = ["data", "info", "temp", "tmp"]
```

`excessive_nesting` は既定のしきい値を持たないので `clippy.toml` に置く。既存の違反を残すときは、関数に `#[expect(clippy::cognitive_complexity, reason = "…")]` を付ける。`#[expect]` は違反が消えると警告になり、抑制が残らない。

## 設定を解決する一箇所以外で環境変数を直接読むことを、`disallowed-methods` で拒む

`clippy.toml` の `disallowed-methods` に `std::env::var` と `std::env::var_os` を列挙し、[connection](./connection.md) の `--force-warn` の照合で、設定を解決する一箇所以外で出た診断を拒む。
採用したツールが慣習的な環境変数（`RUST_LOG`、`OTEL_*` など）を自分で読むことは、この照合の対象にならない。

- 実現する: [single-config-source](../../concerns/configuration/single-config-source.md)
- 判定:
  - 設定を解決する一箇所以外で、`std::env::var`・`std::env::var_os` の診断が出ている。
  - 慣習的な環境変数をツールへ渡すためだけに、プロジェクトのコードが `std::env::var` で読み直している。

## 常駐するサーバーと worker のクレートでは、`print!` 系のマクロを lint で止め、観測は構造化したイベントで出す

常駐するサーバーと worker のクレートに `print_stdout`・`print_stderr` の `deny` を置き、観測はフィールドを持つイベントで出す。人が読む出力を持つ console のクレートには置かない。

- 実現する: [structured-events](../../concerns/observability/structured-events.md)
- 前提: `実行形態: 常駐`。
- 判定:
  - 常駐するクレートに、`println!`・`eprintln!` で観測を出すコードがある。
  - console のクレートの利用者向けの出力に、`print_stdout` の `deny` を回避する `#[allow]` が散っている。

## 汎用的な名前を Clippy の `disallowed-names` で拒む

- 実現する: [restrict-generic-names](../../principles/naming/restrict-generic-names.md)
- 判定: 列挙した汎用的な名前が、`#[allow(clippy::disallowed_names)]` で回避されている。

## 未実行のリージョンを、検証を見直す手掛かりとして読み、`--fail-under` をゲートにしない

`cargo llvm-cov nextest --json` でリージョンと行のレポートを残し、未実行のリージョンを読んで検証の不足を探す。

- 実現する: [coverage-and-mutation-as-leads](../../principles/verification/coverage-and-mutation-as-leads.md)
- 判定:
  - 検証のコマンドが `--fail-under-regions`、`--fail-under-lines` の終了値で、Git のコミット、プッシュ、リリースを止めている。
  - `nightly` を必要とする分岐の計測を、`stable` のツールチェーンで実行する検証のコマンドに組み込んでいる。

## レポートの結果の種類を分けて読み、未検出の件数をゲートにしない

変更した箇所は、`git diff` をファイルに保存して `--in-diff` に渡して選ぶ。`--in-diff` は変更した行だけを選び、変更していない影響先を選ばない。テストだけを変えた差分では何も選ばないので、変えたテストがカバーするパッケージを `--package` で別に選ぶ。影響先のパッケージは `--package` を指定した別の実行で選び、ツールで選べない影響先は未分析として残す。
終了コードは生の値のまま保存し、レポートで、検出されなかったミュータント、コンパイルできないミュータント、タイムアウト、ベースラインの失敗を分ける。ベースラインの失敗や、実行したテストが 0 件であることは、分析が成立していないことを示す。

- 実現する: [coverage-and-mutation-as-leads](../../principles/verification/coverage-and-mutation-as-leads.md)
- 判定:
  - cargo-mutants の非ゼロの終了コードか未検出の件数で、Git のコミット、プッシュ、リリースを止めている。
  - ベースラインの失敗、コンパイルできないミュータント、タイムアウトを、検出されなかったミュータントとして数えている。
  - `--in-diff` の結果を、変更していない影響先の分析の代わりにしている。
  - テストだけを変えた差分で `--in-diff` が何も選ばなかった実行を、分析の完了としている。
