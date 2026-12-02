# OSV-Scanner

## 用途

依存の一覧（lock ファイルか SBOM）を既知脆弱性の database と照合する。

## 採用

OSV-Scanner を既定とする。
入力は、[Syft](./syft.md) を使う成果物ではその SBOM、それ以外では lock ファイルにする。
言語別の advisory 検査（npm audit、cargo audit など）を並べず、判定をこの検査に一つにする。

現行の設定（2026-12-02 確認、osv-scanner v2.7.1）: 許容は `osv-scanner.toml` の `[[IgnoredVulns]]` に `id`、`reason`、`effectiveUntil` を書く。`ignoreUntil` は非推奨である（読み込むと警告を出す）。

## 判断基準

- lock ファイルと SPDX の SBOM を入力にし、言語をまたいで一つの database（OSV）で照合できる。
- 検出で非零の終了値を返し、許容を ID ごとに理由と期限付きでリポジトリに記録できる。

## 撤回の契機

- OSV database の更新の停止。
- OSV-Scanner の保守の停止か、許容を記録する機構の廃止。

## 手段

### 検出で止め、許容は ID ごとに理由と期限を付けて記録する

止める検出と許容してよい検出の区別は実現する規範に従い、許容は `[[IgnoredVulns]]` に理由と期限を付けて書き、期限が来たら判定し直す。

- 実現する: [known-vulnerabilities](../../concerns/security/known-vulnerabilities.md)
- 判定:
  - 理由か期限の無い許容がある。
  - リリースの判定に、言語別の advisory 検査の結果を使っている。

### 検査は依存を変えたとき、リリースの前、定期の三つの時点で動かす

lock ファイルを変える変更ごとと、リリースの前に動かす。
新しい advisory はコードを変えなくても公開されるので、配備中か配布中の版の依存の一覧も、定期の CI で照合する。定期の検査は変更を止めず、検出を修正の作業へ返す。

- 実現する: [known-vulnerabilities](../../concerns/security/known-vulnerabilities.md)、[change-verification-latency](../../principles/verification/change-verification-latency.md)
- 判定:
  - 検査がリリースの時にしか動かず、配備中の版に後から公開された脆弱性を照合していない。
  - 依存を変えない変更ごとにも全量の検査を待たせている。
