# server の構造

server は、API の surface である。
core を埋め込み、[contracts/http](../../contracts/http.md) の binding を公開し、自身でプロセスを起動する。
Web の frontend のために BFF（Backend for Frontend）を提供する場合は、利用者の OIDC の flow を server が終端する。

## server の単位は routes、authentication、bff、composition に分ける

```
server/
├─ routes/          生成した HTTP の提供側接続の登録と、adapters の入口への配線。
├─ authentication/
│  ├─ boundary      資格情報の検証と認証主体の特定を公開する Interface。
│  └─ adapters      受理する資格情報ごとの検証。
├─ bff/             BFF を提供する場合だけ置く。
│  ├─ session       セッションと cookie の発行、更新、失効。
│  ├─ csrf          cookie で認証する状態変更の要求の CSRF の照合。
│  ├─ token         OIDC のクライアント。利用者の代理で API を呼ぶ場合だけ token broker を持つ。
│  └─ throttle      流入制限のカウンタの adapter。
└─ composition      組立点。core の埋め込み、認証の境界の配線、実行文脈の構築、HTTP の起動。
```

| 単位 | 持つもの | 依存してよいもの |
|---|---|---|
| routes | 生成した decode・dispatch・encode と adapters の入口の接続 | generated の提供側接続、composition から受け取った保護された呼び出し口 |
| authentication | 共通の認証の境界（BFF の有無に依存しない） | 資格情報の検証に要る libs |
| bff | BFF のセッション、CSRF、OIDC クライアント、token broker | authentication の Interface、セッションの store の adapter |
| composition | 組み立て、生存と準備の面、停止 | すべての単位、core の構築 |

routes、authentication、bff は composition を参照しない。routes は認証方式と token broker の具象を参照しない。
authentication と bff は内部の機構を公開せず、抽象の Interface だけを公開する。

- 実現する: [consistent-patterns](../../../norms/code/consistent-patterns.md)、[composition-root](../../../norms/modularity/composition-root.md)
- 判定:
  - routes が、認証方式か token broker の具象を参照している。
  - BFF を提供しない server に bff がある。

## routes は生成した接続を登録するだけにし、写像を重ねない

パス、ヘッダー、query、body と公開契約の入力の写像、結果と応答の写像は生成処理が持つ。公開契約と application 入出力の写像は [contracts/adapters](../../contracts/adapters.md) が持つ。
routes は操作ごとの手書きの decode・dispatch・encode、業務判断、domain 型への変換を持たない。

- 実現する: [information-owners](../../../norms/documentation/information-owners.md)
- 前提: 契約から生成する系（[contracts/generated](../../contracts/generated.md)）。
- 判定: routes に、生成した接続と同じ操作の手書きの decode か encode がある。

## セッション cookie と access token は、authentication の一つの境界で検証する

セッション cookie と access token は、それぞれを検証する adapter から同じ認証の Interface へつなぎ、callback と route に別の主体の特定を置かない。
認証の境界と入口の認可の評価を通った要求だけを handler へ渡す。

- 実現する: [credential-to-subject](../../../norms/authentication/credential-to-subject.md)
- 判定:
  - 認証の境界を通らずに handler へ届く経路がある。
  - callback か route が、認証の境界とは別に主体を決めている。

## BFF は token を server 側に置き、token broker は代理で API を呼ぶときだけ置く

token の取得と更新（bff/token）と、API の要求で受け取る資格情報の検証（authentication）を同じ公開操作へ束ねない。access token の検証を提供することと、Web frontend に代わる OAuth クライアントを提供することは、一方を理由に他方を足さない。
同じ domain の frontend と API がセッションでつながるだけなら、自分の API 向けの access token の発行を足さない。
token を保持するかと back-channel logout を受けるかの判断は [oidc-client](../../../norms/authentication/oidc-client.md) と [idp-logout-bounds-session](../../../norms/authentication/idp-logout-bounds-session.md) が持つ。server では、保持する token は bff/token の token broker だけが持ち、back-channel logout の受信は bff/session の route に置く。
token broker は、許した操作と resource server に固定した通信だけを行い、要求から宛先を受け取らない。
セッションと保持する token の状態、外部の logout の対応、失効の記録は、server のプロセスの外の store に置き、bff/session の adapter から使う。

- 実現する: [oidc-client](../../../norms/authentication/oidc-client.md)、[browser-session](../../../norms/authentication/browser-session.md)、[idp-logout-bounds-session](../../../norms/authentication/idp-logout-bounds-session.md)、[sealed-secret-type](../../../norms/secrets/sealed-secret-type.md)
- 前提: OIDC のクライアントになる BFF。セッションの store をプロセスの外に置くのは、server を複数のプロセスで動かすか、再起動でセッションを失えない場合。
- 判定:
  - 代理で API を呼ばない BFF の store に、access token か refresh token がある。
  - token broker が、要求から宛先の URL か method を受け取る。
  - 受信先を登録していない back-channel logout の route がある。

