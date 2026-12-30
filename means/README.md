# means

means は、技術（製品、言語とエコシステム、規格・プロトコル・形式・媒体、このプロジェクトの配置の規約）で規範と作業の規律を実現する手段と、技術の採用を、技術ごとのファイルかディレクトリに置く。
使う技術の置き場だけを読む。下の技術の表から技術で置き場を引き、採用の表から用途で採用を引く。
手段は強さを持たない。手段の節の `- 実現する:` が指す規範か作業の規律が、強さと前提と理由を持つ。
手段は `<ファイル>#<見出しのアンカー>` で識別する。`- 実現する:` は識別子の一部でなく、手段と規範・作業の規律を結ぶ多対多の関係である。
規範と作業の規律は、技術の表の語を置かない（規範の「例」と「根拠となる事実」の節を除く）。

## 技術

技術の表は、means の下のファイルとディレクトリを一つずつ一行にし、置き場の名の辞書順に並べる。語は規範と作業の規律に置かない語で、一つの語を二つの行に置かない。

| 技術 | 置き場 | 語 |
|---|---|---|
| BCP 47 | [bcp-47.md](./bcp-47.md) | BCP 47 |
| バイトストリーム | [byte-stream.md](./byte-stream.md) | フレーミング、Content-Length |
| CLDR | [cldr.md](./cldr.md) | CLDR、MessageFormat、ICU |
| CLI | [cli.md](./cli.md) | raw モード、スクリーンバッファー |
| コンテナイメージ | [container-image.md](./container-image.md) | マルチステージビルド |
| Cosign | [cosign.md](./cosign.md) | Cosign、SLSA |
| C# | [csharp/](./csharp/README.md) | C#、.NET |
| devenv | [devenv.md](./devenv.md) | devenv |
| メール | [email.md](./email.md) | SPF、DKIM、DMARC、PTR、MTA、List-Unsubscribe、Gmail、Postmaster Tools |
| ファイルシステム | [filesystem.md](./filesystem.md) | fsync、flock、fcntl、POSIX、NFS、SMB、ハードリンク |
| Git | [git.md](./git.md) | Git |
| GitHub | [github.md](./github.md) | GitHub、プルリクエスト |
| HTML | [html.md](./html.md) | HTML、bdi、WAI-ARIA |
| HTTP | [http.md](./http.md) | HTTP、HTTPS、Cookie、HSTS、CSRF、Problem Details、problem+json、ETag、If-Match、If-None-Match、Retry-After、User-Agent、robots.txt、SSE、WebSocket、RFC 9110、RFC 9111、RFC 9309、RFC 9457 |
| IEEE 754 | [ieee-754.md](./ieee-754.md) | IEEE 754、binary64 |
| JSON | [json.md](./json.md) | JSON |
| 言語の選択 | [languages.md](./languages.md) |  |
| Lean | [lean.md](./lean.md) | Lean |
| Markdown | [markdown.md](./markdown.md) | Markdown |
| ネイティブの実行ファイル | [native-executable.md](./native-executable.md) | static-pie、ASLR |
| NixOS | [nixos.md](./nixos.md) | NixOS、systemd |
| Nx | [nx.md](./nx.md) | Nx |
| OAuth | [oauth.md](./oauth.md) | OAuth、PKCE |
| OIDC | [oidc.md](./oidc.md) | OIDC、OpenID Connect、ID Token、JWT、Trusted Publishing |
| OpenFGA | [openfga.md](./openfga.md) | OpenFGA |
| OpenTelemetry | [opentelemetry.md](./opentelemetry.md) | OpenTelemetry |
| OSV-Scanner | [osv-scanner.md](./osv-scanner.md) | OSV-Scanner |
| PDF | [pdf.md](./pdf.md) | PDF |
| PostgreSQL | [postgresql.md](./postgresql.md) | PostgreSQL |
| 関係データベース | [relational-database.md](./relational-database.md) | 関係データベース、リレーショナルデータベース、SQL、NULL、三値論理、ストアドプロシージャ、ポリモーフィック関連、閉包テーブル、遅延制約 |
| Rust | [rust/](./rust/README.md) | Rust、Cargo |
| Schemathesis | [schemathesis.md](./schemathesis.md) | Schemathesis |
| skeleton | [skeleton/](./skeleton/README.md) |  |
| SOPS | [sops.md](./sops.md) | SOPS |
| Syft | [syft.md](./syft.md) | Syft、SPDX |
| Testcontainers | [testcontainers.md](./testcontainers.md) | Testcontainers |
| TLA+ | [tla-plus.md](./tla-plus.md) | TLA+、TLC、PlusCal |
| TypeScript | [typescript/](./typescript/README.md) | TypeScript |
| TypeSpec | [typespec.md](./typespec.md) | TypeSpec、OpenAPI |
| tz database | [tzdata.md](./tzdata.md) | tz database、tzdata |
| Unicode | [unicode.md](./unicode.md) | Unicode、UTF-8、UTF-16、コードポイント、NFC、NFKC、NFKD、書記素クラスター、LRI、RLI、FSI、PDI、LRE、RLE、LRO、RLO |
| UUID | [uuid.md](./uuid.md) | UUID、UUIDv4、UUIDv7 |
| Valkey | [valkey.md](./valkey.md) | Valkey |
| vendoring | [vendoring.md](./vendoring.md) | vendoring |
| WCAG | [wcag.md](./wcag.md) | WCAG、WCAG2ICT |
| Web Vitals | [web-vitals.md](./web-vitals.md) | Web Vitals、LCP、INP、CLS、TBT |
| WebAuthn | [webauthn.md](./webauthn.md) | WebAuthn、パスキー |
| ZITADEL | [zitadel.md](./zitadel.md) | ZITADEL |

## 採用の読み方

