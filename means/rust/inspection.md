# inspection

## 依存の向きはワークスペースのクレート依存で強制し、クレートに乗らない規則は syn で検査する

skeleton の境界をワークスペースのクレートに分け、Cargo の依存で向きを強制する。クレートの依存で表せない規則（レイヤー間の参照の禁止、公開 API、配置）は、ルートの `tests/` に置く [syn](./syn.md) の構造検査で確かめる。
`cargo metadata` の `dep_kinds` にある `kind` は、通常の依存が `null`、ほかが `dev` と `build` で、Cargo における参照の種類であって、成果物の段階ではない。通常の依存の参照先が手続き的マクロのクレートなら、コンパイル時のビルドの依存として数える。

- 実現する: [stable-abstract-dependencies](../../principles/modularity/stable-abstract-dependencies.md)、[machine-enforced-constraints](../../principles/verification/machine-enforced-constraints.md)
- 前提: 複数のクレートを持つワークスペース。一つのクレートで足りる対象は、モジュールの可視性と構造検査だけでよい。
- 判定:
  - 本番の成果物におけるランタイムの推移的な依存の全体に、ビルド用かテスト用のクレートが入っても構造検査が通る。
  - 依存の向きの規則が、Cargo のクレート依存にも syn の構造検査にも無い。

## Rust で書いた形式モデルは spec/ の別クレートに置き、dev-dependencies からだけ参照する

[`spec/`](../skeleton/core/layout.md#仕様の正本にした形式モデルは規則を持つ単位の-spec-に導いた図表シナリオと並べて置きテストからだけ参照する) をワークスペースのメンバーのクレートにし、`publish = false` を書く。製品のクレートは `[dev-dependencies]` でだけ参照し、モデルのクレートは製品のクレートを参照しない。
構造検査は、`cargo metadata` から `spec/` の下のクレートを見つけ、`dep_kinds` の `kind` が `null`（通常の依存）か `build` の辺でそこへ届く製品のクレートと、そこから製品のクレートへ出る辺を拒む。

- 実現する: [formal-model-as-specification](../../principles/requirements/formal-model-as-specification.md)、[machine-enforced-constraints](../../principles/verification/machine-enforced-constraints.md)
- 前提: 仕様の正本にした形式モデルを、Rust の型と遷移の関数で書く。
- 判定:
  - `spec/` のクレートへ、通常の依存か `build` の依存で届く製品のクレートがある。
  - `spec/` のクレートが、製品のクレートを参照している。

## ワークスペースの lint をすべてのメンバーに継承させ、警告が出たら検証のコマンドを失敗にする

lint は `[workspace.lints]` に一か所で置き、すべてのメンバーの `Cargo.toml` に `[lints] workspace = true` を書く。この行が無いメンバーはワークスペースの lint を継承せず、Cargo の `missing_lints_inheritance` が警告する。
検証のコマンドは `CARGO_BUILD_WARNINGS=deny` を付けて実行し、rustc、Clippy、Cargo の lint のどれかが警告を出したら失敗にする。`[lints.rust]` に `warnings = "deny"` を置く形と違い、開発中のビルドは警告のまま進み、rustc の `warnings` に含まれない Cargo の lint も止まる。`cargo --config` で渡す設定は、`clippy` より前に書くと Clippy が起動する `cargo check` に届かないので、環境変数で渡す。
`Cargo.toml` の `[lints]` はターゲットごとに上書きできないので、テストだけの緩和は `clippy.toml` の `allow-*-in-tests` で行う。しきい値を既定から緩めるときは逸脱として記録する。

- 実現する: [machine-enforced-constraints](../../principles/verification/machine-enforced-constraints.md)
- 判定:
  - ワークスペースの lint を継承せず、空の `[lints]` か独自の `[lints]` を持つメンバーがあり、決定の記録が無い。
  - rustc、Clippy、Cargo の lint のどれかが警告を出しても、検証のコマンドが通る。

### 例

```text
CARGO_BUILD_WARNINGS=deny cargo clippy --workspace --all-targets
```

```toml
[workspace.lints.rust]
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

## 未使用のコードと依存を、rustc の `dead_code` と Cargo の `unused_dependencies` で止める

`dead_code` は rustc の、`unused_dependencies` は Cargo の既定の警告なので、[検証のコマンドの `CARGO_BUILD_WARNINGS=deny`](#ワークスペースの-lint-をすべてのメンバーに継承させ警告が出たら検証のコマンドを失敗にする) で止まる。
クレートの外へ公開した項目は `dead_code` の対象外で、ワークスペースの他のクレートが使わなくなっても検出されないので、公開する項目はクレートの外が使うものに絞る。
`unused_dependencies` は選んだパッケージとターゲットが使う依存の表だけを調べ、`[dev-dependencies]` は調べない。推移的な依存のバージョンを固定するためだけの依存は `target."cfg(false)".dependencies` に置き、推移的な依存のフィーチャーを有効にするためだけの依存は使う側のクレートのルートで `use 依存 as _;` と書いて、未使用の判定から外す。

- 実現する: [no-speculation](../../principles/scope/no-speculation.md)
- 判定:
  - `#[allow(dead_code)]` か `[lints]` の `allow` で、未使用のコードか依存の警告を消している。
  - 検証のコマンドがパッケージのターゲットを個別に選び（`--bin` など）、`unused_dependencies` が `[dependencies]` を調べない。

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

- 実現する: [coverage-and-mutation-as-leads](../../principles/verification/coverage-and-mutation-as-leads.md)、[process/checks](../../process/checks.md#分析は受入から切り離しリソースの上限の中で実行する)、[process/checks](../../process/checks.md#分析の結果は原因を確かめてから閉じ分析で生成したテストは製品の欠陥と分かったものだけを要求に結び付けて残す)
- 判定:
  - cargo-mutants の非ゼロの終了コードか未検出の件数で、Git のコミット、プッシュ、リリースを止めている。
  - ベースラインの失敗、コンパイルできないミュータント、タイムアウトを、検出されなかったミュータントとして数えている。
  - `--in-diff` の結果を、変更していない影響先の分析の代わりにしている。
  - テストだけを変えた差分で `--in-diff` が何も選ばなかった実行を、分析の完了としている。

## 依存の解決結果は Cargo.lock でコミットし、ビルドと検証のコマンドを `--locked` で実行する

ライブラリのクレートを含むワークスペースでも、`Cargo.lock` をリポジトリに含める。CI と検証のコマンドの `cargo build`、`cargo test`、`cargo clippy` には `--locked` を付け、`Cargo.lock` が無いか更新が要るときは失敗させる。依存の更新は、`Cargo.lock` を書き換える変更として取り込む。

- 実現する: [pinned-dependencies](../../principles/dependencies/pinned-dependencies.md)
- 判定:
  - `Cargo.lock` がリポジトリに無いか、`.gitignore` で除かれている。
  - CI か検証のコマンドの Cargo の呼び出しに `--locked` が無い。
