# inspection

Rust の検査の道具の設定を置く。各規範の検査の兆候は、その手段の「判定」にある。
テストの道具の設定は、[cargo-nextest](./cargo-nextest.md)、[proptest](./proptest.md)、[testcontainers](./testcontainers.md)、[cargo-llvm-cov](./cargo-llvm-cov.md)、[cargo-mutants](./cargo-mutants.md)、[cucumber](./cucumber.md) の採用ファイルにある。

## 依存の向きは workspace の crate 依存で強制し、crate に乗らない規則は syn で検査する

skeleton の境界を workspace の crate に分け、Cargo の依存で向きを強制する。crate の依存で表せない規則（層の参照の禁止、公開面、配置）は、root の `tests/` に置く [syn](./syn.md) の構造検査で確かめる。
`cargo metadata` の `dep_kinds` の normal、dev、build は Cargo の参照の種類であって成果物の phase ではない。normal の参照先が proc-macro の crate なら、compile 時の build の edge として数える。

- 実現する: [stable-abstract-dependencies](../../norms/modularity/stable-abstract-dependencies.md)、[machine-enforced-constraints](../../norms/verification/machine-enforced-constraints.md)
- 前提: 複数の crate を持つ workspace。一つの crate で足りる対象は、モジュールの可視性と構造検査だけでよい。
- 判定:
  - production の成果物の runtime の依存の閉包に、ビルド用かテスト用の crate が入っても構造検査が通る。
  - 依存の向きの規則が、コメントやレビューだけで守られている。

## workspace の lint をすべての member に継承させ、警告を検証入口で失敗にする

lint は `[workspace.lints]` に一か所で置き、すべての member の `Cargo.toml` に `[lints] workspace = true` を書く。この行が無い member は workspace の lint を継承しない。
`Cargo.toml` の `[lints]` は target ごとに上書きできないので、テストだけの緩和は clippy.toml の `allow-*-in-tests` で行う。しきい値を既定から緩めるときは逸脱として記録する。

- 実現する: [machine-enforced-constraints](../../norms/verification/machine-enforced-constraints.md)
- 判定:
  - `[lints] workspace = true` の無い member があり、構造検査が拒否しない。
  - rustc か clippy の警告が出ても、検証入口が通る。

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

`excessive_nesting` は既定のしきい値を持たないので clippy.toml に置く。既存の違反を残すときは、関数に `#[expect(clippy::cognitive_complexity, reason = "…")]` を付ける。`#[expect]` は違反が消えると警告になり、抑止が残らない。

## 設定を解決する一箇所の外での環境変数の直接の読み取りを、disallowed-methods で拒む

clippy.toml の `disallowed-methods` に `std::env::var` と `std::env::var_os` を列挙し、[connection](./connection.md) の `--force-warn` の照合で、設定を解決する一箇所の外の診断を拒む。
採用した道具が慣習の環境変数（`RUST_LOG`、`OTEL_*` など）を自分で読むことは、この照合の対象にならない。

- 実現する: [single-config-source](../../norms/configuration/single-config-source.md)
- 判定:
  - 設定を解決する一箇所の外に、`std::env::var`・`std::env::var_os` の診断が出ている。
  - 慣習の環境変数を道具へ渡すためだけに、プロジェクトのコードが `std::env::var` で読み直している。

## 常駐する server と worker の crate では、print 系のマクロを lint で止めて観測を構造化した事象で出す

常駐する server と worker の crate に `print_stdout`・`print_stderr` の deny を置き、観測はフィールドを持つ事象で出す。人が読む出力を持つ console の crate には置かない。

- 実現する: [structured-events](../../norms/observability/structured-events.md)
- 前提: `動き方: 常駐する`。
- 判定:
  - 常駐する crate に、`println!`・`eprintln!` で観測を出すコードがある。
  - console の crate の利用者向けの出力に、`print_stdout` の deny を回避する `#[allow]` が散っている。

## 汎用名を clippy の disallowed-names で拒む

- 実現する: [restrict-generic-names](../../norms/naming/restrict-generic-names.md)
- 判定: 列挙した汎用名が、`#[allow(clippy::disallowed_names)]` で回避されている。

## 未実行の region を検証の見直しの手掛かりに読み、--fail-under を門にしない

`cargo llvm-cov nextest --json` で region と line の report を残し、未実行の region を読んで検証の不足を探す。

- 実現する: [coverage-and-mutation-as-leads](../../norms/verification/coverage-and-mutation-as-leads.md)
- 判定:
  - 検証入口が `--fail-under-regions`、`--fail-under-lines` の終了値で、Git のコミット、push、リリースを止めている。
  - nightly を要する branch の計測を、stable の toolchain の検証入口に組み込んでいる。

## report の status を分けて読み、未検出の件数を門にしない

変更した箇所は、`git diff` をファイルに保存して `--in-diff` に渡して選ぶ。`--in-diff` は変更した行だけを選び、変更していない影響先を選ばない。テストだけを変えた差分では何も選ばないので、変えたテストが覆うパッケージを `--package` で別に選ぶ。影響先のパッケージは `--package` の別の実行で選び、道具で選べない影響先は未分析として残す。
終了コードは生の値のまま保存し、report で、検出されなかった mutant、compile できない mutant、timeout、baseline の失敗を分ける。baseline の失敗や実行したテストの 0 件は分析の不成立である。

- 実現する: [coverage-and-mutation-as-leads](../../norms/verification/coverage-and-mutation-as-leads.md)
- 判定:
  - cargo-mutants の非ゼロの終了か未検出の件数で、Git のコミット、push、リリースを止めている。
  - baseline の失敗、compile できない mutant、timeout を、検出されなかった mutant として数えている。
  - `--in-diff` の結果を、変更していない影響先の分析の代わりにしている。
  - テストだけを変えた差分で `--in-diff` が何も選ばなかった実行を、分析の完了としている。