- 採用は、各採用ファイルの `## 採用` に書いた前提が成り立つ用途で、最初に選ぶ技術を定める。別の技術を選ぶことは逸脱で、理由を知らない保守者が覆しうるなら、その技術を宣言する設定かコードの注釈に理由を書く。採らなかった採用の一覧は作らない（[README](../README.md#逸脱)）。採用は選択の既定で、規範と作業の規律の強さ（必須と既定）を持たない。
- 前提が成り立たないプロジェクトには、その採用は非適用であり、記録は要らない。例: 自分で運用するマシンを持たずマネージドなコンテナ基盤へデプロイするプロジェクトに、NixOS は非適用である。
- 逸脱の理由には、技術的制約のほか、コスト、規模、期限、組織や顧客による基盤の指定を含めてよい。
- 一覧に無い用途のツールは、プロジェクトが下の「選び方」に照らして選ぶ。一覧に無いことは禁止を意味しない。
- 標準は採用の一覧だけを持ち、試行や保留の段階を並べる技術レーダーを持たない。採用は、前提が成り立てば最初に選ぶ技術で、成り立たなければ非適用である。段階の見直しは個々の採用ファイルの撤回の契機が担う。採用と違うツールを試した結果、ほかのプロジェクトでも最初に選ぶべきと分かったら、[standard-feedback](../skills/standard-feedback/SKILL.md) で採用の追加か差し替えを提案する。

## 採用

| 用途 | 採用 | 前提 |
|---|---|---|
| 開発環境と開発用の依存サービスの再現 | [devenv](./devenv.md) | 言語をまたぐツールか、開発用の依存サービスを揃える |
| タスクの編成と影響範囲に絞った実行 | [Nx](./nx.md) | 別々に選べる検査を持つパッケージが二つ以上あり、変更が触れないパッケージの検査の実行が、待ち時間の問題になっている |
| 独立したリポジトリの機構の取り込み | [vendoring](./vendoring.md) | 独立したリポジトリの機構をソースで共有する |
| 公開契約の記述と生成 | [TypeSpec と contract-generator](./typespec.md) | [single-contract-source](../concerns/contracts/single-contract-source.md) の前提が成り立ち、契約の両端の言語が違う |
| SBOM の生成 | [Syft](./syft.md) | 最終的な依存の集合がビルドで確定する成果物を、配布するか、所有者が運用するデプロイ先へデプロイする（利用者が依存を解決するパッケージは除く） |
| 依存の既知脆弱性の検査 | [OSV-Scanner](./osv-scanner.md) | [known-vulnerabilities](../principles/dependencies/known-vulnerabilities.md) の前提 |
| ソースと文書のバージョン管理 | [Git](./git.md) | ソースか文書をバージョン管理する |
| 成果物の署名と来歴 | [Cosign](./cosign.md) | バイナリかイメージを配布する |
| 契約駆動のファジング | [Schemathesis](./schemathesis.md) | OpenAPI を出力する HTTP API を持つ |
| サーバーと worker の OS | [NixOS と systemd](./nixos.md) | `実行形態: 常駐 / 定時起動` のプロセスを、所有者が運用するマシンで動かす |
| 事実の正本のデータストア | [PostgreSQL](./postgresql.md) | `同時更新: あり`、`正本の所在: システム内` |
| キャッシュと一時データのストア | [Valkey](./valkey.md) | 一時データを複数のプロセスかインスタンスで共有する |
| 利用者の認証と ID プロバイダー | [ZITADEL](./zitadel.md) | `利用者: 特定の人 / 不特定多数` を認証し、任せられる組織の ID プロバイダーが無い |
| 関係ベースの認可エンジン | [OpenFGA](./openfga.md) | `権限の差: あり` で、関係を辿って決まる権限があり、辿る関係が深いか多いか、同じ関係を複数のシステムが許可に使う |
| シークレットの暗号化 | [SOPS と age](./sops.md) | シークレットをデプロイの定義と一緒にリポジトリで管理する |
| テレメトリの規格と収集 | [OpenTelemetry](./opentelemetry.md) | `寿命: 継続する` で、`実行形態: 常駐` のサーバーと worker を観測するか、利用者の環境で動く viewer のトレースを集める |
| 画面のアクセシビリティの基準 | [WCAG 2.2 AA](./wcag.md) | `利用者: 特定の人 / 不特定多数`、`UI: GUI` |
| Web の画面の性能の指標 | [Core Web Vitals](./web-vitals.md) | `寿命: 継続する`、`UI: GUI` で、画面をブラウザで配る |

標準が採用する外部 Web サービスは無い。
CI やビルド基盤など、開発と運用に使うサービスはプロジェクトが選ぶ。
製品の要件が名指す連携先と、利用者が複数の提供元から選ぶ機能の提供元は採用の対象ではない。システムは、それらを core の infrastructure の外部システムの adapter から使う。

## 採用ファイルの書式

採用したものごとに一つのファイルを置き、`## 用途`、`## 採用`、`## 判断基準`、`## 撤回の契機` の四つの見出しを持つ。
言語の採用ファイル（means/<言語>/）も同じ書式を使う。

- `## 採用` には、最初に選ぶものと、それが適用される前提を書く。前提はできるだけ README の前提の語彙で書く。
- `## 判断基準` には、その製品を採る理由と、差し替えを判断するときに比べる性質を書く。差し替えは、その製品を使う言語の採用ファイル（PostgreSQL のドライバーなど）と、プロジェクトの設定とコードに及ぶ。
- 採用した製品の版で変わりうる事実は、`## 採用` の末尾の「現行の設定（YYYY-MM-DD 確認、名前 バージョン）」に置き、見出しの括弧には公式の文書かレジストリで確かめた日付とバージョンだけを書く。残す知識は、現行のモデルが誤ると確かめたものと、この環境の決定に限る。
- 現行の設定に置くこの環境の決定は、使う版、入手と参照の方法、版どうしの揃え方のように、どの規範も作業の規律も実現しない決定に限る。規範か作業の規律を実現する設定と使い方の判断は、版の事実に依るものでも現行の設定に置かず、`## 手段` の節に判定とともに置く。
- `## 撤回の契機` は、観測できる契機（保守の停止、EOL、ライセンスの変更、前提の消滅など）だけを書く。
- そのツールで規範を実現するやり方は、四つの見出しの後の `## 手段` に、手段の書式（主張の見出し、`- 実現する:`、狭いときだけの `- 前提:`、`- 判定:`）で置く。手段は強さを持たず、規範の主張と理由を言い直さない。採用の前提は手段の前提に書き直さない。
- 標準の所有者が上流を保守する機構（contract-generator など）を採るときは、既存の機構で満たせない不足を判断基準に、バージョンを固定できる入手経路を採用に、保守の停止を撤回の契機に書く。

撤回の契機は、標準の所有者が標準を更新する際に確かめる。
プロジェクトが契機の成立を観測した場合は、[standard-feedback](../skills/standard-feedback/SKILL.md) で報告する。

## 各言語のファイル

手段を持つ言語（[C#](./csharp/README.md)、[Rust](./rust/README.md)、[TypeScript](./typescript/README.md)）は、ディレクトリ `means/<言語>/` に次のファイルを持つ。

| ファイル | 中身 |
|---|---|
| `README.md` | `## 言語の採用`（言語と基盤のバージョン）と `## 採用`（採用したライブラリとツールと、その前提の表）の二つの見出し |
| 軸のファイル | 下の軸の表の手段 |
| 採用ファイル | 採用したライブラリかツールごとに一つ。書式は上の「[採用ファイルの書式](#採用ファイルの書式)」と同じ |

言語の手段は、次の軸のファイルに分けて置く。一つの手段は一つの軸に置き、言語に当てはまる手段の無い軸のファイルは置かない。言語の間で揃えるのは軸の名と、手段が実現する規範と判定であり、実装の形ではない。

| 軸のファイル | 置く手段 |
|---|---|
| `formation.md` | 値、型、不変条件のモデリング |
| `translation.md` | 外界の表現（wire、保存の形）とドメイン型の変換、信頼境界でのパース、生成した契約の利用 |
| `connection.md` | 副作用、依存の渡し方、想定内の失敗、データアクセスとトランザクションの範囲、FFI |
| `coordination.md` | 非同期のランタイム、並行、キャンセルと期限、ブロッキング、共有状態、リソースの解放 |
| `publication.md` | 可視性と公開 API、サーバー・worker・埋め込み・デスクトップとモバイルの host と起動、BFF のセッション |
| `viewer.md` | viewer の状態、remote の値の読み取り、見た目、テレメトリ（viewer を実装する言語だけ） |
| `inspection.md` | 型検査、警告、アナライザー、lint、構造検査、テストランナーの設定 |
| `conventions.md` | 命名、ファイルの配置、整形、ドキュメントコメント |

手段のディレクトリを持たない言語（Python など）は、プロジェクトがバージョンとツールを選び、前提が成り立つ規範の満たし方と確かめ方を決める。
言語の README の `## 採用` も、上の「[採用の読み方](#採用の読み方)」のとおりに読む。

## 手段

<!-- generated:begin -->

### BCP 47

- [言語と地域は BCP 47 の言語タグで保持し、システム間で渡す文字列にも付ける](./bcp-47.md#言語と地域は-bcp-47-の言語タグで保持しシステム間で渡す文字列にも付ける): [表示言語と書式の地域は利用者が明示的に選べるようにし、ブラウザや端末の設定は初期値にだけ使う](../concerns/localization/locale-selection.md)、[システム間で渡す自然言語の文字列には言語と基本方向を付与し、受け手は推測より付与された情報を使う](../concerns/localization/string-language-direction.md)

### バイトストリーム

- [バイトストリーム上の protocol は、メッセージの境界をフレームで表し、部分的な読み書きを繰り返す](./byte-stream.md#バイトストリーム上の-protocol-はメッセージの境界をフレームで表し部分的な読み書きを繰り返す): [信頼境界を越える入力は、一箇所で検証済みの型へ変換してから使う](../principles/types/parse-at-boundary.md)、[要求を満たす形のうち、変更理由と処理の流れを追える最も単純な形を既定にする](../principles/scope/simplicity-by-default.md)

### CLDR

- [日付、時刻、数値、通貨は CLDR のロケールデータを使うライブラリで書式化する](./cldr.md#日付時刻数値通貨は-cldr-のロケールデータを使うライブラリで書式化する): [日付、時刻、数値、通貨は値のまま保持し、表示の時点で利用者のロケールの規則で書式化し、手で書式を組み立てない](../concerns/localization/locale-formatting.md)
- [変数を含む文言は MessageFormat 2 か ICU MessageFormat で書き、既定の方向の隔離を無効にしない](./cldr.md#変数を含む文言は-messageformat-2-か-icu-messageformat-で書き既定の方向の隔離を無効にしない): [変数を含む文言は連結でなく一文のメッセージの書式で書き、翻訳者に文脈を渡し、擬似翻訳で未抽出とはみ出しが見つからない状態に保つ](../concerns/localization/translatable-messages.md)、[利用者や外部のシステムから来た文字列を文言に埋め込むときは、周りの文から書字方向を隔離し、方向は付与された情報か最初の強い文字で決める](../concerns/localization/direction-isolation.md)

### CLI

- [機械向けの結果は標準出力にだけ、契約にした形で出す](./cli.md#機械向けの結果は標準出力にだけ契約にした形で出す): [実在する利用者が依存する形は、互換を保つか、利用者を移行してから変える](../concerns/contracts/keep-contracts-for-real-consumers.md)
- [失敗は非ゼロの終了ステータスで返し、失敗の種類ごとの値を決める](./cli.md#失敗は非ゼロの終了ステータスで返し失敗の種類ごとの値を決める): [想定内の失敗は引数の型で消すか、その操作で起きうるものだけを戻り値の型に表す](../principles/failures/typed-expected-failures.md)、[失敗の種類で後の処理を決める操作では、欠陥とキャンセルを失敗の型に混ぜず、別の結果として返す](../principles/failures/failure-defect-cancellation.md)
- [TTY の判定は標準入出力ごとに行い、非対話の判定には入力の TTY と明示の指定を使う](./cli.md#tty-の判定は標準入出力ごとに行い非対話の判定には入力の-tty-と明示の指定を使う): [対話できない呼び出しでは入力を待たず、必要な入力が無ければ副作用を起こす前に理由を返して失敗する](../concerns/interaction/non-interactive-callers.md)、[利用者のデータを消す、上書きする、外へ送る操作には、実行の後の取り消しか、実行の前の確認を備える](../concerns/interaction/error-prevention-recovery.md)
- [引数、標準入力、ファイル、設定は一つの解決で受理し、コマンドの入力と起動時の設定を分ける](./cli.md#引数標準入力ファイル設定は一つの解決で受理しコマンドの入力と起動時の設定を分ける): [信頼境界を越える入力は、一箇所で検証済みの型へ変換してから使う](../principles/types/parse-at-boundary.md)、[設定のソースと優先順位を一箇所で決め、環境変数を既定のソースにしない](../concerns/configuration/single-config-source.md)
- [シークレットはファイル、標準入力、シークレットの保管場所の参照から受け、値を受けるオプションを作らない](./cli.md#シークレットはファイル標準入力シークレットの保管場所の参照から受け値を受けるオプションを作らない): [シークレットの値を、それを使うコンポーネントの外へ出さない](../concerns/secrets/sealed-secret-type.md)、[シークレットは平文で保存せず、設定には参照を置く](../concerns/secrets/secret-storage.md)
- [非対話の承認は対象を特定したフラグで受け、プレビューは実行と同じ入力の解決と計画を使う](./cli.md#非対話の承認は対象を特定したフラグで受けプレビューは実行と同じ入力の解決と計画を使う): [利用者のデータを消す、上書きする、外へ送る操作には、実行の後の取り消しか、実行の前の確認を備える](../concerns/interaction/error-prevention-recovery.md)
- [再実行とキャンセルの結果は、業務の確定の前か後かを区別して表示する](./cli.md#再実行とキャンセルの結果は業務の確定の前か後かを区別して表示する): [操作に即時に反応し、システムの現状と結果を示す](../concerns/interaction/immediate-feedback.md)、[同じ意図の再実行では、意図を識別するキーで重複を見分け、副作用が一度だけ起きるようにする](../concerns/idempotency/idempotent-operations.md)
- [ターミナルの状態を変えたら、同じ所有者がすべての終了の経路で戻す](./cli.md#ターミナルの状態を変えたら同じ所有者がすべての終了の経路で戻す): [リソースはすべての終了経路で、それを使う子の待ち合わせ（join）の後に解放する](../concerns/concurrency/resource-release.md)
- [CLI の振る舞いは、呼び出しごとに標準出力、標準エラー出力、終了ステータス、状態の変化を分けて確かめる](./cli.md#cli-の振る舞いは呼び出しごとに標準出力標準エラー出力終了ステータス状態の変化を分けて確かめる): [テストは公開のエントリポイントから外部で観測できる結果を単位にし、一つのテストで一つの結果を確かめる](../concerns/test-code/public-behavior-tests.md)

### コンテナイメージ

- [成果物をコンテナイメージでデプロイするなら、最終イメージに実行に必要なものだけを入れ、`root` 以外のユーザーで動かす](./container-image.md#成果物をコンテナイメージでデプロイするなら最終イメージに実行に必要なものだけを入れroot-以外のユーザーで動かす): [実行主体には用途に必要な権限だけを与える](../concerns/authorization/least-privilege.md)、[既知の脆弱性は影響と到達可能性で扱いを決める](../principles/dependencies/known-vulnerabilities.md)

### Cosign

- [署名の鍵はビルド基盤のシークレットに置き、受け取る側は鍵とビルダーを照合して検証する](./cosign.md#署名の鍵はビルド基盤のシークレットに置き受け取る側は鍵とビルダーを照合して検証する): [配布する成果物は、受け取る側が使う前に出所と改ざんされていないことを検証できる形で渡す](../concerns/distribution/supply-chain-assurance.md)、[配布するバイナリとイメージには、部品表と来歴を添える](../concerns/distribution/distributed-artifact-provenance.md)
- [来歴の水準は SLSA v1.2 の Build の水準で宣言し、要件の全てを満たした水準だけを名乗る](./cosign.md#来歴の水準は-slsa-v12-の-build-の水準で宣言し要件の全てを満たした水準だけを名乗る): [配布するバイナリとイメージには、部品表と来歴を添える](../concerns/distribution/distributed-artifact-provenance.md)

### C#

- [副作用を Effect で記述し、エントリポイントの EffectRuntime.Run でだけ実行する](./csharp/connection.md#副作用を-effect-で記述しエントリポイントの-effectruntimerun-でだけ実行する): [effect system を採るなら、副作用は遅延した記述にしてエントリポイントでだけ実行する](../principles/effects/effect-system.md)、[業務の判断を副作用のないコアに集め、入出力を外側のシェルに置く](../principles/effects/effects-at-boundaries.md)
- [想定内の失敗は閉じた型の Failed か Result で返し、キャンセルは OperationCanceledException のまま通す](./csharp/connection.md#想定内の失敗は閉じた型の-failed-か-result-で返しキャンセルは-operationcanceledexception-のまま通す): [想定内の失敗は引数の型で消すか、その操作で起きうるものだけを戻り値の型に表す](../principles/failures/typed-expected-failures.md)、[失敗の種類で後の処理を決める操作では、欠陥とキャンセルを失敗の型に混ぜず、別の結果として返す](../principles/failures/failure-defect-cancellation.md)、[失敗と欠陥は、値の出所で分ける](../principles/failures/value-origin-classification.md)
- [型で表せない前提はスローヘルパーと UnreachableException で確かめ、Debug.Assert だけに頼らない](./csharp/connection.md#型で表せない前提はスローヘルパーと-unreachableexception-で確かめdebugassert-だけに頼らない): [型で消せない前提と不変条件は、それに依存する地点で実行時に確かめ、違反はリリースビルドでも欠陥として止める](../principles/failures/runtime-invariant-checks.md)
- [依存はコンストラクターか能力のインターフェースで受け、プロジェクトの中で一つの形に揃える](./csharp/connection.md#依存はコンストラクターか能力のインターフェースで受けプロジェクトの中で一つの形に揃える): [具体の選択はコンポジションルートだけが行い、構成要素は依存を型に現れる形で受け取る](../principles/modularity/composition-root.md)、[effect system を採るなら、副作用は遅延した記述にしてエントリポイントでだけ実行する](../principles/effects/effect-system.md)
- [配線は Program.cs と構築 API に置き、処理の本体で IServiceProvider から依存を取得しない](./csharp/connection.md#配線は-programcs-と構築-api-に置き処理の本体で-iserviceprovider-から依存を取得しない): [具体の選択はコンポジションルートだけが行い、構成要素は依存を型に現れる形で受け取る](../principles/modularity/composition-root.md)
- [Npgsql の型は infrastructure のスコープの実装に閉じ、use-case が AcquireRelease でスコープを開いてコミットする](./csharp/connection.md#npgsql-の型は-infrastructure-のスコープの実装に閉じuse-case-が-acquirerelease-でスコープを開いてコミットする): [コミットの範囲と条件は use-case が決め、domain とストアはトランザクションを扱わない](../concerns/consistency/application-owned-transactions.md)
- [CommitAsync の失敗は、PostgresException であることだけで未コミットにしない](./csharp/connection.md#commitasync-の失敗はpostgresexception-であることだけで未コミットにしない): [コミットの結果は、コミット済み、未コミット、結果不明に分けて返し、分からない結果を成功や未実行に丸めない](../concerns/consistency/commit-outcome.md)
- [競合は名前を付けた制約の違反と、条件付き UPDATE の影響行数 0 だけで返す](./csharp/connection.md#競合は名前を付けた制約の違反と条件付き-update-の影響行数-0-だけで返す): [同時に書かれうる集約は、一つの競合制御をすべての書き込み経路に適用し、同時の更新を失わせずに競合として返す](../concerns/consistency/concurrent-write-conflicts.md)
- [重複の判定は、意図のキーに一意制約を付けた挿入の影響行数で行う](./csharp/connection.md#重複の判定は意図のキーに一意制約を付けた挿入の影響行数で行う): [同じ意図の再実行では、意図を識別するキーで重複を見分け、副作用が一度だけ起きるようにする](../concerns/idempotency/idempotent-operations.md)
- [消費の重複は、業務の結果と同じトランザクションに書く処理済みの記録で見分ける](./csharp/connection.md#消費の重複は業務の結果と同じトランザクションに書く処理済みの記録で見分ける): [消費の重複は、コンシューマーのデータストアに処理済みの記録を挿入して見分ける](../concerns/idempotency/durable-inbox.md)
- [業務の更新に伴う送信は、use-case が開いたトランザクションに Wolverine のアウトボックスを参加させて積む](./csharp/connection.md#業務の更新に伴う送信はuse-case-が開いたトランザクションに-wolverine-のアウトボックスを参加させて積む): [コミットの後の副作用は、状態と同じコミットでアウトボックスに要求として記録し、別の配信処理から起こす](../concerns/messaging/transactional-outbox.md)
- [テナントは問い合わせの引数として受け、すべての SQL の条件と一意制約に含める](./csharp/connection.md#テナントは問い合わせの引数として受けすべての-sql-の条件と一意制約に含める): [テナントは検証した資格情報から決め、全ての読み書きと非同期のジョブに含める](../concerns/tenancy/tenant-isolation.md)
- [SQL の値を Dapper のパラメーターで渡す](./csharp/connection.md#sql-の値を-dapper-のパラメーターで渡す): [外部由来の値は命令と分けてインタープリターへ渡す](../concerns/untrusted-input/structured-interpreter-input.md)
- [SQL と `Record` の型と null 許容の対応を、データベースを起動しない照合テストで確かめる](./csharp/connection.md#sql-と-record-の型と-null-許容の対応をデータベースを起動しない照合テストで確かめる): [信頼境界を越える入力は、一箇所で検証済みの型へ変換してから使う](../principles/types/parse-at-boundary.md)
- [`unsafe` と P/Invoke は一つの相互運用のプロジェクトに閉じ、SafeHandle と範囲を検証する安全な API の裏に置く](./csharp/connection.md#unsafe-と-pinvoke-は一つの相互運用のプロジェクトに閉じsafehandle-と範囲を検証する安全な-api-の裏に置く): [言語のメモリ安全性の外に出る操作は最小の範囲に限定し、安全な公開 API の裏に隠す](../principles/modularity/memory-safety-boundary.md)
- [識別子は .NET の命名規約、ファイル名は主たる型の名前、整形は CSharpier の既定に揃える](./csharp/conventions.md#識別子は-net-の命名規約ファイル名は主たる型の名前整形は-csharpier-の既定に揃える): [置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)
- [テストメソッドだけを、検証する仕様を表す英語のスネークケースの文にする](./csharp/conventions.md#テストメソッドだけを検証する仕様を表す英語のスネークケースの文にする): [テスト名には、検証する対象、条件、期待する結果を書く](../concerns/test-code/test-names-as-specs.md)
- [汎用的な名前は拒否リストのアナライザーで止める](./csharp/conventions.md#汎用的な名前は拒否リストのアナライザーで止める): [汎用語や番号で名付けず、値の意味と単位を表し、実体と違う型を示さない名前にする](../principles/naming/restrict-generic-names.md)
- [表現の型の接尾辞を C# の綴りで付ける](./csharp/conventions.md#表現の型の接尾辞を-c-の綴りで付ける): [同じ概念の別の表現の型は、概念の名前に表現の役割の接尾辞を付けて区別する](../principles/naming/representation-suffixes.md)
- [ドキュメントコメントは存在を一律に強制せず、書いたコメントの形をアナライザーで検査する](./csharp/conventions.md#ドキュメントコメントは存在を一律に強制せず書いたコメントの形をアナライザーで検査する): [ドキュメントコメントは、公開 API の宣言と、名前と型から契約が読めない非公開の宣言に、契約を書く](../principles/code/declaration-contracts.md)、[日本語のラベルは体言止めで句読点を付けず、文書の文は句点で終わる一文一行で書く](../principles/documentation/sentence-endings.md)
- [domain は同期の関数に保ち、host が公開する非同期 API は Task を返す](./csharp/coordination.md#domain-は同期の関数に保ちhost-が公開する非同期-api-は-task-を返す): [業務の判断を副作用のないコアに集め、入出力を外側のシェルに置く](../principles/effects/effects-at-boundaries.md)、[並行の駆動は言語か採用したランタイムに委ね、スケジューラを自作しない](../concerns/concurrency/delegate-to-language-async.md)、[置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)
- [キャンセルは CancellationToken を末尾の引数で受けて下流へ渡し、外部への副作用の前に確かめる](./csharp/coordination.md#キャンセルは-cancellationtoken-を末尾の引数で受けて下流へ渡し外部への副作用の前に確かめる): [キャンセルと期限は下流へ渡し、受けた処理は外部への新しい副作用を始めない](../concerns/concurrency/cooperative-cancellation.md)
- [期限はエントリポイントで一度だけ Deadline として作り、内側でタイムアウトを作らない](./csharp/coordination.md#期限はエントリポイントで一度だけ-deadline-として作り内側でタイムアウトを作らない): [期限はエントリポイントで一度だけ決めて下流へ渡し、残り時間は単調時計で計る](../concerns/concurrency/deadline-propagation.md)、[実行の終了は一つに決め、後から書き換えない](../concerns/concurrency/single-termination.md)
- [呼び出しごとの上限は adapter が設け、呼び出し側のキャンセル、自分の上限、それ以外の順に原因を決める](./csharp/coordination.md#呼び出しごとの上限は-adapter-が設け呼び出し側のキャンセル自分の上限それ以外の順に原因を決める): [外部依存の呼び出しは、port をラップするレイヤーでタイムアウトと再試行とサーキットブレーカーを扱う](../concerns/resilience/dependency-call-control.md)、[期限はエントリポイントで一度だけ決めて下流へ渡し、残り時間は単調時計で計る](../concerns/concurrency/deadline-propagation.md)
- [開始した Task を所有者が保持し、Task.WhenAll ですべてを待ち合わせてからリソースを解放する](./csharp/coordination.md#開始した-task-を所有者が保持しtaskwhenall-ですべてを待ち合わせてからリソースを解放する): [開始した処理には所有者を定め、所有者はすべての子を待ち合わせてから終わる](../concerns/concurrency/structured-concurrency.md)、[実行の終了は一つに決め、後から書き換えない](../concerns/concurrency/single-termination.md)
- [並行の数に上限を置き、パーミットを取ってからジョブを開始する](./csharp/coordination.md#並行の数に上限を置きパーミットを取ってからジョブを開始する): [制御できない入力に対して、流入と同時実行と滞留に上限を置く](../concerns/resilience/bounded-concurrency-backpressure.md)
- [非同期の経路は `await` でつなぎ、同期的に待たない](./csharp/coordination.md#非同期の経路は-await-でつなぎ同期的に待たない): [並行の駆動は言語か採用したランタイムに委ね、スケジューラを自作しない](../concerns/concurrency/delegate-to-language-async.md)、[非同期の実行の中でブロックせず、ブロッキング処理と長い計算は上限のある別の実行単位へ隔離する](../concerns/concurrency/isolate-blocking-work.md)
- [コミット、送信、補償、後始末は CancellationToken.None で完了させ、シグナルを観測しない処理は終わるまで所有する](./csharp/coordination.md#コミット送信補償後始末は-cancellationtokennone-で完了させシグナルを観測しない処理は終わるまで所有する): [途中で中断できない副作用とキャンセルで止まらない処理は、中断せずに完了させて結果を観測する](../concerns/concurrency/non-abandonable-effects.md)
- [共有する可変状態は、プロデューサーとコンシューマーの関係では容量に上限のある Channel の一つのコンシューマーに閉じ込める](./csharp/coordination.md#共有する可変状態はプロデューサーとコンシューマーの関係では容量に上限のある-channel-の一つのコンシューマーに閉じ込める): [複数の実行が書く可変状態は、一つの同期の仕組みの内側に閉じる](../concerns/concurrency/no-shared-mutable-state.md)
- [SynchronizationContext を持つ host から呼ばれるライブラリの `await` には `ConfigureAwait(false)` を付ける](./csharp/coordination.md#synchronizationcontext-を持つ-host-から呼ばれるライブラリの-await-には-configureawaitfalse-を付ける): [並行の駆動は言語か採用したランタイムに委ね、スケジューラを自作しない](../concerns/concurrency/delegate-to-language-async.md)
- [リソースは `using` と `await using` で確保し、子の待ち合わせの後に解放する](./csharp/coordination.md#リソースは-using-と-await-using-で確保し子の待ち合わせの後に解放する): [リソースはすべての終了経路で、それを使う子の待ち合わせ（join）の後に解放する](../concerns/concurrency/resource-release.md)
- [型を持たせると決めた値は、非公開のコンストラクターと、Result を返す Create で作る](./csharp/formation.md#型を持たせると決めた値は非公開のコンストラクターとresult-を返す-create-で作る): [意味と規則を持つ値と集合は、その規則を所有する型に閉じ、型の内部の形は保証で決めない](../principles/types/meaning-in-types.md)、[不正な状態の組み合わせを、型として構築できなくする](../principles/types/illegal-states-unrepresentable.md)
- [レコードが生成する等値、ハッシュ、ToString に任せる範囲と、型が自分で決める範囲を分ける](./csharp/formation.md#レコードが生成する等値ハッシュtostring-に任せる範囲と型が自分で決める範囲を分ける): [意味と規則を持つ値と集合は、その規則を所有する型に閉じ、型の内部の形は保証で決めない](../principles/types/meaning-in-types.md)、[シークレットの値を、それを使うコンポーネントの外へ出さない](../concerns/secrets/sealed-secret-type.md)
- [場合分けを閉じた階層で表し、`switch` を破棄なしで網羅する](./csharp/formation.md#場合分けを閉じた階層で表しswitch-を破棄なしで網羅する): [不正な状態の組み合わせを、型として構築できなくする](../principles/types/illegal-states-unrepresentable.md)
- [自作のクラスとレコードクラスは、閉じた階層の基底を除いて `sealed` で宣言する](./csharp/formation.md#自作のクラスとレコードクラスは閉じた階層の基底を除いて-sealed-で宣言する): [置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)
- [Nullable を有効にし、コンパイラとアナライザーの警告を検証のコマンドでエラーにする](./csharp/inspection.md#nullable-を有効にしコンパイラとアナライザーの警告を検証のコマンドでエラーにする): [繰り返し破られた制約と破れると守るものが壊れる制約は、判定できる最も内側の機械検査に固定し、迂回できない入口で強制する](../principles/verification/machine-enforced-constraints.md)
- [未使用の型とメンバーを、コンパイラの警告と SonarAnalyzer の未使用の規則で止める](./csharp/inspection.md#未使用の型とメンバーをコンパイラの警告と-sonaranalyzer-の未使用の規則で止める): [現に要求されていない要素を作らず、共通化は知識の一致で決める](../principles/scope/no-speculation.md)
- [共有のアナライザーは Directory.Build.props から一度だけ取り込み、出荷する構成ごとにソリューションをビルドして確かめる](./csharp/inspection.md#共有のアナライザーは-directorybuildprops-から一度だけ取り込み出荷する構成ごとにソリューションをビルドして確かめる): [繰り返し破られた制約と破れると守るものが壊れる制約は、判定できる最も内側の機械検査に固定し、迂回できない入口で強制する](../principles/verification/machine-enforced-constraints.md)
- [自作のアナライザーとジェネレーターは netstandard2.0 の別プロジェクトにし、Analyzer として参照する](./csharp/inspection.md#自作のアナライザーとジェネレーターは-netstandard20-の別プロジェクトにしanalyzer-として参照する): [繰り返し破られた制約と破れると守るものが壊れる制約は、判定できる最も内側の機械検査に固定し、迂回できない入口で強制する](../principles/verification/machine-enforced-constraints.md)
- [環境変数の直接の読み取りと、常駐するプロセスの自由文の出力を、BannedApiAnalyzers で設定の解決箇所と console の commands の外で禁止する](./csharp/inspection.md#環境変数の直接の読み取りと常駐するプロセスの自由文の出力をbannedapianalyzers-で設定の解決箇所と-console-の-commands-の外で禁止する): [設定のソースと優先順位を一箇所で決め、環境変数を既定のソースにしない](../concerns/configuration/single-config-source.md)、[観測は名前と型の揃ったフィールドを持つイベントとして出し、事後に絞り込めるコンテキストと相関 ID を載せる](../concerns/observability/structured-events.md)
- [型の情報を失うキャストを、報告の境界とコンバーターの許可リストで照合する](./csharp/inspection.md#型の情報を失うキャストを報告の境界とコンバーターの許可リストで照合する): [信頼境界を越える入力は、一箇所で検証済みの型へ変換してから使う](../principles/types/parse-at-boundary.md)
- [依存の向きと境界は ArchUnitNET の規則として検証のコマンドで実行する](./csharp/inspection.md#依存の向きと境界は-archunitnet-の規則として検証のコマンドで実行する): [依存は変わりにくい方針へ一方向に向け、循環を作らない](../principles/modularity/stable-abstract-dependencies.md)、[繰り返し破られた制約と破れると守るものが壊れる制約は、判定できる最も内側の機械検査に固定し、迂回できない入口で強制する](../principles/verification/machine-enforced-constraints.md)
- [C# で書いた形式モデルは spec/ の別プロジェクトに置き、製品の csproj から除いて、混入と参照を ArchUnitNET で落とす](./csharp/inspection.md#c-で書いた形式モデルは-spec-の別プロジェクトに置き製品の-csproj-から除いて混入と参照を-archunitnet-で落とす): [規則の組合せか操作の順序で結果が変わる仕様は、形式モデルを正本にし、そこから導いた図、表、シナリオを人が判定して未決の点を無くしてから、型とテストを導く](../principles/requirements/formal-model-as-specification.md)、[繰り返し破られた制約と破れると守るものが壊れる制約は、判定できる最も内側の機械検査に固定し、迂回できない入口で強制する](../principles/verification/machine-enforced-constraints.md)
- [依存の解決結果は packages.lock.json でコミットし、CI の復元をロックモードで行う](./csharp/inspection.md#依存の解決結果は-packageslockjson-でコミットしci-の復元をロックモードで行う): [依存するコンポーネントのバージョンを固定する](../principles/dependencies/pinned-dependencies.md)
- [コンテキストを一つのアセンブリにし、構築 API だけを `public` にして port と adapter を内側で結ぶ](./csharp/publication.md#コンテキストを一つのアセンブリにし構築-api-だけを-public-にして-port-と-adapter-を内側で結ぶ): [モジュールは変わりやすい決定を隠し、目的を表す最小の契約だけを公開する](../principles/modularity/information-hiding.md)
- [配布するパッケージは、前回公開したバージョンをベースラインにしたパッケージの検証と、診断 ID のリリース追跡を `dotnet pack` で通す](./csharp/publication.md#配布するパッケージは前回公開したバージョンをベースラインにしたパッケージの検証と診断-id-のリリース追跡を-dotnet-pack-で通す): [契約の互換性を壊す変更は、配布する前に機械の照合で見つける](../concerns/contracts/check-contract-changes.md)、[機械の照合が見ない種類の契約の差は、人が互換かを判断してバージョンの上げ方を決め、判断を変更に残す](../process/data-and-contracts.md#機械の照合が見ない種類の契約の差は人が互換かを判断してバージョンの上げ方を決め判断を変更に残す)
- [認証を認可の前に置き、宣言のないエンドポイントを FallbackPolicy で拒否する](./csharp/publication.md#認証を認可の前に置き宣言のないエンドポイントを-fallbackpolicy-で拒否する): [認可は保護対象に触れる前に、操作と個々の対象の両方で評価する](../concerns/authorization/evaluate-at-entry.md)、[判定できない要求と、保護の定めのないエンドポイントは拒否する](../concerns/authorization/default-deny.md)
- [認証ミドルウェアが ClaimsPrincipal から業務の識別子を一度だけ作り、ルートは識別子だけを adapter へ渡す](./csharp/publication.md#認証ミドルウェアが-claimsprincipal-から業務の識別子を一度だけ作りルートは識別子だけを-adapter-へ渡す): [資格情報は信頼境界ごとに一箇所で検証してから主体を特定する](../concerns/authentication/credential-to-subject.md)、[業務の処理へは認証の型でなく、操作に要る業務の識別子を渡す](../concerns/authentication/subject-as-business-input.md)
- [BFF は SessionStore の ITicketStore にトークンを保存し、Cookie にはセッションの識別子だけを載せる](./csharp/publication.md#bff-は-sessionstore-の-iticketstore-にトークンを保存しcookie-にはセッションの識別子だけを載せる): [ブラウザのセッションはサーバー側に状態を置いて推測できない識別子だけを渡し、状態の変更では偽造された要求を拒む](../concerns/authentication/browser-session.md)、[ID プロバイダーから戻るログインの応答は、自分が始めた要求への、自分宛ての応答だと確かめてから受け、使うトークンだけを保持する](../concerns/authentication/idp-login-response.md)
- [BFF のセッションの無操作と絶対の期限は、サーバー側のチケットの時刻で判定する](./csharp/publication.md#bff-のセッションの無操作と絶対の期限はサーバー側のチケットの時刻で判定する): [セッションには無操作タイムアウトと絶対的な期限を設け、長さは操作の影響と端末の共有の有無で決める](../concerns/authentication/session-lifetime.md)、[ID プロバイダーでのログアウトの後にセッションが使える期間を限る](../concerns/authentication/idp-logout-bounds-session.md)
- [影響の大きい操作は、`auth_time` を見る認可のポリシーで守り、古ければ Prompt で再認証させる](./csharp/publication.md#影響の大きい操作はauth_time-を見る認可のポリシーで守り古ければ-prompt-で再認証させる): [悪用されると影響の大きい操作の直前に、本人であることを確かめ直す](../concerns/authentication/reconfirm-high-impact-operations.md)
- [外へ返すエラーは生成した接続と UseExceptionHandler で problem+json にし、例外の内容を載せない](./csharp/publication.md#外へ返すエラーは生成した接続と-useexceptionhandler-で-problemjson-にし例外の内容を載せない): [信頼境界の外へ返すエラーは内部の詳細を含めず、詳細はサーバー側の記録に残す](../concerns/apis/public-error-shape.md)
- [Wolverine の受信は durable inbox にコミットしてから受領を返し、デコードと検証をハンドラーの業務処理より前に置く](./csharp/publication.md#wolverine-の受信は-durable-inbox-にコミットしてから受領を返しデコードと検証をハンドラーの業務処理より前に置く): [上流の再配送に頼れない受信は、ペイロードをコンシューマーのデータストアにコミットしてから受領を返す](../concerns/messaging/durable-receipt.md)、[受領したジョブは完了させるかデッドレターキューに残し、黙って捨てない](../concerns/messaging/dead-letter-exit.md)、[信頼境界を越える入力は、一箇所で検証済みの型へ変換してから使う](../principles/types/parse-at-boundary.md)
- [予約と内部のジョブを積むローカルキューは永続化し、旧バージョンのメッセージがストアに残る間は旧バージョンを読む](./csharp/publication.md#予約と内部のジョブを積むローカルキューは永続化し旧バージョンのメッセージがストアに残る間は旧バージョンを読む): [シグナルのない停止の後も、コミット済みの状態と冪等な再実行で回復できる](../concerns/lifecycle/crash-tolerance.md)、[イベントと永続化したジョブの形は、新旧が並行して届く間もコンシューマーを壊さずに変える](../concerns/contracts/event-contract-versioning.md)
- [mobile へ埋め込む core は Native AOT の共有ライブラリにし、blittable な C ABI だけを公開する](./csharp/publication.md#mobile-へ埋め込む-core-は-native-aot-の共有ライブラリにしblittable-な-c-abi-だけを公開する): [言語のメモリ安全性の外に出る操作は最小の範囲に限定し、安全な公開 API の裏に隠す](../principles/modularity/memory-safety-boundary.md)、[モジュールは変わりやすい決定を隠し、目的を表す最小の契約だけを公開する](../principles/modularity/information-hiding.md)、[失敗の種類で後の処理を決める操作では、欠陥とキャンセルを失敗の型に混ぜず、別の結果として返す](../principles/failures/failure-defect-cancellation.md)、[リソースはすべての終了経路で、それを使う子の待ち合わせ（join）の後に解放する](../concerns/concurrency/resource-release.md)
- [host が求めない Native AOT とトリミングは、起動時間とサイズの計測が必要を示したときに限って採用し、出荷する設定の発行で解析の警告をエラーにする](./csharp/publication.md#host-が求めない-native-aot-とトリミングは起動時間とサイズの計測が必要を示したときに限って採用し出荷する設定の発行で解析の警告をエラーにする): [単純な形を崩す最適化は、計測が根拠を示した箇所にだけ入れる](../principles/scope/optimize-after-measurement.md)
- [大きさと複雑さのしきい値を S104、S138、S134、S3776 で止め、超過はメンバーの理由つきの抑制で外す](./csharp/sonaranalyzer-csharp.md#大きさと複雑さのしきい値を-s104s138s134s3776-で止め超過はメンバーの理由つきの抑制で外す): [分割は凝集で決め、大きさのしきい値は見直しの契機に使う](../principles/modularity/split-by-cohesion.md)
- [S3267 の重大度を `none` にし、コレクション型の内部の `foreach` を LINQ へ書き換えさせない](./csharp/sonaranalyzer-csharp.md#s3267-の重大度を-none-にしコレクション型の内部の-foreach-を-linq-へ書き換えさせない): [意味と規則を持つ値と集合は、その規則を所有する型に閉じ、型の内部の形は保証で決めない](../principles/types/meaning-in-types.md)
- [信頼境界の入力は生成した codec でデコードし、Mapper で公開する入力の型の Create へマッピングしてから内側へ渡す](./csharp/translation.md#信頼境界の入力は生成した-codec-でデコードしmapper-で公開する入力の型の-create-へマッピングしてから内側へ渡す): [信頼境界を越える入力は、一箇所で検証済みの型へ変換してから使う](../principles/types/parse-at-boundary.md)
- [ジェネレーターを通らない JSON のエントリポイントは、AllowDuplicateProperties を `false` にした設定で受ける](./csharp/translation.md#ジェネレーターを通らない-json-のエントリポイントはallowduplicateproperties-を-false-にした設定で受ける): [信頼境界を越える入力は、一箇所で検証済みの型へ変換してから使う](../principles/types/parse-at-boundary.md)
- [生成した契約の型と通信処理を手書きの型で補わず、そのまま使う](./csharp/translation.md#生成した契約の型と通信処理を手書きの型で補わずそのまま使う): [契約の両端のコードは一つの契約の正本から導き、導いた結果を手で補わない](../concerns/contracts/single-contract-source.md)、[失敗の種類で後の処理を決める操作では、欠陥とキャンセルを失敗の型に混ぜず、別の結果として返す](../principles/failures/failure-defect-cancellation.md)、[外界との接点は、技術でなく目的で名付けた port にする](../principles/modularity/purpose-driven-ports.md)

### devenv

- [開発環境は devenv の宣言とロックファイルから再現し、言語のロックファイルのバージョンを再定義しない](./devenv.md#開発環境は-devenv-の宣言とロックファイルから再現し言語のロックファイルのバージョンを再定義しない): [依存するコンポーネントのバージョンを固定する](../principles/dependencies/pinned-dependencies.md)
- [開発用の依存サービスは、本番のデータと本番の資格情報なしに起動と初期化ができる形にする](./devenv.md#開発用の依存サービスは本番のデータと本番の資格情報なしに起動と初期化ができる形にする): [実行主体には用途に必要な権限だけを与える](../concerns/authorization/least-privilege.md)、[個人情報は目的に要る項目だけを持ち、観測には識別子で載せる](../concerns/privacy/minimize-personal-data.md)

### メール

- [送信元の認証は、SPF、DKIM、DMARC の記録で行い、From と揃うドメインの DKIM で署名する](./email.md#送信元の認証はspfdkimdmarc-の記録で行いfrom-と揃うドメインの-dkim-で署名する): [メールの送信元は送信経路ごとに送信元の認証と署名を通して差出人のドメインと揃え、宣伝メールと取引メールの送信元を分け、専門の運用が無ければ送信をメール配信事業者に委ねる](../concerns/notifications/email-sender-authentication.md)
- [宣伝と購読のメールには、ワンクリックの配信停止のヘッダーと本文の停止のリンクを両方付ける](./email.md#宣伝と購読のメールにはワンクリックの配信停止のヘッダーと本文の停止のリンクを両方付ける): [広告のメールと SMS は事前に同意した相手にだけ送り、同意の記録を残し、送り先の法域が定める表示と停止の手段を載せて、停止の求めの後は送らない](../concerns/notifications/promotional-consent.md)
- [送信元のレピュテーションは、メールボックスプロバイダーの送信者向けのツールで確かめる](./email.md#送信元のレピュテーションはメールボックスプロバイダーの送信者向けのツールで確かめる): [配信の失敗と苦情を受けて宛先をサプレッションリストに入れ、失効した宛先を除き、配信基盤の制限に合わせて送り、失敗率と苦情率と送信元のレピュテーションをメールボックスプロバイダーと送信元ごとに観測する](../concerns/notifications/delivery-feedback.md)

### ファイルシステム

- [置き換えは、同じディレクトリの一時ファイルへ書いて fsync し、rename してからディレクトリを fsync する](./filesystem.md#置き換えは同じディレクトリの一時ファイルへ書いて-fsync-しrename-してからディレクトリを-fsync-する): [ファイルの内容を置き換えるときは、同じファイルシステムの一時ファイルへ書いて永続化してから、名前の置き換えで差し替える](../concerns/persistence/atomic-file-replacement.md)
- [書き手の排他は、置き換える対象と別のロックファイルに、全員が同じ種類のロックで取る](./filesystem.md#書き手の排他は置き換える対象と別のロックファイルに全員が同じ種類のロックで取る): [複数のプロセスが同じファイルを書きうるなら、書き手を一つのプロセスに集めるか、すべての書き手が同じ種類のロックを置き換えをまたいで残るファイルに取る](../concerns/persistence/shared-file-locking.md)
- [システムが作るファイル名は ASCII の小文字と数字に限り、利用者が付けた名前は置き場の規則で衝突を検出する](./filesystem.md#システムが作るファイル名は-ascii-の小文字と数字に限り利用者が付けた名前は置き場の規則で衝突を検出する): [文字列の同一性と並び順の規則は、比べる目的ごとに決め、保存先と比べるコードで同じ規則にする](../concerns/persistence/string-equality.md)

### Git

- [コミットの件名には、変更の対象と、そこで成り立つ結果を書く](./git.md#コミットの件名には変更の対象とそこで成り立つ結果を書く): [置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)
- [変更の単位ごとに一つのコミットを作り、メインブランチのどのコミットも単独で検証を通す](./git.md#変更の単位ごとに一つのコミットを作りメインブランチのどのコミットも単独で検証を通す): [変更の単位は、目的と取り消しの理由を一つにする](../process/README.md#変更の単位は目的と取り消しの理由を一つにする)、[変更の各ステップは、セーフティネットの検査が通る状態を保ったまま、そのまま戻せる大きさにする](../principles/change/incremental-reversible-change.md)
- [並行して作業する作業者は作業ツリーと短命のブランチを分け、メインブランチへ頻繁に統合する](./git.md#並行して作業する作業者は作業ツリーと短命のブランチを分けメインブランチへ頻繁に統合する): [並行に動く作業者は、作業ツリー、ブランチ、検証が書き換える状態と待ち受けるポートを作業者ごとに分ける](../process/README.md#並行に動く作業者は作業ツリーブランチ検証が書き換える状態と待ち受けるポートを作業者ごとに分ける)、[変更は短命のブランチからメインブランチへ頻繁に統合し、メインブランチをリリースできる状態に保つ](../process/README.md#変更は短命のブランチからメインブランチへ頻繁に統合しメインブランチをリリースできる状態に保つ)
- [メインブランチへの統合の方式を一つに決め、新しく決めるときはマージコミットとスカッシュの条件に当たらなければリベースを選ぶ](./git.md#メインブランチへの統合の方式を一つに決め新しく決めるときはマージコミットとスカッシュの条件に当たらなければリベースを選ぶ): [変更は短命のブランチからメインブランチへ頻繁に統合し、メインブランチをリリースできる状態に保つ](../process/README.md#変更は短命のブランチからメインブランチへ頻繁に統合しメインブランチをリリースできる状態に保つ)
- [公開済みの履歴は書き換えず、やむを得ないときは確かめた古い OID を条件にプッシュする](./git.md#公開済みの履歴は書き換えずやむを得ないときは確かめた古い-oid-を条件にプッシュする): [戻せる手順は止まらずに進め、戻せないか外部に及ぶ手順は、許可と戻し方を用意してから行う](../process/README.md#戻せる手順は止まらずに進め戻せないか外部に及ぶ手順は許可と戻し方を用意してから行う)
- [クライアント側のフックは早く知らせる補助にとどめ、強制はサーバー側の検査かメインブランチへの統合の条件に置く](./git.md#クライアント側のフックは早く知らせる補助にとどめ強制はサーバー側の検査かメインブランチへの統合の条件に置く): [繰り返し破られた制約と破れると守るものが壊れる制約は、判定できる最も内側の機械検査に固定し、迂回できない入口で強制する](../principles/verification/machine-enforced-constraints.md)
- [誤ってコミットした巨大なファイルは、共有の前なら履歴から除き、共有の後は書き換えのコストと比べて決める](./git.md#誤ってコミットした巨大なファイルは共有の前なら履歴から除き共有の後は書き換えのコストと比べて決める): [戻せる手順は止まらずに進め、戻せないか外部に及ぶ手順は、許可と戻し方を用意してから行う](../process/README.md#戻せる手順は止まらずに進め戻せないか外部に及ぶ手順は許可と戻し方を用意してから行う)、[シークレットの漏えいかその疑いは、所有者へ直ちに伝え、所有者が失効を決めたら削除より先に失効させる](../process/incident.md#シークレットの漏えいかその疑いは所有者へ直ちに伝え所有者が失効を決めたら削除より先に失効させる)
- [欠陥が入った時点は `git bisect run` で、再現のコマンドの終了ステータスから絞る](./git.md#欠陥が入った時点は-git-bisect-run-で再現のコマンドの終了ステータスから絞る): [再現の範囲は機械的に絞り、手元で再現しなければ推測で直さずに観測を足す](../process/unknown-cause.md#再現の範囲は機械的に絞り手元で再現しなければ推測で直さずに観測を足す)
- [標準の本文は、解決したコミットから `git show` で読む](./git.md#標準の本文は解決したコミットから-git-show-で読む): [バージョンを固定しない外部の入力を読む検査は、実行の初めに一つのバージョンへ解決してそれだけを読み、解決したバージョンを結果とキャッシュキーに含める](../principles/verification/resolved-check-inputs.md)
- [属性を付けたファイルの変更は、比較元の属性で差分から選び、属性の宣言自体の変更も挙げる](./git.md#属性を付けたファイルの変更は比較元の属性で差分から選び属性の宣言自体の変更も挙げる): [テストの置き場の外にあるテストオラクルは、比較元のバージョンからも読める宣言でバージョン管理の中に置く](../principles/verification/declared-test-oracles.md)、[変えたテストオラクルは、比較元の宣言から挙げて出所を添える](../process/checks.md#変えたテストオラクルは比較元の宣言から挙げて出所を添える)

### GitHub

- [メインブランチへの統合は、必須のステータスチェックを課すルールセットで強制し、迂回できる主体を置かない](./github.md#メインブランチへの統合は必須のステータスチェックを課すルールセットで強制し迂回できる主体を置かない): [繰り返し破られた制約と破れると守るものが壊れる制約は、判定できる最も内側の機械検査に固定し、迂回できない入口で強制する](../principles/verification/machine-enforced-constraints.md)
- [プルリクエストのマージの方式は選んだ統合の方式だけを有効にし、リベースかスカッシュなら Require linear history を課す](./github.md#プルリクエストのマージの方式は選んだ統合の方式だけを有効にしリベースかスカッシュなら-require-linear-history-を課す): [変更は短命のブランチからメインブランチへ頻繁に統合し、メインブランチをリリースできる状態に保つ](../process/README.md#変更は短命のブランチからメインブランチへ頻繁に統合しメインブランチをリリースできる状態に保つ)
- [GitHub Actions は、フォークのプルリクエストのコードを権限のあるトリガーで実行せず、イベントの文字列を環境変数で渡す](./github.md#github-actions-はフォークのプルリクエストのコードを権限のあるトリガーで実行せずイベントの文字列を環境変数で渡す): [ビルド環境は信頼しない入力を、シークレット、公開の権限、書き込みの権限を持つコンテキストで実行しない](../principles/dependencies/untrusted-ci-input.md)、[依存するコンポーネントのバージョンを固定する](../principles/dependencies/pinned-dependencies.md)、[出所と変更を確かめる](../process/dependencies.md#出所と変更を確かめる)

### HTML

- [画面の文書の内容の言語は `lang` で宣言し、テンプレートの既定の値のまま残さない](./html.md#画面の文書の内容の言語は-lang-で宣言しテンプレートの既定の値のまま残さない): [他者が使う画面は、自動検査で見つからない達成基準を含めて、採用した画面の基準の水準を満たす](../concerns/accessibility/screen-accessibility.md)
- [埋め込む文字列は `dir` を付けた要素か `bdi` で包み、方向の情報が無ければ `auto` にする](./html.md#埋め込む文字列は-dir-を付けた要素か-bdi-で包み方向の情報が無ければ-auto-にする): [利用者や外部のシステムから来た文字列を文言に埋め込むときは、周りの文から書字方向を隔離し、方向は付与された情報か最初の強い文字で決める](../concerns/localization/direction-isolation.md)
- [自前のコンポーネントのキーボード操作は WAI-ARIA Authoring Practices のパターンに合わせる](./html.md#自前のコンポーネントのキーボード操作は-wai-aria-authoring-practices-のパターンに合わせる): [すべての操作にキーボードで到達できるようにしてフォーカスを抜けられない場所に閉じ込めず、自前のコンポーネントのキーボード操作は慣習のパターンに合わせ、閉じたときはフォーカスを起点へ戻す](../concerns/accessibility/keyboard-operation.md)
- [他のオリジンから読み込む第三者のスクリプトは、バージョンを固定した URL と integrity 属性で読み込む](./html.md#他のオリジンから読み込む第三者のスクリプトはバージョンを固定した-url-と-integrity-属性で読み込む): [ページで実行するスクリプトの出所を限定し、ブラウザに宣言で強制させる](../concerns/untrusted-input/page-script-sources.md)

### HTTP

- [セッションの Cookie は Secure、HttpOnly、SameSite=Strict、__Host- の接頭辞で発行し、発行するオリジンに HSTS を付ける](./http.md#セッションの-cookie-は-securehttponlysamesitestrict__host--の接頭辞で発行し発行するオリジンに-hsts-を付ける): [ブラウザのセッションはサーバー側に状態を置いて推測できない識別子だけを渡し、状態の変更では偽造された要求を拒む](../concerns/authentication/browser-session.md)
- [Cookie で認証する状態の変更は、セッションに結び付けた CSRF トークンを専用のヘッダーで送らせて照合する](./http.md#cookie-で認証する状態の変更はセッションに結び付けた-csrf-トークンを専用のヘッダーで送らせて照合する): [ブラウザのセッションはサーバー側に状態を置いて推測できない識別子だけを渡し、状態の変更では偽造された要求を拒む](../concerns/authentication/browser-session.md)
- [Webhook の ID と時刻をヘッダーで送るなら、本文と一緒に署名の対象に含める](./http.md#webhook-の-id-と時刻をヘッダーで送るなら本文と一緒に署名の対象に含める): [Webhook は、送信元、改ざん、再送を受信側が確認できる署名を付けて送り、受信時は本文を解釈する前に署名を検証する](../concerns/authentication/authenticated-webhooks.md)
- [資格情報を返す応答は HTTPS で返し、Cache-Control: no-store を付ける](./http.md#資格情報を返す応答は-https-で返しcache-control-no-store-を付ける): [資格情報を発行する応答は、受信者とスコープを検証し、キャッシュさせない](../concerns/secrets/credential-issuance.md)
- [認証の失敗は 401 で返し、読めない対象は 404 で返し、見えるが操作を許されない対象だけを 403 で返す](./http.md#認証の失敗は-401-で返し読めない対象は-404-で返し見えるが操作を許されない対象だけを-403-で返す): [拒否と認証エンドポイントの応答で、他人の対象とアカウントの存在を区別させない](../concerns/authorization/opaque-denial.md)、[外部へ返す失敗は、呼び出し側が次の行動を機械的に選べる分類で返し、入力の誤りは位置を添えてまとめて返す](../concerns/apis/actionable-errors.md)
- [自動の再試行は 408、429、502、503、504 と接続の失敗とタイムアウトに限り、Retry-After より短い間隔で送らない](./http.md#自動の再試行は-408429502503504-と接続の失敗とタイムアウトに限りretry-after-より短い間隔で送らない): [再試行は、一回の実行の中と、実行をまたぐ再実行のそれぞれで一箇所に置き、全体の試行回数を一つの上限で数える](../concerns/resilience/retry-budget.md)、[キーも照会の手段も無い外部への副作用は、結果不明のときに重複と欠落のどちらを許すかを副作用ごとに一か所で決め、再送と配信はその決定に従う](../concerns/idempotency/unverifiable-effect-outcome.md)
- [量の上限で拒む応答は 429 に Retry-After と当たった上限を付け、本文の解析より前に返す](./http.md#量の上限で拒む応答は-429-に-retry-after-と当たった上限を付け本文の解析より前に返す): [共有するエンドポイントの量の上限は呼び出し主体ごとにコストで数え、超えたらどの上限に当たったかと待つ時間を返す](../concerns/resilience/client-quotas.md)、[上限に達したエンドポイントは新しい流入を明示的に拒み、受領済みと誤認させない](../concerns/resilience/admission-control.md)
- [長くかかる操作の受付は 202 と状態のリソースの場所で返し、進行中の状態には Retry-After を付ける](./http.md#長くかかる操作の受付は-202-と状態のリソースの場所で返し進行中の状態には-retry-after-を付ける): [呼び出しの期限より長くかかる操作は、受付と状態を読めるリソースを返し、完了まで応答を待たせない](../concerns/messaging/long-running-operations.md)
- [外へ送る Webhook は受け手の 2xx の応答だけを配信済みとし、配信できなかった通知を配信管理へ渡す](./http.md#外へ送る-webhook-は受け手の-2xx-の応答だけを配信済みとし配信できなかった通知を配信管理へ渡す): [外へ送る Webhook は少なくとも一度の配信と順序を保証しないことを契約に書き、取りこぼしを取り戻す一覧を併せて提供する](../concerns/messaging/outbound-webhook-delivery.md)
- [他者のサイトを自動で取得するときは、robots.txt を RFC 9309 のとおりに読み、User-Agent に名前と連絡先を入れる](./http.md#他者のサイトを自動で取得するときはrobotstxt-を-rfc-9309-のとおりに読みuser-agent-に名前と連絡先を入れる): [他者のシステムを自動で利用するときは、相手が示す可否と速度の意思に従い、身元を名乗り、拒否を回避しない](../concerns/apis/polite-automated-access.md)
- [取得先の 429 と 503 では速度を下げて Retry-After に従い、繰り返し取得するリソースは条件付きの要求で取る](./http.md#取得先の-429-と-503-では速度を下げて-retry-after-に従い繰り返し取得するリソースは条件付きの要求で取る): [他者のシステムを自動で利用するときは、相手が示す可否と速度の意思に従い、身元を名乗り、拒否を回避しない](../concerns/apis/polite-automated-access.md)
- [依存する外部の API の応答の Deprecation と Sunset のヘッダーを記録し、届いたら知らせる](./http.md#依存する外部の-api-の応答の-deprecation-と-sunset-のヘッダーを記録し届いたら知らせる): [契約の互換性を壊す変更は、配布する前に機械の照合で見つける](../concerns/contracts/check-contract-changes.md)
- [他のオリジンへの読み取りの許可は、列挙したオリジンと照合した値だけを Access-Control-Allow-Origin で返す](./http.md#他のオリジンへの読み取りの許可は列挙したオリジンと照合した値だけを-access-control-allow-origin-で返す): [他のオリジンに応答の読み取りを許可するのは、列挙したオリジンだけにする](../concerns/untrusted-input/cross-origin-sharing.md)
- [スクリプトの出所は Content-Security-Policy で宣言し、生の HTML の差し込みは Trusted Types で強制する](./http.md#スクリプトの出所は-content-security-policy-で宣言し生の-html-の差し込みは-trusted-types-で強制する): [ページで実行するスクリプトの出所を限定し、ブラウザに宣言で強制させる](../concerns/untrusted-input/page-script-sources.md)
- [受け取ったファイルは、受け付けた種類の Content-Type と nosniff で配信し、同じオリジンではダウンロードにする](./http.md#受け取ったファイルは受け付けた種類の-content-type-と-nosniff-で配信し同じオリジンではダウンロードにする): [外から受け取るファイルは、中身で種類を判定し、システムが決めた名前で保存し、システムの UI と別のオリジンから配信する](../concerns/untrusted-input/untrusted-file-intake.md)
- [操作のすべての結果を、ステータスコード、メディアタイプ、判別子で一意に識別できる応答へマッピングする](./http.md#操作のすべての結果をステータスコードメディアタイプ判別子で一意に識別できる応答へマッピングする): [契約と保存の表現は、値の範囲、精度、不在、バリアントを業務の値のまま保ち、黙って狭めない](../principles/types/unambiguous-values.md)
- [操作はリソースのパスと標準のメソッドで表し、メソッドの安全と冪等の意味を副作用と一致させる](./http.md#操作はリソースのパスと標準のメソッドで表しメソッドの安全と冪等の意味を副作用と一致させる): [API で操作に宣言する安全性と冪等性の意味を、操作の副作用と一致させる](../concerns/apis/declared-operation-semantics.md)、[値を返す問い合わせの名前の関数に状態を変えさせず、状態を変える関数は命令の名前にする](../principles/naming/names-reveal-effects.md)
- [操作の入力は本文に置き、GET の結果を変える読み取りの条件はクエリに置く](./http.md#操作の入力は本文に置きget-の結果を変える読み取りの条件はクエリに置く): [信頼境界を越える入力は、一箇所で検証済みの型へ変換してから使う](../principles/types/parse-at-boundary.md)、[シークレットの値を、それを使うコンポーネントの外へ出さない](../concerns/secrets/sealed-secret-type.md)、[個人情報は目的に要る項目だけを持ち、観測には識別子で載せる](../concerns/privacy/minimize-personal-data.md)
- [構造化データは JSON、ファイル本体はそのファイル形式のメディアタイプで表す](./http.md#構造化データは-jsonファイル本体はそのファイル形式のメディアタイプで表す): [業務の意味のモデルと、格納や転送の表現を分ける](../principles/types/logical-physical-separation.md)、[要求を満たす形のうち、変更理由と処理の流れを追える最も単純な形を既定にする](../principles/scope/simplicity-by-default.md)
- [エラーは problem+json で返し、内部の詳細を含めない](./http.md#エラーは-problemjson-で返し内部の詳細を含めない): [信頼境界の外へ返すエラーは内部の詳細を含めず、詳細はサーバー側の記録に残す](../concerns/apis/public-error-shape.md)、[外部へ返す失敗は、呼び出し側が次の行動を機械的に選べる分類で返し、入力の誤りは位置を添えてまとめて返す](../concerns/apis/actionable-errors.md)
- [ヘッダーは標準のものを先に使い、独自のヘッダーは接頭辞なしの構造化した値にする](./http.md#ヘッダーは標準のものを先に使い独自のヘッダーは接頭辞なしの構造化した値にする): [置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)、[要求を満たす形のうち、変更理由と処理の流れを追える最も単純な形を既定にする](../principles/scope/simplicity-by-default.md)
- [同時の更新の衝突は、ETag と条件付きの要求で見分ける](./http.md#同時の更新の衝突はetag-と条件付きの要求で見分ける): [同時に書かれうる集約は、一つの競合制御をすべての書き込み経路に適用し、同時の更新を失わせずに競合として返す](../concerns/consistency/concurrent-write-conflicts.md)
- [破壊的なバージョンはパスの先頭のメジャーバージョンで分け、止める経路は廃止のヘッダーで知らせる](./http.md#破壊的なバージョンはパスの先頭のメジャーバージョンで分け止める経路は廃止のヘッダーで知らせる): [互換の仕組みは特定できる実在の利用者のためにだけ作り、その利用者がいなくなることを撤去の条件にする](../concerns/contracts/compatibility-only-for-real-consumers.md)、[公開した契約、バージョン、機能を止めるときは、止める日と移行先を、利用者が読む案内と機械が読むマーカーの両方に載せ、移行の手順を止める側が用意する](../concerns/contracts/announced-retirement.md)、[外部の利用者がいる契約は、利用を測り、移行先を公開し、人と機械の両方へ告げてから止める](../process/data-and-contracts.md#外部の利用者がいる契約は利用を測り移行先を公開し人と機械の両方へ告げてから止める)
- [応答のキャッシュの扱いは HTTP のキャッシュ指示で示し、利用者ごとの応答を共有キャッシュに保存させない](./http.md#応答のキャッシュの扱いは-http-のキャッシュ指示で示し利用者ごとの応答を共有キャッシュに保存させない): [取得キャッシュは、依存する正本、許す古さ、無効化の対象を定めた結果だけに置き、古さをその範囲に収める](../concerns/caching/bounded-staleness.md)
- [通信はリクエストとレスポンスの往復で行い、サーバーからの配信が必要なときだけ SSE か WebSocket を使う](./http.md#通信はリクエストとレスポンスの往復で行いサーバーからの配信が必要なときだけ-sse-か-websocket-を使う): [要求を満たす形のうち、変更理由と処理の流れを追える最も単純な形を既定にする](../principles/scope/simplicity-by-default.md)

### IEEE 754

- [金額と比率は binary64 の数値型で持たず、十進の型か最小の単位の整数で計算する](./ieee-754.md#金額と比率は-binary64-の数値型で持たず十進の型か最小の単位の整数で計算する): [契約と保存の表現は、値の範囲、精度、不在、バリアントを業務の値のまま保ち、黙って狭めない](../principles/types/unambiguous-values.md)、[金額の丸めは、法令か契約が定める位置と方式で一度だけ行い、その規則を一箇所に置く](../concerns/ledgers/rounding-points.md)

### JSON

- [モデルの出力は JSON Schema で形を指定して受け取り、受け取った側で同じスキーマから導いた型へパースする](./json.md#モデルの出力は-json-schema-で形を指定して受け取り受け取った側で同じスキーマから導いた型へパースする): [モデルの出力は構造化して受け取って境界で検証し、業務の用語に変換してから業務の判断に使う](../concerns/ai/structured-model-output.md)
- [別々にデプロイする相手から受ける JSON の本文は additionalProperties を false にせず、未知のメンバーの名前を記録する](./json.md#別々にデプロイする相手から受ける-json-の本文は-additionalproperties-を-false-にせず未知のメンバーの名前を記録する): [別々にデプロイする相手から受けた本文の未知の項目は、拒まずに無視し、無視したことを記録する](../concerns/contracts/unknown-fields-ignored-and-recorded.md)
- [JSON の受理は、重複した項目名、先頭の BOM、孤立したサロゲートのエスケープを拒否する](./json.md#json-の受理は重複した項目名先頭の-bom孤立したサロゲートのエスケープを拒否する): [信頼境界を越える入力は、一箇所で検証済みの型へ変換してから使う](../principles/types/parse-at-boundary.md)

### 言語の選択

- [実装単位の役割と接続の要件で言語を選ぶ](./languages.md#実装単位の役割と接続の要件で言語を選ぶ): [要求を満たす形のうち、変更理由と処理の流れを追える最も単純な形を既定にする](../principles/scope/simplicity-by-default.md)、[置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)
- [モデルの学習に Python が要っても、交換形式のランタイムで推論が足りるなら、推論は製品の言語で行う](./languages.md#モデルの学習に-python-が要っても交換形式のランタイムで推論が足りるなら推論は製品の言語で行う): [要求を満たす形のうち、変更理由と処理の流れを追える最も単純な形を既定にする](../principles/scope/simplicity-by-default.md)、[学習の工程と別のコードで推論するなら、モデルと前処理と後処理を一つのバージョン付きの成果物で受け渡し、同じ入力で両側の出力を比べる](../concerns/ai/training-serving-parity.md)
- [言語の違う単位は別のプロセスと protocol でつなぎ、同じプロセスのネイティブの ABI は別のプロセスを置けない host か計測の根拠があるときに限る](./languages.md#言語の違う単位は別のプロセスと-protocol-でつなぎ同じプロセスのネイティブの-abi-は別のプロセスを置けない-host-か計測の根拠があるときに限る): [言語のメモリ安全性の外に出る操作は最小の範囲に限定し、安全な公開 API の裏に隠す](../principles/modularity/memory-safety-boundary.md)、[単純な形を崩す最適化は、計測が根拠を示した箇所にだけ入れる](../principles/scope/optimize-after-measurement.md)

### Lean

- [決定表、状態遷移図、シナリオは、定理が扱う遷移の関数を実行して出し、未決の組合せを拒否と分けて出す](./lean.md#決定表状態遷移図シナリオは定理が扱う遷移の関数を実行して出し未決の組合せを拒否と分けて出す): [規則の組合せか操作の順序で結果が変わる仕様は、形式モデルを正本にし、そこから導いた図、表、シナリオを人が判定して未決の点を無くしてから、型とテストを導く](../principles/requirements/formal-model-as-specification.md)
- [定理の合格は `#print axioms` の一覧で判定し、前提を満たす具体例も名前のある定理にして同じ判定に掛ける](./lean.md#定理の合格は-print-axioms-の一覧で判定し前提を満たす具体例も名前のある定理にして同じ判定に掛ける): [形式モデルは、破れる条件を言える要求から最小の抽象で書き、安全性と活性を分け、合格には場面への到達、置いた仮定、状態の減らし方を添える](../principles/requirements/formal-model-scope.md)
- [証明したモデルは実行ファイルにし、実装へ流したのと同じ操作列の観測を比べるテストオラクルに使う](./lean.md#証明したモデルは実行ファイルにし実装へ流したのと同じ操作列の観測を比べるテストオラクルに使う): [状態を持つ対象は、実装と独立した参照モデルに対する操作列で、契約が保証する観測点ごとに比べて確かめる](../principles/verification/model-based-state-testing.md)、[規則の組合せか操作の順序で結果が変わる仕様は、形式モデルを正本にし、そこから導いた図、表、シナリオを人が判定して未決の点を無くしてから、型とテストを導く](../principles/requirements/formal-model-as-specification.md)

### Markdown

- [段落の中の行は軟らかい改行でつなぎ、硬い改行を使わない](./markdown.md#段落の中の行は軟らかい改行でつなぎ硬い改行を使わない): [日本語のラベルは体言止めで句読点を付けず、文書の文は句点で終わる一文一行で書く](../principles/documentation/sentence-endings.md)

### ネイティブの実行ファイル

- [配布する実行ファイルは配布先の共有ライブラリのバージョンに依存しない形で作り、リンクした依存の修正は再ビルドしたバージョンで届ける](./native-executable.md#配布する実行ファイルは配布先の共有ライブラリのバージョンに依存しない形で作りリンクした依存の修正は再ビルドしたバージョンで届ける): [配布した成果物には、修正を受け取る側へ届ける経路を用意する](../concerns/distribution/fix-delivery-for-distributed.md)、[既知の脆弱性は影響と到達可能性で扱いを決める](../principles/dependencies/known-vulnerabilities.md)

### NixOS

- [deploy の実行基盤への委譲は、systemd のユニットの設定で宣言する](./nixos.md#deploy-の実行基盤への委譲はsystemd-のユニットの設定で宣言する): [目的を満たす手段は、作らない、既にあるものを使う、依存を足す、新しく実装する、の順で、要件を満たす最初のステップから選ぶ](../principles/scope/reuse-before-new.md)、[停止のシグナルで受付をやめ、ジョブをコミット済みか再実行できる状態にして終える](../concerns/lifecycle/graceful-shutdown.md)
- [一台のマシンに載せる複数のデプロイは、デプロイごとの NixOS コンテナで分ける](./nixos.md#一台のマシンに載せる複数のデプロイはデプロイごとの-nixos-コンテナで分ける): [実行主体には用途に必要な権限だけを与える](../concerns/authorization/least-privilege.md)、[信頼境界の外へ公開するエントリポイントは必要なものだけにする](../concerns/threats/minimal-attack-surface.md)
- [共有するマシンのデプロイの一覧は各デプロイの宣言から作り、反映は自分のデプロイのエンドポイントで確かめる](./nixos.md#共有するマシンのデプロイの一覧は各デプロイの宣言から作り反映は自分のデプロイのエンドポイントで確かめる): [一つの事実の正本を一箇所に置き、他の場所からは識別子で指す](../principles/data/one-source-per-fact.md)、[liveness は自身の状態だけで判定し、外部依存は readiness で示す](../concerns/lifecycle/liveness-vs-readiness.md)
- [定時起動は systemd のタイマーで宣言し、一度だけの実行は予定時刻から導いたキーで守る](./nixos.md#定時起動は-systemd-のタイマーで宣言し一度だけの実行は予定時刻から導いたキーで守る): [同じ意図の再実行では、意図を識別するキーで重複を見分け、副作用が一度だけ起きるようにする](../concerns/idempotency/idempotent-operations.md)、[目的を満たす手段は、作らない、既にあるものを使う、依存を足す、新しく実装する、の順で、要件を満たす最初のステップから選ぶ](../principles/scope/reuse-before-new.md)

### Nx

- [受入のコマンドは `nx affected` にし、タスクが読む入力を `inputs` に宣言して、選択とキャッシュキーの両方に使う](./nx.md#受入のコマンドは-nx-affected-にしタスクが読む入力を-inputs-に宣言して選択とキャッシュキーの両方に使う): [検証の重さは、守る性質の影響、変更の取り返し、システムの利用者と寿命に合わせ、変更ごとに待つ検証はその変更が触れる性質に限る](../principles/verification/proportional-verification.md)
- [ビルドの単位ごとに Nx のプロジェクトを置き、テストの `inputs` に、そのテストに届かない単位のファイルを入れない](./nx.md#ビルドの単位ごとに-nx-のプロジェクトを置きテストの-inputs-にそのテストに届かない単位のファイルを入れない): [検証の重さは、守る性質の影響、変更の取り返し、システムの利用者と寿命に合わせ、変更ごとに待つ検証はその変更が触れる性質に限る](../principles/verification/proportional-verification.md)
- [.NET の依存と入力は `@nx/dotnet` の評価から取り、選ばれたプロジェクトは一つのビルドにまとめて実行する](./nx.md#net-の依存と入力は-nxdotnet-の評価から取り選ばれたプロジェクトは一つのビルドにまとめて実行する): [検証の重さは、守る性質の影響、変更の取り返し、システムの利用者と寿命に合わせ、変更ごとに待つ検証はその変更が触れる性質に限る](../principles/verification/proportional-verification.md)
- [`inputs` の宣言は、その入力を変えた差分で選ばれることで確かめ、Nx 23 のタスクの単位の `--explain` の結果を根拠にしない](./nx.md#inputs-の宣言はその入力を変えた差分で選ばれることで確かめnx-23-のタスクの単位の---explain-の結果を根拠にしない): [検証の合格は、その検証が置いた範囲と仮定を添えて報告し、範囲を越えた主張にしない](../process/README.md#検証の合格はその検証が置いた範囲と仮定を添えて報告し範囲を越えた主張にしない)
- [リモートキャッシュは、既存のキーに 409 を返すサーバーで、書き込みの資格情報を保護されたブランチの CI だけに渡す](./nx.md#リモートキャッシュは既存のキーに-409-を返すサーバーで書き込みの資格情報を保護されたブランチの-ci-だけに渡す): [共有のビルドキャッシュには信頼したビルド環境だけが書き込み、既存のキーを上書きさせない](../principles/dependencies/build-cache-integrity.md)

### OAuth

- [トークンは認可コードグラントと PKCE（S256）で得て、リダイレクト URI の完全一致と state を照合し、インプリシットグラントとパスワードグラントを使わない](./oauth.md#トークンは認可コードグラントと-pkces256で得てリダイレクト-uri-の完全一致と-state-を照合しインプリシットグラントとパスワードグラントを使わない): [ID プロバイダーから戻るログインの応答は、自分が始めた要求への、自分宛ての応答だと確かめてから受け、使うトークンだけを保持する](../concerns/authentication/idp-login-response.md)
- [ネイティブアプリ、拡張、CLI のクライアントはパブリッククライアントとして登録し、クライアントシークレットを持たない](./oauth.md#ネイティブアプリ拡張cli-のクライアントはパブリッククライアントとして登録しクライアントシークレットを持たない): [ID プロバイダーから戻るログインの応答は、自分が始めた要求への、自分宛ての応答だと確かめてから受け、使うトークンだけを保持する](../concerns/authentication/idp-login-response.md)
- [トークンの応答は、クライアントの認証、認可コードの発行先、redirect_uri、スコープを確かめてから返す](./oauth.md#トークンの応答はクライアントの認証認可コードの発行先redirect_uriスコープを確かめてから返す): [資格情報を発行する応答は、受信者とスコープを検証し、キャッシュさせない](../concerns/secrets/credential-issuance.md)
- [利用者に代わる呼び出しのトークンは、トークン交換で act クレームに行為者を載せて発行する](./oauth.md#利用者に代わる呼び出しのトークンはトークン交換で-act-クレームに行為者を載せて発行する): [他の主体に代わる操作は、行為者と本人を両方持つ代理として表し、許す操作を絞る](../concerns/authorization/delegated-operations.md)

### OIDC

- [ID Token は署名、iss、aud、exp、nonce、at_hash を検証してから利用者を特定し、ログアウトの id_token_hint のためにだけ保持する](./oidc.md#id-token-は署名issaudexpnonceat_hash-を検証してから利用者を特定しログアウトの-id_token_hint-のためにだけ保持する): [ID プロバイダーから戻るログインの応答は、自分が始めた要求への、自分宛ての応答だと確かめてから受け、使うトークンだけを保持する](../concerns/authentication/idp-login-response.md)
- [利用者は iss と sub の組で特定し、email で特定しない](./oidc.md#利用者は-iss-と-sub-の組で特定しemail-で特定しない): [利用者の認証は ID プロバイダーに任せ、自前で持つなら資格情報のライフサイクル全体を引き受ける](../concerns/authentication/delegate-authentication.md)
- [バックチャネルログアウトのトークンは events、署名、iss、aud、iat、exp と nonce の不在を検証し、iss と sid（無ければ sub）でセッションを失効させる](./oidc.md#バックチャネルログアウトのトークンは-events署名issaudiatexp-と-nonce-の不在を検証しiss-と-sid無ければ-subでセッションを失効させる): [ID プロバイダーでのログアウトの後にセッションが使える期間を限る](../concerns/authentication/idp-logout-bounds-session.md)
- [多要素は ID プロバイダーの方針で強制し、受け取った ID Token の amr か acr で方式を確かめる](./oidc.md#多要素は-id-プロバイダーの方針で強制し受け取った-id-token-の-amr-か-acr-で方式を確かめる): [多要素の認証を提供し、権限の大きい利用者にはフィッシングに耐える要素を求める](../concerns/authentication/multi-factor.md)
- [影響の大きい操作の前は auth_time を見て、古ければ prompt=login で認証し直させ、戻った auth_time を確かめる](./oidc.md#影響の大きい操作の前は-auth_time-を見て古ければ-promptlogin-で認証し直させ戻った-auth_time-を確かめる): [悪用されると影響の大きい操作の直前に、本人であることを確かめ直す](../concerns/authentication/reconfirm-high-impact-operations.md)
- [CI とデプロイの経路は、CI が発行する OIDC のトークンを相手の短命の資格情報と交換する](./oidc.md#ci-とデプロイの経路はci-が発行する-oidc-のトークンを相手の短命の資格情報と交換する): [マシンと運用者の資格情報は、長寿命の静的な値ではなく、必要なときに取得する短命の資格情報にする](../concerns/secrets/short-lived-credentials.md)

### OpenFGA

- [一覧は許された識別子を問い合わせの条件へ渡すか、関係を問い合わせ側にコピーして絞る](./openfga.md#一覧は許された識別子を問い合わせの条件へ渡すか関係を問い合わせ側にコピーして絞る): [一覧と検索は、許された行だけを問い合わせの条件で絞る](../concerns/authorization/filter-collections.md)
- [即時に適用する取り消しは、関係の削除をエンジンへ書き終えてから完了を返し、保護する操作を HIGHER_CONSISTENCY で確かめる](./openfga.md#即時に適用する取り消しは関係の削除をエンジンへ書き終えてから完了を返し保護する操作を-higher_consistency-で確かめる): [認可は保護対象に触れる前に、操作と個々の対象の両方で評価する](../concerns/authorization/evaluate-at-entry.md)、[判定できない要求と、保護の定めのないエンドポイントは拒否する](../concerns/authorization/default-deny.md)

### OpenTelemetry

- [観測データは OpenTelemetry の SDK で、セマンティック規約の属性とトレースのコンテキストを付けて出す](./opentelemetry.md#観測データは-opentelemetry-の-sdk-でセマンティック規約の属性とトレースのコンテキストを付けて出す): [観測は名前と型の揃ったフィールドを持つイベントとして出し、事後に絞り込めるコンテキストと相関 ID を載せる](../concerns/observability/structured-events.md)
- [目標の指標はサンプリングしないメトリクスから数え、トレースのサンプルから数えるなら確率を `tracestate` で各ステージに運ぶ](./opentelemetry.md#目標の指標はサンプリングしないメトリクスから数えトレースのサンプルから数えるなら確率を-tracestate-で各ステージに運ぶ): [観測は名前と型の揃ったフィールドを持つイベントとして出し、事後に絞り込めるコンテキストと相関 ID を載せる](../concerns/observability/structured-events.md)

### OSV-Scanner

- [検出で止め、許容は ID ごとに理由と期限を付けて記録する](./osv-scanner.md#検出で止め許容は-id-ごとに理由と期限を付けて記録する): [既知の脆弱性は影響と到達可能性で扱いを決める](../principles/dependencies/known-vulnerabilities.md)
- [検査は依存を変えたとき、リリースの前、定期の三つの時点で実行する](./osv-scanner.md#検査は依存を変えたときリリースの前定期の三つの時点で実行する): [既知の脆弱性は影響と到達可能性で扱いを決める](../principles/dependencies/known-vulnerabilities.md)、[検証の重さは、守る性質の影響、変更の取り返し、システムの利用者と寿命に合わせ、変更ごとに待つ検証はその変更が触れる性質に限る](../principles/verification/proportional-verification.md)

### PDF

- [配る PDF はタグ付き PDF として構造を保つ設定で書き出し、文字を画像にしない](./pdf.md#配る-pdf-はタグ付き-pdf-として構造を保つ設定で書き出し文字を画像にしない): [利用者に配る文書は、システムに画面があるかどうかにかかわらず、構造と代替テキストと読み順を付けて支援技術で読めるようにする](../concerns/accessibility/accessible-documents.md)

### PostgreSQL

- [事実のテーブルには、業務のロールへ追記の権限だけを与える](./postgresql.md#事実のテーブルには業務のロールへ追記の権限だけを与える): [保持期間中の事実の行に対する更新と削除は、業務の書き込みの経路から、権限か経路の検査で拒否する](../concerns/retention/append-only-facts.md)
- [保持期限の削除は、消せる行だけを示すビューと、そのビューへの削除だけを許すロールで行う](./postgresql.md#保持期限の削除は消せる行だけを示すビューとそのビューへの削除だけを許すロールで行う): [保持期限を過ぎた事実は閉じた期間の単位で消し、開いた期間は残す](../concerns/retention/retention-deletion.md)
- [記録の時刻は clock_timestamp() を列の既定値にし、時刻から決まる値は生成列に持つ](./postgresql.md#記録の時刻は-clock_timestamp-を列の既定値にし時刻から決まる値は生成列に持つ): [記録の時刻は一つの時計で、書き込みの経路が値を渡せない形で、行を書く時点の時刻にする](../concerns/time/record-time-source.md)
- [起きた瞬間は `timestamptz` に、将来の現地の予定は `timestamp` とタイムゾーン名の `text` の列の組に持つ](./postgresql.md#起きた瞬間は-timestamptz-に将来の現地の予定は-timestamp-とタイムゾーン名の-text-の列の組に持つ): [起きた瞬間は瞬間の型で持ち、入力のオフセットや現地の表示が要るなら別の値として持つ](../concerns/time/past-instants.md)、[将来の現地の時刻で決めた予定は、現地の日時と地域の名を正本にし、瞬間はその時点の規則から導く](../concerns/time/future-local-times.md)
- [時刻の規則のコピーは OS の tz データベースに揃えるか、PostgreSQL の更新を規則の更新として追う](./postgresql.md#時刻の規則のコピーは-os-の-tz-データベースに揃えるかpostgresql-の更新を規則の更新として追う): [時刻の規則のデータは依存として追い、システムの中のコピーのバージョンを揃える](../concerns/time/tz-rules-updates.md)
- [期間の閉じた時刻はビューに置き、到来の判定は statement_timestamp() で行う](./postgresql.md#期間の閉じた時刻はビューに置き到来の判定は-statement_timestamp-で行う): [期間の閉じ方は一箇所に定義し、すべての読み書きがその定義から今の状態を導く](../principles/data/period-state-views.md)
- [集約のロックはトランザクション単位の勧告的ロックで値の昇順に取り、ロック取得後の検証は READ COMMITTED で読む](./postgresql.md#集約のロックはトランザクション単位の勧告的ロックで値の昇順に取りロック取得後の検証は-read-committed-で読む): [同時に書かれうる集約は、一つの競合制御をすべての書き込み経路に適用し、同時の更新を失わせずに競合として返す](../concerns/consistency/concurrent-write-conflicts.md)
- [競合は条件付き UPDATE の影響行数と、名前を付けた制約の違反だけで判別する](./postgresql.md#競合は条件付き-update-の影響行数と名前を付けた制約の違反だけで判別する): [同時に書かれうる集約は、一つの競合制御をすべての書き込み経路に適用し、同時の更新を失わせずに競合として返す](../concerns/consistency/concurrent-write-conflicts.md)
- [SQLSTATE 40001 と 40P01 はトランザクションの全体を最初から再実行する](./postgresql.md#sqlstate-40001-と-40p01-はトランザクションの全体を最初から再実行する): [同時に書かれうる集約は、一つの競合制御をすべての書き込み経路に適用し、同時の更新を失わせずに競合として返す](../concerns/consistency/concurrent-write-conflicts.md)
- [重複の判定は一意制約への INSERT ... ON CONFLICT DO NOTHING で行う](./postgresql.md#重複の判定は一意制約への-insert--on-conflict-do-nothing-で行う): [同じ意図の再実行では、意図を識別するキーで重複を見分け、副作用が一度だけ起きるようにする](../concerns/idempotency/idempotent-operations.md)
- [冪等キーの範囲の列はすべて NOT NULL にし、範囲とキーの組を一意制約にする](./postgresql.md#冪等キーの範囲の列はすべて-not-null-にし範囲とキーの組を一意制約にする): [呼び出し側が指定する冪等キーは、操作と要求者の範囲で一意にし、内容の違う再利用を競合で拒否する](../concerns/idempotency/idempotency-key-scope.md)
- [代理キーは識別列で採番し、UUIDv7 のキーは `uuidv7()` を、乱数の公開識別子は `gen_random_uuid()` を既定値にする](./postgresql.md#代理キーは識別列で採番しuuidv7-のキーは-uuidv7-を乱数の公開識別子は-gen_random_uuid-を既定値にする): [代理キーは保存先の連番を既定にし、外に見せるキーと保存先の外で採番するキーは時刻順の識別子に、作成の時刻か順を隠す対象は時刻を含まない公開識別子を別に持たせる](../concerns/persistence/identity-keys.md)
- [稼働中のテーブルを変更する文には `lock_timeout` を付け、制約は NOT VALID で追加してから VALIDATE し、インデックスは CONCURRENTLY で作成して、失敗後は INVALID のインデックスを削除してから作り直す](./postgresql.md#稼働中のテーブルを変更する文には-lock_timeout-を付け制約は-not-valid-で追加してから-validate-しインデックスは-concurrently-で作成して失敗後は-invalid-のインデックスを削除してから作り直す): [古い構造を使う経路が動いている間は互換のない変更を一度で適用せず、止めて切り替えるか互換を保つステップに分ける](../concerns/migration/schema-change-cutover.md)
- [テナントの行を持つテーブルは、一意制約と外部キーにテナントの列を含める](./postgresql.md#テナントの行を持つテーブルは一意制約と外部キーにテナントの列を含める): [テナントは検証した資格情報から決め、全ての読み書きと非同期のジョブに含める](../concerns/tenancy/tenant-isolation.md)、[テナントの行を持つテーブルは、テナントを含む参照の制約で、他のテナントの行への参照を拒む](../concerns/tenancy/tenant-scoped-rows.md)
- [パーティション化したテーブルで一意性を守る値は、パーティションキーの列をすべて含める](./postgresql.md#パーティション化したテーブルで一意性を守る値はパーティションキーの列をすべて含める): [データの分割は計測が一つの置き場の限界を示した箇所に限って入れ、分割キーは主なクエリと一つのコミットが一つのパーティションに閉じる値から選ぶ](../concerns/persistence/partition-key-choice.md)
- [ロジカルデコーディングによる取り込みは、スロットの作成時にエクスポートしたスナップショットで既存の行を読み、適用した位置をレプリカへの適用と同じトランザクションで記録する](./postgresql.md#ロジカルデコーディングによる取り込みはスロットの作成時にエクスポートしたスナップショットで既存の行を読み適用した位置をレプリカへの適用と同じトランザクションで記録する): [他のシステムからの取り込みは、削除と遅れた更新を拾える方式で行い、更新の時刻の列だけの増分にしない](../concerns/pipelines/change-capturing-ingestion.md)

### 関係データベース

- [属性はライフサイクルごとのテーブルに値がある行だけを置き、属性の列に NULL を許さない](./relational-database.md#属性はライフサイクルごとのテーブルに値がある行だけを置き属性の列に-null-を許さない): [可変属性は変更、保持、消去の単位ごとの組に分けて値がある対象の分だけ記録し、業務事実の行には正本を指す識別子だけを持たせる](../principles/data/normalization.md)、[記録の組の間の関係の意図は制約で表し、制約で表せない不変条件だけを書き込みの経路で守る](../concerns/persistence/relational-constraints.md)
- [外部結合と集計が返す NULL と、NULL を含む比較の三値論理を、問い合わせごとに明示して扱う](./relational-database.md#外部結合と集計が返す-null-とnull-を含む比較の三値論理を問い合わせごとに明示して扱う): [契約と保存の表現は、値の範囲、精度、不在、バリアントを業務の値のまま保ち、黙って狭めない](../principles/types/unambiguous-values.md)、[記録の組の間の関係の意図は制約で表し、制約で表せない不変条件だけを書き込みの経路で守る](../concerns/persistence/relational-constraints.md)
- [参照は外部キーで、一つの参照先だけを指す列に置き、ポリモーフィック関連は共通の上位のテーブルで置き換える](./relational-database.md#参照は外部キーで一つの参照先だけを指す列に置きポリモーフィック関連は共通の上位のテーブルで置き換える): [記録の組の間の関係の意図は制約で表し、制約で表せない不変条件だけを書き込みの経路で守る](../concerns/persistence/relational-constraints.md)
- [木と階層は親を指す外部キーで持ち、閉包テーブルは計測の後に導出として足す](./relational-database.md#木と階層は親を指す外部キーで持ち閉包テーブルは計測の後に導出として足す): [記録の組の間の関係の意図は制約で表し、制約で表せない不変条件だけを書き込みの経路で守る](../concerns/persistence/relational-constraints.md)、[参照と判定のインデックスは設計の時点で置き、論理設計を崩す物理の最適化は計測した箇所にだけ入れる](../concerns/persistence/measured-physical-optimization.md)
- [ストアドプロシージャとトリガーを登録せず、制約、既定値、生成列、ビューの宣言だけを置く](./relational-database.md#ストアドプロシージャとトリガーを登録せず制約既定値生成列ビューの宣言だけを置く): [書き込みの振る舞いはアプリケーションに置き、データストアには宣言だけを置く](../concerns/persistence/no-datastore-procedures.md)
- [独立した属性をまとめる JSON の列は、計測の後にスキーマとバージョンを持たせて置く](./relational-database.md#独立した属性をまとめる-json-の列は計測の後にスキーマとバージョンを持たせて置く): [参照と判定のインデックスは設計の時点で置き、論理設計を崩す物理の最適化は計測した箇所にだけ入れる](../concerns/persistence/measured-physical-optimization.md)、[可変属性は変更、保持、消去の単位ごとの組に分けて値がある対象の分だけ記録し、業務事実の行には正本を指す識別子だけを持たせる](../principles/data/normalization.md)

### Rust

- [依存情報の埋め込みはビルドの設定でなく最終的なバイナリで確かめ、含まないバイナリをリリースの前に拒む](./rust/cargo-auditable.md#依存情報の埋め込みはビルドの設定でなく最終的なバイナリで確かめ含まないバイナリをリリースの前に拒む): [配布するバイナリとイメージには、部品表と来歴を添える](../concerns/distribution/distributed-artifact-provenance.md)、[既知の脆弱性は影響と到達可能性で扱いを決める](../principles/dependencies/known-vulnerabilities.md)
- [副作用は Future、Result、型引数のトレイト境界で表し、自前の Effect 型を重ねない](./rust/connection.md#副作用は-futureresult型引数のトレイト境界で表し自前の-effect-型を重ねない): [effect system を採るなら、副作用は遅延した記述にしてエントリポイントでだけ実行する](../principles/effects/effect-system.md)
- [想定内の失敗は操作ごとの `enum` で返し、キャンセルは外側の `Result` の `Canceled` で返し、欠陥はパニックにする](./rust/connection.md#想定内の失敗は操作ごとの-enum-で返しキャンセルは外側の-result-の-canceled-で返し欠陥はパニックにする): [想定内の失敗は引数の型で消すか、その操作で起きうるものだけを戻り値の型に表す](../principles/failures/typed-expected-failures.md)、[失敗の種類で後の処理を決める操作では、欠陥とキャンセルを失敗の型に混ぜず、別の結果として返す](../principles/failures/failure-defect-cancellation.md)
- [型で表せない前提は `assert!` と `unreachable!` で確かめ、`debug_assert!` はコストを計測したものに限る](./rust/connection.md#型で表せない前提は-assert-と-unreachable-で確かめdebug_assert-はコストを計測したものに限る): [型で消せない前提と不変条件は、それに依存する地点で実行時に確かめ、違反はリリースビルドでも欠陥として止める](../principles/failures/runtime-invariant-checks.md)
- [core の domain と application が呼ぶ、副作用を直接起こす API を Clippy の `disallowed_methods` で位置ごとに拒む](./rust/connection.md#core-の-domain-と-application-が呼ぶ副作用を直接起こす-api-を-clippy-の-disallowed_methods-で位置ごとに拒む): [処理がコアに属するかは、推移的な呼び出し先が実際に起こす副作用で決める](../principles/effects/transitive-effect-classification.md)、[業務の判断を副作用のないコアに集め、入出力を外側のシェルに置く](../principles/effects/effects-at-boundaries.md)
- [use-case は依存を、型引数のトレイト境界か、port を持つ構造体のコンストラクターで受け取る](./rust/connection.md#use-case-は依存を型引数のトレイト境界かport-を持つ構造体のコンストラクターで受け取る): [effect system を採るなら、副作用は遅延した記述にしてエントリポイントでだけ実行する](../principles/effects/effect-system.md)、[具体の選択はコンポジションルートだけが行い、構成要素は依存を型に現れる形で受け取る](../principles/modularity/composition-root.md)、[外界との接点は、技術でなく目的で名付けた port にする](../principles/modularity/purpose-driven-ports.md)、[依存は変わりにくい方針へ一方向に向け、循環を作らない](../principles/modularity/stable-abstract-dependencies.md)
- [ランタイムの構築とエグゼキューターの起動をコンポジションルートのファイルに限る](./rust/connection.md#ランタイムの構築とエグゼキューターの起動をコンポジションルートのファイルに限る): [具体の選択はコンポジションルートだけが行い、構成要素は依存を型に現れる形で受け取る](../principles/modularity/composition-root.md)
- [SQLx の Transaction はスコープの port の実装に閉じ込め、一つの業務操作を同じ Transaction に書く](./rust/connection.md#sqlx-の-transaction-はスコープの-port-の実装に閉じ込め一つの業務操作を同じ-transaction-に書く): [コミットの範囲と条件は use-case が決め、domain とストアはトランザクションを扱わない](../concerns/consistency/application-owned-transactions.md)、[一つの業務操作の書き込みと、それに伴う記録を一つのコミットにまとめ、コミットの前の状態を成功として返さない](../concerns/consistency/state-event-atomicity.md)、[コミットの後の副作用は、状態と同じコミットでアウトボックスに要求として記録し、別の配信処理から起こす](../concerns/messaging/transactional-outbox.md)
- [SQLx のコミットの失敗と制約違反を、エラーの種類だけでコミットの結果や競合に変換しない](./rust/connection.md#sqlx-のコミットの失敗と制約違反をエラーの種類だけでコミットの結果や競合に変換しない): [コミットの結果は、コミット済み、未コミット、結果不明に分けて返し、分からない結果を成功や未実行に丸めない](../concerns/consistency/commit-outcome.md)、[同時に書かれうる集約は、一つの競合制御をすべての書き込み経路に適用し、同時の更新を失わせずに競合として返す](../concerns/consistency/concurrent-write-conflicts.md)、[途中で中断できない副作用とキャンセルで止まらない処理は、中断せずに完了させて結果を観測する](../concerns/concurrency/non-abandonable-effects.md)
- [重複の判定は、一意制約への INSERT ... ON CONFLICT DO NOTHING の `rows_affected` で行う](./rust/connection.md#重複の判定は一意制約への-insert--on-conflict-do-nothing-の-rows_affected-で行う): [同じ意図の再実行では、意図を識別するキーで重複を見分け、副作用が一度だけ起きるようにする](../concerns/idempotency/idempotent-operations.md)
- [SQL の値を SQLx のバインドのパラメーターで渡す](./rust/connection.md#sql-の値を-sqlx-のバインドのパラメーターで渡す): [外部由来の値は命令と分けてインタープリターへ渡す](../concerns/untrusted-input/structured-interpreter-input.md)
- [同じ DB に適用するマイグレーションの集合ごとに、適用履歴のテーブルを分ける](./rust/connection.md#同じ-db-に適用するマイグレーションの集合ごとに適用履歴のテーブルを分ける): [スキーマの移行は所有者ごとの forward-only の集合にし、各集合を一つのプロセスが直列に適用する](../concerns/migration/migration-applier.md)、[スキーマの移行は適用者が適用し、適用履歴を移すときはバージョンとチェックサムを先に引き継ぐ](../process/data-and-contracts.md#スキーマの移行は適用者が適用し適用履歴を移すときはバージョンとチェックサムを先に引き継ぐ)
- [`unsafe` と FFI は専用モジュールの安全なラッパーに閉じ込め、各 `unsafe` ブロックに `// SAFETY:` で前提を書く](./rust/connection.md#unsafe-と-ffi-は専用モジュールの安全なラッパーに閉じ込め各-unsafe-ブロックに--safety-で前提を書く): [言語のメモリ安全性の外に出る操作は最小の範囲に限定し、安全な公開 API の裏に隠す](../principles/modularity/memory-safety-boundary.md)
- [FFI が渡すリソース（ハンドル、C 文字列、バッファ）は Drop を実装したラッパーで解放する](./rust/connection.md#ffi-が渡すリソースハンドルc-文字列バッファは-drop-を実装したラッパーで解放する): [リソースはすべての終了経路で、それを使う子の待ち合わせ（join）の後に解放する](../concerns/concurrency/resource-release.md)
- [整形は rustfmt の既定に、命名は rustc の命名規約に揃える](./rust/conventions.md#整形は-rustfmt-の既定に命名は-rustc-の命名規約に揃える): [置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)
- [/// の契約は rustdoc の節で書き、Panics と Safety の節の欠落だけを lint で止める](./rust/conventions.md#-の契約は-rustdoc-の節で書きpanics-と-safety-の節の欠落だけを-lint-で止める): [ドキュメントコメントは、公開 API の宣言と、名前と型から契約が読めない非公開の宣言に、契約を書く](../principles/code/declaration-contracts.md)
- [表現の役割の接尾辞は、型名を UpperCamelCase で、変換の関数とモジュールを snake_case で綴る](./rust/conventions.md#表現の役割の接尾辞は型名を-uppercamelcase-で変換の関数とモジュールを-snake_case-で綴る): [同じ概念の別の表現の型は、概念の名前に表現の役割の接尾辞を付けて区別する](../principles/naming/representation-suffixes.md)、[置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)
- [非同期のランタイムは Tokio 一つにする](./rust/coordination.md#非同期のランタイムは-tokio-一つにする): [並行の駆動は言語か採用したランタイムに委ね、スケジューラを自作しない](../concerns/concurrency/delegate-to-language-async.md)
- [`spawn` した子は所有者の JoinSet に入れ、`join_next` ですべて待ち合わせる](./rust/coordination.md#spawn-した子は所有者の-joinset-に入れjoin_next-ですべて待ち合わせる): [開始した処理には所有者を定め、所有者はすべての子を待ち合わせてから終わる](../concerns/concurrency/structured-concurrency.md)、[実行の終了は一つに決め、後から書き換えない](../concerns/concurrency/single-termination.md)
- [キャンセルのトークンと期限は、エントリポイントより内側のすべての非同期の API へ引数で渡す](./rust/coordination.md#キャンセルのトークンと期限はエントリポイントより内側のすべての非同期の-api-へ引数で渡す): [キャンセルと期限は下流へ渡し、受けた処理は外部への新しい副作用を始めない](../concerns/concurrency/cooperative-cancellation.md)
- [コミット、送信、後始末の `Future` は、キャンセルのための `select!` やタイムアウトでドロップせず、完了まで待つ](./rust/coordination.md#コミット送信後始末の-future-はキャンセルのための-select-やタイムアウトでドロップせず完了まで待つ): [途中で中断できない副作用とキャンセルで止まらない処理は、中断せずに完了させて結果を観測する](../concerns/concurrency/non-abandonable-effects.md)
- [期限はエントリポイントで一度作る絶対時刻で渡し、超過はタイムアウトを作った所有者だけが判定する](./rust/coordination.md#期限はエントリポイントで一度作る絶対時刻で渡し超過はタイムアウトを作った所有者だけが判定する): [期限はエントリポイントで一度だけ決めて下流へ渡し、残り時間は単調時計で計る](../concerns/concurrency/deadline-propagation.md)、[実行の終了は一つに決め、後から書き換えない](../concerns/concurrency/single-termination.md)
- [`spawn_blocking` はパーミットを取る共通ラッパーからだけ呼ぶ](./rust/coordination.md#spawn_blocking-はパーミットを取る共通ラッパーからだけ呼ぶ): [非同期の実行の中でブロックせず、ブロッキング処理と長い計算は上限のある別の実行単位へ隔離する](../concerns/concurrency/isolate-blocking-work.md)、[制御できない入力に対して、流入と同時実行と滞留に上限を置く](../concerns/resilience/bounded-concurrency-backpressure.md)
- [外部からの要求を並行して処理するタスクは、起動の前に Semaphore のパーミットを取る](./rust/coordination.md#外部からの要求を並行して処理するタスクは起動の前に-semaphore-のパーミットを取る): [制御できない入力に対して、流入と同時実行と滞留に上限を置く](../concerns/resilience/bounded-concurrency-backpressure.md)
- [可変の共有状態は、容量に上限のある `mpsc` で更新を受ける単一のタスクに閉じ込める](./rust/coordination.md#可変の共有状態は容量に上限のある-mpsc-で更新を受ける単一のタスクに閉じ込める): [複数の実行が書く可変状態は、一つの同期の仕組みの内側に閉じる](../concerns/concurrency/no-shared-mutable-state.md)
- [同期的に解放できるリソースは Drop に結び付け、`await` が必要な後始末は所有者の終了処理で `await` する](./rust/coordination.md#同期的に解放できるリソースは-drop-に結び付けawait-が必要な後始末は所有者の終了処理で-await-する): [リソースはすべての終了経路で、それを使う子の待ち合わせ（join）の後に解放する](../concerns/concurrency/resource-release.md)
- [値型は非公開のフィールドと Result を返す構築で作り、ラッパーは前提に当たる値にだけ作る](./rust/formation.md#値型は非公開のフィールドと-result-を返す構築で作りラッパーは前提に当たる値にだけ作る): [意味と規則を持つ値と集合は、その規則を所有する型に閉じ、型の内部の形は保証で決めない](../principles/types/meaning-in-types.md)
- [場合分けは `enum` と、ワイルドカードを使わない網羅の `match` で表す](./rust/formation.md#場合分けは-enum-とワイルドカードを使わない網羅の-match-で表す): [不正な状態の組み合わせを、型として構築できなくする](../principles/types/illegal-states-unrepresentable.md)
- [domain の状態遷移は `self` を受けて遷移後の値を返し、`&mut self` で書き換えない](./rust/formation.md#domain-の状態遷移は-self-を受けて遷移後の値を返しmut-self-で書き換えない): [値は不変に扱い、処理を入力から出力を返す変換の合成で組む](../principles/effects/immutable-transformations.md)
- [依存の向きはワークスペースのクレート依存で強制し、クレートに乗らない規則は syn で検査する](./rust/inspection.md#依存の向きはワークスペースのクレート依存で強制しクレートに乗らない規則は-syn-で検査する): [依存は変わりにくい方針へ一方向に向け、循環を作らない](../principles/modularity/stable-abstract-dependencies.md)、[繰り返し破られた制約と破れると守るものが壊れる制約は、判定できる最も内側の機械検査に固定し、迂回できない入口で強制する](../principles/verification/machine-enforced-constraints.md)
- [Rust で書いた形式モデルは spec/ の別クレートに置き、dev-dependencies からだけ参照する](./rust/inspection.md#rust-で書いた形式モデルは-spec-の別クレートに置きdev-dependencies-からだけ参照する): [規則の組合せか操作の順序で結果が変わる仕様は、形式モデルを正本にし、そこから導いた図、表、シナリオを人が判定して未決の点を無くしてから、型とテストを導く](../principles/requirements/formal-model-as-specification.md)、[繰り返し破られた制約と破れると守るものが壊れる制約は、判定できる最も内側の機械検査に固定し、迂回できない入口で強制する](../principles/verification/machine-enforced-constraints.md)
- [ワークスペースの lint をすべてのメンバーに継承させ、警告が出たら検証のコマンドを失敗にする](./rust/inspection.md#ワークスペースの-lint-をすべてのメンバーに継承させ警告が出たら検証のコマンドを失敗にする): [繰り返し破られた制約と破れると守るものが壊れる制約は、判定できる最も内側の機械検査に固定し、迂回できない入口で強制する](../principles/verification/machine-enforced-constraints.md)
- [未使用のコードと依存を、rustc の `dead_code` と Cargo の `unused_dependencies` で止める](./rust/inspection.md#未使用のコードと依存をrustc-の-dead_code-と-cargo-の-unused_dependencies-で止める): [現に要求されていない要素を作らず、共通化は知識の一致で決める](../principles/scope/no-speculation.md)
- [設定を解決する一箇所以外で環境変数を直接読むことを、`disallowed-methods` で拒む](./rust/inspection.md#設定を解決する一箇所以外で環境変数を直接読むことをdisallowed-methods-で拒む): [設定のソースと優先順位を一箇所で決め、環境変数を既定のソースにしない](../concerns/configuration/single-config-source.md)
- [常駐するクレートでは、`print!` 系のマクロを lint で止め、観測は構造化したイベントで出す](./rust/inspection.md#常駐するクレートではprint-系のマクロを-lint-で止め観測は構造化したイベントで出す): [観測は名前と型の揃ったフィールドを持つイベントとして出し、事後に絞り込めるコンテキストと相関 ID を載せる](../concerns/observability/structured-events.md)
- [汎用的な名前を Clippy の `disallowed-names` で拒む](./rust/inspection.md#汎用的な名前を-clippy-の-disallowed-names-で拒む): [汎用語や番号で名付けず、値の意味と単位を表し、実体と違う型を示さない名前にする](../principles/naming/restrict-generic-names.md)
- [未実行のリージョンを、検証を見直す手掛かりとして読み、`--fail-under` をゲートにしない](./rust/inspection.md#未実行のリージョンを検証を見直す手掛かりとして読み--fail-under-をゲートにしない): [カバレッジとミューテーションの結果はテストオラクルの弱さを探す手掛かりにし、ゲートや目標にしない](../principles/verification/coverage-and-mutation-as-leads.md)
- [レポートの結果の種類を分けて読み、未検出の件数をゲートにしない](./rust/inspection.md#レポートの結果の種類を分けて読み未検出の件数をゲートにしない): [カバレッジとミューテーションの結果はテストオラクルの弱さを探す手掛かりにし、ゲートや目標にしない](../principles/verification/coverage-and-mutation-as-leads.md)、[分析は受入から切り離し、リソースの上限の中で実行する](../process/checks.md#分析は受入から切り離しリソースの上限の中で実行する)、[分析の結果は原因を確かめてから閉じ、分析で生成したテストは製品の欠陥と分かったものだけを要求に結び付けて残す](../process/checks.md#分析の結果は原因を確かめてから閉じ分析で生成したテストは製品の欠陥と分かったものだけを要求に結び付けて残す)
- [依存の解決結果は Cargo.lock でコミットし、ビルドと検証のコマンドを `--locked` で実行する](./rust/inspection.md#依存の解決結果は-cargolock-でコミットしビルドと検証のコマンドを---locked-で実行する): [依存するコンポーネントのバージョンを固定する](../principles/dependencies/pinned-dependencies.md)
- [クレートは呼び出し側への公開 API と構築 API だけを `pub` にし、ほかを `pub(crate)` 以下に保つ](./rust/publication.md#クレートは呼び出し側への公開-api-と構築-api-だけを-pub-にしほかを-pubcrate-以下に保つ): [モジュールは変わりやすい決定を隠し、目的を表す最小の契約だけを公開する](../principles/modularity/information-hiding.md)
- [配るクレートは、前回公開したバージョンとの公開 API の差を cargo-semver-checks で確かめてからバージョンを決める](./rust/publication.md#配るクレートは前回公開したバージョンとの公開-api-の差を-cargo-semver-checks-で確かめてからバージョンを決める): [契約の互換性を壊す変更は、配布する前に機械の照合で見つける](../concerns/contracts/check-contract-changes.md)、[機械の照合が見ない種類の契約の差は、人が互換かを判断してバージョンの上げ方を決め、判断を変更に残す](../process/data-and-contracts.md#機械の照合が見ない種類の契約の差は人が互換かを判断してバージョンの上げ方を決め判断を変更に残す)
- [Tauri の IPC のコマンドは、認証主体と資格情報を引数に取らない](./rust/publication.md#tauri-の-ipc-のコマンドは認証主体と資格情報を引数に取らない): [資格情報は信頼境界ごとに一箇所で検証してから主体を特定する](../concerns/authentication/credential-to-subject.md)、[業務の処理へは認証の型でなく、操作に要る業務の識別子を渡す](../concerns/authentication/subject-as-business-input.md)、[信頼境界の外へ公開するエントリポイントは必要なものだけにする](../concerns/threats/minimal-attack-surface.md)
- [配布の経路に更新の仕組みが無い Tauri の desktop は、Updater プラグインの署名を検証する自動更新で修正を届ける](./rust/publication.md#配布の経路に更新の仕組みが無い-tauri-の-desktop-はupdater-プラグインの署名を検証する自動更新で修正を届ける): [配布した成果物には、修正を受け取る側へ届ける経路を用意する](../concerns/distribution/fix-delivery-for-distributed.md)、[配布する成果物は、受け取る側が使う前に出所と改ざんされていないことを検証できる形で渡す](../concerns/distribution/supply-chain-assurance.md)
- [DB のスキーマとのずれは `cargo sqlx prepare --check` で確かめ、`SQLX_OFFLINE` に `force` を付けない](./rust/sqlx.md#db-のスキーマとのずれは-cargo-sqlx-prepare---check-で確かめsqlx_offline-に-force-を付けない): [繰り返し破られた制約と破れると守るものが壊れる制約は、判定できる最も内側の機械検査に固定し、迂回できない入口で強制する](../principles/verification/machine-enforced-constraints.md)
- [公開契約の型、codec、接続は contract-generator が生成したクレートを使い、手書きで補わない](./rust/translation.md#公開契約の型codec接続は-contract-generator-が生成したクレートを使い手書きで補わない): [契約の両端のコードは一つの契約の正本から導き、導いた結果を手で補わない](../concerns/contracts/single-contract-source.md)
- [core は生成したクレートを参照せず、生成 DTO と application の入出力を contracts/adapters のマッパーで変換する](./rust/translation.md#core-は生成したクレートを参照せず生成-dto-と-application-の入出力を-contractsadapters-のマッパーで変換する): [外部の利用者との契約の型は業務モデルの型と別に用意し、境界で変換する](../concerns/contracts/contract-model-separation.md)
- [入力は生成 DTO か検証付きの構築を通して受け、Serde の設定で必須、`null`、重複、文字の検査を緩めない](./rust/translation.md#入力は生成-dto-か検証付きの構築を通して受けserde-の設定で必須null重複文字の検査を緩めない): [信頼境界を越える入力は、一箇所で検証済みの型へ変換してから使う](../principles/types/parse-at-boundary.md)
- [契約に無い項目は `deny_unknown_fields` で拒まず、受けて記録する](./rust/translation.md#契約に無い項目は-deny_unknown_fields-で拒まず受けて記録する): [別々にデプロイする相手から受けた本文の未知の項目は、拒まずに無視し、無視したことを記録する](../concerns/contracts/unknown-fields-ignored-and-recorded.md)、[イベントと永続化したジョブの形は、新旧が並行して届く間もコンシューマーを壊さずに変える](../concerns/contracts/event-contract-versioning.md)、[実在する利用者が依存する形は、互換を保つか、利用者を移行してから変える](../concerns/contracts/keep-contracts-for-real-consumers.md)
- [契約の表現は生成した提供側の接続に任せ、surface 固有の表現だけを surface の型への From で変換する](./rust/translation.md#契約の表現は生成した提供側の接続に任せsurface-固有の表現だけを-surface-の型への-from-で変換する): [契約の両端のコードは一つの契約の正本から導き、導いた結果を手で補わない](../concerns/contracts/single-contract-source.md)、[不正な状態の組み合わせを、型として構築できなくする](../principles/types/illegal-states-unrepresentable.md)
- [信頼境界の外へ出す表現は、エラーの Display、ソースの連鎖、Debug の出力から作らない](./rust/translation.md#信頼境界の外へ出す表現はエラーの-displayソースの連鎖debug-の出力から作らない): [信頼境界の外へ返すエラーは内部の詳細を含めず、詳細はサーバー側の記録に残す](../concerns/apis/public-error-shape.md)

### Schemathesis

- [Schemathesis の入力は、契約の正本から導いた OpenAPI にする](./schemathesis.md#schemathesis-の入力は契約の正本から導いた-openapi-にする): [契約の両端のコードは一つの契約の正本から導き、導いた結果を手で補わない](../concerns/contracts/single-contract-source.md)
- [公開する HTTP API は、Schemathesis を検証のコマンドで実行し、宣言に無い応答を不合格にする](./schemathesis.md#公開する-http-api-はschemathesis-を検証のコマンドで実行し宣言に無い応答を不合格にする): [契約の両端のコードは一つの契約の正本から導き、導いた結果を手で補わない](../concerns/contracts/single-contract-source.md)

### skeleton

- [業務の判断を値と純粋な関数に置き、I/O を adapter とエントリポイントに置く](./skeleton/README.md#業務の判断を値と純粋な関数に置きio-を-adapter-とエントリポイントに置く): [業務の判断を副作用のないコアに集め、入出力を外側のシェルに置く](../principles/effects/effects-at-boundaries.md)
- [一つのエントリポイントと一つの core から始め、一つのパッケージで足りる間はモジュールで分ける](./skeleton/README.md#一つのエントリポイントと一つの-core-から始め一つのパッケージで足りる間はモジュールで分ける): [仕組みは前提が成り立つものだけを置き、その重さを利用者と寿命と変更の頻度に合わせる](../principles/scope/proportional-mechanisms.md)、[要求を満たす形のうち、変更理由と処理の流れを追える最も単純な形を既定にする](../principles/scope/simplicity-by-default.md)、[デプロイの単位は一つから始め、求める品質特性が部分ごとに違うときだけ分ける](../principles/architecture/deployment-units.md)、[システムの性質を書き、その性質で前提が成り立つ単位と機構だけを置く](../process/new-system.md#システムの性質を書きその性質で前提が成り立つ単位と機構だけを置く)
- [正本がシステムの外の既存の置き場にあれば、core の adapter がそこを直接読み書きする](./skeleton/README.md#正本がシステムの外の既存の置き場にあればcore-の-adapter-がそこを直接読み書きする): [正本がシステムの外の既存の置き場にあるなら、そこを直接読み書きし、システムの中に正本を作らない](../principles/data/source-stays-in-place.md)
- [一つの主体だけが書くシステムの中の状態は、ローカルのファイルか組み込みのデータストアに置く](./skeleton/README.md#一つの主体だけが書くシステムの中の状態はローカルのファイルか組み込みのデータストアに置く): [仕組みは前提が成り立つものだけを置き、その重さを利用者と寿命と変更の頻度に合わせる](../principles/scope/proportional-mechanisms.md)
- [複数の主体が同時に書く状態は、core の infrastructure のストアを通じて共有のデータストアに置く](./skeleton/README.md#複数の主体が同時に書く状態はcore-の-infrastructure-のストアを通じて共有のデータストアに置く): [複数の実行が書く可変状態は、一つの同期の仕組みの内側に閉じる](../concerns/concurrency/no-shared-mutable-state.md)、[同時に書かれうる集約は、一つの競合制御をすべての書き込み経路に適用し、同時の更新を失わせずに競合として返す](../concerns/consistency/concurrent-write-conflicts.md)
- [core をコンテキストごとに分け、組み立てを core/composition に置く](./skeleton/README.md#core-をコンテキストごとに分け組み立てを-corecomposition-に置く): [コンテキストの境界は、業務の語が一つの意味に定まり、一つのモデルの一貫性を保てる範囲に引く](../principles/architecture/context-boundaries.md)、[一つの業務操作の成功と業務の確定は一つのコンテキストが決め、またぐ必要が出たら分割を見直す](../principles/architecture/context-relationships.md)、[業務モデルは変更を求める役割と理由で分け、形の似たデータや処理を理由にまとめない](../principles/modularity/split-by-change-reason.md)
- [core と各エントリポイントをルートの別のパッケージにする](./skeleton/README.md#core-と各エントリポイントをルートの別のパッケージにする): [モジュールは変わりやすい決定を隠し、目的を表す最小の契約だけを公開する](../principles/modularity/information-hiding.md)
- [外部の利用者と交わす契約は contracts に置き、両端のコードが分かれるなら生成物も contracts に置く](./skeleton/README.md#外部の利用者と交わす契約は-contracts-に置き両端のコードが分かれるなら生成物も-contracts-に置く): [外部の利用者との契約の型は業務モデルの型と別に用意し、境界で変換する](../concerns/contracts/contract-model-separation.md)、[契約の両端のコードは一つの契約の正本から導き、導いた結果を手で補わない](../concerns/contracts/single-contract-source.md)
- [core の操作を外から受けるエントリポイントとして、surfaces/server か埋め込みの surface を置く](./skeleton/README.md#core-の操作を外から受けるエントリポイントとしてsurfacesserver-か埋め込みの-surface-を置く): [仕組みは前提が成り立つものだけを置き、その重さを利用者と寿命と変更の頻度に合わせる](../principles/scope/proportional-mechanisms.md)、[モジュールは変わりやすい決定を隠し、目的を表す最小の契約だけを公開する](../principles/modularity/information-hiding.md)
- [認可の基盤は、利用者の間に権限の差があるときだけ置く](./skeleton/README.md#認可の基盤は利用者の間に権限の差があるときだけ置く): [仕組みは前提が成り立つものだけを置き、その重さを利用者と寿命と変更の頻度に合わせる](../principles/scope/proportional-mechanisms.md)
- [host の中で動く surface と host を、surfaces と runtimes に分けて置く](./skeleton/README.md#host-の中で動く-surface-と-host-をsurfaces-と-runtimes-に分けて置く): [外界との接点は、技術でなく目的で名付けた port にする](../principles/modularity/purpose-driven-ports.md)、[同じ階層の兄弟は、同じ分類の問いに同じ粒度で答える](../principles/modularity/classification-granularity.md)
- [製品が読むモデルを同じリポジトリで学習するなら、学習の工程をルートの training に置き、製品との境界をバージョンの付いたパッケージだけにする](./skeleton/README.md#製品が読むモデルを同じリポジトリで学習するなら学習の工程をルートの-training-に置き製品との境界をバージョンの付いたパッケージだけにする): [業務モデルは変更を求める役割と理由で分け、形の似たデータや処理を理由にまとめない](../principles/modularity/split-by-change-reason.md)、[モデルとプロンプトと生成設定の組をバージョンとして管理し、替えるときは旧と新を同じ回帰評価で比べて段階的に切り替える](../concerns/ai/versioned-model-changes.md)、[評価セットは本番で受ける入力の分布から取り、調整と学習に使った例と分け、バージョンを固定して結果に結びつける](../concerns/ai/eval-data-separation.md)、[検証の重さは、守る性質の影響、変更の取り返し、システムの利用者と寿命に合わせ、変更ごとに待つ検証はその変更が触れる性質に限る](../principles/verification/proportional-verification.md)
- [自作する、業務を知らない技術契約は libs/\<mechanism\> に置き、使う側が直接依存する](./skeleton/README.md#自作する業務を知らない技術契約は-libsmechanism-に置き使う側が直接依存する): [目的を満たす手段は、作らない、既にあるものを使う、依存を足す、新しく実装する、の順で、要件を満たす最初のステップから選ぶ](../principles/scope/reuse-before-new.md)、[業務モデルは変更を求める役割と理由で分け、形の似たデータや処理を理由にまとめない](../principles/modularity/split-by-change-reason.md)
- [検証とリリースのタスクはルートのタスク定義だけに置き、CI、フック、開発シェルから同じタスク名の一つのコマンドで呼ぶ](./skeleton/README.md#検証とリリースのタスクはルートのタスク定義だけに置きciフック開発シェルから同じタスク名の一つのコマンドで呼ぶ): [繰り返し破られた制約と破れると守るものが壊れる制約は、判定できる最も内側の機械検査に固定し、迂回できない入口で強制する](../principles/verification/machine-enforced-constraints.md)、[置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)
- [デプロイと配布の定義は deploy に置く](./skeleton/README.md#デプロイと配布の定義は-deploy-に置く): [仕組みは前提が成り立つものだけを置き、その重さを利用者と寿命と変更の頻度に合わせる](../principles/scope/proportional-mechanisms.md)
- [製品がライブラリなら、公開 API を製品の契約にし、エントリポイントと deploy を置かない](./skeleton/README.md#製品がライブラリなら公開-api-を製品の契約にしエントリポイントと-deploy-を置かない): [モジュールは変わりやすい決定を隠し、目的を表す最小の契約だけを公開する](../principles/modularity/information-hiding.md)
- [どの単位の前提にも当たらない成果物は、変更理由を共有する最も近い単位の内側に置く](./skeleton/README.md#どの単位の前提にも当たらない成果物は変更理由を共有する最も近い単位の内側に置く): [業務モデルは変更を求める役割と理由で分け、形の似たデータや処理を理由にまとめない](../principles/modularity/split-by-change-reason.md)、[置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)
- [継続する読み手の文書はルートの docs に、作業の記録はチェックアウトの中のバージョン管理しない work に置く](./skeleton/README.md#継続する読み手の文書はルートの-docs-に作業の記録はチェックアウトの中のバージョン管理しない-work-に置く): [継続する読み手の文書と作業の記録を分け、作業の記録は保守の対象にしない](../principles/documentation/separate-document-types.md)、[判断の理由はコミットとコードの注釈に置き、従っていない既定や採らなかった選択肢の一覧を作らない](../principles/documentation/decision-records.md)
- [依存はエントリポイントと adapter から業務の判断へ一方向に張り、ルートの単位をまたぐ依存は表と許可リストの辺に限る](./skeleton/README.md#依存はエントリポイントと-adapter-から業務の判断へ一方向に張りルートの単位をまたぐ依存は表と許可リストの辺に限る): [依存は変わりにくい方針へ一方向に向け、循環を作らない](../principles/modularity/stable-abstract-dependencies.md)、[モジュールは変わりやすい決定を隠し、目的を表す最小の契約だけを公開する](../principles/modularity/information-hiding.md)
- [ルートの単位をまたぐ依存の表を、ルートの tests のアーキテクチャテストで検査する](./skeleton/README.md#ルートの単位をまたぐ依存の表をルートの-tests-のアーキテクチャテストで検査する): [繰り返し破られた制約と破れると守るものが壊れる制約は、判定できる最も内側の機械検査に固定し、迂回できない入口で強制する](../principles/verification/machine-enforced-constraints.md)
- [adapter は公開する操作ごとに置き、generated と core の公開 API の間だけに依存する](./skeleton/contracts/adapters.md#adapter-は公開する操作ごとに置きgenerated-と-core-の公開-api-の間だけに依存する): [置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)、[具体の選択はコンポジションルートだけが行い、構成要素は依存を型に現れる形で受け取る](../principles/modularity/composition-root.md)
- [マッピングは adapter が手書きで実装し、業務の不変条件は domain の検証付きコンストラクターに通す](./skeleton/contracts/adapters.md#マッピングは-adapter-が手書きで実装し業務の不変条件は-domain-の検証付きコンストラクターに通す): [信頼境界を越える入力は、一箇所で検証済みの型へ変換してから使う](../principles/types/parse-at-boundary.md)、[外部の利用者との契約の型は業務モデルの型と別に用意し、境界で変換する](../concerns/contracts/contract-model-separation.md)
- [区分の対応は adapter に明示し、名前の一致で推測しない](./skeleton/contracts/adapters.md#区分の対応は-adapter-に明示し名前の一致で推測しない): [不正な状態の組み合わせを、型として構築できなくする](../principles/types/illegal-states-unrepresentable.md)
- [保護を宣言した操作は、宣言を適用するエントリポイントだけを surface と host へ渡す](./skeleton/contracts/adapters.md#保護を宣言した操作は宣言を適用するエントリポイントだけを-surface-と-host-へ渡す): [認可はエンドポイントごとの宣言として表し、ガードで強制する](../concerns/authorization/declarative-access-guards.md)、[業務の処理へは認証の型でなく、操作に要る業務の識別子を渡す](../concerns/authentication/subject-as-business-input.md)、[実行のメタデータだけをエントリポイントで一度作り、由来と寿命を保って伝える](../concerns/observability/unified-request-context.md)
- [adapter は一つのコンテキストの公開 use-case かワークフローへつなぎ、外部のイベントとキーも adapter でマッピングする](./skeleton/contracts/adapters.md#adapter-は一つのコンテキストの公開-use-case-かワークフローへつなぎ外部のイベントとキーも-adapter-でマッピングする): [一つの業務操作の成功と業務の確定は一つのコンテキストが決め、またぐ必要が出たら分割を見直す](../principles/architecture/context-relationships.md)
- [canonical は、公開の変わる理由、公開先、互換を管理する単位で分ける](./skeleton/contracts/canonical.md#canonical-は公開の変わる理由公開先互換を管理する単位で分ける): [業務モデルは変更を求める役割と理由で分け、形の似たデータや処理を理由にまとめない](../principles/modularity/split-by-change-reason.md)
- [一つの操作が返す範囲は、利用者の一つのタスクを少ない往復で済ませる大きさにし、返す項目を選択させて大きさを絞らせる](./skeleton/contracts/canonical.md#一つの操作が返す範囲は利用者の一つのタスクを少ない往復で済ませる大きさにし返す項目を選択させて大きさを絞らせる): [単純な形を崩す最適化は、計測が根拠を示した箇所にだけ入れる](../principles/scope/optimize-after-measurement.md)、[公開の操作が受け付ける要求と返す集合の大きさを、契約に書いた上限と許可する条件に限る](../concerns/apis/bounded-operations.md)
- [ページは不透明なカーソル、ページの大きさの既定値と上限、安定した並びで表す](./skeleton/contracts/canonical.md#ページは不透明なカーソルページの大きさの既定値と上限安定した並びで表す): [置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)、[ページを辿って全体を処理する読み取りは、一意のキーで終わる並び順と、並び順の値で指す続きの位置により、要素を重複も欠落もさせない](../concerns/apis/stable-pagination.md)、[公開の操作が受け付ける要求と返す集合の大きさを、契約に書いた上限と許可する条件に限る](../concerns/apis/bounded-operations.md)、[認可は保護対象に触れる前に、操作と個々の対象の両方で評価する](../concerns/authorization/evaluate-at-entry.md)
- [更新の操作は関心の単位で分けた部分ごとに受け、取得と対になる全項目上書きの操作を作らない](./skeleton/contracts/canonical.md#更新の操作は関心の単位で分けた部分ごとに受け取得と対になる全項目上書きの操作を作らない): [同時に書かれうる集約は、一つの競合制御をすべての書き込み経路に適用し、同時の更新を失わせずに競合として返す](../concerns/consistency/concurrent-write-conflicts.md)、[不正な状態の組み合わせを、型として構築できなくする](../principles/types/illegal-states-unrepresentable.md)
- [操作、型、エラーの名前は、契約が表す意味の語彙で付ける](./skeleton/contracts/canonical.md#操作型エラーの名前は契約が表す意味の語彙で付ける): [値を返す問い合わせの名前の関数に状態を変えさせず、状態を変える関数は命令の名前にする](../principles/naming/names-reveal-effects.md)、[一つのコンテキストでは一つの概念に一つの語を使い、別の意味に読める語には修飾を付ける](../principles/naming/unified-vocabulary.md)
- [公開した契約は追加で進化させ、破壊的な変更はバージョンを分けて期限を決めて移行する](./skeleton/contracts/canonical.md#公開した契約は追加で進化させ破壊的な変更はバージョンを分けて期限を決めて移行する): [実在する利用者が依存する形は、互換を保つか、利用者を移行してから変える](../concerns/contracts/keep-contracts-for-real-consumers.md)、[契約の互換性を壊す変更は、配布する前に機械の照合で見つける](../concerns/contracts/check-contract-changes.md)、[変更の各ステップは、セーフティネットの検査が通る状態を保ったまま、そのまま戻せる大きさにする](../principles/change/incremental-reversible-change.md)
- [契約の両端のコードが分かれるときは契約から生成する](./skeleton/contracts/generated.md#契約の両端のコードが分かれるときは契約から生成する): [契約の両端のコードは一つの契約の正本から導き、導いた結果を手で補わない](../concerns/contracts/single-contract-source.md)、[仕組みは前提が成り立つものだけを置き、その重さを利用者と寿命と変更の頻度に合わせる](../principles/scope/proportional-mechanisms.md)
- [契約の形は canonical と binding だけで保守し、generated は再生成だけで作る](./skeleton/contracts/generated.md#契約の形は-canonical-と-binding-だけで保守しgenerated-は再生成だけで作る): [契約の両端のコードは一つの契約の正本から導き、導いた結果を手で補わない](../concerns/contracts/single-contract-source.md)
- [型・構築・codec と通信処理を別の依存単位にし、通信処理は通信を所有する単位にだけ置く](./skeleton/contracts/generated.md#型構築codec-と通信処理を別の依存単位にし通信処理は通信を所有する単位にだけ置く): [外界との接点は、技術でなく目的で名付けた port にする](../principles/modularity/purpose-driven-ports.md)
- [提供側は生成した受理を唯一のエントリポイントにし、同じ言語からの直接呼び出しも同じ受理を通す](./skeleton/contracts/generated.md#提供側は生成した受理を唯一のエントリポイントにし同じ言語からの直接呼び出しも同じ受理を通す): [信頼境界を越える入力は、一箇所で検証済みの型へ変換してから使う](../principles/types/parse-at-boundary.md)
- [生成したクライアントが返す結果の区別を、失敗の分類へそのままマッピングする](./skeleton/contracts/generated.md#生成したクライアントが返す結果の区別を失敗の分類へそのままマッピングする): [失敗の種類で後の処理を決める操作では、欠陥とキャンセルを失敗の型に混ぜず、別の結果として返す](../principles/failures/failure-defect-cancellation.md)、[実行の終了は一つに決め、後から書き換えない](../concerns/concurrency/single-termination.md)
- [contracts と各層は、その層の契機があるときだけ置く](./skeleton/contracts/layout.md#contracts-と各層はその層の契機があるときだけ置く): [仕組みは前提が成り立つものだけを置き、その重さを利用者と寿命と変更の頻度に合わせる](../principles/scope/proportional-mechanisms.md)、[置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)、[要求を満たす形のうち、変更理由と処理の流れを追える最も単純な形を既定にする](../principles/scope/simplicity-by-default.md)
- [層の間の依存は、意味の正本から binding、導出物、マッピングへ一方向に向ける](./skeleton/contracts/layout.md#層の間の依存は意味の正本から-binding導出物マッピングへ一方向に向ける): [依存は変わりにくい方針へ一方向に向け、循環を作らない](../principles/modularity/stable-abstract-dependencies.md)
- [契約の意味は canonical だけに書き、binding は媒体への対応だけを定める](./skeleton/contracts/layout.md#契約の意味は-canonical-だけに書きbinding-は媒体への対応だけを定める): [契約の両端のコードは一つの契約の正本から導き、導いた結果を手で補わない](../concerns/contracts/single-contract-source.md)
- [core と contracts は公開 application のエントリポイントでだけつなぎ、マッピングは adapters に置く](./skeleton/contracts/layout.md#core-と-contracts-は公開-application-のエントリポイントでだけつなぎマッピングは-adapters-に置く): [外部の利用者との契約の型は業務モデルの型と別に用意し、境界で変換する](../concerns/contracts/contract-model-separation.md)
- [操作のすべての結果を、識別情報で一意に復元できる要求と応答へマッピングする](./skeleton/contracts/protocol.md#操作のすべての結果を識別情報で一意に復元できる要求と応答へマッピングする): [契約と保存の表現は、値の範囲、精度、不在、バリアントを業務の値のまま保ち、黙って狭めない](../principles/types/unambiguous-values.md)、[信頼境界を越える入力は、一箇所で検証済みの型へ変換してから使う](../principles/types/parse-at-boundary.md)
- [ネイティブの ABI では、生成した codec のペイロードを渡し、両端のスタブを同じ定義から生成する](./skeleton/contracts/protocol.md#ネイティブの-abi-では生成した-codec-のペイロードを渡し両端のスタブを同じ定義から生成する): [業務の意味のモデルと、格納や転送の表現を分ける](../principles/types/logical-physical-separation.md)
- [ネイティブの ABI では、バッファとハンドルを確保する側、所有する側、解放する側を binding に定める](./skeleton/contracts/protocol.md#ネイティブの-abi-ではバッファとハンドルを確保する側所有する側解放する側を-binding-に定める): [リソースはすべての終了経路で、それを使う子の待ち合わせ（join）の後に解放する](../concerns/concurrency/resource-release.md)
- [port は application の ports/ に能力の名で置き、use-case は port を直接受け取る](./skeleton/core/application.md#port-は-application-の-ports-に能力の名で置きuse-case-は-port-を直接受け取る): [外界との接点は、技術でなく目的で名付けた port にする](../principles/modularity/purpose-driven-ports.md)、[具体の選択はコンポジションルートだけが行い、構成要素は依存を型に現れる形で受け取る](../principles/modularity/composition-root.md)
- [use-case は一つの業務操作を一つのファイルに置き、別の use-case を呼ばない](./skeleton/core/application.md#use-case-は一つの業務操作を一つのファイルに置き別の-use-case-を呼ばない): [業務モデルは変更を求める役割と理由で分け、形の似たデータや処理を理由にまとめない](../principles/modularity/split-by-change-reason.md)、[置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)
- [ワークフローは独立した進行の責務があるときだけ置き、use-case の公開エントリポイントを呼ぶ](./skeleton/core/application.md#ワークフローは独立した進行の責務があるときだけ置きuse-case-の公開エントリポイントを呼ぶ): [先行するステップの結果で分岐する連携は、一つの調整役が手順を管理する](../concerns/workflow/orchestration-choreography.md)、[一つの業務操作の成功と業務の確定は一つのコンテキストが決め、またぐ必要が出たら分割を見直す](../principles/architecture/context-relationships.md)
- [公開する入力の型を構築するときは受け取った項目を domain の検証付きコンストラクターに通し、保護を適用する位置を公開エントリポイントに設ける](./skeleton/core/application.md#公開する入力の型を構築するときは受け取った項目を-domain-の検証付きコンストラクターに通し保護を適用する位置を公開エントリポイントに設ける): [信頼境界を越える入力は、一箇所で検証済みの型へ変換してから使う](../principles/types/parse-at-boundary.md)、[外部の利用者との契約の型は業務モデルの型と別に用意し、境界で変換する](../concerns/contracts/contract-model-separation.md)、[認可はエンドポイントごとの宣言として表し、ガードで強制する](../concerns/authorization/declarative-access-guards.md)、[実行のメタデータだけをエントリポイントで一度作り、由来と寿命を保って伝える](../concerns/observability/unified-request-context.md)
- [呼び出し側が意図を識別する冪等キーは、コマンドの項目にする](./skeleton/core/application.md#呼び出し側が意図を識別する冪等キーはコマンドの項目にする): [同じ意図の再実行では、意図を識別するキーで重複を見分け、副作用が一度だけ起きるようにする](../concerns/idempotency/idempotent-operations.md)、[呼び出し側が指定する冪等キーは、操作と要求者の範囲で一意にし、内容の違う再利用を競合で拒否する](../concerns/idempotency/idempotency-key-scope.md)
- [外部の副作用は port を通し、停止をまたぐ再試行の状態は進行の状態として port から永続化する](./skeleton/core/application.md#外部の副作用は-port-を通し停止をまたぐ再試行の状態は進行の状態として-port-から永続化する): [業務の判断を副作用のないコアに集め、入出力を外側のシェルに置く](../principles/effects/effects-at-boundaries.md)、[再試行は、一回の実行の中と、実行をまたぐ再実行のそれぞれで一箇所に置き、全体の試行回数を一つの上限で数える](../concerns/resilience/retry-budget.md)、[停止の後に途中から続ける進行は、進行の状態をステップの完了と同じコミットで永続化する](../concerns/workflow/resumable-progress.md)
- [更新と参照の use-case を分け、書き込みの判断はコミットの範囲にある正本か同じコミットで更新する導出データだけを読む](./skeleton/core/application.md#更新と参照の-use-case-を分け書き込みの判断はコミットの範囲にある正本か同じコミットで更新する導出データだけを読む): [書き込みの可否は、正本か、正本と一緒に更新された導出データだけで判断する](../concerns/consistency/write-decisions-on-current-facts.md)、[仕組みは前提が成り立つものだけを置き、その重さを利用者と寿命と変更の頻度に合わせる](../principles/scope/proportional-mechanisms.md)
- [コミットの範囲の抽象は application が port として宣言し、infrastructure が実装する](./skeleton/core/application.md#コミットの範囲の抽象は-application-が-port-として宣言しinfrastructure-が実装する): [コミットの範囲と条件は use-case が決め、domain とストアはトランザクションを扱わない](../concerns/consistency/application-owned-transactions.md)、[コミットの結果は、コミット済み、未コミット、結果不明に分けて返し、分からない結果を成功や未実行に丸めない](../concerns/consistency/commit-outcome.md)、[一つの業務操作の書き込みと、それに伴う記録を一つのコミットにまとめ、コミットの前の状態を成功として返さない](../concerns/consistency/state-event-atomicity.md)
- [build_core はコンポジションルートから設定と技術的な依存を受け取り、各コンテキストの構築 API だけを呼ぶ](./skeleton/core/composition.md#build_core-はコンポジションルートから設定と技術的な依存を受け取り各コンテキストの構築-api-だけを呼ぶ): [具体の選択はコンポジションルートだけが行い、構成要素は依存を型に現れる形で受け取る](../principles/modularity/composition-root.md)、[モジュールは変わりやすい決定を隠し、目的を表す最小の契約だけを公開する](../principles/modularity/information-hiding.md)
- [コンテキスト間の統合イベントは、送信側のアウトボックスから libs の配信の仕組みへ配線する](./skeleton/core/composition.md#コンテキスト間の統合イベントは送信側のアウトボックスから-libs-の配信の仕組みへ配線する): [コミットの後の副作用は、状態と同じコミットでアウトボックスに要求として記録し、別の配信処理から起こす](../concerns/messaging/transactional-outbox.md)、[公開するイベントは、内部のイベントと別の型と契約にする](../concerns/messaging/domain-integration-events.md)
- [観測の計装は composition と infrastructure のシェルに置く](./skeleton/core/composition.md#観測の計装は-composition-と-infrastructure-のシェルに置く): [業務の判断を副作用のないコアに集め、入出力を外側のシェルに置く](../principles/effects/effects-at-boundaries.md)
- [集約は業務の不変条件を持つコンテキストに置き、同じ不変条件の検証が use-case に重複したら集約へ移す](./skeleton/core/domain.md#集約は業務の不変条件を持つコンテキストに置き同じ不変条件の検証が-use-case-に重複したら集約へ移す): [仕組みは前提が成り立つものだけを置き、その重さを利用者と寿命と変更の頻度に合わせる](../principles/scope/proportional-mechanisms.md)、[目的を満たす手段は、作らない、既にあるものを使う、依存を足す、新しく実装する、の順で、要件を満たす最初のステップから選ぶ](../principles/scope/reuse-before-new.md)
- [集約ごとに一つのファイルを置き、他の集約は識別子で指す](./skeleton/core/domain.md#集約ごとに一つのファイルを置き他の集約は識別子で指す): [同時に守る不変条件は、一つの集約が所有し、一つの不可分な書き込みに閉じる](../concerns/consistency/aggregate-integrity.md)
- [一つの集約に属さない業務の規則は、domain の純粋な関数に置き、use-case はその結果で手順を進める](./skeleton/core/domain.md#一つの集約に属さない業務の規則はdomain-の純粋な関数に置きuse-case-はその結果で手順を進める): [業務の判断を副作用のないコアに集め、入出力を外側のシェルに置く](../principles/effects/effects-at-boundaries.md)、[同時に守る不変条件は、一つの集約が所有し、一つの不可分な書き込みに閉じる](../concerns/consistency/aggregate-integrity.md)
- [集約と値は不変条件を確かめるファクトリでだけ作り、遷移は新しい状態とイベントの組を返す](./skeleton/core/domain.md#集約と値は不変条件を確かめるファクトリでだけ作り遷移は新しい状態とイベントの組を返す): [不正な状態の組み合わせを、型として構築できなくする](../principles/types/illegal-states-unrepresentable.md)、[値は不変に扱い、処理を入力から出力を返す変換の合成で組む](../principles/effects/immutable-transformations.md)
- [domain は値と純粋な関数だけで書き、レコード、wire の型、公開契約の型を参照しない](./skeleton/core/domain.md#domain-は値と純粋な関数だけで書きレコードwire-の型公開契約の型を参照しない): [業務の判断を副作用のないコアに集め、入出力を外側のシェルに置く](../principles/effects/effects-at-boundaries.md)、[業務の意味のモデルと、格納や転送の表現を分ける](../principles/types/logical-physical-separation.md)、[期間の閉じ方は一箇所に定義し、すべての読み書きがその定義から今の状態を導く](../principles/data/period-state-views.md)
- [ドメインイベントは遷移の結果の値にとどめ、保持と配送は application と infrastructure に置く](./skeleton/core/domain.md#ドメインイベントは遷移の結果の値にとどめ保持と配送は-application-と-infrastructure-に置く): [公開するイベントは、内部のイベントと別の型と契約にする](../concerns/messaging/domain-integration-events.md)、[仕組みは前提が成り立つものだけを置き、その重さを利用者と寿命と変更の頻度に合わせる](../principles/scope/proportional-mechanisms.md)
- [adapter は port を実装し、DB ドライバー、HTTP クライアント、ファイルシステム、時刻、乱数、外部 SDK はこの層でだけ使う](./skeleton/core/infrastructure.md#adapter-は-port-を実装しdb-ドライバーhttp-クライアントファイルシステム時刻乱数外部-sdk-はこの層でだけ使う): [業務の判断を副作用のないコアに集め、入出力を外側のシェルに置く](../principles/effects/effects-at-boundaries.md)、[具体の選択はコンポジションルートだけが行い、構成要素は依存を型に現れる形で受け取る](../principles/modularity/composition-root.md)
- [可変な正本を取得するキャッシュは、port の背後の adapter に置く](./skeleton/core/infrastructure.md#可変な正本を取得するキャッシュはport-の背後の-adapter-に置く): [取得キャッシュは、依存する正本、許す古さ、無効化の対象を定めた結果だけに置き、古さをその範囲に収める](../concerns/caching/bounded-staleness.md)
- [ストアはレコードの型と domain との間のマッピングを担い、use-case が制御するコミットの中で書き込む](./skeleton/core/infrastructure.md#ストアはレコードの型と-domain-との間のマッピングを担いuse-case-が制御するコミットの中で書き込む): [コミットの範囲と条件は use-case が決め、domain とストアはトランザクションを扱わない](../concerns/consistency/application-owned-transactions.md)、[業務の意味のモデルと、格納や転送の表現を分ける](../principles/types/logical-physical-separation.md)
- [スキーマのマイグレーションは所有者の置き場に集合ごとに置き、採用したライブラリのマイグレーションは別の集合にする](./skeleton/core/infrastructure.md#スキーマのマイグレーションは所有者の置き場に集合ごとに置き採用したライブラリのマイグレーションは別の集合にする): [スキーマの移行は所有者ごとの forward-only の集合にし、各集合を一つのプロセスが直列に適用する](../concerns/migration/migration-applier.md)
- [状態を扱う管理操作は application が制御し、この層は port の I/O だけを実装する](./skeleton/core/infrastructure.md#状態を扱う管理操作は-application-が制御しこの層は-port-の-io-だけを実装する): [導出データの再構築は、正本に記録された値だけから、外部への副作用を起こさずに行う](../principles/data/deterministic-rebuild.md)、[個人情報には保持の期限を定め、全てのコピーから消せる形で保存する](../concerns/privacy/retention-and-erasure.md)
- [同じ能力を提供する外部の連携先は、同じ port の別の adapter として置く](./skeleton/core/infrastructure.md#同じ能力を提供する外部の連携先は同じ-port-の別の-adapter-として置く): [外界との接点は、技術でなく目的で名付けた port にする](../principles/modularity/purpose-driven-ports.md)、[目的を満たす手段は、作らない、既にあるものを使う、依存を足す、新しく実装する、の順で、要件を満たす最初のステップから選ぶ](../principles/scope/reuse-before-new.md)
- [core の層は要るものだけ置き、コンテキストが二つ以上になったらコンテキストごとに分けて composition を足す](./skeleton/core/layout.md#core-の層は要るものだけ置きコンテキストが二つ以上になったらコンテキストごとに分けて-composition-を足す): [仕組みは前提が成り立つものだけを置き、その重さを利用者と寿命と変更の頻度に合わせる](../principles/scope/proportional-mechanisms.md)、[置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)
- [仕様の正本にした形式モデルは、規則を持つ単位の `spec/` に、導いた図、表、シナリオと並べて置き、テストからだけ参照する](./skeleton/core/layout.md#仕様の正本にした形式モデルは規則を持つ単位の-spec-に導いた図表シナリオと並べて置きテストからだけ参照する): [情報は種類ごとに決めた一つの正本に置き、他の場所は投影か参照にする](../principles/documentation/information-owners.md)、[規則の組合せか操作の順序で結果が変わる仕様は、形式モデルを正本にし、そこから導いた図、表、シナリオを人が判定して未決の点を無くしてから、型とテストを導く](../principles/requirements/formal-model-as-specification.md)
- [コンテキストのあいだで共有する業務の型は、共有を明示した一つのコアにだけ置き、業務を知らない技術の共用は libs に置く](./skeleton/core/layout.md#コンテキストのあいだで共有する業務の型は共有を明示した一つのコアにだけ置き業務を知らない技術の共用は-libs-に置く): [一つの業務操作の成功と業務の確定は一つのコンテキストが決め、またぐ必要が出たら分割を見直す](../principles/architecture/context-relationships.md)
- [依存は infrastructure から application、application から domain へ向け、コンテキストどうしは参照しない](./skeleton/core/layout.md#依存は-infrastructure-から-applicationapplication-から-domain-へ向けコンテキストどうしは参照しない): [依存は変わりにくい方針へ一方向に向け、循環を作らない](../principles/modularity/stable-abstract-dependencies.md)
- [同じコンテキストの集約を同時に変える業務操作はその use-case に置き、複数のコンテキストの判断を揃える調整を port、ワークフロー、composition に置かない](./skeleton/core/layout.md#同じコンテキストの集約を同時に変える業務操作はその-use-case-に置き複数のコンテキストの判断を揃える調整を-portワークフローcomposition-に置かない): [同時に守る不変条件は、一つの集約が所有し、一つの不可分な書き込みに閉じる](../concerns/consistency/aggregate-integrity.md)、[一つの業務操作の成功と業務の確定は一つのコンテキストが決め、またぐ必要が出たら分割を見直す](../principles/architecture/context-relationships.md)
- [コンテキストは呼び出し側への公開 API と組み立てのための公開 API だけを公開し、port と adapter の結合を構築 API の内側で行う](./skeleton/core/layout.md#コンテキストは呼び出し側への公開-api-と組み立てのための公開-api-だけを公開しport-と-adapter-の結合を構築-api-の内側で行う): [モジュールは変わりやすい決定を隠し、目的を表す最小の契約だけを公開する](../principles/modularity/information-hiding.md)、[具体の選択はコンポジションルートだけが行い、構成要素は依存を型に現れる形で受け取る](../principles/modularity/composition-root.md)
- [認証の型は core の外で業務の識別子へ変換し、core の公開 API には業務の識別子だけを渡す](./skeleton/core/layout.md#認証の型は-core-の外で業務の識別子へ変換しcore-の公開-api-には業務の識別子だけを渡す): [業務の処理へは認証の型でなく、操作に要る業務の識別子を渡す](../concerns/authentication/subject-as-business-input.md)
- [ディレクトリは前提が成り立つものだけ置く](./skeleton/deploy/layout.md#ディレクトリは前提が成り立つものだけ置く): [仕組みは前提が成り立つものだけを置き、その重さを利用者と寿命と変更の頻度に合わせる](../principles/scope/proportional-mechanisms.md)、[置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)
- [同じ所有者のプロジェクトは同じ deploy の形を使い、各プロジェクトのデプロイの宣言はそのプロジェクトの中に置く](./skeleton/deploy/layout.md#同じ所有者のプロジェクトは同じ-deploy-の形を使い各プロジェクトのデプロイの宣言はそのプロジェクトの中に置く): [置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)、[教訓、採用、事実は、それが通用する範囲の置き場に書き、広い置き場から狭い置き場の存在を前提にしない](../principles/documentation/information-scope.md)
- [共有するデプロイ先そのものの事実は、そのデプロイ先を所有する一か所に置き、各プロジェクトは参照する](./skeleton/deploy/layout.md#共有するデプロイ先そのものの事実はそのデプロイ先を所有する一か所に置き各プロジェクトは参照する): [一つの事実の正本を一箇所に置き、他の場所からは識別子で指す](../principles/data/one-source-per-fact.md)
- [一つのデプロイ先に複数のデプロイを載せるなら、デプロイごとに隔離した実行環境を用意し、反映は自分のデプロイだけを変える](./skeleton/deploy/layout.md#一つのデプロイ先に複数のデプロイを載せるならデプロイごとに隔離した実行環境を用意し反映は自分のデプロイだけを変える): [実行主体には用途に必要な権限だけを与える](../concerns/authorization/least-privilege.md)、[取り返せない資産を守る対策は、失ったときの影響に比例させて重ねる](../concerns/threats/defense-in-depth.md)
- [顧客ごとにデプロイを分けてテナントを分けるなら、一つのデプロイに一つの顧客のシステムとデータストアを立てる](./skeleton/deploy/layout.md#顧客ごとにデプロイを分けてテナントを分けるなら一つのデプロイに一つの顧客のシステムとデータストアを立てる): [テナントは検証した資格情報から決め、全ての読み書きと非同期のジョブに含める](../concerns/tenancy/tenant-isolation.md)
- [サービスの起動、監督、再起動、計算資源の制限、定時の起動は実行基盤の宣言に置き、アプリケーションに再実装しない](./skeleton/deploy/layout.md#サービスの起動監督再起動計算資源の制限定時の起動は実行基盤の宣言に置きアプリケーションに再実装しない): [目的を満たす手段は、作らない、既にあるものを使う、依存を足す、新しく実装する、の順で、要件を満たす最初のステップから選ぶ](../principles/scope/reuse-before-new.md)、[停止のシグナルで受付をやめ、ジョブをコミット済みか再実行できる状態にして終える](../concerns/lifecycle/graceful-shutdown.md)、[容量は測った限界点と需要の見込みから余裕を持って用意し、基盤の上限も容量として同じ一覧で扱う](../concerns/service-levels/capacity-headroom.md)
- [入口の横断的な処理はリバースプロキシかゲートウェイの宣言に置いて業務の判断を持たせず、サービスメッシュは各サービスで揃えきれなくなるまで導入しない](./skeleton/deploy/layout.md#入口の横断的な処理はリバースプロキシかゲートウェイの宣言に置いて業務の判断を持たせずサービスメッシュは各サービスで揃えきれなくなるまで導入しない): [業務の判断を副作用のないコアに集め、入出力を外側のシェルに置く](../principles/effects/effects-at-boundaries.md)、[認可は保護対象に触れる前に、操作と個々の対象の両方で評価する](../concerns/authorization/evaluate-at-entry.md)、[信頼境界を越える通信は、相手を認証する暗号化された経路で行う](../concerns/cryptography/encrypted-transport.md)、[上限に達したエンドポイントは新しい流入を明示的に拒み、受領済みと誤認させない](../concerns/resilience/admission-control.md)、[公開の操作が受け付ける要求と返す集合の大きさを、契約に書いた上限と許可する条件に限る](../concerns/apis/bounded-operations.md)、[再試行は、一回の実行の中と、実行をまたぐ再実行のそれぞれで一箇所に置き、全体の試行回数を一つの上限で数える](../concerns/resilience/retry-budget.md)、[現に要求されていない要素を作らず、共通化は知識の一致で決める](../principles/scope/no-speculation.md)
- [手元で使う成果物と配る成果物は一つの実装にし、配布の経路ごとの違いはビルドの入力で組み立てる](./skeleton/deploy/layout.md#手元で使う成果物と配る成果物は一つの実装にし配布の経路ごとの違いはビルドの入力で組み立てる): [現に要求されていない要素を作らず、共通化は知識の一致で決める](../principles/scope/no-speculation.md)、[実行主体には用途に必要な権限だけを与える](../concerns/authorization/least-privilege.md)
- [配布する成果物の署名、SBOM、来歴は、配布形態ごとに次の手段で同じビルドから作り、deploy/provenance に置く](./skeleton/deploy/layout.md#配布する成果物の署名sbom来歴は配布形態ごとに次の手段で同じビルドから作りdeployprovenance-に置く): [配布する成果物は、受け取る側が使う前に出所と改ざんされていないことを検証できる形で渡す](../concerns/distribution/supply-chain-assurance.md)、[配布するバイナリとイメージには、部品表と来歴を添える](../concerns/distribution/distributed-artifact-provenance.md)
- [配るバージョンはバージョン番号とダイジェストで一意にし、タグを付け直さず、直すときは新しいバージョンを作る](./skeleton/deploy/layout.md#配るバージョンはバージョン番号とダイジェストで一意にしタグを付け直さず直すときは新しいバージョンを作る): [配布したバージョンは付け直さず、変えるときは新しいバージョンを出す](../concerns/distribution/immutable-published-versions.md)
- [配布経路が更新を届けるならそれに任せ、届けない成果物には署名を検証する自動更新の配布先を宣言する](./skeleton/deploy/layout.md#配布経路が更新を届けるならそれに任せ届けない成果物には署名を検証する自動更新の配布先を宣言する): [配布した成果物には、修正を受け取る側へ届ける経路を用意する](../concerns/distribution/fix-delivery-for-distributed.md)、[配布する成果物は、受け取る側が使う前に出所と改ざんされていないことを検証できる形で渡す](../concerns/distribution/supply-chain-assurance.md)
- [所有者が運用するデプロイ先へは成果物をダイジェストで指定してデプロイし、デプロイする成果物の SBOM を脆弱性の検査に使う](./skeleton/deploy/layout.md#所有者が運用するデプロイ先へは成果物をダイジェストで指定してデプロイしデプロイする成果物の-sbom-を脆弱性の検査に使う): [既知の脆弱性は影響と到達可能性で扱いを決める](../principles/dependencies/known-vulnerabilities.md)、[依存するコンポーネントのバージョンを固定する](../principles/dependencies/pinned-dependencies.md)
- [deploy は成果物と、その起動と設定の公開契約だけを入力にする](./skeleton/deploy/layout.md#deploy-は成果物とその起動と設定の公開契約だけを入力にする): [依存は変わりにくい方針へ一方向に向け、循環を作らない](../principles/modularity/stable-abstract-dependencies.md)
- [デプロイ先は宣言で定義し、同じ宣言から同じデプロイ先を再現する](./skeleton/deploy/layout.md#デプロイ先は宣言で定義し同じ宣言から同じデプロイ先を再現する): [一つの事実の正本を一箇所に置き、他の場所からは識別子で指す](../principles/data/one-source-per-fact.md)、[デプロイ先を丸ごと失っても別の場所に再構築できるよう、再構築に必要なものとツールを、失うデプロイ先の外に置く](../concerns/recovery/rebuild-from-loss.md)、[業務モデルは変更を求める役割と理由で分け、形の似たデータや処理を理由にまとめない](../principles/modularity/split-by-change-reason.md)、[反映の前に変わる内容を読み、定義の外で本番を変える操作は確認を通して実行の記録を残す](../process/release.md#反映の前に変わる内容を読み定義の外で本番を変える操作は確認を通して実行の記録を残す)
- [delivery はバージョンを付けた不変の成果物を望ましい状態として反映し、戻すときは前のバージョンの宣言へ戻す](./skeleton/deploy/layout.md#delivery-はバージョンを付けた不変の成果物を望ましい状態として反映し戻すときは前のバージョンの宣言へ戻す): [変更の各ステップは、セーフティネットの検査が通る状態を保ったまま、そのまま戻せる大きさにする](../principles/change/incremental-reversible-change.md)、[スキーマの移行は所有者ごとの forward-only の集合にし、各集合を一つのプロセスが直列に適用する](../concerns/migration/migration-applier.md)、[反映の前に、戻す先の成果物とデプロイの宣言を取得できることを確かめる](../process/release.md#反映の前に戻す先の成果物とデプロイの宣言を取得できることを確かめる)
- [シークレットは deploy/secrets に暗号化して置き、宣言には参照を置く](./skeleton/deploy/layout.md#シークレットは-deploysecrets-に暗号化して置き宣言には参照を置く): [シークレットは平文で保存せず、設定には参照を置く](../concerns/secrets/secret-storage.md)
- [自作すると決めた技術契約を、機構ごとのフォルダに要る層だけで置く](./skeleton/libs/layout.md#自作すると決めた技術契約を機構ごとのフォルダに要る層だけで置く): [目的を満たす手段は、作らない、既にあるものを使う、依存を足す、新しく実装する、の順で、要件を満たす最初のステップから選ぶ](../principles/scope/reuse-before-new.md)、[置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)
- [機構は公開 domain と application だけを外へ見せ、業務と core を参照せず、機構のあいだを循環させない](./skeleton/libs/layout.md#機構は公開-domain-と-application-だけを外へ見せ業務と-core-を参照せず機構のあいだを循環させない): [モジュールは変わりやすい決定を隠し、目的を表す最小の契約だけを公開する](../principles/modularity/information-hiding.md)、[依存は変わりにくい方針へ一方向に向け、循環を作らない](../principles/modularity/stable-abstract-dependencies.md)、[繰り返し破られた制約と破れると守るものが壊れる制約は、判定できる最も内側の機械検査に固定し、迂回できない入口で強制する](../principles/verification/machine-enforced-constraints.md)
- [自分の実行ファイルを子プロセスとして使う技術機構は、子のエントリポイントを機構の公開 API に置く](./skeleton/libs/layout.md#自分の実行ファイルを子プロセスとして使う技術機構は子のエントリポイントを機構の公開-api-に置く): [業務モデルは変更を求める役割と理由で分け、形の似たデータや処理を理由にまとめない](../principles/modularity/split-by-change-reason.md)
- [コンパイル時の検査と生成のツールは libs の機構に置き、使う側のビルド設定の共通のエントリポイントで一度だけ取り込む](./skeleton/libs/layout.md#コンパイル時の検査と生成のツールは-libs-の機構に置き使う側のビルド設定の共通のエントリポイントで一度だけ取り込む): [繰り返し破られた制約と破れると守るものが壊れる制約は、判定できる最も内側の機械検査に固定し、迂回できない入口で強制する](../principles/verification/machine-enforced-constraints.md)
- [機構は対象プロジェクトの中と配布で同じ実装を使う](./skeleton/libs/layout.md#機構は対象プロジェクトの中と配布で同じ実装を使う): [モジュールは変わりやすい決定を隠し、目的を表す最小の契約だけを公開する](../principles/modularity/information-hiding.md)、[現に要求されていない要素を作らず、共通化は知識の一致で決める](../principles/scope/no-speculation.md)
- [独立したリポジトリの機構は、出所を記録して libs/\<mechanism\> のパスへ取り込む](./skeleton/libs/layout.md#独立したリポジトリの機構は出所を記録して-libsmechanism-のパスへ取り込む): [依存するコンポーネントのバージョンを固定する](../principles/dependencies/pinned-dependencies.md)、[置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)
- [各 host は adapters と composition の二つの単位を持ち、host 固有の処理をそこに閉じる](./skeleton/runtimes/README.md#各-host-は-adapters-と-composition-の二つの単位を持ちhost-固有の処理をそこに閉じる): [外界との接点は、技術でなく目的で名付けた port にする](../principles/modularity/purpose-driven-ports.md)、[具体の選択はコンポジションルートだけが行い、構成要素は依存を型に現れる形で受け取る](../principles/modularity/composition-root.md)、[置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)
- [host が core を使う形は、remote、プロセス内、埋め込みの surface の同梱の三つから選ぶ](./skeleton/runtimes/README.md#host-が-core-を使う形はremoteプロセス内埋め込みの-surface-の同梱の三つから選ぶ): [モジュールは変わりやすい決定を隠し、目的を表す最小の契約だけを公開する](../principles/modularity/information-hiding.md)、[仕組みは前提が成り立つものだけを置き、その重さを利用者と寿命と変更の頻度に合わせる](../principles/scope/proportional-mechanisms.md)
- [同梱した埋め込みの surface は composition が起動から終了後の後始末までを受け持ち、readiness が整う前と停止の後は要求を渡さない](./skeleton/runtimes/README.md#同梱した埋め込みの-surface-は-composition-が起動から終了後の後始末までを受け持ちreadiness-が整う前と停止の後は要求を渡さない): [開始した処理には所有者を定め、所有者はすべての子を待ち合わせてから終わる](../concerns/concurrency/structured-concurrency.md)、[停止のシグナルで受付をやめ、ジョブをコミット済みか再実行できる状態にして終える](../concerns/lifecycle/graceful-shutdown.md)、[テストが含む範囲は、確かめる性質を壊しうる原因をすべて含む最も小さい範囲にする](../concerns/test-code/test-scope-by-failure-causes.md)
- [web は core を remote で使い、ブラウザの中で動かす要件があるときだけプロセス内の形を使う](./skeleton/runtimes/README.md#web-は-core-を-remote-で使いブラウザの中で動かす要件があるときだけプロセス内の形を使う): [仕組みは前提が成り立つものだけを置き、その重さを利用者と寿命と変更の頻度に合わせる](../principles/scope/proportional-mechanisms.md)、[外界との接点は、技術でなく目的で名付けた port にする](../principles/modularity/purpose-driven-ports.md)
- [ide は core をプロセス内に組み立てず、ローカルの関心は同梱した埋め込みの surface に任せる](./skeleton/runtimes/README.md#ide-は-core-をプロセス内に組み立てずローカルの関心は同梱した埋め込みの-surface-に任せる): [外界との接点は、技術でなく目的で名付けた port にする](../principles/modularity/purpose-driven-ports.md)、[業務の判断を副作用のないコアに集め、入出力を外側のシェルに置く](../principles/effects/effects-at-boundaries.md)
- [core は remote で使い、実行コンテキストごとのエントリポイントを composition に置く](./skeleton/runtimes/browser-extension/layout.md#core-は-remote-で使い実行コンテキストごとのエントリポイントを-composition-に置く): [外界との接点は、技術でなく目的で名付けた port にする](../principles/modularity/purpose-driven-ports.md)、[開始した処理には所有者を定め、所有者はすべての子を待ち合わせてから終わる](../concerns/concurrency/structured-concurrency.md)
- [実行コンテキスト間のメッセージは、受信側の adapter が送信元と操作と宛先を検証してから、限定した操作へマッピングする](./skeleton/runtimes/browser-extension/layout.md#実行コンテキスト間のメッセージは受信側の-adapter-が送信元と操作と宛先を検証してから限定した操作へマッピングする): [信頼境界を越える入力は、一箇所で検証済みの型へ変換してから使う](../principles/types/parse-at-boundary.md)、[信頼境界の外へ公開するエントリポイントは必要なものだけにする](../concerns/threats/minimal-attack-surface.md)
- [資格情報を保持する adapter は host が信頼する実行コンテキストに置き、コンテンツスクリプト、ページ、extension、viewer へ渡さない](./skeleton/runtimes/browser-extension/layout.md#資格情報を保持する-adapter-は-host-が信頼する実行コンテキストに置きコンテンツスクリプトページextensionviewer-へ渡さない): [シークレットの値を、それを使うコンポーネントの外へ出さない](../concerns/secrets/sealed-secret-type.md)、[シークレットは平文で保存せず、設定には参照を置く](../concerns/secrets/secret-storage.md)、[実行主体には用途に必要な権限だけを与える](../concerns/authorization/least-privilege.md)
- [対象の OS のすべてで同じ viewer と core を動かし、OS ごとの差は adapters と composition に閉じる](./skeleton/runtimes/desktop/layout.md#対象の-os-のすべてで同じ-viewer-と-core-を動かしos-ごとの差は-adapters-と-composition-に閉じる): [置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)、[外界との接点は、技術でなく目的で名付けた port にする](../principles/modularity/purpose-driven-ports.md)
- [WebView と host のあいだの IPC は contracts/protocol に置き、host の技術的な操作は adapters に置く](./skeleton/runtimes/desktop/layout.md#webview-と-host-のあいだの-ipc-は-contractsprotocol-に置きhost-の技術的な操作は-adapters-に置く): [契約の両端のコードは一つの契約の正本から導き、導いた結果を手で補わない](../concerns/contracts/single-contract-source.md)、[外界との接点は、技術でなく目的で名付けた port にする](../principles/modularity/purpose-driven-ports.md)
- [シェルと同梱するバックエンドは、一つの配布と更新の単位にする](./skeleton/runtimes/desktop/layout.md#シェルと同梱するバックエンドは一つの配布と更新の単位にする): [実在する利用者が依存する形は、互換を保つか、利用者を移行してから変える](../concerns/contracts/keep-contracts-for-real-consumers.md)、[配布した成果物には、修正を受け取る側へ届ける経路を用意する](../concerns/distribution/fix-delivery-for-distributed.md)
- [viewer を共有し、ローカルの core は同じプロセスに組み込む](./skeleton/runtimes/mobile/layout.md#viewer-を共有しローカルの-core-は同じプロセスに組み込む): [置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)、[仕組みは前提が成り立つものだけを置き、その重さを利用者と寿命と変更の頻度に合わせる](../principles/scope/proportional-mechanisms.md)
- [OS による中断と強制終了の後は、コミット済みの状態から回復する](./skeleton/runtimes/mobile/layout.md#os-による中断と強制終了の後はコミット済みの状態から回復する): [シグナルのない停止の後も、コミット済みの状態と冪等な再実行で回復できる](../concerns/lifecycle/crash-tolerance.md)
- [配布するなら、シェル、ネイティブライブラリ、その依存ライブラリを一つの成果物にし、開発環境の無い端末での検査を持つ](./skeleton/runtimes/mobile/layout.md#配布するならシェルネイティブライブラリその依存ライブラリを一つの成果物にし開発環境の無い端末での検査を持つ): [テストが含む範囲は、確かめる性質を壊しうる原因をすべて含む最も小さい範囲にする](../concerns/test-code/test-scope-by-failure-causes.md)、[実行主体には用途に必要な権限だけを与える](../concerns/authorization/least-privilege.md)
- [コンポジションルートはプロセスごとに一つにし、surface が所有する](./skeleton/surfaces/README.md#コンポジションルートはプロセスごとに一つにしsurface-が所有する): [具体の選択はコンポジションルートだけが行い、構成要素は依存を型に現れる形で受け取る](../principles/modularity/composition-root.md)
- [エントリポイントは業務判断を持たず、core の公開エントリポイントか remote の操作へ渡す](./skeleton/surfaces/README.md#エントリポイントは業務判断を持たずcore-の公開エントリポイントか-remote-の操作へ渡す): [業務の判断を副作用のないコアに集め、入出力を外側のシェルに置く](../principles/effects/effects-at-boundaries.md)
- [資格情報の検証は、core を埋め込む surface のコンポジションルートに一つ置き、ホストされる surface には置かない](./skeleton/surfaces/README.md#資格情報の検証はcore-を埋め込む-surface-のコンポジションルートに一つ置きホストされる-surface-には置かない): [資格情報は信頼境界ごとに一箇所で検証してから主体を特定する](../concerns/authentication/credential-to-subject.md)、[業務の処理へは認証の型でなく、操作に要る業務の識別子を渡す](../concerns/authentication/subject-as-business-input.md)
- [host ごとの違いは runtimes にある host の実装に置き、ホストされる surface では host によって分岐しない](./skeleton/surfaces/README.md#host-ごとの違いは-runtimes-にある-host-の実装に置きホストされる-surface-では-host-によって分岐しない): [外界との接点は、技術でなく目的で名付けた port にする](../principles/modularity/purpose-driven-ports.md)
- [console の単位は commands と composition に分け、起動は `main` から一方向に流す](./skeleton/surfaces/console/layout.md#console-の単位は-commands-と-composition-に分け起動は-main-から一方向に流す): [置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)、[具体の選択はコンポジションルートだけが行い、構成要素は依存を型に現れる形で受け取る](../principles/modularity/composition-root.md)
- [機械向けの出力の型を公開契約として定義する](./skeleton/surfaces/console/layout.md#機械向けの出力の型を公開契約として定義する): [実在する利用者が依存する形は、互換を保つか、利用者を移行してから変える](../concerns/contracts/keep-contracts-for-real-consumers.md)
- [起動主体の資格情報は、console が触れるデータの持ち主によって検証の場所を決める](./skeleton/surfaces/console/layout.md#起動主体の資格情報はconsole-が触れるデータの持ち主によって検証の場所を決める): [資格情報は信頼境界ごとに一箇所で検証してから主体を特定する](../concerns/authentication/credential-to-subject.md)
- [組み立てと起動](./skeleton/surfaces/console/layout.md#組み立てと起動): [具体の選択はコンポジションルートだけが行い、構成要素は依存を型に現れる形で受け取る](../principles/modularity/composition-root.md)、[実行のメタデータだけをエントリポイントで一度作り、由来と寿命を保って伝える](../concerns/observability/unified-request-context.md)
- [埋め込み surface の単位は endpoints と composition に分ける](./skeleton/surfaces/embedded/layout.md#埋め込み-surface-の単位は-endpoints-と-composition-に分ける): [置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)、[具体の選択はコンポジションルートだけが行い、構成要素は依存を型に現れる形で受け取る](../principles/modularity/composition-root.md)
- [host が信頼するコード以外から届く要求は、同じプロセスでも composition の認証の境界と生成したディスパッチの検証を通す](./skeleton/surfaces/embedded/layout.md#host-が信頼するコード以外から届く要求は同じプロセスでも-composition-の認証の境界と生成したディスパッチの検証を通す): [資格情報は信頼境界ごとに一箇所で検証してから主体を特定する](../concerns/authentication/credential-to-subject.md)、[信頼境界を越える入力は、一箇所で検証済みの型へ変換してから使う](../principles/types/parse-at-boundary.md)
- [host は readiness を確かめてから要求を振り分け、停止時には実行中の要求の完了を待つ](./skeleton/surfaces/embedded/layout.md#host-は-readiness-を確かめてから要求を振り分け停止時には実行中の要求の完了を待つ): [liveness は自身の状態だけで判定し、外部依存は readiness で示す](../concerns/lifecycle/liveness-vs-readiness.md)、[停止のシグナルで受付をやめ、ジョブをコミット済みか再実行できる状態にして終える](../concerns/lifecycle/graceful-shutdown.md)、[リソースはすべての終了経路で、それを使う子の待ち合わせ（join）の後に解放する](../concerns/concurrency/resource-release.md)
- [host は要求を振り分けるだけで、業務判断とマッピングを重複して持たない](./skeleton/surfaces/embedded/layout.md#host-は要求を振り分けるだけで業務判断とマッピングを重複して持たない): [業務の判断を副作用のないコアに集め、入出力を外側のシェルに置く](../principles/effects/effects-at-boundaries.md)、[実行のメタデータだけをエントリポイントで一度作り、由来と寿命を保って伝える](../concerns/observability/unified-request-context.md)
- [extension の単位は features、shared、composition に分ける](./skeleton/surfaces/extension/layout.md#extension-の単位は-featuressharedcomposition-に分ける): [置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)、[具体の選択はコンポジションルートだけが行い、構成要素は依存を型に現れる形で受け取る](../principles/modularity/composition-root.md)
- [資格情報は host が取得して使い、extension と viewer の状態と port の型に入れない](./skeleton/surfaces/extension/layout.md#資格情報は-host-が取得して使いextension-と-viewer-の状態と-port-の型に入れない): [シークレットの値を、それを使うコンポーネントの外へ出さない](../concerns/secrets/sealed-secret-type.md)
- [port は目的と操作を表し、host の型を port と公開契約に入れない](./skeleton/surfaces/extension/layout.md#port-は目的と操作を表しhost-の型を-port-と公開契約に入れない): [外界との接点は、技術でなく目的で名付けた port にする](../principles/modularity/purpose-driven-ports.md)
- [core へは host が注入する接続で届き、extension は core を埋め込まない](./skeleton/surfaces/extension/layout.md#core-へは-host-が注入する接続で届きextension-は-core-を埋め込まない): [外界との接点は、技術でなく目的で名付けた port にする](../principles/modularity/purpose-driven-ports.md)
- [所有者だけが使う extension は、host が認めるローカルの読み込みで導入し、そのために権限を広げない](./skeleton/surfaces/extension/layout.md#所有者だけが使う-extension-はhost-が認めるローカルの読み込みで導入しそのために権限を広げない): [仕組みは前提が成り立つものだけを置き、その重さを利用者と寿命と変更の頻度に合わせる](../principles/scope/proportional-mechanisms.md)、[実行主体には用途に必要な権限だけを与える](../concerns/authorization/least-privilege.md)
- [server の単位は routes、authentication、throttle、bff、composition に分ける](./skeleton/surfaces/server/layout.md#server-の単位は-routesauthenticationthrottlebffcomposition-に分ける): [置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)、[具体の選択はコンポジションルートだけが行い、構成要素は依存を型に現れる形で受け取る](../principles/modularity/composition-root.md)
- [routes は生成した接続を登録するだけにし、マッピングを重ねない](./skeleton/surfaces/server/layout.md#routes-は生成した接続を登録するだけにしマッピングを重ねない): [情報は種類ごとに決めた一つの正本に置き、他の場所は投影か参照にする](../principles/documentation/information-owners.md)
- [セッション Cookie とアクセストークンは、authentication の一つの境界で検証する](./skeleton/surfaces/server/layout.md#セッション-cookie-とアクセストークンはauthentication-の一つの境界で検証する): [資格情報は信頼境界ごとに一箇所で検証してから主体を特定する](../concerns/authentication/credential-to-subject.md)
- [BFF はトークンをサーバー側に置き、トークンブローカーは利用者の代わりに API を呼ぶときだけ置く](./skeleton/surfaces/server/layout.md#bff-はトークンをサーバー側に置きトークンブローカーは利用者の代わりに-api-を呼ぶときだけ置く): [ID プロバイダーから戻るログインの応答は、自分が始めた要求への、自分宛ての応答だと確かめてから受け、使うトークンだけを保持する](../concerns/authentication/idp-login-response.md)、[ブラウザのセッションはサーバー側に状態を置いて推測できない識別子だけを渡し、状態の変更では偽造された要求を拒む](../concerns/authentication/browser-session.md)、[ID プロバイダーでのログアウトの後にセッションが使える期間を限る](../concerns/authentication/idp-logout-bounds-session.md)、[シークレットの値を、それを使うコンポーネントの外へ出さない](../concerns/secrets/sealed-secret-type.md)
- [画面の種類ごとのエンドポイントは、必要な応答の形か認証フローが種類ごとに違うときだけ分け、業務ルールを持たせない](./skeleton/surfaces/server/layout.md#画面の種類ごとのエンドポイントは必要な応答の形か認証フローが種類ごとに違うときだけ分け業務ルールを持たせない): [業務モデルは変更を求める役割と理由で分け、形の似たデータや処理を理由にまとめない](../principles/modularity/split-by-change-reason.md)、[仕組みは前提が成り立つものだけを置き、その重さを利用者と寿命と変更の頻度に合わせる](../principles/scope/proportional-mechanisms.md)
- [認証プロトコルのエンドポイントは、業務の操作でない匿名のエンドポイントとして routes に宣言する](./skeleton/surfaces/server/layout.md#認証プロトコルのエンドポイントは業務の操作でない匿名のエンドポイントとして-routes-に宣言する): [判定できない要求と、保護の定めのないエンドポイントは拒否する](../concerns/authorization/default-deny.md)、[ID プロバイダーから戻るログインの応答は、自分が始めた要求への、自分宛ての応答だと確かめてから受け、使うトークンだけを保持する](../concerns/authentication/idp-login-response.md)
- [影響の大きい操作は、認可の宣言と同じ場所で再確認のマーカーを付け、認証の時刻で確かめる](./skeleton/surfaces/server/layout.md#影響の大きい操作は認可の宣言と同じ場所で再確認のマーカーを付け認証の時刻で確かめる): [悪用されると影響の大きい操作の直前に、本人であることを確かめ直す](../concerns/authentication/reconfirm-high-impact-operations.md)
- [レート制限のキーと重みは throttle の adapter に置き、カウンターはプロセスの外の一時データのストアに置く](./skeleton/surfaces/server/layout.md#レート制限のキーと重みは-throttle-の-adapter-に置きカウンターはプロセスの外の一時データのストアに置く): [上限に達したエンドポイントは新しい流入を明示的に拒み、受領済みと誤認させない](../concerns/resilience/admission-control.md)、[制御できない入力に対して、流入と同時実行と滞留に上限を置く](../concerns/resilience/bounded-concurrency-backpressure.md)、[共有するエンドポイントの量の上限は呼び出し主体ごとにコストで数え、超えたらどの上限に当たったかと待つ時間を返す](../concerns/resilience/client-quotas.md)
- [組み立てと起動](./skeleton/surfaces/server/layout.md#組み立てと起動): [具体の選択はコンポジションルートだけが行い、構成要素は依存を型に現れる形で受け取る](../principles/modularity/composition-root.md)、[実行のメタデータだけをエントリポイントで一度作り、由来と寿命を保って伝える](../concerns/observability/unified-request-context.md)、[liveness は自身の状態だけで判定し、外部依存は readiness で示す](../concerns/lifecycle/liveness-vs-readiness.md)、[停止のシグナルで受付をやめ、ジョブをコミット済みか再実行できる状態にして終える](../concerns/lifecycle/graceful-shutdown.md)
- [viewer は app、pages、widgets、features、entities、shared の層に分け、参照を下へだけ向ける](./skeleton/surfaces/viewer/layout.md#viewer-は-apppageswidgetsfeaturesentitiesshared-の層に分け参照を下へだけ向ける): [置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)、[業務モデルは変更を求める役割と理由で分け、形の似たデータや処理を理由にまとめない](../principles/modularity/split-by-change-reason.md)、[仕組みは前提が成り立つものだけを置き、その重さを利用者と寿命と変更の頻度に合わせる](../principles/scope/proportional-mechanisms.md)
- [viewer は host の API を参照せず、通信と観測の収集を ui port で受ける](./skeleton/surfaces/viewer/layout.md#viewer-は-host-の-api-を参照せず通信と観測の収集を-ui-port-で受ける): [外界との接点は、技術でなく目的で名付けた port にする](../principles/modularity/purpose-driven-ports.md)
- [viewer はクライアントで描画し、初回の表示か検索インデックスが要件になったときだけサーバーで描画する](./skeleton/surfaces/viewer/layout.md#viewer-はクライアントで描画し初回の表示か検索インデックスが要件になったときだけサーバーで描画する): [仕組みは前提が成り立つものだけを置き、その重さを利用者と寿命と変更の頻度に合わせる](../principles/scope/proportional-mechanisms.md)、[認可は保護対象に触れる前に、操作と個々の対象の両方で評価する](../concerns/authorization/evaluate-at-entry.md)
- [状態は正本の所在と寿命で分けて置く](./skeleton/surfaces/viewer/layout.md#状態は正本の所在と寿命で分けて置く): [取得キャッシュは、依存する正本、許す古さ、無効化の対象を定めた結果だけに置き、古さをその範囲に収める](../concerns/caching/bounded-staleness.md)、[情報は種類ごとに決めた一つの正本に置き、他の場所は投影か参照にする](../principles/documentation/information-owners.md)
- [一覧と詳細は、ルートを分けるなら別のページに、並置するなら一つのページのウィジェットにし、一覧の条件を URL に置く](./skeleton/surfaces/viewer/layout.md#一覧と詳細はルートを分けるなら別のページに並置するなら一つのページのウィジェットにし一覧の条件を-url-に置く): [画面の構成と遷移を作業の流れに沿わせ、戻っても作業の文脈を失わせない](../concerns/presentation/workflow-aligned-navigation.md)
- [選択肢は入力先の操作が公開する集合から ui port で受け、区分は識別子で送る](./skeleton/surfaces/viewer/layout.md#選択肢は入力先の操作が公開する集合から-ui-port-で受け区分は識別子で送る): [候補が決まっている値は自由入力でなく選択で受け、連動する選択肢は成り立つ組み合わせだけを出す](../concerns/interaction/constrained-input.md)、[同じ目的の入力、表示、操作の後の遷移は、どの画面でも同じコンポーネントと同じ振る舞いにする](../concerns/interaction/consistent-components.md)
- [見た目の値はデザイントークンに集め、振る舞いはヘッドレスのコンポーネントに置く](./skeleton/surfaces/viewer/layout.md#見た目の値はデザイントークンに集め振る舞いはヘッドレスのコンポーネントに置く): [同じ目的の入力、表示、操作の後の遷移は、どの画面でも同じコンポーネントと同じ振る舞いにする](../concerns/interaction/consistent-components.md)、[すべての操作にキーボードで到達できるようにしてフォーカスを抜けられない場所に閉じ込めず、自前のコンポーネントのキーボード操作は慣習のパターンに合わせ、閉じたときはフォーカスを起点へ戻す](../concerns/accessibility/keyboard-operation.md)
- [文言は単一のロケールで作り、多言語化は要求が現れたときに足す](./skeleton/surfaces/viewer/layout.md#文言は単一のロケールで作り多言語化は要求が現れたときに足す): [現に要求されていない要素を作らず、共通化は知識の一致で決める](../principles/scope/no-speculation.md)、[UI の文言はコンポーネントのコードから分けて一つのリソースに集め、文言の変更をコンポーネントの変更とは別に修正して確認できるようにする](../concerns/localization/message-resources.md)
- [worker の単位は jobs、queue、schedule、composition に分ける](./skeleton/surfaces/worker/layout.md#worker-の単位は-jobsqueueschedulecomposition-に分ける): [置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)、[具体の選択はコンポジションルートだけが行い、構成要素は依存を型に現れる形で受け取る](../principles/modularity/composition-root.md)
- [バックグラウンド処理は、リクエスト処理と計算資源か停止を分けたいときだけ worker のプロセスに分ける](./skeleton/surfaces/worker/layout.md#バックグラウンド処理はリクエスト処理と計算資源か停止を分けたいときだけ-worker-のプロセスに分ける): [仕組みは前提が成り立つものだけを置き、その重さを利用者と寿命と変更の頻度に合わせる](../principles/scope/proportional-mechanisms.md)、[デプロイの単位は一つから始め、求める品質特性が部分ごとに違うときだけ分ける](../principles/architecture/deployment-units.md)
- [業務上の時刻の予約は、予約時刻と冪等キーを持つジョブとして永続化したキューに置く](./skeleton/surfaces/worker/layout.md#業務上の時刻の予約は予約時刻と冪等キーを持つジョブとして永続化したキューに置く): [同じ意図の再実行では、意図を識別するキーで重複を見分け、副作用が一度だけ起きるようにする](../concerns/idempotency/idempotent-operations.md)
- [schedule は、起動の宣言にある周期の式から予定時刻を得て、予定時刻のキーと処理済みの予定時刻を冪等性を記録するストアに置く](./skeleton/surfaces/worker/layout.md#schedule-は起動の宣言にある周期の式から予定時刻を得て予定時刻のキーと処理済みの予定時刻を冪等性を記録するストアに置く): [定時のジョブは、停止中に過ぎた予定時刻を再開の後に数え上げ、必要な分を実行するか、捨ててよいと決めた分だけを捨てる](../concerns/workflow/missed-schedule-recovery.md)、[同じ意図の再実行では、意図を識別するキーで重複を見分け、副作用が一度だけ起きるようにする](../concerns/idempotency/idempotent-operations.md)
- [非同期のジョブは、投入時のリクエストで検証したテナントをペイロードで運び、実行時に別の値から決めない](./skeleton/surfaces/worker/layout.md#非同期のジョブは投入時のリクエストで検証したテナントをペイロードで運び実行時に別の値から決めない): [テナントは検証した資格情報から決め、全ての読み書きと非同期のジョブに含める](../concerns/tenancy/tenant-isolation.md)
- [組み立てと起動](./skeleton/surfaces/worker/layout.md#組み立てと起動): [具体の選択はコンポジションルートだけが行い、構成要素は依存を型に現れる形で受け取る](../principles/modularity/composition-root.md)、[資格情報は信頼境界ごとに一箇所で検証してから主体を特定する](../concerns/authentication/credential-to-subject.md)、[実行のメタデータだけをエントリポイントで一度作り、由来と寿命を保って伝える](../concerns/observability/unified-request-context.md)、[liveness は自身の状態だけで判定し、外部依存は readiness で示す](../concerns/lifecycle/liveness-vs-readiness.md)
- [ルートの tests は区分の下をサイズで分け、区分もサイズのフォルダもテストがあるときだけ作る](./skeleton/tests/layout.md#ルートの-tests-は区分の下をサイズで分け区分もサイズのフォルダもテストがあるときだけ作る): [置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)
- [サイズはテストが実際に使う実行環境の範囲で決め、同じテストを複数のサイズに置かない](./skeleton/tests/layout.md#サイズはテストが実際に使う実行環境の範囲で決め同じテストを複数のサイズに置かない): [テストが含む範囲は、確かめる性質を壊しうる原因をすべて含む最も小さい範囲にする](../concerns/test-code/test-scope-by-failure-causes.md)、[テストは実行の順序と環境から独立して同じ結果を返すようにし、フレーキーなテストは期限と担当者を付けて隔離し、原因を取り除いてから戻す](../concerns/test-code/deterministic-tests.md)
- [テストの置き場は、確かめる性質を壊しうる原因の範囲で選ぶ](./skeleton/tests/layout.md#テストの置き場は確かめる性質を壊しうる原因の範囲で選ぶ): [テストが含む範囲は、確かめる性質を壊しうる原因をすべて含む最も小さい範囲にする](../concerns/test-code/test-scope-by-failure-causes.md)
- [性能の計測と構造の静的検査は、機能の合否を判定するテストと別の区分に置く](./skeleton/tests/layout.md#性能の計測と構造の静的検査は機能の合否を判定するテストと別の区分に置く): [分析は受入から切り離し、リソースの上限の中で実行する](../process/checks.md#分析は受入から切り離しリソースの上限の中で実行する)、[テストが含む範囲は、確かめる性質を壊しうる原因をすべて含む最も小さい範囲にする](../concerns/test-code/test-scope-by-failure-causes.md)、[運用するシステムは、利用者から見た成功、遅延、容量の目標を観測できる比で定め、対策と変更の速さをその目標で決める](../concerns/service-levels/service-level-objectives.md)、[性能は目標の指標で、本番に近い負荷の形と状態で測り、目標を外れ始める負荷を知る](../concerns/service-levels/performance-measurement.md)、[性能の劣化の閾値は変更の無い実行でのばらつきの幅より大きく置き、ばらつきの小さい量だけを受入の判定に使う](../concerns/service-levels/performance-regression-detection.md)、[繰り返し破られた制約と破れると守るものが壊れる制約は、判定できる最も内側の機械検査に固定し、迂回できない入口で強制する](../principles/verification/machine-enforced-constraints.md)
- [業務の受入の例は conformance に置き、公開エントリポイント越しに実行する](./skeleton/tests/layout.md#業務の受入の例は-conformance-に置き公開エントリポイント越しに実行する): [業務の受入条件は、拒否と境界値を含めた実行可能な例に書き、修正では同じ例を更新する](../principles/verification/executable-specification.md)
- [一つの対象に閉じるテストダブルとフィクスチャはそのテストの近くに置き、共有するものはルートの tests に置く](./skeleton/tests/layout.md#一つの対象に閉じるテストダブルとフィクスチャはそのテストの近くに置き共有するものはルートの-tests-に置く): [テストダブルは自分の語彙で定義した外部の境界に限って置き、振る舞いを持つ代替は実物との差を確かめる検査と組にする](../concerns/test-code/test-doubles-at-external-edges.md)、[テストは結果を左右する入力を本文に明示し、失敗したときに期待、実際、入力を出力する](../concerns/test-code/self-explaining-tests.md)
- [テストの置き場の外にあるテストオラクルは、ルートの `.gitattributes` に `judge` 属性で宣言する](./skeleton/tests/layout.md#テストの置き場の外にあるテストオラクルはルートの-gitattributes-に-judge-属性で宣言する): [テストの置き場の外にあるテストオラクルは、比較元のバージョンからも読める宣言でバージョン管理の中に置く](../principles/verification/declared-test-oracles.md)、[変えたテストオラクルは、比較元の宣言から挙げて出所を添える](../process/checks.md#変えたテストオラクルは比較元の宣言から挙げて出所を添える)
- [ルートの tests は検証する対象の公開 API だけを参照し、ルートの他の単位と製品のコードはテストを参照しない](./skeleton/tests/layout.md#ルートの-tests-は検証する対象の公開-api-だけを参照しルートの他の単位と製品のコードはテストを参照しない): [依存は変わりにくい方針へ一方向に向け、循環を作らない](../principles/modularity/stable-abstract-dependencies.md)、[テストは公開のエントリポイントから外部で観測できる結果を単位にし、一つのテストで一つの結果を確かめる](../concerns/test-code/public-behavior-tests.md)

### SOPS

- [シークレットは SOPS で暗号化してリポジトリに置き、復号はデプロイ先で行う](./sops.md#シークレットは-sops-で暗号化してリポジトリに置き復号はデプロイ先で行う): [シークレットは平文で保存せず、設定には参照を置く](../concerns/secrets/secret-storage.md)、[シークレットは使う場所を把握して差し替えられるようにし、期限、失効、ローテーションは所有者が決める](../concerns/secrets/secret-lifecycle.md)、[シークレットの漏えいかその疑いは、所有者へ直ちに伝え、所有者が失効を決めたら削除より先に失効させる](../process/incident.md#シークレットの漏えいかその疑いは所有者へ直ちに伝え所有者が失効を決めたら削除より先に失効させる)

### Syft

- [SBOM は配る最終成果物から SPDX JSON で作り、成果物と同じビルドで添える](./syft.md#sbom-は配る最終成果物から-spdx-json-で作り成果物と同じビルドで添える): [配布するバイナリとイメージには、部品表と来歴を添える](../concerns/distribution/distributed-artifact-provenance.md)、[既知の脆弱性は影響と到達可能性で扱いを決める](../principles/dependencies/known-vulnerabilities.md)

### Testcontainers

- [結合テストのコンテナへは、起動時に割り当てられたホストとポートで接続し、コンテナをテストの終わりに破棄する](./testcontainers.md#結合テストのコンテナへは起動時に割り当てられたホストとポートで接続しコンテナをテストの終わりに破棄する): [テストは実行の順序と環境から独立して同じ結果を返すようにし、フレーキーなテストは期限と担当者を付けて隔離し、原因を取り除いてから戻す](../concerns/test-code/deterministic-tests.md)

### TLA+

- [状態遷移図、表、シナリオは、TLC が書き出した状態のグラフから出し、変数を省いた図の経路をシナリオにしない](./tla-plus.md#状態遷移図表シナリオはtlc-が書き出した状態のグラフから出し変数を省いた図の経路をシナリオにしない): [規則の組合せか操作の順序で結果が変わる仕様は、形式モデルを正本にし、そこから導いた図、表、シナリオを人が判定して未決の点を無くしてから、型とテストを導く](../principles/requirements/formal-model-as-specification.md)
- [要求が条件にする場面への到達は、場面を否定した性質を TLC に掛け、反例が出ることで確かめる](./tla-plus.md#要求が条件にする場面への到達は場面を否定した性質を-tlc-に掛け反例が出ることで確かめる): [形式モデルは、破れる条件を言える要求から最小の抽象で書き、安全性と活性を分け、合格には場面への到達、置いた仮定、状態の減らし方を添える](../principles/requirements/formal-model-scope.md)
- [実装のテストの操作列と期待する観測は、TLC が書き出した状態のグラフの遷移から作る](./tla-plus.md#実装のテストの操作列と期待する観測はtlc-が書き出した状態のグラフの遷移から作る): [状態を持つ対象は、実装と独立した参照モデルに対する操作列で、契約が保証する観測点ごとに比べて確かめる](../principles/verification/model-based-state-testing.md)、[規則の組合せか操作の順序で結果が変わる仕様は、形式モデルを正本にし、そこから導いた図、表、シナリオを人が判定して未決の点を無くしてから、型とテストを導く](../principles/requirements/formal-model-as-specification.md)

### TypeScript

- [Effect 型は、`Effect` の関数として遅延させ、`deferEffect` だけで作る](./typescript/connection.md#effect-型はeffect-の関数として遅延させdefereffect-だけで作る): [effect system を採るなら、副作用は遅延した記述にしてエントリポイントでだけ実行する](../principles/effects/effect-system.md)
- [`Effect` はエントリポイントで、期限のラッパーを通してだけ実行する](./typescript/connection.md#effect-はエントリポイントで期限のラッパーを通してだけ実行する): [effect system を採るなら、副作用は遅延した記述にしてエントリポイントでだけ実行する](../principles/effects/effect-system.md)
- [依存は `env` の型か引数で受け、時刻、乱数、通信の host API は adapter の中でだけ呼ぶ](./typescript/connection.md#依存は-env-の型か引数で受け時刻乱数通信の-host-api-は-adapter-の中でだけ呼ぶ): [具体の選択はコンポジションルートだけが行い、構成要素は依存を型に現れる形で受け取る](../principles/modularity/composition-root.md)、[処理がコアに属するかは、推移的な呼び出し先が実際に起こす副作用で決める](../principles/effects/transitive-effect-classification.md)
- [想定内の失敗は `Result` と判別共用体で返し、`unwrap` をテストの外で使わない](./typescript/connection.md#想定内の失敗は-result-と判別共用体で返しunwrap-をテストの外で使わない): [想定内の失敗は引数の型で消すか、その操作で起きうるものだけを戻り値の型に表す](../principles/failures/typed-expected-failures.md)
- [型で表せない前提は、`asserts` を戻り値の型に持つ検査関数で確かめ、外れた分岐は `never` で止める](./typescript/connection.md#型で表せない前提はasserts-を戻り値の型に持つ検査関数で確かめ外れた分岐は-never-で止める): [型で消せない前提と不変条件は、それに依存する地点で実行時に確かめ、違反はリリースビルドでも欠陥として止める](../principles/failures/runtime-invariant-checks.md)
- [キャンセルは `Err` にせず、シグナルの `reason` による拒否のまま返す](./typescript/connection.md#キャンセルは-err-にせずシグナルの-reason-による拒否のまま返す): [失敗の種類で後の処理を決める操作では、欠陥とキャンセルを失敗の型に混ぜず、別の結果として返す](../principles/failures/failure-defect-cancellation.md)
- [`throw` しうる API は、`Result.wrap` と `Result.wrapAsync` に渡す関数の中で呼ぶ](./typescript/connection.md#throw-しうる-api-はresultwrap-と-resultwrapasync-に渡す関数の中で呼ぶ): [失敗の種類で後の処理を決める操作では、欠陥とキャンセルを失敗の型に混ぜず、別の結果として返す](../principles/failures/failure-defect-cancellation.md)
- [型は PascalCase、値と関数は camelCase、ファイル名はケバブケースにし、整形は Oxfmt の既定に任せる](./typescript/conventions.md#型は-pascalcase値と関数は-camelcaseファイル名はケバブケースにし整形は-oxfmt-の既定に任せる): [置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)
- [保存と通信で使う表現の型名には、PascalCase の型名の末尾に役割の接尾辞を付ける](./typescript/conventions.md#保存と通信で使う表現の型名にはpascalcase-の型名の末尾に役割の接尾辞を付ける): [同じ概念の別の表現の型は、概念の名前に表現の役割の接尾辞を付けて区別する](../principles/naming/representation-suffixes.md)
- [ドキュメントコメントは TSDoc で書き、`@throws` は欠陥だけをリンクで示す](./typescript/conventions.md#ドキュメントコメントは-tsdoc-で書きthrows-は欠陥だけをリンクで示す): [ドキュメントコメントは、公開 API の宣言と、名前と型から契約が読めない非公開の宣言に、契約を書く](../principles/code/declaration-contracts.md)
- [キャンセルは `AbortSignal` で行い、下流の全ての I/O と待機へ渡す](./typescript/coordination.md#キャンセルは-abortsignal-で行い下流の全ての-io-と待機へ渡す): [キャンセルと期限は下流へ渡し、受けた処理は外部への新しい副作用を始めない](../concerns/concurrency/cooperative-cancellation.md)
- [中断できない書き込みと送信は、中止と競わせず、結果を待って観測する](./typescript/coordination.md#中断できない書き込みと送信は中止と競わせず結果を待って観測する): [途中で中断できない副作用とキャンセルで止まらない処理は、中断せずに完了させて結果を観測する](../concerns/concurrency/non-abandonable-effects.md)
- [期限はエントリポイントのラッパーで一度だけ作り、絶対時刻のまま下流へ渡す](./typescript/coordination.md#期限はエントリポイントのラッパーで一度だけ作り絶対時刻のまま下流へ渡す): [期限はエントリポイントで一度だけ決めて下流へ渡し、残り時間は単調時計で計る](../concerns/concurrency/deadline-propagation.md)、[キャンセルと期限は下流へ渡し、受けた処理は外部への新しい副作用を始めない](../concerns/concurrency/cooperative-cancellation.md)
- [中断の原因は、拒否の `name` でなく、どのシグナルが `aborted` かで決める](./typescript/coordination.md#中断の原因は拒否の-name-でなくどのシグナルが-aborted-かで決める): [期限はエントリポイントで一度だけ決めて下流へ渡し、残り時間は単調時計で計る](../concerns/concurrency/deadline-propagation.md)、[実行の終了は一つに決め、後から書き換えない](../concerns/concurrency/single-termination.md)
- [タスクグループは一つの `AbortController` に束ね、`Err` でも兄弟を止めて全ての子を待ち合わせる](./typescript/coordination.md#タスクグループは一つの-abortcontroller-に束ねerr-でも兄弟を止めて全ての子を待ち合わせる): [開始した処理には所有者を定め、所有者はすべての子を待ち合わせてから終わる](../concerns/concurrency/structured-concurrency.md)、[制御できない入力に対して、流入と同時実行と滞留に上限を置く](../concerns/resilience/bounded-concurrency-backpressure.md)
- [重い同期の計算は Web Worker へ移す](./typescript/coordination.md#重い同期の計算は-web-worker-へ移す): [操作に即時に反応し、システムの現状と結果を示す](../concerns/interaction/immediate-feedback.md)、[非同期の実行の中でブロックせず、ブロッキング処理と長い計算は上限のある別の実行単位へ隔離する](../concerns/concurrency/isolate-blocking-work.md)
- [購読とリソースの解除は `onCleanup` か `Disposable` に登録する](./typescript/coordination.md#購読とリソースの解除は-oncleanup-か-disposable-に登録する): [リソースはすべての終了経路で、それを使う子の待ち合わせ（join）の後に解放する](../concerns/concurrency/resource-release.md)
- [場合分けは判別共用体で表し、網羅を lint と `never` で確かめる](./typescript/formation.md#場合分けは判別共用体で表し網羅を-lint-と-never-で確かめる): [不正な状態の組み合わせを、型として構築できなくする](../principles/types/illegal-states-unrepresentable.md)
- [取り違えうる同じ構造の値は、ラッパーのクラスでなくブランドで区別し、構築を検証つきのファクトリに閉じる](./typescript/formation.md#取り違えうる同じ構造の値はラッパーのクラスでなくブランドで区別し構築を検証つきのファクトリに閉じる): [意味と規則を持つ値と集合は、その規則を所有する型に閉じ、型の内部の形は保証で決めない](../principles/types/meaning-in-types.md)
- [値の型は `readonly` で宣言し、外から受けた可変のオブジェクトはコピーしてから保持する](./typescript/formation.md#値の型は-readonly-で宣言し外から受けた可変のオブジェクトはコピーしてから保持する): [値は不変に扱い、処理を入力から出力を返す変換の合成で組む](../principles/effects/immutable-transformations.md)
- [型アサーションは、種類を分けた許可リストの箇所に限る](./typescript/formation.md#型アサーションは種類を分けた許可リストの箇所に限る): [信頼境界を越える入力は、一箇所で検証済みの型へ変換してから使う](../principles/types/parse-at-boundary.md)
- [Vite+ は組み込みのコマンドだけをルートのタスク定義から呼び、コンポーネントの設定を `vite.config.ts` に集める](./typescript/inspection.md#vite-は組み込みのコマンドだけをルートのタスク定義から呼びコンポーネントの設定を-viteconfigts-に集める): [置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)
- [型検査は TypeScript の `tsc` で行い、型検査と lint の警告を検証のコマンドでエラーにする](./typescript/inspection.md#型検査は-typescript-の-tsc-で行い型検査と-lint-の警告を検証のコマンドでエラーにする): [繰り返し破られた制約と破れると守るものが壊れる制約は、判定できる最も内側の機械検査に固定し、迂回できない入口で強制する](../principles/verification/machine-enforced-constraints.md)
- [テストファイルの集合を一つに定め、製品コードの検査から外す](./typescript/inspection.md#テストファイルの集合を一つに定め製品コードの検査から外す): [置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)
- [依存の向きと公開 API は、解決したインポートのエッジに規則を適用して止める](./typescript/inspection.md#依存の向きと公開-api-は解決したインポートのエッジに規則を適用して止める): [依存は変わりにくい方針へ一方向に向け、循環を作らない](../principles/modularity/stable-abstract-dependencies.md)
- [環境変数は設定を解決する一つのモジュールでだけ読む](./typescript/inspection.md#環境変数は設定を解決する一つのモジュールでだけ読む): [設定のソースと優先順位を一箇所で決め、環境変数を既定のソースにしない](../concerns/configuration/single-config-source.md)
- [大きさと複雑さのしきい値を lint で止め、緩めるときは理由を残す](./typescript/inspection.md#大きさと複雑さのしきい値を-lint-で止め緩めるときは理由を残す): [分割は凝集で決め、大きさのしきい値は見直しの契機に使う](../principles/modularity/split-by-cohesion.md)
- [汎用的な名前を Oxlint の `id-denylist` で拒む](./typescript/inspection.md#汎用的な名前を-oxlint-の-id-denylist-で拒む): [汎用語や番号で名付けず、値の意味と単位を表し、実体と違う型を示さない名前にする](../principles/naming/restrict-generic-names.md)
- [viewer と extension では、`console` への出力を Oxlint で止め、観測データをテレメトリの port から出す](./typescript/inspection.md#viewer-と-extension-ではconsole-への出力を-oxlint-で止め観測データをテレメトリの-port-から出す): [観測は名前と型の揃ったフィールドを持つイベントとして出し、事後に絞り込めるコンテキストと相関 ID を載せる](../concerns/observability/structured-events.md)
- [未使用のファイル、エクスポート、依存を、エントリポイントからの到達可能性で止める](./typescript/inspection.md#未使用のファイルエクスポート依存をエントリポイントからの到達可能性で止める): [現に要求されていない要素を作らず、共通化は知識の一致で決める](../principles/scope/no-speculation.md)
- [TypeScript が所有する公開 API の仕様は Cucumber.js で一度だけ実行し、ステップバインディングを突き合わせる](./typescript/inspection.md#typescript-が所有する公開-api-の仕様は-cucumberjs-で一度だけ実行しステップバインディングを突き合わせる): [業務の受入条件は、拒否と境界値を含めた実行可能な例に書き、修正では同じ例を更新する](../principles/verification/executable-specification.md)、[要件が存在を定める要素は、正本から導いた一覧と実在を突き合わせ、一覧が空なら失敗させる](../principles/verification/enumerate-required-elements.md)
- [カバレッジは分岐まで数え、未実行の箇所を探すために読む](./typescript/inspection.md#カバレッジは分岐まで数え未実行の箇所を探すために読む): [カバレッジとミューテーションの結果はテストオラクルの弱さを探す手掛かりにし、ゲートや目標にしない](../principles/verification/coverage-and-mutation-as-leads.md)
- [継続して行うブラウザの検査は Playwright Test に直接書き、結果は web-first assertion で待つ](./typescript/inspection.md#継続して行うブラウザの検査は-playwright-test-に直接書き結果は-web-first-assertion-で待つ): [テストは実行の順序と環境から独立して同じ結果を返すようにし、フレーキーなテストは期限と担当者を付けて隔離し、原因を取り除いてから戻す](../concerns/test-code/deterministic-tests.md)
- [表示までの時間は、ブラウザで入力と表示の時刻を測る結合テストで判定する](./typescript/inspection.md#表示までの時間はブラウザで入力と表示の時刻を測る結合テストで判定する): [操作に即時に反応し、システムの現状と結果を示す](../concerns/interaction/immediate-feedback.md)
- [ビジュアルテストのベースライン画像は実行環境のフィンガープリントと組でバージョン管理し、フィンガープリントが違えば比較しない](./typescript/inspection.md#ビジュアルテストのベースライン画像は実行環境のフィンガープリントと組でバージョン管理しフィンガープリントが違えば比較しない): [実行環境で結果が変わるベースラインは作成した環境のフィンガープリントと組でバージョン管理し、フィンガープリントが一致する環境でだけ比べる](../concerns/test-code/environment-bound-baselines.md)、[変えたテストオラクルは、比較元の宣言から挙げて出所を添える](../process/checks.md#変えたテストオラクルは比較元の宣言から挙げて出所を添える)、[受入は更新のフラグを付けずに実行し、ベースラインには比較元でも出る違反だけを足す](../process/checks.md#受入は更新のフラグを付けずに実行しベースラインには比較元でも出る違反だけを足す)
- [アクセシビリティは、axe の自動検査と Playwright の実測を描画の状態ごとに行う](./typescript/inspection.md#アクセシビリティはaxe-の自動検査と-playwright-の実測を描画の状態ごとに行う): [他者が使う画面は、自動検査で見つからない達成基準を含めて、採用した画面の基準の水準を満たす](../concerns/accessibility/screen-accessibility.md)、[すべての操作にキーボードで到達できるようにしてフォーカスを抜けられない場所に閉じ込めず、自前のコンポーネントのキーボード操作は慣習のパターンに合わせ、閉じたときはフォーカスを起点へ戻す](../concerns/accessibility/keyboard-operation.md)
- [依存の解決結果はパッケージマネージャーのロックファイルでコミットし、CI の導入でロックファイルを書き換えさせない](./typescript/inspection.md#依存の解決結果はパッケージマネージャーのロックファイルでコミットしci-の導入でロックファイルを書き換えさせない): [依存するコンポーネントのバージョンを固定する](../principles/dependencies/pinned-dependencies.md)
- [生き残ったミュータントを品質ゲートにせず、`thresholds.break`、`--fail-on-survived`、クリティカルリージョンを設定しない](./typescript/mutator.md#生き残ったミュータントを品質ゲートにせずthresholdsbreak--fail-on-survivedクリティカルリージョンを設定しない): [カバレッジとミューテーションの結果はテストオラクルの弱さを探す手掛かりにし、ゲートや目標にしない](../principles/verification/coverage-and-mutation-as-leads.md)
- [ミュータントの型検査は `typecheck` を `true` にして必ず行う](./typescript/mutator.md#ミュータントの型検査は-typecheck-を-true-にして必ず行う): [分析の結果は原因を確かめてから閉じ、分析で生成したテストは製品の欠陥と分かったものだけを要求に結び付けて残す](../process/checks.md#分析の結果は原因を確かめてから閉じ分析で生成したテストは製品の欠陥と分かったものだけを要求に結び付けて残す)
- [ミューテーションテストのレポートは、原因を確かめてから未検出として扱う](./typescript/mutator.md#ミューテーションテストのレポートは原因を確かめてから未検出として扱う): [分析の結果は原因を確かめてから閉じ、分析で生成したテストは製品の欠陥と分かったものだけを要求に結び付けて残す](../process/checks.md#分析の結果は原因を確かめてから閉じ分析で生成したテストは製品の欠陥と分かったものだけを要求に結び付けて残す)
- [回帰の合否は Playwright Test の決定的なアサーションで決め、Test Agents の healer にテストを修正させない](./typescript/playwright.md#回帰の合否は-playwright-test-の決定的なアサーションで決めtest-agents-の-healer-にテストを修正させない): [自動の修復に変えさせてよいのは、到達の手段までにする](../process/checks.md#自動の修復に変えさせてよいのは到達の手段までにする)
- [受入の設定は `updateSnapshots: 'none'` にし、ベースラインの作成を `--update-snapshots=missing` を明示した別の操作にする](./typescript/playwright.md#受入の設定は-updatesnapshots-none-にしベースラインの作成を---update-snapshotsmissing-を明示した別の操作にする): [すぐには直さない既存の違反は、項目ごとに書いたベースラインで追跡し、既定の更新は解消した項目を除くことだけにする](../principles/verification/known-violation-baseline.md)、[受入は更新のフラグを付けずに実行し、ベースラインには比較元でも出る違反だけを足す](../process/checks.md#受入は更新のフラグを付けずに実行しベースラインには比較元でも出る違反だけを足す)
- [パッケージの公開 API は `exports` で閉じる](./typescript/publication.md#パッケージの公開-api-は-exports-で閉じる): [モジュールは変わりやすい決定を隠し、目的を表す最小の契約だけを公開する](../principles/modularity/information-hiding.md)
- [ホストされる surface は host の API をインポートも参照もせず、port で受ける](./typescript/publication.md#ホストされる-surface-は-host-の-api-をインポートも参照もせずport-で受ける): [依存は変わりにくい方針へ一方向に向け、循環を作らない](../principles/modularity/stable-abstract-dependencies.md)
- [viewer は composition が ui port を注入してからマウントする](./typescript/publication.md#viewer-は-composition-が-ui-port-を注入してからマウントする): [具体の選択はコンポジションルートだけが行い、構成要素は依存を型に現れる形で受け取る](../principles/modularity/composition-root.md)
- [Chromium の Service Worker はリスナーを同期で登録し、状態を worker のグローバルに置かない](./typescript/publication.md#chromium-の-service-worker-はリスナーを同期で登録し状態を-worker-のグローバルに置かない): [シグナルのない停止の後も、コミット済みの状態と冪等な再実行で回復できる](../concerns/lifecycle/crash-tolerance.md)
- [Chromium の権限は操作に要るものに限り、メッセージは送信者と内容の両方を検証する](./typescript/publication.md#chromium-の権限は操作に要るものに限りメッセージは送信者と内容の両方を検証する): [実行主体には用途に必要な権限だけを与える](../concerns/authorization/least-privilege.md)、[信頼境界の外へ公開するエントリポイントは必要なものだけにする](../concerns/threats/minimal-attack-surface.md)、[信頼境界を越える入力は、一箇所で検証済みの型へ変換してから使う](../principles/types/parse-at-boundary.md)、[シークレットの値を、それを使うコンポーネントの外へ出さない](../concerns/secrets/sealed-secret-type.md)
- [Chromium の資格情報は `chrome.storage.session` に置き、既定のアクセス範囲を広げない](./typescript/publication.md#chromium-の資格情報は-chromestoragesession-に置き既定のアクセス範囲を広げない): [シークレットは平文で保存せず、設定には参照を置く](../concerns/secrets/secret-storage.md)
- [Chromium の拡張の認証は、Google には `getAuthToken`、ほかの発行者には `launchWebAuthFlow` と拡張 ID ごとのリダイレクトで受ける](./typescript/publication.md#chromium-の拡張の認証はgoogle-には-getauthtokenほかの発行者には-launchwebauthflow-と拡張-id-ごとのリダイレクトで受ける): [ID プロバイダーから戻るログインの応答は、自分が始めた要求への、自分宛ての応答だと確かめてから受け、使うトークンだけを保持する](../concerns/authentication/idp-login-response.md)、[認可は保護対象に触れる前に、操作と個々の対象の両方で評価する](../concerns/authorization/evaluate-at-entry.md)
- [VSCode の Webview のメッセージは、生成した codec で検証する](./typescript/publication.md#vscode-の-webview-のメッセージは生成した-codec-で検証する): [信頼境界を越える入力は、一箇所で検証済みの型へ変換してから使う](../principles/types/parse-at-boundary.md)
- [VSCode のシークレットは `SecretStorage` に置き、OS の鍵の保護を持たないバックエンドでは永続保管しない](./typescript/publication.md#vscode-のシークレットは-secretstorage-に置きos-の鍵の保護を持たないバックエンドでは永続保管しない): [シークレットは平文で保存せず、設定には参照を置く](../concerns/secrets/secret-storage.md)
- [Web BFF のフロントエンドは認証のトークンを受け取らず、セッション Cookie と CSRF のヘッダーで呼ぶ](./typescript/publication.md#web-bff-のフロントエンドは認証のトークンを受け取らずセッション-cookie-と-csrf-のヘッダーで呼ぶ): [ブラウザのセッションはサーバー側に状態を置いて推測できない識別子だけを渡し、状態の変更では偽造された要求を拒む](../concerns/authentication/browser-session.md)
- [境界の外の値は `unknown` で受け、生成した codec か所有するスキーマでパースしてから型を与える](./typescript/translation.md#境界の外の値は-unknown-で受け生成した-codec-か所有するスキーマでパースしてから型を与える): [信頼境界を越える入力は、一箇所で検証済みの型へ変換してから使う](../principles/types/parse-at-boundary.md)
- [JSON の本文は、標準のデコードと `JSON.parse` を経ずに、拒否できるエントリポイントへ渡す](./typescript/translation.md#json-の本文は標準のデコードと-jsonparse-を経ずに拒否できるエントリポイントへ渡す): [信頼境界を越える入力は、一箇所で検証済みの型へ変換してから使う](../principles/types/parse-at-boundary.md)
- [公開契約は生成した型と codec で扱い、手書きでコピーしない](./typescript/translation.md#公開契約は生成した型と-codec-で扱い手書きでコピーしない): [契約の両端のコードは一つの契約の正本から導き、導いた結果を手で補わない](../concerns/contracts/single-contract-source.md)
- [生成した通信処理は host の adapter だけが使い、結果の分類を作り直さない](./typescript/translation.md#生成した通信処理は-host-の-adapter-だけが使い結果の分類を作り直さない): [失敗の種類で後の処理を決める操作では、欠陥とキャンセルを失敗の型に混ぜず、別の結果として返す](../principles/failures/failure-defect-cancellation.md)、[依存は変わりにくい方針へ一方向に向け、循環を作らない](../principles/modularity/stable-abstract-dependencies.md)
- [remote の値は非同期の値を返す `createMemo` で読み、ストアへコピーしない](./typescript/viewer.md#remote-の値は非同期の値を返す-creatememo-で読みストアへコピーしない): [一つの事実の正本を一箇所に置き、他の場所からは識別子で指す](../principles/data/one-source-per-fact.md)
- [remote の値を読む `createMemo` の計算関数は同期の関数にし、実行ごとの `AbortController` に結び付ける](./typescript/viewer.md#remote-の値を読む-creatememo-の計算関数は同期の関数にし実行ごとの-abortcontroller-に結び付ける): [キャンセルと期限は下流へ渡し、受けた処理は外部への新しい副作用を始めない](../concerns/concurrency/cooperative-cancellation.md)、[リソースはすべての終了経路で、それを使う子の待ち合わせ（join）の後に解放する](../concerns/concurrency/resource-release.md)
- [答えを待つ間も入力と周りの表示を進める remote は、`createMemo` の代わりに `createDeferred` で読む](./typescript/viewer.md#答えを待つ間も入力と周りの表示を進める-remote-はcreatememo-の代わりに-createdeferred-で読む): [操作に即時に反応し、システムの現状と結果を示す](../concerns/interaction/immediate-feedback.md)
- [シグナルへ書いた後の同期の読み取りを lint で止め、書いた値は引数か変数で渡す](./typescript/viewer.md#シグナルへ書いた後の同期の読み取りを-lint-で止め書いた値は引数か変数で渡す): [繰り返し破られた制約と破れると守るものが壊れる制約は、判定できる最も内側の機械検査に固定し、迂回できない入口で強制する](../principles/verification/machine-enforced-constraints.md)
- [入力途中の値を伝えない項目は `value` 属性で結ばず、確定した値が変わったときだけ書き込む](./typescript/viewer.md#入力途中の値を伝えない項目は-value-属性で結ばず確定した値が変わったときだけ書き込む): [自由入力の書き方の揺れはシステムの側で正規化し、検証の結果は入力を終えた時点で項目の近くに直し方と一緒に示す](../concerns/interaction/forgiving-free-input.md)
- [同じ種類の値の入力は、プロジェクトで一つの入力コンポーネントと一つの候補のソースで受ける](./typescript/viewer.md#同じ種類の値の入力はプロジェクトで一つの入力コンポーネントと一つの候補のソースで受ける): [同じ目的の入力、表示、操作の後の遷移は、どの画面でも同じコンポーネントと同じ振る舞いにする](../concerns/interaction/consistent-components.md)
- [候補が決まる値は Kobalte の選択と専用の入力で受け、連動する候補は書き込める派生で外す](./typescript/viewer.md#候補が決まる値は-kobalte-の選択と専用の入力で受け連動する候補は書き込める派生で外す): [候補が決まっている値は自由入力でなく選択で受け、連動する選択肢は成り立つ組み合わせだけを出す](../concerns/interaction/constrained-input.md)
- [選択のコンポーネントは、予測できる既定値がある項目を除き、未選択の状態で表示する](./typescript/viewer.md#選択のコンポーネントは予測できる既定値がある項目を除き未選択の状態で表示する): [多くの利用者がそのまま受け入れる値だけを選択済みにし、利用者の不利になる値と予測できない項目は選択済みにしない](../concerns/interaction/predictable-defaults.md)
- [見た目は `@theme` のトークンとマークアップのクラスで組み立て、実行時にスタイルを生成しない](./typescript/viewer.md#見た目は-theme-のトークンとマークアップのクラスで組み立て実行時にスタイルを生成しない): [同じ目的の入力、表示、操作の後の遷移は、どの画面でも同じコンポーネントと同じ振る舞いにする](../concerns/interaction/consistent-components.md)
- [viewer のテレメトリは ui port の背後で収集し、SDK を host の adapter に閉じる](./typescript/viewer.md#viewer-のテレメトリは-ui-port-の背後で収集しsdk-を-host-の-adapter-に閉じる): [業務の判断を副作用のないコアに集め、入出力を外側のシェルに置く](../principles/effects/effects-at-boundaries.md)、[業務は業務の値だけで判断し、観測の出力は業務から切り離して、出力の成否を業務へ伝えない](../concerns/observability/non-invasive-observation.md)

### TypeSpec

- [契約の正本は TypeSpec で書き、両端の型、codec、接続を contract-generator で生成し、投影を生成の入力にしない](./typespec.md#契約の正本は-typespec-で書き両端の型codec接続を-contract-generator-で生成し投影を生成の入力にしない): [契約の両端のコードは一つの契約の正本から導き、導いた結果を手で補わない](../concerns/contracts/single-contract-source.md)
- [値の範囲と精度はスカラーと制約のデコレーターで書き、直和型は判別子付きの union で書く](./typespec.md#値の範囲と精度はスカラーと制約のデコレーターで書き直和型は判別子付きの-union-で書く): [契約と保存の表現は、値の範囲、精度、不在、バリアントを業務の値のまま保ち、黙って狭めない](../principles/types/unambiguous-values.md)
- [項目の省略は `?` で、`null` は `| null` で、別々に書く](./typespec.md#項目の省略は--でnull-は--null-で別々に書く): [契約と保存の表現は、値の範囲、精度、不在、バリアントを業務の値のまま保ち、黙って狭めない](../principles/types/unambiguous-values.md)
- [任意の入力の既定値は TypeSpec の項目の既定値で書き、生成した提供側の受け付け処理で適用する](./typespec.md#任意の入力の既定値は-typespec-の項目の既定値で書き生成した提供側の受け付け処理で適用する): [置き場と書き方は、共有の規約と、同じ目的で既にある書き方に揃える](../principles/code/consistent-patterns.md)
- [取り違えを拒みたい役割は `scalar` で別の型にし、同じ意味の別名は `alias` にする](./typespec.md#取り違えを拒みたい役割は-scalar-で別の型にし同じ意味の別名は-alias-にする): [意味と規則を持つ値と集合は、その規則を所有する型に閉じ、型の内部の形は保証で決めない](../principles/types/meaning-in-types.md)

### tz database

- [予定の地域は tz database の Area/Location の名で持ち、略称や固定のオフセットで代えない](./tzdata.md#予定の地域は-tz-database-の-arealocation-の名で持ち略称や固定のオフセットで代えない): [将来の現地の時刻で決めた予定は、現地の日時と地域の名を正本にし、瞬間はその時点の規則から導く](../concerns/time/future-local-times.md)
- [時刻の規則のコピーごとに tzdata のバージョンを観測できるようにする](./tzdata.md#時刻の規則のコピーごとに-tzdata-のバージョンを観測できるようにする): [時刻の規則のデータは依存として追い、システムの中のコピーのバージョンを揃える](../concerns/time/tz-rules-updates.md)

### Unicode

- [比べるためのキーは、決めた正規化形式とケースフォールディングで作り、保存先とコードで同じ版の規則を使う](./unicode.md#比べるためのキーは決めた正規化形式とケースフォールディングで作り保存先とコードで同じ版の規則を使う): [意味と規則を持つ値と集合は、その規則を所有する型に閉じ、型の内部の形は保証で決めない](../principles/types/meaning-in-types.md)、[文字列の同一性と並び順の規則は、比べる目的ごとに決め、保存先と比べるコードで同じ規則にする](../concerns/persistence/string-equality.md)
- [文字列の長さの上限は、UTF-8 のバイト、UTF-16 のコード単位、コードポイント、書記素クラスターのどれで数えるかを書く](./unicode.md#文字列の長さの上限はutf-8-のバイトutf-16-のコード単位コードポイント書記素クラスターのどれで数えるかを書く): [契約と保存の表現は、値の範囲、精度、不在、バリアントを業務の値のまま保ち、黙って狭めない](../principles/types/unambiguous-values.md)
- [外部とやり取りするテキストは UTF-8 に固定し、不正なバイト列と BOM の扱いを受理で決める](./unicode.md#外部とやり取りするテキストは-utf-8-に固定し不正なバイト列と-bom-の扱いを受理で決める): [信頼境界を越える入力は、一箇所で検証済みの型へ変換してから使う](../principles/types/parse-at-boundary.md)
- [マークアップを使えない出力では、埋め込む値を隔離制御文字で囲み、埋め込みと上書きの制御文字を使わない](./unicode.md#マークアップを使えない出力では埋め込む値を隔離制御文字で囲み埋め込みと上書きの制御文字を使わない): [利用者や外部のシステムから来た文字列を文言に埋め込むときは、周りの文から書字方向を隔離し、方向は付与された情報か最初の強い文字で決める](../concerns/localization/direction-isolation.md)
- [他の利用者に見せる名前の一意は、正規化した結果と UTS #39 の skeleton の一致で判定する](./unicode.md#他の利用者に見せる名前の一意は正規化した結果と-uts-39-の-skeleton-の一致で判定する): [利用者が付けて他の利用者に見せる名前では、見た目で取り違える名前を登録させない](../concerns/untrusted-input/visible-identifier-spoofing.md)

### UUID

- [時刻順の識別子は UUIDv7 で、時刻を含まない公開識別子は UUIDv4 で採番する](./uuid.md#時刻順の識別子は-uuidv7-で時刻を含まない公開識別子は-uuidv4-で採番する): [代理キーは保存先の連番を既定にし、外に見せるキーと保存先の外で採番するキーは時刻順の識別子に、作成の時刻か順を隠す対象は時刻を含まない公開識別子を別に持たせる](../concerns/persistence/identity-keys.md)

### Valkey

- [取得結果のキャッシュはキャッシュアサイドで置き、許容する古さを超えない期限と書き込み時の無効化を付ける](./valkey.md#取得結果のキャッシュはキャッシュアサイドで置き許容する古さを超えない期限と書き込み時の無効化を付ける): [取得キャッシュは、依存する正本、許す古さ、無効化の対象を定めた結果だけに置き、古さをその範囲に収める](../concerns/caching/bounded-staleness.md)

### vendoring

- [取り込みは固定した Git のコミットから取得し、出所とコミット ID を記録する](./vendoring.md#取り込みは固定した-git-のコミットから取得し出所とコミット-id-を記録する): [依存するコンポーネントのバージョンを固定する](../principles/dependencies/pinned-dependencies.md)

### WCAG

- [画面は WCAG 2.2 の AA の達成基準を満たし、例外は達成基準と例外の名で示す](./wcag.md#画面は-wcag-22-の-aa-の達成基準を満たし例外は達成基準と例外の名で示す): [他者が使う画面は、自動検査で見つからない達成基準を含めて、採用した画面の基準の水準を満たす](../concerns/accessibility/screen-accessibility.md)
- [CJK の文字のコントラストは、大きな文字に当たる大きさを決めるまで、大きな文字の値ではなく通常の文字の値で満たす](./wcag.md#cjk-の文字のコントラストは大きな文字に当たる大きさを決めるまで大きな文字の値ではなく通常の文字の値で満たす): [他者が使う画面は、自動検査で見つからない達成基準を含めて、採用した画面の基準の水準を満たす](../concerns/accessibility/screen-accessibility.md)
- [Web ページとして配る文書には WCAG 2.2 の AA を直接適用し、Web でない文書には WCAG2ICT を手引きに使う](./wcag.md#web-ページとして配る文書には-wcag-22-の-aa-を直接適用しweb-でない文書には-wcag2ict-を手引きに使う): [利用者に配る文書は、システムに画面があるかどうかにかかわらず、構造と代替テキストと読み順を付けて支援技術で読めるようにする](../concerns/accessibility/accessible-documents.md)

### Web Vitals

- [Web の画面は LCP、INP、CLS の目標を端末の区分ごとの実ユーザー計測の 75 パーセンタイルに置き、前後の比較には TBT を使う](./web-vitals.md#web-の画面は-lcpinpcls-の目標を端末の区分ごとの実ユーザー計測の-75-パーセンタイルに置き前後の比較には-tbt-を使う): [性能は目標の指標で、本番に近い負荷の形と状態で測り、目標を外れ始める負荷を知る](../concerns/service-levels/performance-measurement.md)

### WebAuthn

- [パスキー一つを多要素とみなすのは、利用者検証を required で求め、応答の UV フラグが立つときだけにする](./webauthn.md#パスキー一つを多要素とみなすのは利用者検証を-required-で求め応答の-uv-フラグが立つときだけにする): [多要素の認証を提供し、権限の大きい利用者にはフィッシングに耐える要素を求める](../concerns/authentication/multi-factor.md)
- [鍵が端末から出ないことを求める利用者には、BE フラグと構成証明で同期できるパスキーを拒む](./webauthn.md#鍵が端末から出ないことを求める利用者にはbe-フラグと構成証明で同期できるパスキーを拒む): [多要素の認証を提供し、権限の大きい利用者にはフィッシングに耐える要素を求める](../concerns/authentication/multi-factor.md)

### ZITADEL

- [方針の設定は既定のまま使わず、構成として宣言して適用し、動いている値と照合する](./zitadel.md#方針の設定は既定のまま使わず構成として宣言して適用し動いている値と照合する): [利用者の認証は ID プロバイダーに任せ、自前で持つなら資格情報のライフサイクル全体を引き受ける](../concerns/authentication/delegate-authentication.md)、[拒否と認証エンドポイントの応答で、他人の対象とアカウントの存在を区別させない](../concerns/authorization/opaque-denial.md)
- [多要素は ForceMFA で全員に求め、フィッシングに耐える認証は amr に user と mfa の両方があることで確かめる](./zitadel.md#多要素は-forcemfa-で全員に求めフィッシングに耐える認証は-amr-に-user-と-mfa-の両方があることで確かめる): [多要素の認証を提供し、権限の大きい利用者にはフィッシングに耐える要素を求める](../concerns/authentication/multi-factor.md)
- [パスワードの条件は長さだけにし、ハッシュを argon2id に替え、漏えいの照合と文字数の判定が無いことを逸脱として残す](./zitadel.md#パスワードの条件は長さだけにしハッシュを-argon2id-に替え漏えいの照合と文字数の判定が無いことを逸脱として残す): [パスワードは長さの下限と漏えいした値の照合で受け、文字種の規則と定期の変更を課さない](../concerns/authentication/password-rules.md)、[暗号は検証済みの標準の実装に任せる](../concerns/cryptography/standard-cryptography.md)
- [失敗の上限は MaxPasswordAttempts と MaxOTPAttempts に置き、ロックは運用者が本人を確かめて解く](./zitadel.md#失敗の上限は-maxpasswordattempts-と-maxotpattempts-に置きロックは運用者が本人を確かめて解く): [推測できる値の失敗はアカウントの認証器ごとに数えて上限でその認証器を止め、上限の手前は遅延と追加の確認で抑える](../concerns/authentication/guessing-limits.md)
- [Login v2 でのパスワードの再設定は HidePasswordReset で止め、運用者が本人を確かめて認証器を登録し直させる](./zitadel.md#login-v2-でのパスワードの再設定は-hidepasswordreset-で止め運用者が本人を確かめて認証器を登録し直させる): [アカウントの回復は認証と同じ強さで確かめ、回復したことを本人へ知らせる](../concerns/authentication/account-recovery.md)
- [最初の管理者は FIRSTINSTANCE の値で配置ごとに作り、公開されている既定のパスワードを使わない](./zitadel.md#最初の管理者は-firstinstance-の値で配置ごとに作り公開されている既定のパスワードを使わない): [配るシステムは、どの配置でも同じ初期の資格情報で認証できる状態を作らず、最初の管理者を配置ごとに確立する](../concerns/authentication/no-shared-initial-credentials.md)、[シークレットは平文で保存せず、設定には参照を置く](../concerns/secrets/secret-storage.md)
- [利用者を止めるときは、セッションの ID を控えてから無効化し、控えたセッションの終了と BFF での利用者単位の失効を続ける](./zitadel.md#利用者を止めるときはセッションの-id-を控えてから無効化し控えたセッションの終了と-bff-での利用者単位の失効を続ける): [ID プロバイダーでのログアウトの後にセッションが使える期間を限る](../concerns/authentication/idp-logout-bounds-session.md)、[付与した権限は所有者を決めて定期的に見直し、所属が変わったら外す](../concerns/authorization/access-review.md)、[シークレットは使う場所を把握して差し替えられるようにし、期限、失効、ローテーションは所有者が決める](../concerns/secrets/secret-lifecycle.md)
- [API が受けるアクセストークンは opaque のままにし、introspection で確かめる](./zitadel.md#api-が受けるアクセストークンは-opaque-のままにしintrospection-で確かめる): [資格情報は信頼境界ごとに一箇所で検証してから主体を特定する](../concerns/authentication/credential-to-subject.md)、[認可は保護対象に触れる前に、操作と個々の対象の両方で評価する](../concerns/authorization/evaluate-at-entry.md)
- [リフレッシュトークンの期限は、BFF のセッションの無操作と絶対の期限に揃える](./zitadel.md#リフレッシュトークンの期限はbff-のセッションの無操作と絶対の期限に揃える): [セッションには無操作タイムアウトと絶対的な期限を設け、長さは操作の影響と端末の共有の有無で決める](../concerns/authentication/session-lifetime.md)、[ブラウザのセッションはサーバー側に状態を置いて推測できない識別子だけを渡し、状態の変更では偽造された要求を拒む](../concerns/authentication/browser-session.md)
- [署名の鍵は、作って公示し、検証する側の鍵のキャッシュが入れ替わってから有効にする](./zitadel.md#署名の鍵は作って公示し検証する側の鍵のキャッシュが入れ替わってから有効にする): [シークレットは使う場所を把握して差し替えられるようにし、期限、失効、ローテーションは所有者が決める](../concerns/secrets/secret-lifecycle.md)
- [サービス間の呼び出しは、呼び出し元ごとのサービスの主体の鍵で署名した JWT を、短命のトークンに替える](./zitadel.md#サービス間の呼び出しは呼び出し元ごとのサービスの主体の鍵で署名した-jwt-を短命のトークンに替える): [サービス間の呼び出しでは、基盤が発行する短命のワークロードの識別子で呼び出し元を特定する](../concerns/authentication/workload-identity.md)、[実行主体には用途に必要な権限だけを与える](../concerns/authorization/least-privilege.md)
- [Actions v2 の通知は、署名と時刻を確かめ、本文の instanceID、aggregateID、sequence を通知の ID にし、取りこぼしを API で補う](./zitadel.md#actions-v2-の通知は署名と時刻を確かめ本文の-instanceidaggregateidsequence-を通知の-id-にし取りこぼしを-api-で補う): [Webhook は、送信元、改ざん、再送を受信側が確認できる署名を付けて送り、受信時は本文を解釈する前に署名を検証する](../concerns/authentication/authenticated-webhooks.md)
- [ZITADEL のデータベースと masterkey は別々に控え、合わせて戻せることを確かめる](./zitadel.md#zitadel-のデータベースと-masterkey-は別々に控え合わせて戻せることを確かめる): [作り直せない正本は、別の故障の範囲と別の権限に置いたバックアップから、約束した時点へ約束した時間で戻せるようにする](../concerns/recovery/restorable-backups.md)

<!-- generated:end -->
