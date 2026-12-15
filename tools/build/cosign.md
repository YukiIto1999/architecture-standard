# Cosign

## 用途

配布するバイナリとイメージに署名し、来歴を添えて、受け取る側が検証できるようにする。

## 採用

署名と検証に Cosign の鍵ペア署名（キーレスを使わない）を、来歴に SLSA v1.2 の Build Provenance を使うのを既定とする。
来歴を生成するビルド基盤（SLSA のビルド基盤）は、プロジェクトが選ぶ。
前提は、[deploy の配布形態の表](../../structure/deploy/layout.md) で署名に Cosign の鍵ペア署名を使う形態（バイナリやイメージを配布する）である。

現行の設定（2026-12-02 確認、cosign v3.1.6）: 透明性ログへ送らずに鍵ペアで署名するには、透明性ログのサービスを含まない signing config（`cosign signing-config create` で作る）を `--signing-config` で渡す。`--tlog-upload=false` と `--use-signing-config` は非推奨である。`--no-signing-config` は `main` ブランチに入ったが（#5163）、v3.1.6 には無い。

## 判断基準

- 検証時に、成果物と構成証明のサブジェクトのダイジェスト、`builder.id`、`buildType`、`externalParameters` を照合できる。
- 署名の記録を公開の透明性ログへ出さず、非公開の成果物の存在と時刻を公開しない。
- トレードオフとして、鍵の保管、失効、ローテーションをプロジェクトが担い、公開のログによる時刻の証明は得られない。

## 撤回の契機

- Cosign の鍵ペア署名か、SLSA の Build Provenance のバージョンの廃止。
- 選んだビルド基盤の提供条件の変更。
- 公開を前提にする成果物だけを扱うようになり、透明性ログを避ける理由が消える。

## 手段

### 署名の鍵はビルド基盤のシークレットに置き、受け取る側は鍵とビルダーを照合して検証する

作る時点と検証する時点は deploy と [process/release](../../process/release.md) が定める。受け取る側（デプロイの機構、アップデーター）は、`cosign verify` か `cosign verify-blob` と `cosign verify-attestation` に公開鍵を渡し、来歴の `builder.id` とソースを期待する値と照合する。

- 実現する: [supply-chain-assurance](../../norms/supply-chain/supply-chain-assurance.md)、[distributed-artifact-provenance](../../norms/supply-chain/distributed-artifact-provenance.md)
- 判定:
  - 秘密鍵が、ビルド基盤のシークレットの外（リポジトリや開発者のマシンのファイル）にある。
  - 検証が署名だけを確かめ、来歴の `builder.id` とソースを照合していない。
