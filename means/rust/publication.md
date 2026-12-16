# publication

Rust で公開 API、surface、host を組む手段を置く。
surface と host の構成は [means/skeleton/surfaces](../skeleton/surfaces/) と [means/skeleton/runtimes](../skeleton/runtimes/) にある。

## クレートは呼び出し側への公開 API と構築 API だけを `pub` にし、ほかを `pub(crate)` 以下に保つ

コンテキストのクレートが `pub` にするのは、呼び出し側への公開 API と組み立てのための構築 API だけにする。port、adapter、domain は構築 API の内側で結ぶので、`pub(crate)` のままでよい（[means/skeleton/core/composition](../skeleton/core/composition.md)）。クレート間の依存の向きは [inspection](./inspection.md) のクレート依存で強制する。

- 実現する: [information-hiding](../../principles/modularity/information-hiding.md)
- 判定:
  - rustc の `unreachable_pub` lint が、クレートの外へ届かない `pub` を報告している。
  - 組み立てのためだけに、port、adapter、domain の型を `pub` にしている。

## 配るクレートは、前回公開したバージョンとの公開 API の差を cargo-semver-checks で確かめてからバージョンを決める

ワークスペースの外の利用者へ配るクレートは、`cargo publish` の前に [cargo-semver-checks](./cargo-semver-checks.md) を検証のコマンドで実行し、`Cargo.toml` のバージョンの上げ方が公開 API の差に見合うかを確かめる。比較の相手は公開したバージョン（レジストリのバージョンか、公開したタグのリビジョン）にし、手元の直前のコミットとは比べない。直前のコミットと比べると、公開していない途中の変更どうしを比べることになり、前回公開したバージョンから累積した差を見落とす。
`cfg(target_os)` などでターゲットごとに公開 API が変わるクレートは対象のターゲットごとに、フィーチャーで公開 API が変わるクレートは公開するフィーチャーの組ごとに検査する。
検査はフィールドや引数の型の変更、ジェネリクスとライフタイムの変更を検出しないので、通ったことを互換性の証明にしない。公開 API の型を変えた変更は、レビューでバージョンの上げ方を決める。lint のレベルを下げるときはワークスペースの設定の一か所で行い、理由を残す。
初めて公開するクレートには比較する公開したバージョンが無いので、比較は非適用にし、未公開のコミットを代わりの比較元にしない。初回は公開 API をレビューで確かめて公開し、公開したそのバージョンを次のバージョンの比較元にする。

- 実現する: [check-contract-changes](../../concerns/compatibility/check-contract-changes.md)
- 前提: ワークスペースの外の利用者へ SemVer の互換性を保証するクレートの、二回目以降の公開。初めての公開、同じワークスペースの中だけで使うクレート、バイナリだけを配るクレートは非適用。
- 判定:
  - 配るクレートの `cargo publish` の経路に cargo-semver-checks が無いか、比較元の前のバージョンとして、公開したバージョンでなく直前のコミットを渡している。
  - ターゲットかフィーチャーで公開 API が変わるクレートを、一つの組だけで検査している。
  - lint のレベルを、理由を残さずに下げているか、パッケージごとに散らして下げている。
  - 公開 API の型を変えた変更のバージョンを、cargo-semver-checks が通ったことだけで決めている。

## axum は認証のミドルウェアで主体を特定し、ハンドラーは認証主体と生成 DTO を保護を適用するエントリポイントへ渡す

[axum](./axum.md) のサーバーは、依存を `State` でハンドラーへ渡す。認証のミドルウェアが検証済みの資格情報から認証主体を特定し、ハンドラーは認証主体と生成 DTO を [means/skeleton/contracts/adapters](../skeleton/contracts/adapters.md) の保護を適用するエントリポイントへ渡す。プリンシパル、トークン、クレームを core の公開 API へ渡さない。
匿名で公開するルートは、匿名公開として宣言する。未処理のパニックは tower-http の `CatchPanicLayer::custom` で、内部の詳細を含まない problem+json へ変換する。

