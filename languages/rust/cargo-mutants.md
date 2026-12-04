# cargo-mutants

## 用途

テストの検出力の弱点を探す mutation の分析。

## 採用

cargo-mutants を既定にする。前提は、プロジェクトが mutation の分析を使うこと。
分析の範囲の選び方と、結果を改善へ返す時点は [process/verification](../../process/verification.md) にある。

## 判断基準

- 検出されなかった mutant と分析の状態を、機械可読の結果と終了コードで報告できること。
- 分析の範囲を変更の diff とパッケージで選べること。

## 撤回の契機

- 保守の停止。
- 機械可読の report の廃止。

## report の status を分けて読み、未検出の件数を門にしない

変更した箇所は、`git diff` をファイルに保存して `--in-diff` に渡して選ぶ。`--in-diff` は変更した行だけを選び、変更していない影響先を選ばない。テストだけを変えた差分では何も選ばないので、変えたテストが覆うパッケージを `--package` で別に選ぶ。影響先のパッケージは `--package` の別の実行で選び、道具で選べない影響先は未分析として残す。
終了コードは生の値のまま保存し、report で、検出されなかった mutant、compile できない mutant、timeout、baseline の失敗を分ける。baseline の失敗や実行したテストの 0 件は分析の不成立である。

- 実現する: [coverage-and-mutation-as-hints](../../principles/verification/coverage-and-mutation-as-hints.md)
- 判定:
  - cargo-mutants の非ゼロの終了か未検出の件数で、Git のコミット、push、リリースを止めている。
  - baseline の失敗、compile できない mutant、timeout を、検出されなかった mutant として数えている。
  - `--in-diff` の結果を、変更していない影響先の分析の代わりにしている。
  - テストだけを変えた差分で `--in-diff` が何も選ばなかった実行を、分析の完了としている。
