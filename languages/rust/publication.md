# publication

Rust で公開面、surface、host を組む手段を置く。
surface と host の構成は [structure/surfaces](../../structure/surfaces/) と [structure/runtimes](../../structure/runtimes/) にある。

## crate は利用側への公開面と構築 API だけを pub にし、ほかを pub(crate) 以下に保つ

コンテキストの crate が `pub` にするのは、利用側への公開面と組み立てのための構築 API だけにする。port、adapter、domain は構築 API の内側で結ぶので、`pub(crate)` のままでよい（[structure/core/composition](../../structure/core/composition.md)）。crate の間の依存の向きは [inspection](./inspection.md) の crate 依存で強制する。

- 実現する: [information-hiding](../../norms/modularity/information-hiding.md)
- 判定:
  - rustc の `unreachable_pub` lint が、crate の外へ届かない `pub` を報告している。
  - 組み立てのためだけに、port、adapter、domain の型を `pub` にしている。

## 配る crate は、前の公開版との公開 API の差を cargo-semver-checks で確かめてから版を決める

workspace の外の利用者へ配る crate は、publish の前に [cargo-semver-checks](./cargo-semver-checks.md) を検証入口で動かし、`Cargo.toml` の版の上げ方が公開 API の差に足りるかを確かめる。比べる相手は公開した版（registry の版か、公開の tag の revision）にし、手元の直前の commit と比べない。直前の commit と比べると、公開していない途中の変更どうしを比べることになり、公開版からの差の累積を見落とす。
`cfg(target_os)` などで target ごとに公開面が変わる crate は対象の target ごとに、features で公開面が変わる crate は公開する features の組ごとに検査する。
検査は field や引数の型の変更、generics と lifetime の変更を拾わないので、通ったことを互換の証明にしない。公開面の型を変えた変更は、review で版の上げ方を決める。lint の level を下げるときは workspace の設定に一か所で置き、理由を残す。
初めて公開する crate には比べる公開版が無いので、比較は非適用にし、未公開の commit を代わりの比較元にしない。初回は公開面を review で確かめて公開し、その公開版を次の版の比較元にする。

- 実現する: [check-contract-changes](../../norms/compatibility/check-contract-changes.md)
- 前提: workspace の外の利用者へ semver の互換を約束する crate の、二回目以降の公開。初めての公開、同じ workspace の中だけで使う crate、binary だけを配る crate は非適用。
- 判定:
  - 配る crate の publish の経路に cargo-semver-checks が無いか、前の版を公開した版でなく直前の commit で渡している。
  - target か features で公開面が変わる crate を、一つの組だけで検査している。
  - lint の level を、理由を残さずに下げているか、package ごとに散らして下げている。
  - 公開面の型を変えた変更の版を、cargo-semver-checks が通ったことだけで決めている。

## axum は認証の middleware で主体を特定し、handler は認証主体と生成 DTO を保護を適用する入口へ渡す

[axum](./axum.md) の server は、依存を `State` で handler へ渡す。認証の middleware が検証済みの資格情報から認証主体を特定し、handler は認証主体と生成 DTO を [structure/contracts/adapters](../../structure/contracts/adapters.md) の保護を適用する入口へ渡す。principal、token、claim を core の公開面へ渡さない。
匿名で公開する route は、匿名公開として宣言する。未処理の panic は tower-http の `CatchPanicLayer::custom` で、内部の詳細を含まない problem+json へ写す。

- 実現する: [credential-to-subject](../../norms/authentication/credential-to-subject.md)、[declarative-access-guards](../../norms/authorization/declarative-access-guards.md)、[subject-as-business-input](../../norms/authentication/subject-as-business-input.md)、[public-error-shape](../../norms/apis/public-error-shape.md)
- 前提: axum で組む server。
- 判定:
  - 保護を適用する入口も匿名公開の宣言も持たない route がある。
  - handler が、認証の middleware と別に資格情報を読んで主体を決めているか、core の公開面を直接呼んでいる。
  - core の公開面の引数に、principal、token、claim の型が現れる。
  - panic の応答に、panic の文言か backtrace が含まれる。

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

## tower-sessions は cookie の属性を builder で明示し、absolute の期限と失効を自前で補う

[tower-sessions](./tower-sessions.md) の `SessionManagerLayer` と、[redis](./redis.md) で Valkey に保持する `SessionStore` の実装で、BFF のセッションを持つ。

1. cookie の属性は builder で明示する（`with_name("__Host-…")`、`with_secure(true)`、`with_http_only(true)`、`with_same_site(SameSite::Strict)`、`with_path("/")`）。`with_domain` は呼ばない。
2. `Expiry` は一つの方式しか持たないので、idle の期限を `Expiry::OnInactivity` に置き、absolute の期限は認証時刻をセッションに保存して middleware で判定する。
3. 認証の成功時と権限の変更時に `Session::cycle_id` を呼び、logout では `Session::flush` で store から消す。

token をセッションに持つか破棄するかは [oidc-client](../../norms/authentication/oidc-client.md)、BFF の配置は [structure/surfaces/server](../../structure/surfaces/server/layout.md) にある。

