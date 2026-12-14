# security

security は、資産（個人情報、資格情報と鍵、金銭や権利の記録、他者の端末で動くコード）を、信頼境界を越えて届く外の主体と、既に資格情報か権限を持つ主体（正規の利用者、内部者、運用者、盗まれた資格情報を使う者）の両方から守るために、守る相手と境界（脅威モデル）、攻撃面、伝送、権限、暗号、解釈系とブラウザへの入力、外から受ける入力の費用、安全の検査が失敗したときの倒れ方、一時ファイル、動作する系の走査、セキュリティの事象の記録をどう扱うかを決める規範の群である。
[authentication](../authentication/README.md)、[authorization](../authorization/README.md)、[secrets](../secrets/README.md)、[privacy](../privacy/README.md)、[supply-chain](../supply-chain/README.md) は、それぞれの資産と信頼境界に限った規範を持ち、この群にはどれにも入らない規範を置く。

どの規範が効くかは、各規範の前提を、系の性質（到達範囲、利用者、権限の差、tenant、成果物の流通、個人情報、法令や契約の要求）に照らして決める。
前提が成り立つ必須の規範は、系が小さいことを理由に外さない。
前提が成り立つ既定の規範の重さは [proportional-mechanisms](../scope/proportional-mechanisms.md) が決める。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [webhook は、受け手が送り手、改竄、再送を確かめられる署名を付けて送り、受けるときは本文を解釈する前に確かめる](./authenticated-webhooks.md) | 必須 | webhook（主体の外の宛先へ送る通知の HTTP の要求）を送るか受ける系。 |
| [外から形を制御できる入力の処理は、最悪の場合の計算量と記憶量に上限を置く](./bounded-input-cost.md) | 必須 | `到達範囲: 組織のネットワーク / インターネット` か `利用者: 不特定` の系で、外から形を制御できる入力を処理するもの。 |
| [他の origin に応答の読み取りを許すのは、列挙した origin だけにする](./cross-origin-sharing.md) | 必須 | ブラウザから cookie か資格情報つきで呼ばれる入口を持つ系。 |
| [信頼境界を越える伝送は相手を認証する暗号化経路で行う](./encrypted-transport.md) | 必須 | 計算機の外へ出る伝送（系の入口が `到達範囲: 組織のネットワーク / インターネット` か、系が他の計算機へ接続する）か、同じ計算機の中で受け手以外の主体が読める経路で、secret か個人情報か改竄されては困る値を渡す系。 |
| [安全の検査が結論を出せないときは拒否し、途中の処理を戻す](./fail-closed-security-checks.md) | 必須 | `到達範囲: 組織のネットワーク / インターネット` か `呼び出し元: 別のプロセスか計算機がある` の系で、信頼境界の外の入力を安全の検査に通すもの。 |
| [実行の主体には用途に要る権限だけを与える](./least-privilege.md) | 必須 | 権限を分けられる実行の主体（データベースのロール、クラウドの IAM、スコープを持つ token、OS 利用者）がある系。 |
| [言語のメモリ安全の外に出る操作は最小の範囲に閉じ、安全な公開面の裏に置く](./memory-safety-boundary.md) | 必須 | メモリ安全な言語の系が、上の操作を自分のコードで使う系。 |
| [信頼境界の外へ開く入口は要るものだけにする](./minimal-attack-surface.md) | 必須 | 待ち受ける入口を持つ系か、`成果物の流通: 主体の外へ配る` 系。 |
| [外の入力が宛先を決める外向きの要求は、解決した後の宛先で内部と予約の範囲を拒む](./outbound-request-destinations.md) | 必須 | 利用者か信頼境界の外の入力が宛先を決める外向きの要求を送る系。 |
| [守る値を書く一時ファイルと一時ディレクトリは、予測できない名前で、作る操作の中で排他にし、所有者だけの権限で作る](./private-temporary-files.md) | 必須 | 他の OS 利用者と一時領域を共有しうる計算機の上で、secret か個人情報か改竄されては困る値を一時ファイルに書く系。 |
| [暗号は検証済みの標準の実装に任せる](./standard-cryptography.md) | 必須 | 暗号の機能（機密性、完全性、真正性、パスワードの検証、推測できない識別子）を使う系。 |
| [外部由来の値は解釈系へ構造として渡す](./structured-interpreter-input.md) | 必須 | 信頼境界の外（要求、他人が作ったファイル、外部 API、他の利用者が書いたデータ）に出所がある値を、解釈系へ渡す系。 |
| [外から受け取るファイルは、中身で種類を判定し、系が決めた名前で置き、系の画面と別の origin から配る](./untrusted-file-intake.md) | 必須 | 信頼境界の外の主体からファイルを受け取り、保存するか処理する系。 |
| [公開の入口からの自動の大量取得は、取れる量と範囲を限って抑え、表明を防御とみなさない](./automated-access-defense.md) | 既定 | `到達範囲: インターネット` の公開のサイトか API を持つ系。 |
| [取り返せない資産を守る対策は、失ったときの影響に比例させて重ねる](./defense-in-depth.md) | 既定 | `到達範囲: 組織のネットワーク / インターネット` か `成果物の流通: 主体の外へ配る` の系で、上の資産を扱うもの。 |
| [動作する系への自動の脆弱性の走査を配備の前の検証に置き、手の侵入試験と分ける](./dynamic-security-testing.md) | 既定 | `到達範囲: インターネット` で、HTTP の画面か API の入口を持つ系。 |
| [保存の暗号化は守る脅威に合う層で行い、鍵は暗号文と別の場所と権限で持つ](./encryption-at-rest.md) | 既定 | `個人情報: 含む` か、漏れて取り返せない業務のデータを永続して保存する系。 |
| [ページで動く script の出所を限り、ブラウザに宣言で強制させる](./page-script-sources.md) | 既定 | ブラウザで動く画面を `到達範囲: 組織のネットワーク / インターネット` で配る系。 |
| [セキュリティの事象は、攻撃者が消せない置き場へすぐ送って残し、少数の強い兆候に警報を付ける](./security-event-trail.md) | 既定 | `到達範囲: 組織のネットワーク / インターネット`、`動き方: 常駐する` の系。 |
| [守る資産、想定する攻撃者、信頼境界を脅威モデルに書き、境界を変える変更で更新する](./threat-model.md) | 既定 | `到達範囲: 組織のネットワーク / インターネット` か `成果物の流通: 主体の外へ配る` の系。 |
| [利用者が付けて他の利用者に見せる名前は、見た目で取り違える名前を登録させない](./visible-identifier-spoofing.md) | 既定 | `利用者: 不特定` の系で、利用者が付けた名前を他の利用者に見せ、名前で相手か対象を見分けさせるもの。 |

