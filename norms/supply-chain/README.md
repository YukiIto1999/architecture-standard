# supply-chain

supply-chain は、依存と成果物の出所と改竄をどう防ぐかを決める規範の群である。
依存する部品の版を固定して既知の脆弱性を扱い、共有のビルドの cache に信頼しない書き込みをさせない。
主体の外へ配る成果物は、受け取る側が出所と改竄の無さを確かめられ、修正を受け取れる形で渡し、配った版は付け直さない。

信頼境界、権限、暗号の一般の規範は [security](../security/README.md) が持つ。

## 規範

- [共有のビルドの cache には信頼した実行者だけが書き、既存の鍵を上書きさせない](./build-cache-integrity.md) — 必須
- [主体の外へ配るバイナリとイメージには、SBOM と provenance を添える](./distributed-artifact-provenance.md) — 既定
- [主体の外へ配った成果物には、修正を受け取る側へ届ける経路を持つ](./fix-delivery-for-distributed.md) — 既定
- [主体の外へ配った版は付け直さず、変えるときは新しい版を出す](./immutable-published-versions.md) — 必須
- [依存する部品の版を固定する](./pinned-dependencies.md) — 必須
- [主体の外へ配る成果物は、受け取る側が使う前に出所と改竄の無さを検証できる形で渡す](./supply-chain-assurance.md) — 必須
- [既知の脆弱性は影響と到達可能性で扱いを決める](./known-vulnerabilities.md) — 必須
