# security

security は、信頼境界の外の主体から資産（個人情報、資格情報と鍵、金銭や権利の記録、他者の端末で動くコード）を守るために、攻撃面、伝送、権限、暗号、解釈系への入力をどう扱うかを決める規範の群である。
[authentication](../authentication/README.md)、[authorization](../authorization/README.md)、[secrets](../secrets/README.md)、[privacy](../privacy/README.md)、[supply-chain](../supply-chain/README.md) は、それぞれの資産と信頼境界に限った規範を持ち、この群にはどれにも入らない規範を置く。

どの規範が効くかは、各規範の前提を、系の性質（到達範囲、利用者、権限の差、tenant、成果物の流通、個人情報、法令や契約の要求）に照らして決める。
前提が成り立つ必須の規範は、系が小さいことを理由に外さない。
前提が成り立つ既定の規範の重さは [proportional-mechanisms](../scope/proportional-mechanisms.md) が決める。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [信頼境界を越える伝送は相手を認証する暗号化経路で行う](./encrypted-transport.md) | 必須 | 計算機の外へ出る伝送（系の入口が `到達範囲: 組織のネットワーク / インターネット` か、系が他の計算機へ接続する）か、同じ計算機の中で受け手以外の主体が読める経路で、secret か個人情報か改竄されては困る値を渡す系。 |
| [実行の主体には用途に要る権限だけを与える](./least-privilege.md) | 必須 | 権限を分けられる実行の主体（データベースのロール、クラウドの IAM、スコープを持つ token、OS 利用者）がある系。 |
| [言語のメモリ安全の外に出る操作は最小の範囲に閉じ、安全な公開面の裏に置く](./memory-safety-boundary.md) | 必須 | メモリ安全な言語の系が、上の操作を自分のコードで使う系。 |
| [信頼境界の外へ開く入口は要るものだけにする](./minimal-attack-surface.md) | 必須 | 待ち受ける入口を持つ系か、`成果物の流通: 主体の外へ配る` 系。 |
| [暗号は検証済みの標準の実装に任せる](./standard-cryptography.md) | 必須 | 暗号の機能（機密性、完全性、真正性、パスワードの検証、推測できない識別子）を使う系。 |
| [外部由来の値は解釈系へ構造として渡す](./structured-interpreter-input.md) | 必須 | 信頼境界の外（要求、他人が作ったファイル、外部 API、他の利用者が書いたデータ）に出所がある値を、解釈系へ渡す系。 |
| [取り返せない資産を守る対策は、失ったときの影響に比例させて重ねる](./defense-in-depth.md) | 既定 | `到達範囲: 組織のネットワーク / インターネット` か `成果物の流通: 主体の外へ配る` の系で、上の資産を扱うもの。 |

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
