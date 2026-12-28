# authorization

authorization が守るのは、保護する操作と対象に、許された主体だけが、許された範囲で届くことである。認証した主体であっても、操作と対象ごとに許されているとは限らず、判定の漏れた経路が一つでもあれば、そこが保護の外になる。許す範囲は、利用者の権限、代わりに操作する主体の範囲、実行主体に与えた権限の重なりで決まり、広すぎる許可は、主体が侵害されたときの被害の大きさになる。

- 対象: 保護する操作と対象へのアクセスを誰に許し、どこで判定するか（テナントの分離は tenancy、主体の特定は authentication、説明責任のために記録が必要な拒否は audit-trail）
- 前提: 常に

## 問い

<!-- generated:begin -->

| 問い | 答え | 強さ | 前提 |
|---|---|---|---|
| 主体の識別子を参照する業務の規則を、業務の不変条件と認可のポリシーのどちらに置くか。 | [業務の不変条件を、認可のポリシーだけに置かない](./business-rule-separation.md) | 必須 | `権限の差: あり` |
| 判定できない要求と、保護の定めのないエンドポイントへの要求を、許すか拒むか。 | [判定できない要求と、保護の定めのないエンドポイントは拒否する](./default-deny.md) | 必須 | `アクセス元: 組織内ネットワーク / インターネット` か `呼び出し元: 別プロセスか別マシン` |
| ある主体が別の主体に代わって操作するとき、誰の操作として表し、何を許すか。 | [他の主体に代わる操作は、行為者と本人を両方持つ代理として表し、許す操作を絞る](./delegated-operations.md) | 必須 | `権限の差: あり` |
| 認可を、いつ、何について評価してから業務の処理へ進めるか。 | [認可は保護対象に触れる前に、操作と個々の対象の両方で評価する](./evaluate-at-entry.md) | 必須 | 常に |
| 一覧と検索で、主体に許されない行をどこで除くか。 | [一覧と検索は、許された行だけを問い合わせの条件で絞る](./filter-collections.md) | 必須 | `権限の差: あり` か `テナント: 複数` |
| プロセス、サービスアカウント、ロール、トークンのような実行主体に、どこまでの権限を与えるか。 | [実行主体には用途に必要な権限だけを与える](./least-privilege.md) | 必須 | 常に |
| 許されない対象への応答と認証エンドポイントの応答から、他人の対象とアカウントの存在を読み取らせるか。 | [拒否と認証エンドポイントの応答で、他人の対象とアカウントの存在を区別させない](./opaque-denial.md) | 必須 | `アクセス元: 組織内ネットワーク / インターネット` か `外部の利用者: いる` |
| 保護すべき値を書く一時ファイルと一時ディレクトリを、どんな名前、手順、権限で作るか。 | [保護すべき値を書く一時ファイルと一時ディレクトリは、予測できない名前で、作成操作の中で排他的に、所有者だけの権限で作る](./private-temporary-files.md) | 必須 | 常に |
| 人に与えた権限を、誰がいつ見直し、所属が変わったときにどう外すか。 | [付与した権限は所有者を決めて定期的に見直し、所属が変わったら外す](./access-review.md) | 既定 | `利用者: 特定の人` か `権限の差: あり` |
| 認可をどこに表し、何が強制するか。 | [認可はエンドポイントごとの宣言として表し、ガードで強制する](./declarative-access-guards.md) | 既定 | `権限の差: あり` |
| 取り返しのつかない管理操作を、一人の判断で実行させるか、別の人の承認を経させるか。 | [取り返しのつかない管理操作は、内容を示して別の人の承認を得てから実行する](./multi-party-approval.md) | 既定 | `利用者: 特定の人 / 不特定多数` |

### 手段