- 実現する: [credential-to-subject](../../concerns/authentication/credential-to-subject.md)、[declarative-access-guards](../../concerns/authorization/declarative-access-guards.md)、[subject-as-business-input](../../concerns/authentication/subject-as-business-input.md)、[public-error-shape](../../concerns/apis/public-error-shape.md)
- 前提: axum で組むサーバー。
- 判定:
  - 保護を適用するエントリポイントも匿名公開の宣言も無いルートがある。
  - ハンドラーが、認証のミドルウェアとは別に資格情報を読んで主体を決めているか、core の公開 API を直接呼んでいる。
  - core の公開 API の引数に、プリンシパル、トークン、クレームの型が現れる。
  - パニックの応答に、パニックの文言かバックトレースが含まれる。

### 例

```rust
let app = Router::new()
    .merge(generated::orders::routes())
    .route_layer(middleware::from_fn_with_state(state.clone(), authenticate))
    .layer(ServiceBuilder::new()
        .layer(CatchPanicLayer::custom(problem_without_internal_detail))
        .layer(TraceLayer::new_for_http()))
    .with_state(state);
```

## tower-sessions は Cookie の属性をビルダーで明示し、絶対期限と失効を自前で補う

[tower-sessions](./tower-sessions.md) の `SessionManagerLayer` と、[redis](./redis.md) で Valkey に保持する `SessionStore` の実装で、BFF のセッションを管理する。

1. Cookie の属性はビルダーで明示する（`with_name("__Host-…")`、`with_secure(true)`、`with_http_only(true)`、`with_same_site(SameSite::Strict)`、`with_path("/")`）。`with_domain` は呼ばない。
2. `Expiry` は一つの方式しか設定できないので、アイドル期限を `Expiry::OnInactivity` で設定し、絶対期限は認証時刻をセッションに保存してミドルウェアで判定する。
3. 認証の成功時と権限の変更時に `Session::cycle_id` を呼び、ログアウトでは `Session::flush` でストアから消す。

トークンをセッションに保持するか破棄するかは [oidc-client](../../concerns/authentication/oidc-client.md)、BFF の配置は [means/skeleton/surfaces/server](../skeleton/surfaces/server/layout.md) にある。

- 実現する: [browser-session](../../concerns/authentication/browser-session.md)、[session-lifetime](../../concerns/authentication/session-lifetime.md)
- 判定:
  - `SessionManagerLayer` のビルダーに、`with_secure(true)`、`with_http_only(true)`、`with_same_site`、`__Host-` で始まる `with_name` のどれかが無いか、`with_domain` がある。
  - 外部のサイトからの遷移を要しないのに、`SameSite::Lax` か `None` にしている。
  - 絶対期限を判定するミドルウェアが無い。
  - 認証の成功後に `cycle_id` を呼ばないか、ログアウトで `flush` を呼ばずに Cookie だけを消している。

## 再確認が必要な操作は保護の宣言にマーカーを付け、セッションに保存した認証時刻をミドルウェアで照合する

再確認が必要な操作は、[means/skeleton/contracts/adapters](../skeleton/contracts/adapters.md) の保護の宣言にマーカーを付ける。コールバックで ID Token の `auth_time` をセッションに保存し、マーカーのあるエンドポイントでは、認証時刻が許容する経過時間を超えていれば `max_age` か `prompt=login` を付けた認可要求へ誘導する。

- 実現する: [reconfirm-high-impact-operations](../../concerns/authentication/reconfirm-high-impact-operations.md)
- 前提: tower-sessions でセッションを管理する BFF かサーバー。
- 判定:
  - マーカーのある操作が、セッションの認証時刻を照合せずに通る。
  - コールバックで `auth_time` を保存していない。

## バックチャネルログアウトトークンは jsonwebtoken で検証し、Validation が見ないクレームはクレームの型で要求する

