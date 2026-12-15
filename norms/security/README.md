# security

security は、資産（個人情報、資格情報と鍵、金銭や権利の記録、他者の端末で動くコード）を、信頼境界を越えて到達する外部の主体と、既に資格情報か権限を持つ主体（正規の利用者、内部者、運用者、盗まれた資格情報を使う者）の両方から守るための規範のグループである。守る相手と境界（脅威モデル）、攻撃対象領域、通信、権限、暗号、インジェクションとブラウザで実行されるスクリプトへの対策、外部から受ける入力の処理コスト、セキュリティ検査が失敗したときの挙動、一時ファイル、稼働中のシステムのスキャン、セキュリティイベントの記録の扱いを決める。
[authentication](../authentication/README.md)、[authorization](../authorization/README.md)、[secrets](../secrets/README.md)、[privacy](../privacy/README.md)、[supply-chain](../supply-chain/README.md) は、それぞれの資産と信頼境界に限った規範を扱い、このグループにはどれにも当てはまらない規範を置く。

どの規範が適用されるかは、各規範の前提を、システムの性質（アクセス元、利用者、権限の差、テナント、配布、個人情報、法令や契約の要求）に照らして決める。
前提が成り立つ必須の規範は、システムが小さいことを理由に外さない。
前提が成り立つ既定の規範の重さは [proportional-mechanisms](../scope/proportional-mechanisms.md) が決める。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [Webhook は、送信元、改ざん、再送を受信側が確認できる署名を付けて送り、受信時は本文を解釈する前に署名を検証する](./authenticated-webhooks.md) | 必須 | Webhook（外部の宛先へ送る、通知のための HTTP リクエスト）を送信または受信するシステム。 |
| [外部から形を制御できる入力の処理は、最悪の場合の計算量とメモリ量に上限を置く](./bounded-input-cost.md) | 必須 | `アクセス元: 組織内ネットワーク / インターネット` か `利用者: 不特定多数` のシステムで、外部から形を制御できる入力を処理するもの。 |
| [他のオリジンに応答の読み取りを許可するのは、列挙したオリジンだけにする](./cross-origin-sharing.md) | 必須 | ブラウザから Cookie か資格情報付きで呼ばれるエンドポイントを持つシステム。 |
| [信頼境界を越える通信は、相手を認証する暗号化された経路で行う](./encrypted-transport.md) | 必須 | マシンの外へ出る通信（システムのエンドポイントが `アクセス元: 組織内ネットワーク / インターネット` か、システムが他のマシンへ接続する）か、同じマシンの中で受信者以外の主体が読める経路で、シークレット、個人情報、改ざんされては困る値を渡すシステム。 |
| [セキュリティ検査が結論を出せないときは拒否し、途中までの処理を元に戻す](./fail-closed-security-checks.md) | 必須 | `アクセス元: 組織内ネットワーク / インターネット` か `呼び出し元: 別プロセスか別マシン` のシステムで、信頼境界の外からの入力をセキュリティ検査にかけるもの。 |
| [実行主体には用途に必要な権限だけを与える](./least-privilege.md) | 必須 | 権限を分けられる実行主体（データベースのロール、クラウドの IAM、スコープを持つトークン、OS のユーザー）があるシステム。 |
| [言語のメモリ安全性の外に出る操作は最小の範囲に限定し、安全な公開 API の裏に隠す](./memory-safety-boundary.md) | 必須 | メモリ安全な言語で書いたシステムのうち、上の操作を自分のコードで使うもの。 |
| [信頼境界の外へ公開するエントリポイントは必要なものだけにする](./minimal-attack-surface.md) | 必須 | 待ち受けるエントリポイントを持つシステムか、`配布: する` のシステム。 |
| [外部の入力が宛先を決める外向きの要求は、名前解決後の宛先で内部と予約済みの範囲を拒否する](./outbound-request-destinations.md) | 必須 | 利用者の入力か信頼境界の外からの入力が宛先を決める外向きの要求を送るシステム。 |
| [保護すべき値を書く一時ファイルと一時ディレクトリは、予測できない名前で、作成操作の中で排他的に、所有者だけの権限で作る](./private-temporary-files.md) | 必須 | 他の OS ユーザーと一時ディレクトリを共有しうるマシン上で、シークレット、個人情報、改ざんされては困る値のいずれかを一時ファイルに書くシステム。 |
| [暗号は検証済みの標準の実装に任せる](./standard-cryptography.md) | 必須 | 暗号の機能（機密性、完全性、真正性、パスワードの検証、推測できない識別子）を使うシステム。 |
| [外部由来の値は命令と分けてインタープリターへ渡す](./structured-interpreter-input.md) | 必須 | 信頼境界の外（リクエスト、他人が作ったファイル、外部 API、他の利用者が書いたデータ）に由来する値を、インタープリターへ渡すシステム。 |
| [外から受け取るファイルは、中身で種類を判定し、システムが決めた名前で保存し、システムの UI と別のオリジンから配信する](./untrusted-file-intake.md) | 必須 | 信頼境界の外の主体からファイルを受け取り、保存するか処理するシステム。 |
| [公開エンドポイントからの自動的な大量取得は、取得できる量と範囲を制限して抑え、意思表示を防御とみなさない](./automated-access-defense.md) | 既定 | `アクセス元: インターネット` の公開のサイトか API を持つシステム。 |
| [取り返せない資産を守る対策は、失ったときの影響に比例させて重ねる](./defense-in-depth.md) | 既定 | `アクセス元: 組織内ネットワーク / インターネット` か `配布: する` のシステムで、上の資産を扱うもの。 |
| [稼働中のシステムに対する自動の脆弱性スキャンをデプロイ前の検証に組み込み、手動のペネトレーションテストとは分ける](./dynamic-security-testing.md) | 既定 | `アクセス元: インターネット` で、HTTP の画面か API のエンドポイントを持つシステム。 |
| [保存データの暗号化は防ぐ脅威に合うレイヤーで行い、鍵は暗号文と別の場所と権限で管理する](./encryption-at-rest.md) | 既定 | `個人情報: 含む` か、漏えいすると取り返せない業務データを永続的に保存するシステム。 |
| [ページで実行するスクリプトの出所を限定し、ブラウザに宣言で強制させる](./page-script-sources.md) | 既定 | ブラウザで動く画面を `アクセス元: 組織内ネットワーク / インターネット` で配信するシステム。 |
| [セキュリティイベントは、攻撃者が消せない置き場へすぐ送って保存し、少数の強い兆候にアラートを設定する](./security-event-trail.md) | 既定 | `アクセス元: 組織内ネットワーク / インターネット`、`実行形態: 常駐` のシステム。 |
| [守る資産、想定する攻撃者、信頼境界を脅威モデルに書き、境界を変える変更で更新する](./threat-model.md) | 既定 | `アクセス元: 組織内ネットワーク / インターネット` か `配布: する` のシステム。 |
| [利用者が付けて他の利用者に見せる名前では、見た目で取り違える名前を登録させない](./visible-identifier-spoofing.md) | 既定 | `利用者: 不特定多数` のシステムで、利用者が付けた名前を他の利用者に見せ、名前で相手か対象を見分けさせるもの。 |

