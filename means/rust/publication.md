# publication

## クレートは呼び出し側への公開 API と構築 API だけを `pub` にし、ほかを `pub(crate)` 以下に保つ

コンテキストのクレートが `pub` にするのは、呼び出し側への公開 API と組み立てのための構築 API だけにする。port、adapter、domain は構築 API の内側で結ぶので、`pub(crate)` のままでよい（[means/skeleton/core/composition](../skeleton/core/composition.md)）。

- 実現する: [information-hiding](../../principles/modularity/information-hiding.md)
- 判定:
  - rustc の `unreachable_pub` lint が、クレートの外へ届かない `pub` を報告している。
  - 組み立てのためだけに、port、adapter、domain の型を `pub` にしている。

## 配るクレートは、前回公開したバージョンとの公開 API の差を cargo-semver-checks で確かめてからバージョンを決める

ワークスペースの外の利用者へ配るクレートは、`cargo publish` の前に [cargo-semver-checks](./cargo-semver-checks.md) を検証のコマンドで実行し、`Cargo.toml` のバージョンの上げ方が公開 API の差に見合うかを確かめる。比較の相手は公開したバージョン（レジストリのバージョンか、公開したタグのリビジョン）にし、手元の直前のコミットとは比べない。直前のコミットと比べると、公開していない途中の変更どうしを比べることになり、前回公開したバージョンから累積した差を見落とす。
`cfg(target_os)` などでターゲットごとに公開 API が変わるクレートは対象のターゲットごとに、フィーチャーで公開 API が変わるクレートは公開するフィーチャーの組ごとに検査する。
検査はフィールドや引数の型の変更、ジェネリクスとライフタイムの変更を検出しない。公開 API のこれらを変えた変更を、照合が見ない種類の差を含む変更として扱う。lint のレベルを下げるときはワークスペースの設定の一か所で行い、理由を残す。
初めて公開するクレートには比較する公開したバージョンが無いので、比較は非適用にし、未公開のコミットを代わりの比較元にしない。公開したそのバージョンを次のバージョンの比較元にする。

- 実現する: [check-contract-changes](../../concerns/contracts/check-contract-changes.md)、[機械の照合が見ない種類の契約の差は、人が互換かを判断してバージョンの上げ方を決め、判断を変更に残す](../../process/data-and-contracts.md#機械の照合が見ない種類の契約の差は人が互換かを判断してバージョンの上げ方を決め判断を変更に残す)
- 前提: ワークスペースの外の利用者へ SemVer の互換性を保証するクレートの、二回目以降の公開。初めての公開、同じワークスペースの中だけで使うクレート、バイナリだけを配るクレートは非適用。
- 判定:
  - 配るクレートの `cargo publish` の経路に cargo-semver-checks が無いか、比較元の前のバージョンとして、公開したバージョンでなく直前のコミットを渡している。
  - ターゲットかフィーチャーで公開 API が変わるクレートを、一つの組だけで検査している。
  - lint のレベルを、理由を残さずに下げているか、パッケージごとに散らして下げている。

## Tauri の IPC のコマンドは、認証主体と資格情報を引数に取らない

[tauri](./tauri.md) の host は、フロントエンドの WebView を信頼境界の外として扱う。`#[tauri::command]` の引数に認証主体と資格情報の型を置かず、host の認証 adapter が保持する資格情報を IPC のエントリポイントで検証して認証主体を特定する。
host が接続する別のプロセスかネイティブライブラリの core は、受信側の認証境界で検証し、host が送る認証主体の値だけを信頼しない。
フロントエンドの capability には、使うコマンドとプラグインの権限だけを与える。

- 実現する: [credential-to-subject](../../concerns/authentication/credential-to-subject.md)、[subject-as-business-input](../../concerns/authentication/subject-as-business-input.md)、[minimal-attack-surface](../../concerns/threats/minimal-attack-surface.md)
- 前提: Tauri の desktop と mobile の host。
- 判定:
  - コマンドの引数に、認証主体か資格情報の型がある。
  - フロントエンドの capability が、任意のプロセスの起動か、任意のライブラリやシンボルの指定を許している。

## 配布の経路に更新の仕組みが無い Tauri の desktop は、Updater プラグインの署名を検証する自動更新で修正を届ける

アプリストアや OS のパッケージ管理が更新を届けない desktop は、Tauri の Updater プラグインで更新を配る。署名鍵は Tauri CLI で作り、公開鍵を設定に置き、秘密鍵は [concerns/secrets](../../concerns/secrets/README.md) に従ってビルド環境へ渡す。更新のエンドポイントは HTTPS にする。
リリース成果物の署名と来歴（provenance、[cosign](../cosign.md)）は、アップデーターの署名の代わりにならない。

- 実現する: [fix-delivery-for-distributed](../../concerns/distribution/fix-delivery-for-distributed.md)、[supply-chain-assurance](../../concerns/distribution/supply-chain-assurance.md)
- 前提: `配布: する`、`寿命: 継続する`。配布の経路に更新の仕組みが無い Tauri の desktop。
- 判定:
  - 配った desktop に、Updater プラグインも受け取る側へ知らせる経路も無い。
  - 更新のエンドポイントが HTTPS でないか、非 HTTPS を許す設定がある。
  - 配布の経路が更新を届けるのに、Updater プラグインを重ねて使っている。
