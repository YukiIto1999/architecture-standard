# OSV-Scanner

## 用途

依存の一覧（ロックファイルか SBOM）を既知の脆弱性のデータベースと照合する。

## 採用

OSV-Scanner を既定とする。
入力は、[Syft](./syft.md) を使う成果物ではその SBOM、それ以外ではロックファイルにする。
言語別のセキュリティアドバイザリの検査（`npm audit`、`cargo audit` など）を並べず、判定をこの検査に一つにする。

現行の設定（2026-12-02 確認、osv-scanner v2.7.1）: 許容は `osv-scanner.toml` の `[[IgnoredVulns]]` に `id`、`reason`、`effectiveUntil` を書く。`ignoreUntil` は非推奨である（読み込むと警告を出す）。

## 判断基準

- ロックファイルと SPDX の SBOM を入力にし、言語をまたいで一つのデータベース（OSV）で照合できる。
- 検出で非零の終了値を返し、許容を ID ごとに理由と期限付きでリポジトリに記録できる。

## 撤回の契機

- OSV のデータベースの更新の停止。
- OSV-Scanner の保守の停止か、許容を記録する機構の廃止。

## 手段

### 検出で止め、許容は ID ごとに理由と期限を付けて記録する

検査は、検出があれば非零の終了値で終わる既定のまま、変更とリリースを止める CI のジョブで実行する。
許容する検出は `osv-scanner.toml` の `[[IgnoredVulns]]` に `id`、`reason`、`effectiveUntil` を書く。`effectiveUntil` を過ぎた許容は効かなくなり、検査がその検出で再び止まる。

- 実現する: [known-vulnerabilities](../principles/dependencies/known-vulnerabilities.md)
- 判定:
  - `[[IgnoredVulns]]` の項目に `reason` か `effectiveUntil` が無い。
  - CI のジョブが、検出があっても成功で終わる設定（終了値を無視する指定など）で検査を実行している。
  - リリースの判定に、言語別のセキュリティアドバイザリの検査の結果を使っている。

### 検査は依存を変えたとき、リリースの前、定期の三つの時点で実行する

ロックファイルを変える変更ごとと、リリースの前に実行する。
新しいセキュリティアドバイザリはコードを変えなくても公開されるので、デプロイ中か配布中のバージョンの依存の一覧も、定期の CI で照合する。定期の検査は変更を止めず、検出を修正の作業へ返す。

- 実現する: [known-vulnerabilities](../principles/dependencies/known-vulnerabilities.md)、[proportional-verification](../principles/verification/proportional-verification.md)
- 判定:
  - 検査がリリースの時にしか実行されず、デプロイ中のバージョンに後から公開された脆弱性を照合していない。
  - 依存を変えない変更ごとにも全量の検査を待たせている。