### 手段

- [encrypted-transport](./encrypted-transport.md)
  - [入口の横断の処理は reverse proxy か gateway の宣言に置いて業務の判断を持たせず、サービスメッシュは各サービスで揃えきれなくなるまで置かない](../../structure/deploy/layout.md#入口の横断の処理は-reverse-proxy-か-gateway-の宣言に置いて業務の判断を持たせずサービスメッシュは各サービスで揃えきれなくなるまで置かない)（structure/deploy/layout.md）
- [least-privilege](./least-privilege.md)
  - [Chromium の権限は操作に要るものに限り、メッセージは sender と内容の両方を検証する](../../languages/typescript/publication.md#chromium-の権限は操作に要るものに限りメッセージは-sender-と内容の両方を検証する)（languages/typescript/publication.md）
  - [一つの配備先に複数の配備を載せるなら、配備ごとに隔離した実行環境を持ち、反映は自分の配備だけを変える](../../structure/deploy/layout.md#一つの配備先に複数の配備を載せるなら配備ごとに隔離した実行環境を持ち反映は自分の配備だけを変える)（structure/deploy/layout.md）
  - [手元で使う成果物と配る成果物は一つの実装にし、配布の経路ごとの違いはビルドの入力で組み立てる](../../structure/deploy/layout.md#手元で使う成果物と配る成果物は一つの実装にし配布の経路ごとの違いはビルドの入力で組み立てる)（structure/deploy/layout.md）
  - [成果物をコンテナのイメージで配備するなら、最終のイメージに実行に要るものだけを入れ、root でない利用者で動かす](../../structure/deploy/layout.md#成果物をコンテナのイメージで配備するなら最終のイメージに実行に要るものだけを入れroot-でない利用者で動かす)（structure/deploy/layout.md）
  - [資格情報を持つ adapter は host が信頼する実行 context に置き、content script、ページ、extension、viewer へ渡さない](../../structure/runtimes/browser-extension/layout.md#資格情報を持つ-adapter-は-host-が信頼する実行-context-に置きcontent-scriptページextensionviewer-へ渡さない)（structure/runtimes/browser-extension/layout.md）
  - [配るなら、shell、native ライブラリ、その依存物を一組の成果物にし、開発環境の無い端末で確かめる](../../structure/runtimes/mobile/layout.md#配るならshellnative-ライブラリその依存物を一組の成果物にし開発環境の無い端末で確かめる)（structure/runtimes/mobile/layout.md）
  - [所有者だけが使う extension は、host が認めるローカルの読み込みで導入し、そのために権限を広げない](../../structure/surfaces/extension/layout.md#所有者だけが使う-extension-はhost-が認めるローカルの読み込みで導入しそのために権限を広げない)（structure/surfaces/extension/layout.md）
  - [開発用の依存サービスは、本番のデータと本番の資格情報なしに起動と初期化ができる形にする](../../tools/build/devenv.md#開発用の依存サービスは本番のデータと本番の資格情報なしに起動と初期化ができる形にする)（tools/build/devenv.md）
  - [一台の計算機に載せる複数の配備は、配備ごとの NixOS コンテナで分ける](../../tools/platforms/nixos.md#一台の計算機に載せる複数の配備は配備ごとの-nixos-コンテナで分ける)（tools/platforms/nixos.md）
- [memory-safety-boundary](./memory-safety-boundary.md)
  - [unsafe と P/Invoke は一つの interop のプロジェクトに閉じ、SafeHandle と範囲を検証する安全な API の裏に置く](../../languages/csharp/connection.md#unsafe-と-pinvoke-は一つの-interop-のプロジェクトに閉じsafehandle-と範囲を検証する安全な-api-の裏に置く)（languages/csharp/connection.md）
  - [mobile へ埋め込む core は Native AOT の共有ライブラリにし、blittable な C ABI だけを公開する](../../languages/csharp/publication.md#mobile-へ埋め込む-core-は-native-aot-の共有ライブラリにしblittable-な-c-abi-だけを公開する)（languages/csharp/publication.md）
  - [unsafe と FFI は専用のモジュールの safe な wrapper に閉じ、各 unsafe block に // SAFETY: で前提を書く](../../languages/rust/connection.md#unsafe-と-ffi-は専用のモジュールの-safe-な-wrapper-に閉じ各-unsafe-block-に--safety-で前提を書く)（languages/rust/connection.md）
  - [言語の違う単位は既定で別のプロセスと protocol でつなぎ、同じプロセスの native の ABI は別のプロセスを置けない host か計測の根拠があるときに限る](../../languages/selection.md#言語の違う単位は既定で別のプロセスと-protocol-でつなぎ同じプロセスの-native-の-abi-は別のプロセスを置けない-host-か計測の根拠があるときに限る)（languages/selection.md）
- [minimal-attack-surface](./minimal-attack-surface.md)
  - [Tauri の IPC のコマンドは、認証主体と資格情報を引数に取らない](../../languages/rust/publication.md#tauri-の-ipc-のコマンドは認証主体と資格情報を引数に取らない)（languages/rust/publication.md）
  - [Chromium の権限は操作に要るものに限り、メッセージは sender と内容の両方を検証する](../../languages/typescript/publication.md#chromium-の権限は操作に要るものに限りメッセージは-sender-と内容の両方を検証する)（languages/typescript/publication.md）
  - [実行 context のあいだのメッセージは、受信側の adapter が送信元と operation と宛先を検証してから限定した operation へ写す](../../structure/runtimes/browser-extension/layout.md#実行-context-のあいだのメッセージは受信側の-adapter-が送信元と-operation-と宛先を検証してから限定した-operation-へ写す)（structure/runtimes/browser-extension/layout.md）
  - [一台の計算機に載せる複数の配備は、配備ごとの NixOS コンテナで分ける](../../tools/platforms/nixos.md#一台の計算機に載せる複数の配備は配備ごとの-nixos-コンテナで分ける)（tools/platforms/nixos.md）
- [structured-interpreter-input](./structured-interpreter-input.md)
  - [SQL の値を Dapper の parameter で渡す](../../languages/csharp/connection.md#sql-の値を-dapper-の-parameter-で渡す)（languages/csharp/connection.md）
- [defense-in-depth](./defense-in-depth.md)
  - [一つの配備先に複数の配備を載せるなら、配備ごとに隔離した実行環境を持ち、反映は自分の配備だけを変える](../../structure/deploy/layout.md#一つの配備先に複数の配備を載せるなら配備ごとに隔離した実行環境を持ち反映は自分の配備だけを変える)（structure/deploy/layout.md）

<!-- generated:end -->