- [default-deny](./default-deny.md)
  - [認証を認可の前に置き、宣言のないエンドポイントを FallbackPolicy で拒否する](../../means/csharp/publication.md#認証を認可の前に置き宣言のないエンドポイントを-fallbackpolicy-で拒否する)（means/csharp/publication.md）
  - [即時に適用する取り消しは、関係の削除をエンジンへ書き終えてから完了を返し、保護する操作を HIGHER_CONSISTENCY で確かめる](../../means/openfga.md#即時に適用する取り消しは関係の削除をエンジンへ書き終えてから完了を返し保護する操作を-higher_consistency-で確かめる)（means/openfga.md）
  - [認証プロトコルのエンドポイントは、業務の操作でない匿名のエンドポイントとして routes に宣言する](../../means/skeleton/surfaces/server/layout.md#認証プロトコルのエンドポイントは業務の操作でない匿名のエンドポイントとして-routes-に宣言する)（means/skeleton/surfaces/server/layout.md）
- [delegated-operations](./delegated-operations.md)
  - [利用者に代わる呼び出しのトークンは、トークン交換で act クレームに行為者を載せて発行する](../../means/oauth.md#利用者に代わる呼び出しのトークンはトークン交換で-act-クレームに行為者を載せて発行する)（means/oauth.md）
- [evaluate-at-entry](./evaluate-at-entry.md)
  - [認証を認可の前に置き、宣言のないエンドポイントを FallbackPolicy で拒否する](../../means/csharp/publication.md#認証を認可の前に置き宣言のないエンドポイントを-fallbackpolicy-で拒否する)（means/csharp/publication.md）
  - [即時に適用する取り消しは、関係の削除をエンジンへ書き終えてから完了を返し、保護する操作を HIGHER_CONSISTENCY で確かめる](../../means/openfga.md#即時に適用する取り消しは関係の削除をエンジンへ書き終えてから完了を返し保護する操作を-higher_consistency-で確かめる)（means/openfga.md）
  - [ページは不透明なカーソル、ページの大きさの既定値と上限、安定した並びで表す](../../means/skeleton/contracts/canonical.md#ページは不透明なカーソルページの大きさの既定値と上限安定した並びで表す)（means/skeleton/contracts/canonical.md）
  - [入口の横断的な処理はリバースプロキシかゲートウェイの宣言に置いて業務の判断を持たせず、サービスメッシュは各サービスで揃えきれなくなるまで導入しない](../../means/skeleton/deploy/layout.md#入口の横断的な処理はリバースプロキシかゲートウェイの宣言に置いて業務の判断を持たせずサービスメッシュは各サービスで揃えきれなくなるまで導入しない)（means/skeleton/deploy/layout.md）
  - [viewer はクライアントで描画し、初回の表示か検索インデックスが要件になったときだけサーバーで描画する](../../means/skeleton/surfaces/viewer/layout.md#viewer-はクライアントで描画し初回の表示か検索インデックスが要件になったときだけサーバーで描画する)（means/skeleton/surfaces/viewer/layout.md）
  - [Chromium の拡張の認証は、Google には `getAuthToken`、ほかの発行者には `launchWebAuthFlow` と拡張 ID ごとのリダイレクトで受ける](../../means/typescript/publication.md#chromium-の拡張の認証はgoogle-には-getauthtokenほかの発行者には-launchwebauthflow-と拡張-id-ごとのリダイレクトで受ける)（means/typescript/publication.md）
  - [API が受けるアクセストークンは opaque のままにし、introspection で確かめる](../../means/zitadel.md#api-が受けるアクセストークンは-opaque-のままにしintrospection-で確かめる)（means/zitadel.md）
- [filter-collections](./filter-collections.md)
  - [一覧は許された識別子を問い合わせの条件へ渡すか、関係を問い合わせ側にコピーして絞る](../../means/openfga.md#一覧は許された識別子を問い合わせの条件へ渡すか関係を問い合わせ側にコピーして絞る)（means/openfga.md）
- [least-privilege](./least-privilege.md)
  - [成果物をコンテナイメージでデプロイするなら、最終イメージに実行に必要なものだけを入れ、`root` 以外のユーザーで動かす](../../means/container-image.md#成果物をコンテナイメージでデプロイするなら最終イメージに実行に必要なものだけを入れroot-以外のユーザーで動かす)（means/container-image.md）
  - [開発用の依存サービスは、本番のデータと本番の資格情報なしに起動と初期化ができる形にする](../../means/devenv.md#開発用の依存サービスは本番のデータと本番の資格情報なしに起動と初期化ができる形にする)（means/devenv.md）
  - [一台のマシンに載せる複数のデプロイは、デプロイごとの NixOS コンテナで分ける](../../means/nixos.md#一台のマシンに載せる複数のデプロイはデプロイごとの-nixos-コンテナで分ける)（means/nixos.md）
  - [一つのデプロイ先に複数のデプロイを載せるなら、デプロイごとに隔離した実行環境を用意し、反映は自分のデプロイだけを変える](../../means/skeleton/deploy/layout.md#一つのデプロイ先に複数のデプロイを載せるならデプロイごとに隔離した実行環境を用意し反映は自分のデプロイだけを変える)（means/skeleton/deploy/layout.md）
  - [手元で使う成果物と配る成果物は一つの実装にし、配布の経路ごとの違いはビルドの入力で組み立てる](../../means/skeleton/deploy/layout.md#手元で使う成果物と配る成果物は一つの実装にし配布の経路ごとの違いはビルドの入力で組み立てる)（means/skeleton/deploy/layout.md）
  - [資格情報を保持する adapter は host が信頼する実行コンテキストに置き、コンテンツスクリプト、ページ、extension、viewer へ渡さない](../../means/skeleton/runtimes/browser-extension/layout.md#資格情報を保持する-adapter-は-host-が信頼する実行コンテキストに置きコンテンツスクリプトページextensionviewer-へ渡さない)（means/skeleton/runtimes/browser-extension/layout.md）
  - [配布するなら、シェル、ネイティブライブラリ、その依存ライブラリを一つの成果物にし、開発環境の無い端末での検査を持つ](../../means/skeleton/runtimes/mobile/layout.md#配布するならシェルネイティブライブラリその依存ライブラリを一つの成果物にし開発環境の無い端末での検査を持つ)（means/skeleton/runtimes/mobile/layout.md）
  - [所有者だけが使う extension は、host が認めるローカルの読み込みで導入し、そのために権限を広げない](../../means/skeleton/surfaces/extension/layout.md#所有者だけが使う-extension-はhost-が認めるローカルの読み込みで導入しそのために権限を広げない)（means/skeleton/surfaces/extension/layout.md）
  - [Chromium の権限は操作に要るものに限り、メッセージは送信者と内容の両方を検証する](../../means/typescript/publication.md#chromium-の権限は操作に要るものに限りメッセージは送信者と内容の両方を検証する)（means/typescript/publication.md）
  - [サービス間の呼び出しは、呼び出し元ごとのサービスの主体の鍵で署名した JWT を、短命のトークンに替える](../../means/zitadel.md#サービス間の呼び出しは呼び出し元ごとのサービスの主体の鍵で署名した-jwt-を短命のトークンに替える)（means/zitadel.md）
- [opaque-denial](./opaque-denial.md)
  - [認証の失敗は 401 で返し、読めない対象は 404 で返し、見えるが操作を許されない対象だけを 403 で返す](../../means/http.md#認証の失敗は-401-で返し読めない対象は-404-で返し見えるが操作を許されない対象だけを-403-で返す)（means/http.md）
  - [方針の設定は既定のまま使わず、構成として宣言して適用し、動いている値と照合する](../../means/zitadel.md#方針の設定は既定のまま使わず構成として宣言して適用し動いている値と照合する)（means/zitadel.md）
- [access-review](./access-review.md)
  - [利用者を止めるときは、セッションの ID を控えてから無効化し、控えたセッションの終了と BFF での利用者単位の失効を続ける](../../means/zitadel.md#利用者を止めるときはセッションの-id-を控えてから無効化し控えたセッションの終了と-bff-での利用者単位の失効を続ける)（means/zitadel.md）
- [declarative-access-guards](./declarative-access-guards.md)
  - [保護を宣言した操作は、宣言を適用するエントリポイントだけを surface と host へ渡す](../../means/skeleton/contracts/adapters.md#保護を宣言した操作は宣言を適用するエントリポイントだけを-surface-と-host-へ渡す)（means/skeleton/contracts/adapters.md）
  - [公開する入力の型を構築するときは受け取った項目を domain の検証付きコンストラクターに通し、保護を適用する位置を公開エントリポイントに設ける](../../means/skeleton/core/application.md#公開する入力の型を構築するときは受け取った項目を-domain-の検証付きコンストラクターに通し保護を適用する位置を公開エントリポイントに設ける)（means/skeleton/core/application.md）

<!-- generated:end -->