ログアウトトークンは ID Token と別の JWT なので、[openidconnect](./openidconnect.md) の ID Token の検証器に通さず、[jsonwebtoken](./jsonwebtoken.md) で検証する。
許可するアルゴリズムはプロバイダーメタデータの非対称鍵のアルゴリズムに限って `Validation::algorithms` に与え、鍵はメタデータの `jwks_uri` の JWKS から `kid` で選んで `DecodingKey::from_jwk` で作る。未知の `kid` では JWKS を取り直し、それでも無ければ拒む。
`Validation` が必須にできないクレーム（`events` など）と、`nonce` の不在、`sid` か `sub` の存在はクレームを受ける型で要求し、`typ` は `decode_header` で読んで `logout+jwt` か確かめる。

- 実現する: [idp-logout-bounds-session](../../concerns/authentication/idp-logout-bounds-session.md)
- 判定:
  - ログアウトトークンを ID Token の検証器か、ヘッダーの `alg` をそのまま使う `Validation` で検証している。
  - クレームを受ける型で、`events` を `Option` にしているか、`nonce` を受け入れている。
  - `decode_header` で `typ` を確かめずに受理している。

## Tauri の IPC のコマンドは、認証主体と資格情報を引数に取らない

[tauri](./tauri.md) の host は、フロントエンドの WebView を信頼境界の外として扱う。`#[tauri::command]` の引数に認証主体と資格情報の型を置かず、host の認証 adapter が保持する資格情報を IPC のエントリポイントで検証して認証主体を特定する。
core を host に組み込む経路では、特定した認証主体と検証済みの入力を adapter の保護を適用するエントリポイントへ渡す。別のプロセスやネイティブライブラリの core へ接続する経路では、受信側の認証境界で検証し、host が送る認証主体の値だけを信頼しない。
フロントエンドの capability には、使うコマンドとプラグインの権限だけを与える。

- 実現する: [credential-to-subject](../../concerns/authentication/credential-to-subject.md)、[subject-as-business-input](../../concerns/authentication/subject-as-business-input.md)、[minimal-attack-surface](../../concerns/threats/minimal-attack-surface.md)
- 前提: Tauri の desktop と mobile の host。
- 判定:
  - コマンドの引数に、認証主体か資格情報の型がある。
  - フロントエンドの capability が、任意のプロセスの起動か、任意のライブラリやシンボルの指定を許している。

## 配布の経路に更新の仕組みが無い Tauri の desktop は、Updater プラグインの署名を検証する自動更新で修正を届ける

アプリストアや OS のパッケージ管理が更新を届けない desktop は、Tauri の Updater プラグインで更新を配る。署名鍵は Tauri CLI で作り、公開鍵を設定に置き、秘密鍵は [concerns/secrets](../../concerns/secrets/README.md) に従ってビルド環境へ渡す。更新のエンドポイントは HTTPS にする。
サイドカーを同梱する場合はシェルと一緒に更新し、サイドカーに独立した更新の仕組みを置かない。リリース成果物の署名と来歴（provenance、[cosign](../cosign.md)）は、アップデーターの署名の代わりにならない。

- 実現する: [fix-delivery-for-distributed](../../concerns/distribution/fix-delivery-for-distributed.md)、[supply-chain-assurance](../../concerns/distribution/supply-chain-assurance.md)
- 前提: `配布: する`、`寿命: 継続する`。配布の経路に更新の仕組みが無い Tauri の desktop。
- 判定:
  - 配った desktop に、Updater プラグインも受け取る側へ知らせる経路も無い。
  - 更新のエンドポイントが HTTPS でないか、非 HTTPS を許す設定がある。
  - サイドカーがシェルとは別に自身を更新する。
  - 配布の経路が更新を届けるのに、Updater プラグインを重ねて使っている。

## 上流の再配送に頼れない受信は、apalis-postgres へプッシュしてコミットしてから受領を返す

- 実現する: [durable-receipt](../../concerns/messaging/durable-receipt.md)
- 判定:
  - プッシュの完了を待たずに、上流へ 2xx か ACK を返している。
  - 受領を返したジョブを `MemoryStorage` に置いている。
