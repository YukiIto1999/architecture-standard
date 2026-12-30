# ZITADEL

## 用途

利用者の認証、多要素、セッションを受け持ち、アプリケーションへ [OIDC](./oidc.md) のトークンを発行する、自分で運用する ID プロバイダー。

## 採用

ZITADEL を自己ホストで動かすのを既定とし、ログインの画面は付属の Login v2、データストアは [PostgreSQL](./postgresql.md) を使う。
前提は `利用者: 特定の人 / 不特定多数` の利用者を認証し、任せられる組織の ID プロバイダーが無いこと。
組織の ID プロバイダーがあるシステムには非適用で、それに直接つなぐ。

現行の設定（2026-12-31 確認、ZITADEL v4.23.2）:

- 本体（`ghcr.io/zitadel/zitadel`）と Login v2（`ghcr.io/zitadel/zitadel-login`）は別のコンテナで、同じ版に揃える。本体は改変せず、別のプロセスとして API で使う（本体は AGPL-3.0-only、Login v2 は MIT）。
- 本体の環境変数は `ZITADEL_` で始まる。下ではこの接頭辞を省いて書く。Login v2 の環境変数は、下に書く名前がそのままの名前である。
- 起動は `init`（データベースと役の作成、一度だけ）、`setup`（版ごとの移行）、`start`（常駐）に分ける。更新は、新しい版の `setup` を流してから `start` を入れ替える。
- 本体は待ち受けを始めてから約 1 秒の間、REST の口（`/admin/v1`、`/management/v1`、`/auth/v1`）への要求に 503 を返し、口は一つずつ別に開く。`/debug/ready` はデータベースだけを確かめるので、その間も 200 を返す。起動の直後に API を呼ぶ処理は、使う口のそれぞれの `/healthz`（`/admin/v1/healthz` など）が 200 を返すまで待つ。この `/healthz` もインスタンスをホスト名から引くので、外側のホスト名を渡さないと 404 になる。
- `ExternalDomain`、`ExternalPort`、`ExternalSecure` が発行者の URL を決め、変えたら `setup` をやり直す。前段のプロキシは本体まで HTTP/2（平文なら h2c）でつなぎ、`X-Forwarded-Proto` を外側の `https` のまま渡す。内側の段が `http` で上書きすると発行者が変わり、ログインが発行者の不一致で失敗する。
- `DEFAULTINSTANCE_` と `FIRSTINSTANCE_` の設定は、インスタンスを作るときだけ効く。`SYSTEMDEFAULTS_` は起動のたびに効く。
- masterkey はちょうど 32 文字で、後から変えられない。失うと、暗号化して保存した値を読めない。
- 起動の設定の `SystemAPIUsers` に公開鍵を置いた主体（システムユーザー）は、対の秘密鍵で署名した JWT をそのまま提示して API を呼べる。`Memberships` を書かないと `SYSTEM_OWNER` になり、インスタンスを消せる一方で、方針は書けない。`MemberType: System` の役割はすべてのインスタンスに及び、一つに限るなら `IAM` とインスタンスの ID を書く。
- Login v2 は、`AUDIENCE`、`SYSTEM_USER_ID`、`SYSTEM_USER_PRIVATE_KEY_FILE` を渡すとシステムユーザーとして名乗る。`/ui/v2/login` の下は Login v2 へ、残りは本体へ送る。
- Login v2 は、本体から読んだ方針を 15 分、許す言語と見た目を 60 分までキャッシュし、期限を過ぎた最初の要求にも古い値を返す。`API_CACHE_ENABLED` を `false` にすると、キャッシュせずに毎回読む。
- Login v2 の画面の言語は、利用者が選んだ言語（クッキー）、ブラウザの言語、インスタンスの既定の言語の順に決まる。クッキーの言語が許す言語に無ければ、ブラウザの言語を見ずに既定の言語になる。一つの言語だけで出すなら、既定の言語をその言語に替えてから、制限（restrictions）の `allowedLanguages` をその言語だけにする。既定の言語を含まない制限は拒まれる。
- ID Token は `acr` を持たず、`acr_values` は無視される。Login v2 は `max_age` で再認証させず、`prompt=login` では再認証させる。
- JWT の `typ` は、ID Token、アクセストークン、ログアウトトークンのどれも `JWT` である。
- 利用状況の送信は `ServicePing.Enabled: false` で止める。

## 判断基準