### 手段

- [encrypted-transport](./encrypted-transport.md)
  - [入口の横断的な処理はリバースプロキシかゲートウェイの宣言に置いて業務の判断を持たせず、サービスメッシュは各サービスで揃えきれなくなるまで導入しない](../../structure/deploy/layout.md#入口の横断的な処理はリバースプロキシかゲートウェイの宣言に置いて業務の判断を持たせずサービスメッシュは各サービスで揃えきれなくなるまで導入しない)（structure/deploy/layout.md）
- [least-privilege](./least-privilege.md)
  - [Chromium の権限は操作に要るものに限り、メッセージは送信者と内容の両方を検証する](../../languages/typescript/publication.md#chromium-の権限は操作に要るものに限りメッセージは送信者と内容の両方を検証する)（languages/typescript/publication.md）
  - [一つのデプロイ先に複数のデプロイを載せるなら、デプロイごとに隔離した実行環境を用意し、反映は自分のデプロイだけを変える](../../structure/deploy/layout.md#一つのデプロイ先に複数のデプロイを載せるならデプロイごとに隔離した実行環境を用意し反映は自分のデプロイだけを変える)（structure/deploy/layout.md）
  - [手元で使う成果物と配る成果物は一つの実装にし、配布の経路ごとの違いはビルドの入力で組み立てる](../../structure/deploy/layout.md#手元で使う成果物と配る成果物は一つの実装にし配布の経路ごとの違いはビルドの入力で組み立てる)（structure/deploy/layout.md）
  - [成果物をコンテナイメージでデプロイするなら、最終イメージに実行に必要なものだけを入れ、`root` 以外のユーザーで動かす](../../structure/deploy/layout.md#成果物をコンテナイメージでデプロイするなら最終イメージに実行に必要なものだけを入れroot-以外のユーザーで動かす)（structure/deploy/layout.md）
  - [資格情報を保持する adapter は host が信頼する実行コンテキストに置き、コンテンツスクリプト、ページ、extension、viewer へ渡さない](../../structure/runtimes/browser-extension/layout.md#資格情報を保持する-adapter-は-host-が信頼する実行コンテキストに置きコンテンツスクリプトページextensionviewer-へ渡さない)（structure/runtimes/browser-extension/layout.md）
  - [配布するなら、シェル、ネイティブライブラリ、その依存ライブラリを一つの成果物にし、開発環境の無い端末で確かめる](../../structure/runtimes/mobile/layout.md#配布するならシェルネイティブライブラリその依存ライブラリを一つの成果物にし開発環境の無い端末で確かめる)（structure/runtimes/mobile/layout.md）
  - [所有者だけが使う extension は、host が認めるローカルの読み込みで導入し、そのために権限を広げない](../../structure/surfaces/extension/layout.md#所有者だけが使う-extension-はhost-が認めるローカルの読み込みで導入しそのために権限を広げない)（structure/surfaces/extension/layout.md）
  - [開発用の依存サービスは、本番のデータと本番の資格情報なしに起動と初期化ができる形にする](../../tools/build/devenv.md#開発用の依存サービスは本番のデータと本番の資格情報なしに起動と初期化ができる形にする)（tools/build/devenv.md）
  - [一台のマシンに載せる複数のデプロイは、デプロイごとの NixOS コンテナで分ける](../../tools/platforms/nixos.md#一台のマシンに載せる複数のデプロイはデプロイごとの-nixos-コンテナで分ける)（tools/platforms/nixos.md）
- [memory-safety-boundary](./memory-safety-boundary.md)
  - [`unsafe` と P/Invoke は一つの相互運用のプロジェクトに閉じ、SafeHandle と範囲を検証する安全な API の裏に置く](../../languages/csharp/connection.md#unsafe-と-pinvoke-は一つの相互運用のプロジェクトに閉じsafehandle-と範囲を検証する安全な-api-の裏に置く)（languages/csharp/connection.md）
  - [mobile へ埋め込む core は Native AOT の共有ライブラリにし、blittable な C ABI だけを公開する](../../languages/csharp/publication.md#mobile-へ埋め込む-core-は-native-aot-の共有ライブラリにしblittable-な-c-abi-だけを公開する)（languages/csharp/publication.md）
  - [`unsafe` と FFI は専用モジュールの安全なラッパーに閉じ込め、各 `unsafe` ブロックに `// SAFETY:` で前提を書く](../../languages/rust/connection.md#unsafe-と-ffi-は専用モジュールの安全なラッパーに閉じ込め各-unsafe-ブロックに--safety-で前提を書く)（languages/rust/connection.md）
  - [言語の違う単位は既定で別のプロセスと protocol でつなぎ、同じプロセスのネイティブの ABI は別のプロセスを置けない host か計測の根拠があるときに限る](../../languages/selection.md#言語の違う単位は既定で別のプロセスと-protocol-でつなぎ同じプロセスのネイティブの-abi-は別のプロセスを置けない-host-か計測の根拠があるときに限る)（languages/selection.md）
- [minimal-attack-surface](./minimal-attack-surface.md)
  - [Tauri の IPC のコマンドは、認証主体と資格情報を引数に取らない](../../languages/rust/publication.md#tauri-の-ipc-のコマンドは認証主体と資格情報を引数に取らない)（languages/rust/publication.md）
  - [Chromium の権限は操作に要るものに限り、メッセージは送信者と内容の両方を検証する](../../languages/typescript/publication.md#chromium-の権限は操作に要るものに限りメッセージは送信者と内容の両方を検証する)（languages/typescript/publication.md）
  - [実行コンテキスト間のメッセージは、受信側の adapter が送信元と操作と宛先を検証してから、限定した操作へマッピングする](../../structure/runtimes/browser-extension/layout.md#実行コンテキスト間のメッセージは受信側の-adapter-が送信元と操作と宛先を検証してから限定した操作へマッピングする)（structure/runtimes/browser-extension/layout.md）
  - [一台のマシンに載せる複数のデプロイは、デプロイごとの NixOS コンテナで分ける](../../tools/platforms/nixos.md#一台のマシンに載せる複数のデプロイはデプロイごとの-nixos-コンテナで分ける)（tools/platforms/nixos.md）
- [structured-interpreter-input](./structured-interpreter-input.md)
  - [SQL の値を Dapper のパラメーターで渡す](../../languages/csharp/connection.md#sql-の値を-dapper-のパラメーターで渡す)（languages/csharp/connection.md）
- [defense-in-depth](./defense-in-depth.md)
  - [一つのデプロイ先に複数のデプロイを載せるなら、デプロイごとに隔離した実行環境を用意し、反映は自分のデプロイだけを変える](../../structure/deploy/layout.md#一つのデプロイ先に複数のデプロイを載せるならデプロイごとに隔離した実行環境を用意し反映は自分のデプロイだけを変える)（structure/deploy/layout.md）

<!-- generated:end -->
