# cargo-llvm-cov

## 用途

テストが実行していない箇所を見つけるカバレッジの計測。

## 採用

cargo-llvm-cov を [cargo-nextest](./cargo-nextest.md) と組み合わせて既定にする。前提は、プロジェクトがカバレッジを計測すること。

現行の設定（2026-12-02 確認、cargo-llvm-cov 0.9.2）:

- region は stable の toolchain で数えられる最も細かい単位で、一行の中の未実行の区間（短絡する論理式の右辺など）も数える。
- branch、MC/DC、doctest の計測（`--branch`、`--mcdc`、`--doctests`）は unstable で、nightly の toolchain を要する。

## 判断基準

- stable の toolchain で region と line を数え、機械可読の report を出せること。

## 撤回の契機

- 保守の停止。
- branch の計測が stable の toolchain で使えるようになること。