- パスキー、多要素、組織ごとの方針、役割、サービスの主体を一つの製品で扱え、設定を API から宣言できる。
- データストアを、採用済みの PostgreSQL で賄える。
- 認証の経過がイベントとして残り、利用者の状態の変化を通知で受け取れる。
- 持たない機能（漏えいしたパスワードの照合、認証器ごとの停止、同期できるパスキーの拒否、外部のワークロード ID の受け入れ）を、下の手段か別の対策で補える。補えないシステムでは採らない。

## 撤回の契機

- ZITADEL の保守の停止か、ライセンスの変更。
- 自己ホストで使える機能の、有償の版への移動。
- PostgreSQL への対応の終了。

## 手段

### 方針の設定は既定のまま使わず、構成として宣言して適用し、動いている値と照合する

インスタンスの方針（ログイン、パスワード、ロック、トークンの期限）、プロジェクト、アプリケーション、役割は、リポジトリの構成から Terraform の provider か API で適用する。`DEFAULTINSTANCE_` の環境変数は最初の値を決めるだけで、後から変えても効かない。適用した後に API で現在の値を読み、宣言と一致することを確かめる。Login v2 はキャッシュした古い方針で画面を出し続けるので、キャッシュを止めていなければ、方針を変えて適用したら起動し直す。
既定は、自己登録を許し、多要素を求めず、失敗の上限を持たない。`利用者: 特定の人` のシステムでは `AllowRegister` を false にする。
未登録の利用者名を応答で区別させないように、`IgnoreUnknownUsernames` を true、`ShouldShowLockoutFailure` を false にする。後の値は API の入力にも応答にも無く、ロックの方針を API で更新すると false になる。この設定で揃うのは、パスワードの画面へ進む利用者の応答だけである。Login v2 は、パスキーか外部の ID プロバイダーを使う利用者をそれぞれの画面へ送るので、遷移の違いから登録済みだと分かる。送信元ごとの上限で名前を順に試す速さを抑え、残る差を逸脱として残す。

- 実現する: [delegate-authentication](../concerns/authentication/delegate-authentication.md)、[opaque-denial](../concerns/authorization/opaque-denial.md)
- 判定:
  - 方針の設定が構成に宣言されていないか、動いている値が宣言と違う。
  - 方針を変えて適用した後も、キャッシュを持つ Login v2 を起動し直さずに使っている。
  - 作った後のインスタンスの方針を、`DEFAULTINSTANCE_` の環境変数で変えたつもりでいる。
  - `利用者: 特定の人` のシステムで、自己登録を許している。
  - `IgnoreUnknownUsernames` が false か、`ShouldShowLockoutFailure` が true である。
  - パスキーか外部の ID プロバイダーを使う利用者が登録済みだと分かることを、逸脱として残していない。

### 多要素は ForceMFA で全員に求め、フィッシングに耐える認証は amr に user と mfa の両方があることで確かめる