## 画面の種類ごとの入口は、要る応答の形か認証の流れが種類ごとに違うときだけ分け、業務の規則を持たせない

一つの server の公開する操作で、どの種類の画面（Web、mobile、外の利用側）も要る形と認証の流れで使えるなら、画面ごとの入口を置かない。
種類ごとに要る応答の形（集めて一度に返す、削る）か認証の流れ（cookie のセッション、端末の token）が違い、一つの操作の集合に収めると互いの都合で歪むときだけ、画面の種類ごとに bff を分ける。
分けた入口は core の同じ公開面を呼び、応答の形を整えることと認証の流れだけを持つ。業務の判断、認可の規則、検証は core と routes に置き、入口ごとに重ねない。

- 実現する: [split-by-change-reason](../../../norms/modularity/split-by-change-reason.md)、[proportional-mechanisms](../../../norms/scope/proportional-mechanisms.md)
- 前提: 二つ以上の種類の画面かクライアントが、server の操作を使う。
- 判定:
  - 要る形と認証の流れが同じ画面の種類に、別々の入口がある。
  - 画面の種類ごとの入口が、業務の判断か認可の規則を持っている。

## 認証のプロトコルの入口は、業務の操作でない匿名の入口として routes に宣言する

login、callback、logout の受信は、server が所有する認証のプロトコルの入口として routes に宣言し、canonical の操作との対応の検査では業務の操作から除く。
これらの入口の正しさは、匿名で受けたうえでプロトコルの検証（state、nonce、PKCE、ID Token、logout token）で守る。

- 実現する: [default-deny](../../../norms/authorization/default-deny.md)、[oidc-client](../../../norms/authentication/oidc-client.md)
- 判定:
  - 認証のプロトコルの入口が、匿名の公開の宣言も保護の定めも持たない。
  - 入口の対応の検査が、認証のプロトコルの入口を canonical に無い操作として失敗にするか、業務の操作として canonical へ足させている。

## 影響の大きい操作は、認可の宣言と同じ場所で確かめ直しを印し、認証の時刻で確かめる

確かめ直す操作は、routes か adapters の認可の宣言と同じ場所に印を付け、セッションの直近の認証の時刻（OIDC の `auth_time`）が許す古さを超えていれば、`max_age` か `prompt=login` で再認証させる。

- 実現する: [reconfirm-high-impact-operations](../../../norms/authentication/reconfirm-high-impact-operations.md)
- 判定: 印を付けた操作が、認証の時刻を問わないセッションだけで通る。

## 流入制限のカウンタは bff/throttle の adapter から一時データの store に置き、超えた要求は 429 で拒む

全体の上限の要否と値は [service-level-objectives](../../../norms/reliability/service-level-objectives.md) の目標と測った容量から決める。主体ごとの値は、[client-quotas](../../../norms/resilience/client-quotas.md) に従い、測った処理の限界から優先する処理と余裕を引いた容量を配って決め、主体ごとに約束する量の和を配る容量より大きくしない。値の根拠は client-quotas の配分の一つに置き、ここに別の算定を書かない。
超えた要求は受け付けた形にせず 429 と `Retry-After` で返す。
カウンタの鍵は、認証の後の入口では認証した主体か API の鍵（`tenant: 複数` なら tenant も）にし、IP の住所は認証の前の入口だけで使う。操作ごとの重みは throttle の adapter が持つ。

- 実現する: [admission-control](../../../norms/resilience/admission-control.md)、[bounded-concurrency-backpressure](../../../norms/resilience/bounded-concurrency-backpressure.md)、[client-quotas](../../../norms/resilience/client-quotas.md)
- 判定:
  - 上限を超えた要求が、受付の応答（202 など）で返り、後で落とされる。
  - 認証の後の入口のカウンタが、IP の住所だけを鍵にしている。
  - 流入制限のカウンタが各プロセスの記憶にだけあり、複数のプロセスで上限が数倍になる。
  - 主体ごとの上限の値に配分の根拠が無いか、主体ごとに約束した量の和が配る容量を超える。

## 組み立てと起動

composition は core を埋め込み、組み立て済みの core の API と認証と認可の技術能力を adapters へ配線し、保護された呼び出し口を routes へ渡す。
実行のメタデータ（trace、相関の識別子、期限、取り消し）は要求の入口で一度だけ作り、認証の文脈と業務入力とは別の値として渡す。
生存と準備の面は routes に置かず composition が組み立て、停止の合図で受付を止めてから期限内に終える。

- 実現する: [composition-root](../../../norms/modularity/composition-root.md)、[unified-request-context](../../../norms/observability/unified-request-context.md)、[liveness-vs-readiness](../../../norms/lifecycle/liveness-vs-readiness.md)、[graceful-shutdown](../../../norms/lifecycle/graceful-shutdown.md)
- 判定:
  - routes か adapters が、core か認証の技術能力を自分で組み立てている。
  - 実行のメタデータを、routes か adapters の途中で作り直すか、認証主体か業務入力と一つの文脈に混ぜている。
  - 生存か準備の面が routes に置かれている。