- 実現する: [browser-session](../../norms/authentication/browser-session.md)、[session-lifetime](../../norms/authentication/session-lifetime.md)
- 判定:
  - `SessionManagerLayer` の builder に、`with_secure(true)`、`with_http_only(true)`、`with_same_site`、`__Host-` で始まる `with_name` のどれかが無いか、`with_domain` がある。
  - 外部のサイトからの遷移を要しないのに、`SameSite::Lax` か `None` にしている。
  - absolute の期限を判定する middleware が無い。
  - 認証の成功の後に `cycle_id` を呼ばないか、logout で `flush` を呼ばずに cookie だけを消している。

## 確かめ直す操作は保護の宣言に印を付け、セッションに保存した認証時刻を middleware で照らす

確かめ直す操作は、[structure/contracts/adapters](../../structure/contracts/adapters.md) の保護の宣言に印を付ける。callback で ID Token の `auth_time` をセッションに保存し、印のある入口では、認証時刻が許す古さを越えていれば `max_age` か `prompt=login` を付けた認可の要求へ誘導する。

- 実現する: [reconfirm-high-impact-operations](../../norms/authentication/reconfirm-high-impact-operations.md)
- 前提: tower-sessions でセッションを持つ BFF か server。
- 判定:
  - 印のある操作が、セッションの認証時刻を照らさずに通る。
  - callback で `auth_time` を保存していない。

## back-channel logout token は jsonwebtoken で検証し、Validation が見ない claim は claim の型で要求する

logout token は ID Token と別の JWT なので、[openidconnect](./openidconnect.md) の ID Token の検証器に通さず、[jsonwebtoken](./jsonwebtoken.md) で検証する。
許可する algorithm は provider metadata の非対称鍵の algorithm に限って `Validation::algorithms` に与え、鍵は metadata の `jwks_uri` の JWKS から `kid` で選んで `DecodingKey::from_jwk` で作る。未知の `kid` では JWKS を取り直し、それでも無ければ拒む。
`Validation` が必須にできない claim（events など）と、nonce の不在、sid か sub の存在は claim を受ける型で要求し、`typ` は `decode_header` で読んで `logout+jwt` か確かめる。

- 実現する: [idp-logout-bounds-session](../../norms/authentication/idp-logout-bounds-session.md)
- 判定:
  - logout token を ID Token の検証器か、header の `alg` をそのまま使う `Validation` で検証している。
  - claim を受ける型で、events を `Option` にしているか、nonce を受け入れている。
  - `decode_header` で `typ` を確かめずに受理している。

## Tauri の IPC のコマンドは、認証主体と資格情報を引数に取らない

[tauri](./tauri.md) の host は、frontend の webview を信頼境界の外として扱う。`#[tauri::command]` の引数に認証主体と資格情報の型を置かず、host の認証 adapter が保持する資格情報を IPC の入口で検証して認証主体を特定する。
core を host に組み込む経路は、特定した認証主体と検証済みの入力を adapter の保護を適用する入口へ渡す。別の process や native ライブラリの core へ接続する経路は、受信側の認証境界で検証し、host が送る認証主体の値だけを信頼しない。
frontend の capability には、使うコマンドと plugin の権限だけを与える。

- 実現する: [credential-to-subject](../../norms/authentication/credential-to-subject.md)、[subject-as-business-input](../../norms/authentication/subject-as-business-input.md)、[minimal-attack-surface](../../norms/security/minimal-attack-surface.md)
- 前提: Tauri の desktop と mobile の host。
- 判定:
  - コマンドの引数に、認証主体か資格情報の型がある。
  - frontend の capability が、任意の process の起動か、任意のライブラリや symbol の指定を許している。

## 配布の経路が更新を持たない Tauri の desktop は、updater plugin の署名を検証する自動更新で修正を届ける

store や OS のパッケージ管理が更新を届けない desktop は、Tauri の updater plugin で更新を配る。署名の鍵は Tauri CLI で作り、公開鍵を設定に置き、秘密鍵は [norms/secrets](../../norms/secrets/README.md) に従ってビルド環境へ渡す。更新の endpoint は HTTPS にする。
sidecar を同梱する場合は shell と一組で更新し、sidecar に独立した更新の機構を置かない。リリースの成果物の署名と provenance（[cosign](../../tools/build/cosign.md)）は、updater の署名の代わりにならない。

- 実現する: [fix-delivery-for-distributed](../../norms/supply-chain/fix-delivery-for-distributed.md)、[supply-chain-assurance](../../norms/supply-chain/supply-chain-assurance.md)
- 前提: `成果物の流通: 主体の外へ配る`、`寿命: 継続する`。配布の経路が更新を持たない Tauri の desktop。
- 判定:
  - 配った desktop に、updater plugin も受け取る側へ知らせる経路も無い。
  - 更新の endpoint が HTTPS でないか、非 HTTPS を許す設定がある。
  - sidecar が shell と別に自分を更新する。
  - 配布の経路が更新を届けるのに、updater plugin を重ねている。

## 上流の再配送に頼れない受信は、apalis-postgres へ push してコミットしてから受領を返す

- 実現する: [durable-receipt](../../norms/messaging/durable-receipt.md)
- 判定:
  - push の完了を待たずに、上流へ 2xx か ack を返している。
  - 受領を返した仕事を `MemoryStorage` に置いている。