`ForceMFA` を true にする。役割ごとに要素を変える設定は確かめられていないので、権限の大きい利用者にフィッシングに耐える要素を求める判定は、アプリケーションの側で行う。
`amr` は、パスキーなら `user` と `mfa`、パスワードと U2F なら `pwd`、`user`、`mfa`、パスワードと TOTP なら `pwd`、`otp`、`mfa` になる。`user` はパスキーか U2F だけが付けるので、`user` と `mfa` の両方があることを条件にする。外部の ID プロバイダーでログインした利用者の `amr` には、その方式が載らない。
同期できるパスキーと構成証明の無い認証器は拒めない。鍵が端末から出ないことが必要な利用者がいるなら、[WebAuthn の手段](./webauthn.md#鍵が端末から出ないことを求める利用者にはbe-フラグと構成証明で同期できるパスキーを拒む)を満たす別の認証の経路が要る。

- 実現する: [multi-factor](../concerns/authentication/multi-factor.md)
- 判定:
  - `ForceMFA` が false である。
  - 権限の大きい操作の判定が、`amr` の `mfa` だけを見て `user` を見ていない。
  - 鍵が端末から出ないことが必要だと決めた利用者を、ZITADEL のパスキーだけで認証している。

### パスワードの条件は長さだけにし、ハッシュを argon2id に替え、漏えいの照合と文字数の判定が無いことを逸脱として残す

利用者にはパスキーを既定の要素として登録させる。パスワードを許すなら、漏えいの照合が無い分、単独の要素と同じ 15 を `MinLength` に置き、`HasLowercase`、`HasUppercase`、`HasNumber`、`HasSymbol` を false、`MaxAgeDays` を 0 にする。長さは文字でなくバイトで数えるので、日本語の文字は一つで 3 になり、5 文字でも 15 を満たす。
既定のハッシュの bcrypt は 72 バイトを超える値を拒む。`SYSTEMDEFAULTS_PASSWORDHASHER_HASHER_ALGORITHM` を `argon2id` にし、`MEMORY` を 65536、`TIME` を 3、`THREADS` を 4 にする。
漏えいした値と辞書の照合も、文字数での下限も、設定では足せない。上の `ForceMFA` でパスワードだけの認証を成り立たせないことを代わりの対策とし、二つとも逸脱として残す。

- 実現する: [password-rules](../concerns/authentication/password-rules.md)、[standard-cryptography](../concerns/cryptography/standard-cryptography.md)
- 判定:
  - 文字種の条件か定期の変更が有効か、`MinLength` が 15 より小さい。
  - パスワードのハッシュが bcrypt のままである。
  - パスワードを許しているのに、漏えいの照合が無いことか、長さを文字で数えないことを、逸脱として残していない。

### 失敗の上限は MaxPasswordAttempts と MaxOTPAttempts に置き、ロックは運用者が本人を確かめて解く

どちらも既定は 0 で、上限が無い。100 以下の値を両方に置く。回復コードの失敗は `MaxOTPAttempts` で数える。
上限に達すると、認証器でなく利用者の全体がロックされ、運用者が解くまで戻らない。小さい値にすると、他人が利用者名を知るだけで締め出せる。ロックを `user.locked` のイベントで運用者へ知らせ、解除の手順を用意する。
`IgnoreUnknownUsernames` を true にすると、失敗を重ねたときの遅延が効かなくなる。送信元ごとの上限は ZITADEL に無いので、前段のプロキシでログインの経路に置く。

- 実現する: [guessing-limits](../concerns/authentication/guessing-limits.md)
- 判定:
  - `MaxPasswordAttempts` か `MaxOTPAttempts` が 0 か、100 を超える。
  - 利用者がロックされたことを運用者が知る経路か、解除の手順が無い。
  - ログインの経路に、送信元ごとの上限が無い。

### Login v2 でのパスワードの再設定は HidePasswordReset で止め、運用者が本人を確かめて認証器を登録し直させる

Login v2 の再設定は、メールか SMS に届くコード一つで済む。パスキーだけの利用者もこの経路でパスワードを新しく作れ、その後の第二要素の確かめではパスキーが数えられず、新しい第二要素を登録して入れる。`ForceMFA` は、この迂回を止めない。
`HidePasswordReset` を true にする。Login v2 はサーバーの側でも再設定を拒む。認証器を失った利用者は、運用者が本人を確かめてから、失った認証器を外し、`CreatePasskeyRegistrationLink` で新しいパスキーを登録させ、それまでのセッションを終わらせる。
回復したことを ZITADEL が本人へ知らせるとは確かめられていない。運用者が、登録のリンクを渡した宛先だけでなく、確かめてある宛先のすべてへ知らせる。
失う前に備えさせるため、利用者には二つ以上の認証器を登録させる。

- 実現する: [account-recovery](../concerns/authentication/account-recovery.md)
- 判定:
  - `HidePasswordReset` が false である。
  - 運用者が、本人を確かめずに登録のリンクを渡している。
  - 回復の後に、失った認証器かそれまでのセッションが残っている。
  - 回復の手順に、確かめてある宛先への通知が無い。

### 最初の管理者は FIRSTINSTANCE の値で配置ごとに作り、公開されている既定のパスワードを使わない

既定では、公開のソースに載っている共通のパスワードを持つ管理者が作られる。最初の起動の前に、`FIRSTINSTANCE_ORG_HUMAN_` の利用者名とパスワードを配置ごとの値で上書きする。パスワードは [SOPS](./sops.md) で暗号化したファイルから渡す。起動の後に環境変数を変えても、作られた管理者のパスワードは変わらない。

- 実現する: [no-shared-initial-credentials](../concerns/authentication/no-shared-initial-credentials.md)、[secret-storage](../concerns/secrets/secret-storage.md)
- 判定:
  - 最初の起動の設定に、`FIRSTINSTANCE_ORG_HUMAN_PASSWORD` の上書きが無い。
  - 上書きした値が、平文でリポジトリにある。

### 利用者を止めるときは、セッションの ID を控えてから無効化し、控えたセッションの終了と BFF での利用者単位の失効を続ける

バックチャネルログアウトの通知は、セッションの終了でだけ出る。利用者の無効化、ロック、削除、パスワードの変更、セッションの期限切れでは出ない。
無効化、ロック、削除は、その利用者のセッションを `ListSessions` の結果から消す。後から一覧を取っても、終わらせる対象が見つからない。
利用者を止める手順は、次の順にする。

1. `ListSessions` を利用者の識別子で絞り、セッションの ID を控える。
2. `DeactivateUser` で新しいログインを止める。
3. 控えた ID を `DeleteSession` で終わらせる。無効化の後でも ID を渡せば終わり、通知が各アプリケーションへ出る。
4. 各 BFF で、`iss` と `sub` がその利用者を指すセッションをすべて失効させる。ID を控えてから無効化するまでに始まったセッションと、通知が届かなかったセッションは、この失効で終わる。

パスワードの変更はセッションもトークンも失効させない。`user.human.password.changed` のイベントを受けて、その時刻より前に作られたセッションを、変更に使ったものも含めてすべて終わらせ、認証し直させる。どのセッションで変更したかは、イベントから分からない。
通知の試行は 3 回までで、作成から 5 分を過ぎると捨てられる。届かなかった分は、BFF のセッションの絶対的な期限で終わる。受信の URI は、登録した後にログインしたセッションにだけ効く。
ログアウトトークンの `typ` は `JWT` なので、[OIDC の手段](./oidc.md)のとおり `events` と `nonce` の不在で見分ける。

- 実現する: [idp-logout-bounds-session](../concerns/authentication/idp-logout-bounds-session.md)、[access-review](../concerns/authorization/access-review.md)、[secret-lifecycle](../concerns/secrets/secret-lifecycle.md)
- 判定:
  - 利用者を止める手順が、無効化かロックか削除だけで、セッションを終わらせていない。
  - 終わらせるセッションの一覧を、無効化した後に取っている。
  - 利用者の単位でセッションを失効させる手順が、BFF に無い。
  - パスワードの変更の後も、変更の前に作られたセッションが残る。
  - ログアウトトークンの `typ` に `logout+jwt` を求めている。

### API が受けるアクセストークンは opaque のままにし、introspection で確かめる

アプリケーションのアクセストークンの種類は、既定の opaque を使い、API は introspection で、有効であること、`iss`、`aud`、`exp`、スコープを確かめる。introspection は、セッションの終了と利用者の無効化、ロック、削除を反映する。
JWT にすると、ID Token と `typ` も `aud` も同じになり、API が ID Token をアクセストークンとして受け入れうる。手元の検証は失効も反映しない。
`aud` はプロジェクトの単位で決まり、同じプロジェクトのアプリケーションと API をすべて含む。互いに分けたい API は、別のプロジェクトに置く。ID Token を受けるクライアントは `azp` が自分であることも確かめる。

- 実現する: [credential-to-subject](../concerns/authentication/credential-to-subject.md)、[evaluate-at-entry](../concerns/authorization/evaluate-at-entry.md)
- 判定:
  - API が、JWT のアクセストークンを手元で検証し、ID Token を拒むことも失効の遅れも確かめていない。
  - トークンを受け入れる範囲を分けたい API どうしが、同じプロジェクトにある。

### リフレッシュトークンの期限は、BFF のセッションの無操作と絶対の期限に揃える

既定は無操作 30 日、絶対 90 日で、アクセストークンは 12 時間である。インスタンスの OIDC の設定で、リフレッシュトークンの `RefreshTokenIdleExpiration` と `RefreshTokenExpiration` を BFF のセッションの期限以下にし、アクセストークンの期限をそれより短くする。
リフレッシュトークンは使うたびに替わるが、古い値が使われても系列は失効しない。盗用の検出には頼れないので、トークンは BFF のサーバー側から出さない。

- 実現する: [session-lifetime](../concerns/authentication/session-lifetime.md)、[browser-session](../concerns/authentication/browser-session.md)
- 判定:
  - リフレッシュトークンの絶対的な期限が、BFF のセッションの絶対的な期限より長い。
  - リフレッシュトークンを、ブラウザのページに渡している。

### 署名の鍵は、作って公示し、検証する側の鍵のキャッシュが入れ替わってから有効にする

`CreateWebKey` で次の鍵を作ると、有効にする前から JWKS に載る。検証する側が JWKS を取り直す間隔（ASP.NET Core の既定は 12 時間）を過ぎてから `ActivateWebKey` で切り替え、古い鍵は、それで署名したトークンの期限が過ぎてから `DeleteWebKey` で消す。
作った直後に有効にすると、検証する側が鍵を取り直すまでログインが失敗する。鍵が漏えいしたときは待たずに切り替え、古い鍵を消す。

- 実現する: [secret-lifecycle](../concerns/secrets/secret-lifecycle.md)
- 判定:
  - 次の鍵を、検証する側の取り直しの間隔を待たずに有効にしている（漏えいへの対応を除く）。
  - 古い鍵を、それで署名したトークンの期限の前に消しているか（漏えいへの対応を除く）、過ぎた後も残している。

### サービス間の呼び出しは、呼び出し元ごとのサービスの主体の鍵で署名した JWT を、短命のトークンに替える

呼び出し元ごとにサービスの主体を作り、公開鍵だけを `AddKey` で登録し、JWT profile で短命のアクセストークンを得る。client credentials のシークレットは、この方式を使えない呼び出し元に限る。
Login v2 と、方針の設定を適用するジョブは、システムユーザーとしてそれぞれの鍵で名乗らせる。インスタンスを作る前から公開鍵を登録でき、最初の資格情報を別に配らずに済む。Login v2 の主体には `IAM_LOGIN_CLIENT` だけを、適用するジョブの主体には方針を書ける `IAM_OWNER` だけを与える。
個人アクセストークン（PAT）は、提示するだけで使え、期限まで有効なので、呼び出しに使わない。例外は、最初の主体の鍵を `FIRSTINSTANCE_PATPATH` の PAT で登録する一度だけで、その PAT は、登録と同じ手順の中で本体とファイルの両方から消す。
ZITADEL は外部のワークロード ID（クラウド、Kubernetes、CI の発行者）を受け入れない。基盤が短命の識別子を発行するなら、受け手が基盤の発行者を直接検証し、ZITADEL を通さない。

- 実現する: [workload-identity](../concerns/authentication/workload-identity.md)、[least-privilege](../concerns/authorization/least-privilege.md)
- 判定:
  - 複数の呼び出し元が、一つのサービスの主体か鍵を共有している。
  - 最初の鍵の登録のほかの呼び出しに、PAT を使っている。
  - 最初の鍵を登録する手順が、使った PAT を本体とファイルに残したまま終わる。
  - Login v2 の主体に `IAM_LOGIN_CLIENT` を超える役割があるか、適用するジョブの主体が `SYSTEM_OWNER` である。

### Actions v2 の通知は、署名と時刻を確かめ、本文の instanceID、aggregateID、sequence を通知の ID にし、取りこぼしを API で補う

`ZITADEL-Signature` の `t` と生の本文を `.` でつないだ値の HMAC-SHA256 を、定数時間の比較で確かめる。`t` は過去と未来の両側で許容範囲を見る。
通知の ID のヘッダーは無い。イベントの通知は、本文の `instanceID`、`aggregateID`、`sequence` の組を ID として、処理済みの通知を拒む。
送信に失敗した通知は再試行されない。通知で守りたい状態（止めた利用者のセッション、パスワードを変える前のセッション、役割の複製）は、定期に API から読んで突き合わせる。

- 実現する: [authenticated-webhooks](../concerns/authentication/authenticated-webhooks.md)
- 判定:
  - 署名か時刻を確かめる前に、本文を解釈している。
  - 同じ `instanceID`、`aggregateID`、`sequence` の通知を、二度処理する。
  - 通知が一つ失われると、止めた利用者のセッションか、パスワードを変える前のセッションか、古い役割が残り続ける。

### ZITADEL のデータベースと masterkey は別々に控え、合わせて戻せることを確かめる

利用者、認証器、イベントの正本は ZITADEL のデータベースにある。アプリケーションのデータベースと同じ要件でバックアップを取り、masterkey は [SOPS](./sops.md) で暗号化してデータベースのバックアップとは別に置く。
復元の演習では、使い捨てのデータベースに戻し、控えた masterkey で起動してログインできることまで確かめる。データベースだけを戻しても、masterkey が無ければ暗号化した値を読めない。

- 実現する: [restorable-backups](../concerns/recovery/restorable-backups.md)
- 判定:
  - ZITADEL のデータベースか masterkey が、バックアップの対象に無い。
  - masterkey を、データベースのバックアップと同じ場所に平文で置いている。
  - 復元の演習が、控えた masterkey での起動を含まない。
