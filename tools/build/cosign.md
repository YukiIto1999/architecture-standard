# Cosign

## 用途

主体の外へ配るバイナリとイメージに署名し、provenance を添えて、受け取る側が検証できるようにする。

## 採用

署名と検証に Cosign の鍵ペア署名（keyless を使わない）を、provenance に SLSA v1.2 の Build Provenance を使うのを既定とする。
provenance を生成するビルド基盤（SLSA の build platform）は、プロジェクトが選ぶ。
前提は、[deploy の配布形態の表](../../structure/deploy/layout.md) で署名に Cosign の鍵ペア署名を使う形態（バイナリやイメージを主体の外へ配る）である。

現行の設定（2026-12-02 確認、cosign v3.1.6）: transparency log へ送らずに鍵ペアで署名するには、transparency log のサービスを含まない signing config（`cosign signing-config create` で作る）を `--signing-config` で渡す。`--tlog-upload=false` と `--use-signing-config` は非推奨である。`--no-signing-config` は main に入ったが（#5163）、v3.1.6 には無い。

## 判断基準

- 検証時に、成果物と attestation の subject digest、`builder.id`、`buildType`、`externalParameters` を照合できる。
- 署名の記録を公開の transparency log へ出さず、非公開の成果物の存在と時刻を公開しない。
- 引き換えに、鍵の保管、失効、回転をプロジェクトが負い、公開の log による時刻の証明を持たない。

## 撤回の契機

- Cosign の鍵ペア署名か、SLSA の Build Provenance の版の廃止。
- 選んだビルド基盤の提供条件の変更。
- 公開を前提にする成果物だけを扱うようになり、transparency log を避ける理由が消える。

## 手段

### 署名の鍵はビルド基盤の secret に置き、受け取る側は鍵と builder を照合して検証する

作る時点と検証の時点は deploy と [process/release](../../process/release.md) が持つ。受け取る側（配備の機構、updater）は、`cosign verify` か `cosign verify-blob` と `cosign verify-attestation` に公開鍵を渡し、provenance の `builder.id` と source を期待する値と照合する。

- 実現する: [supply-chain-assurance](../../norms/supply-chain/supply-chain-assurance.md)、[distributed-artifact-provenance](../../norms/supply-chain/distributed-artifact-provenance.md)
- 判定:
  - 秘密鍵が、ビルド基盤の secret の外（リポジトリや開発者の計算機のファイル）にある。
  - 検証が署名だけを確かめ、provenance の `builder.id` と source を照合していない。
