# distribution

distribution が守るのは、所有者が運用しないマシンへ渡した成果物を、受け取る側が所有者の作ったものと確かめて使え、配った後に見つかった欠陥の修正を受け取れることである。配った成果物は受け取る側の権限で動き、所有者はそのマシンで差し替えも削除もできない。経路の途中で差し替えられた成果物と、同じ名前で中身が変わったバージョンは、受け取る側には正しいものと区別できない。これが壊れると、改ざんされた成果物が利用者のマシンで動き、修正が届かずに脆弱なバージョンが使われ続ける。
最適化するのは、出所の確かめと更新を配布の経路が備える仕組みに任せ、自前で運用するものを経路が備えない部分に限ることである。

- 対象: 所有者が運用しないマシンへ渡す成果物の出所、改ざんの検出、公開した版、修正の届け方（取り込む依存とビルドの入力の採否と出所は dependencies、自分のシステムの脆弱性の発見と報告の受付は vulnerabilities、守る資産と想定する攻撃者は threats）
- 前提: `配布: する`

## 問い

<!-- generated:begin -->

| 問い | 答え | 強さ | 前提 |
|---|---|---|---|
| 配ったバージョンの中身を変えたいときと、使わせたくないときに、何をするか。 | [配布したバージョンは付け直さず、変えるときは新しいバージョンを出す](./immutable-published-versions.md) | 必須 | 常に |
| 配る成果物の出所と中身を、受け取る側が使う前にどう検証させるか。 | [配布する成果物は、受け取る側が使う前に出所と改ざんされていないことを検証できる形で渡す](./supply-chain-assurance.md) | 必須 | 常に |
| 配る成果物の中身と作り方を、受け取る側がどの記録で、どの水準まで確かめられるようにするか。 | [配布するバイナリとイメージには、部品表と来歴を添える](./distributed-artifact-provenance.md) | 既定 | 常に |
| 配った成果物の修正したバージョンを、受け取る側はどの経路で知り、入手するか。 | [配布した成果物には、修正を受け取る側へ届ける経路を用意する](./fix-delivery-for-distributed.md) | 既定 | `寿命: 継続する` |

### 手段

- [immutable-published-versions](./immutable-published-versions.md)
  - [配るバージョンはバージョン番号とダイジェストで一意にし、タグを付け直さず、直すときは新しいバージョンを作る](../../means/skeleton/deploy/layout.md#配るバージョンはバージョン番号とダイジェストで一意にしタグを付け直さず直すときは新しいバージョンを作る)（means/skeleton/deploy/layout.md）
- [supply-chain-assurance](./supply-chain-assurance.md)
  - [署名の鍵はビルド基盤のシークレットに置き、受け取る側は鍵とビルダーを照合して検証する](../../means/cosign.md#署名の鍵はビルド基盤のシークレットに置き受け取る側は鍵とビルダーを照合して検証する)（means/cosign.md）
  - [配布の経路に更新の仕組みが無い Tauri の desktop は、Updater プラグインの署名を検証する自動更新で修正を届ける](../../means/rust/publication.md#配布の経路に更新の仕組みが無い-tauri-の-desktop-はupdater-プラグインの署名を検証する自動更新で修正を届ける)（means/rust/publication.md）
  - [配布する成果物の署名、SBOM、来歴は、配布形態ごとに次の手段で同じビルドから作り、deploy/provenance に置く](../../means/skeleton/deploy/layout.md#配布する成果物の署名sbom来歴は配布形態ごとに次の手段で同じビルドから作りdeployprovenance-に置く)（means/skeleton/deploy/layout.md）
  - [配布経路が更新を届けるならそれに任せ、届けない成果物には署名を検証する自動更新の配布先を宣言する](../../means/skeleton/deploy/layout.md#配布経路が更新を届けるならそれに任せ届けない成果物には署名を検証する自動更新の配布先を宣言する)（means/skeleton/deploy/layout.md）
- [distributed-artifact-provenance](./distributed-artifact-provenance.md)
  - [署名の鍵はビルド基盤のシークレットに置き、受け取る側は鍵とビルダーを照合して検証する](../../means/cosign.md#署名の鍵はビルド基盤のシークレットに置き受け取る側は鍵とビルダーを照合して検証する)（means/cosign.md）
  - [来歴の水準は SLSA v1.2 の Build の水準で宣言し、要件の全てを満たした水準だけを名乗る](../../means/cosign.md#来歴の水準は-slsa-v12-の-build-の水準で宣言し要件の全てを満たした水準だけを名乗る)（means/cosign.md）
  - [依存情報の埋め込みはビルドの設定でなく最終的なバイナリで確かめ、含まないバイナリをリリースの前に拒む](../../means/rust/cargo-auditable.md#依存情報の埋め込みはビルドの設定でなく最終的なバイナリで確かめ含まないバイナリをリリースの前に拒む)（means/rust/cargo-auditable.md）
  - [配布する成果物の署名、SBOM、来歴は、配布形態ごとに次の手段で同じビルドから作り、deploy/provenance に置く](../../means/skeleton/deploy/layout.md#配布する成果物の署名sbom来歴は配布形態ごとに次の手段で同じビルドから作りdeployprovenance-に置く)（means/skeleton/deploy/layout.md）
  - [SBOM は配る最終成果物から SPDX JSON で作り、成果物と同じビルドで添える](../../means/syft.md#sbom-は配る最終成果物から-spdx-json-で作り成果物と同じビルドで添える)（means/syft.md）
- [fix-delivery-for-distributed](./fix-delivery-for-distributed.md)
  - [配布する実行ファイルは配布先の共有ライブラリのバージョンに依存しない形で作り、リンクした依存の修正は再ビルドしたバージョンで届ける](../../means/native-executable.md#配布する実行ファイルは配布先の共有ライブラリのバージョンに依存しない形で作りリンクした依存の修正は再ビルドしたバージョンで届ける)（means/native-executable.md）
  - [配布の経路に更新の仕組みが無い Tauri の desktop は、Updater プラグインの署名を検証する自動更新で修正を届ける](../../means/rust/publication.md#配布の経路に更新の仕組みが無い-tauri-の-desktop-はupdater-プラグインの署名を検証する自動更新で修正を届ける)（means/rust/publication.md）
  - [配布経路が更新を届けるならそれに任せ、届けない成果物には署名を検証する自動更新の配布先を宣言する](../../means/skeleton/deploy/layout.md#配布経路が更新を届けるならそれに任せ届けない成果物には署名を検証する自動更新の配布先を宣言する)（means/skeleton/deploy/layout.md）
  - [シェルと同梱するバックエンドは、一つの配布と更新の単位にする](../../means/skeleton/runtimes/desktop/layout.md#シェルと同梱するバックエンドは一つの配布と更新の単位にする)（means/skeleton/runtimes/desktop/layout.md）

<!-- generated:end -->
