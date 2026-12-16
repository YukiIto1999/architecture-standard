# server の構造

server は、API の surface である。
core を埋め込み、[contracts/http](../../contracts/http.md) の binding を公開し、自身でプロセスを起動する。
Web フロントエンドのために BFF（Backend for Frontend）を提供する場合は、利用者の OIDC フローを server が終端する。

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
│  └─ throttle      レート制限のカウンターの adapter。
└─ composition      コンポジションルート。core の埋め込み、認証の境界の配線、実行コンテキストの構築、HTTP の起動。
```

| 単位 | 持つもの | 依存してよいもの |
|---|---|---|
| routes | 生成したデコード・ディスパッチ・エンコードと adapters のエントリポイントの接続 | generated の提供側接続、composition から受け取った保護されたエントリポイント |
| authentication | 共通の認証の境界（BFF の有無に依存しない） | 資格情報の検証に要る libs |
| bff | BFF のセッション、CSRF、OIDC クライアント、トークンブローカー | authentication のインターフェース、セッションストアの adapter |
| composition | 組み立て、liveness と readiness のエンドポイント、停止 | すべての単位、core の構築 |

routes、authentication、bff は composition を参照しない。routes は認証方式とトークンブローカーの具象を参照しない。
authentication と bff は内部の機構を公開せず、抽象のインターフェースだけを公開する。

- 実現する: [consistent-patterns](../../../../principles/code/consistent-patterns.md)、[composition-root](../../../../principles/modularity/composition-root.md)
- 判定:
  - routes が、認証方式かトークンブローカーの具象を参照している。
  - BFF を提供しない server に bff がある。

## routes は生成した接続を登録するだけにし、マッピングを重ねない

パス、ヘッダー、クエリ、本文から公開契約の入力へのマッピングと、結果から応答へのマッピングは生成処理が担う。公開契約と application の入出力の間のマッピングは [contracts/adapters](../../contracts/adapters.md) が担う。
routes は操作ごとの手書きのデコード・ディスパッチ・エンコード、業務判断、domain 型への変換を持たない。

- 実現する: [information-owners](../../../../principles/documentation/information-owners.md)
- 前提: 契約から生成するシステム（[contracts/generated](../../contracts/generated.md)）。
- 判定: routes に、生成した接続と同じ操作の手書きのデコードかエンコードがある。

## セッション Cookie とアクセストークンは、authentication の一つの境界で検証する

セッション Cookie とアクセストークンは、それぞれを検証する adapter から同じ認証のインターフェースへつなぎ、コールバックとルートで別に主体を特定しない。
認証の境界とエンドポイントでの認可の評価を通った要求だけをハンドラーへ渡す。

- 実現する: [credential-to-subject](../../../../concerns/authentication/credential-to-subject.md)
- 判定:
  - 認証の境界を通らずにハンドラーへ届く経路がある。
  - コールバックかルートが、認証の境界とは別に主体を決めている。

## BFF はトークンをサーバー側に置き、トークンブローカーは利用者の代わりに API を呼ぶときだけ置く

トークンの取得と更新（bff/token）と、API の要求で受け取る資格情報の検証（authentication）を、一つの操作として公開しない。アクセストークンの検証を提供することと、Web フロントエンドに代わる OAuth クライアントを提供することは、一方を理由に他方を足さない。
同じドメインのフロントエンドと API がセッションでつながるだけなら、自分の API 向けのアクセストークンの発行を足さない。
トークンを保持するかとバックチャネルログアウトを受けるかの判断は [oidc-client](../../../../concerns/authentication/oidc-client.md) と [idp-logout-bounds-session](../../../../concerns/authentication/idp-logout-bounds-session.md) が持つ。server では、保持するトークンは bff/token のトークンブローカーだけが持ち、バックチャネルログアウトの受信は bff/session のルートに置く。
トークンブローカーは、許した操作とリソースサーバーに固定した通信だけを行い、要求から宛先を受け取らない。
セッションと保持するトークンの状態、外部のログアウトへの対応、失効の記録は、server のプロセスの外のストアに置き、bff/session の adapter から使う。

- 実現する: [oidc-client](../../../../concerns/authentication/oidc-client.md)、[browser-session](../../../../concerns/authentication/browser-session.md)、[idp-logout-bounds-session](../../../../concerns/authentication/idp-logout-bounds-session.md)、[sealed-secret-type](../../../../concerns/secrets/sealed-secret-type.md)
- 前提: OIDC のクライアントになる BFF。セッションストアをプロセスの外に置くのは、server を複数のプロセスで動かす場合か、再起動でセッションを失えない場合。
- 判定:
  - 利用者の代わりに API を呼ばない BFF のストアに、アクセストークンかリフレッシュトークンがある。
  - トークンブローカーが、要求から宛先の URL かメソッドを受け取る。
  - 受信先を登録していないバックチャネルログアウトのルートがある。

## 画面の種類ごとのエンドポイントは、必要な応答の形か認証フローが種類ごとに違うときだけ分け、業務ルールを持たせない

一つの server が公開する操作を、どの種類の画面（Web、モバイル、外部の利用者）も必要な形と認証フローで使えるなら、画面ごとのエンドポイントを置かない。
種類ごとに必要な応答の形（集めて一度に返す、削る）か認証フロー（Cookie のセッション、端末のトークン）が違い、一つの操作の集合に収めると互いの都合で歪むときだけ、画面の種類ごとに BFF を分ける。
分けたエンドポイントは core の同じ公開 API を呼び、応答の形を整えることと認証フローだけを担う。業務の判断、認可の規則、検証は core と routes に置き、エンドポイントごとに重ねない。

- 実現する: [split-by-change-reason](../../../../principles/modularity/split-by-change-reason.md)、[proportional-mechanisms](../../../../principles/scope/proportional-mechanisms.md)
- 前提: 二つ以上の種類の画面かクライアントが、server の操作を使う。
- 判定:
  - 必要な形と認証フローが同じ画面の種類に、別々のエンドポイントがある。
  - 画面の種類ごとのエンドポイントが、業務の判断か認可の規則を持っている。

## 認証プロトコルのエンドポイントは、業務の操作でない匿名のエンドポイントとして routes に宣言する

ログイン、コールバック、ログアウトの受信は、server が所有する認証プロトコルのエンドポイントとして routes に宣言し、canonical の操作との対応の検査では業務の操作から除く。
これらのエンドポイントの正しさは、匿名で受けたうえでプロトコルの検証（state、nonce、PKCE、ID Token、Logout Token）で守る。

- 実現する: [default-deny](../../../../concerns/authorization/default-deny.md)、[oidc-client](../../../../concerns/authentication/oidc-client.md)
- 判定:
  - 認証プロトコルのエンドポイントに、匿名で公開する宣言も保護の定めも無い。
  - エンドポイントの対応の検査が、認証プロトコルのエンドポイントを canonical に無い操作として失敗にするか、業務の操作として canonical へ足させている。

## 影響の大きい操作は、認可の宣言と同じ場所で再確認のマーカーを付け、認証の時刻で確かめる

再確認する操作は、routes か adapters の認可の宣言と同じ場所にマーカーを付ける。セッションの直近の認証の時刻（OIDC の `auth_time`）が許容する古さを超えていれば、`max_age` か `prompt=login` で再認証させる。

- 実現する: [reconfirm-high-impact-operations](../../../../concerns/authentication/reconfirm-high-impact-operations.md)
- 判定: マーカーを付けた操作が、認証の時刻を問わないセッションだけで通る。

## レート制限のカウンターは bff/throttle の adapter から一時データのストアに置き、超えた要求は 429 で拒む

全体の上限の要否と値は、[service-level-objectives](../../../../concerns/service-levels/service-level-objectives.md) の目標と測った容量から決める。主体ごとの値は [client-quotas](../../../../concerns/resilience/client-quotas.md) に従って決める。測った処理の限界から優先する処理と余裕を差し引いた容量を配分し、主体ごとに約束する量の和を配分する容量より大きくしない。値の根拠は client-quotas の配分の一つに置き、ここに別の算定を書かない。
超えた要求は受け付けた形にせず、429 と `Retry-After` で返す。
カウンターのキーは、認証後のエンドポイントでは認証した主体か API キー（`テナント: 複数` ならテナントも）にし、IP アドレスは認証前のエンドポイントだけで使う。操作ごとの重みは throttle の adapter が持つ。

- 実現する: [admission-control](../../../../concerns/resilience/admission-control.md)、[bounded-concurrency-backpressure](../../../../concerns/resilience/bounded-concurrency-backpressure.md)、[client-quotas](../../../../concerns/resilience/client-quotas.md)
- 判定:
  - 上限を超えた要求が、受付の応答（202 など）で返り、後で落とされる。
  - 認証後のエンドポイントのカウンターが、IP アドレスだけをキーにしている。
  - レート制限のカウンターが各プロセスのメモリにだけあり、複数のプロセスで上限が数倍になる。
  - 主体ごとの上限の値に配分の根拠が無いか、主体ごとに約束した量の和が配分する容量を超える。

## 組み立てと起動

composition は core を埋め込み、組み立て済みの core の API と、認証と認可の技術的な依存を adapters へ配線し、保護されたエントリポイントを routes へ渡す。
実行のメタデータ（トレース、相関 ID、期限、キャンセル）は要求のエントリポイントで一度だけ作り、認証の文脈とも業務入力とも別の値として渡す。
liveness と readiness のエンドポイントは routes に置かず composition が組み立てる。停止のシグナルを受けたら受付を止めてから期限内に終える。

- 実現する: [composition-root](../../../../principles/modularity/composition-root.md)、[unified-request-context](../../../../concerns/observability/unified-request-context.md)、[liveness-vs-readiness](../../../../concerns/lifecycle/liveness-vs-readiness.md)、[graceful-shutdown](../../../../concerns/lifecycle/graceful-shutdown.md)
- 判定:
  - routes か adapters が、core か認証の技術的な依存を自分で組み立てている。
  - 実行のメタデータを、routes か adapters の途中で作り直すか、認証主体か業務入力と一つの文脈に混ぜている。
  - liveness か readiness のエンドポイントが routes に置かれている。
