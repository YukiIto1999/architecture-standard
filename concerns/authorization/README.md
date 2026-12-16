# authorization

authorization は、認証主体と資格情報のスコープに応じて、操作と対象へのアクセスを誰に許可し、どこで判定するかを決める規範のグループである。
既定の拒否、代理の操作、管理操作の承認、権限の見直し、実行主体の最小権限、保護すべき値を書く一時ファイルの権限はここに置く。
テナントの分離は [tenancy](../tenancy/README.md) が扱う。

主体の特定は [authentication](../authentication/README.md) が扱う。
拒否のうち、説明責任のために記録が必要なものは [audit-trail](../audit-trail/README.md) が扱う。

- 対象: 保護する操作と対象へのアクセスを誰に許し、どこで判定するか
- 前提: 常に

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [業務の不変条件を、認可のポリシーだけに置かない](./business-rule-separation.md) | 必須 | `権限の差: あり` のシステムで、主体の識別子を参照する業務の規則（自己承認の禁止、担当者だけが完了できる遷移など）を要件に持つもの。 |
| [判定できない要求と、保護の定めのないエンドポイントは拒否する](./default-deny.md) | 必須 | `アクセス元: 組織内ネットワーク / インターネット` か `呼び出し元: 別プロセスか別マシン` のシステムで、保護する操作を持つもの。 |
| [他の主体に代わる操作は、行為者と本人を両方持つ代理として表し、許す操作を絞る](./delegated-operations.md) | 必須 | `権限の差: あり` のシステムで、運用者、エージェント、別のサービスが利用者に代わって操作する経路を持つもの。 |
| [認可は保護対象に触れる前に、操作と個々の対象の両方で評価する](./evaluate-at-entry.md) | 必須 | `権限の差: あり` か `テナント: 複数` か、資格情報にスコープがあるシステム。 |
| [一覧と検索は、許された行だけを問い合わせの条件で絞る](./filter-collections.md) | 必須 | `権限の差: あり` か `テナント: 複数` のシステムで、主体ごとに見える行が異なる一覧と検索（テナント、所有者、共有の関係）。 |
| [実行主体には用途に必要な権限だけを与える](./least-privilege.md) | 必須 | 権限を分けられる実行主体（データベースのロール、クラウドの IAM、スコープを持つトークン、OS のユーザー）があるシステム。 |
| [拒否と認証エンドポイントの応答で、他人の対象とアカウントの存在を区別させない](./opaque-denial.md) | 必須 | `アクセス元: 組織内ネットワーク / インターネット` か `外部の利用者: いる` のシステムで、認可の拒否か認証エンドポイントの応答を返すもの。 |
| [保護すべき値を書く一時ファイルと一時ディレクトリは、予測できない名前で、作成操作の中で排他的に、所有者だけの権限で作る](./private-temporary-files.md) | 必須 | 他の OS ユーザーと一時ディレクトリを共有しうるマシン上で、シークレット、個人情報、改ざんされては困る値のいずれかを一時ファイルに書くシステム。 |
| [付与した権限は所有者を決めて定期的に見直し、所属が変わったら外す](./access-review.md) | 既定 | `利用者: 特定の人` か `権限の差: あり` のシステムで、組織の人に管理の権限を与えるもの。 |
| [認可はエンドポイントごとの宣言として表し、ガードで強制する](./declarative-access-guards.md) | 既定 | `権限の差: あり` のシステムで、公開するエンドポイントか呼び出し元の種類が複数あるもの。 |
| [取り返しのつかない管理操作は、内容を示して別の人の承認を得てから実行する](./multi-party-approval.md) | 既定 | `利用者: 特定の人 / 不特定多数` のシステムで、運用者か管理者が取り返しのつかない影響を生む管理操作（権限の付与、本番の変更、一括削除）を行うもの。 |

### 手段

- [default-deny](./default-deny.md)
  - [認可はエンドポイントごとの宣言として表し、ガードで強制する](./declarative-access-guards.md)（concerns/authorization/declarative-access-guards.md）
  - [認証を認可の前に置き、宣言のないエンドポイントを FallbackPolicy で拒否する](../../means/csharp/publication.md#認証を認可の前に置き宣言のないエンドポイントを-fallbackpolicy-で拒否する)（means/csharp/publication.md）
  - [即時に適用する取り消しは、関係の削除をエンジンへ書き終えてから完了を返し、保護する操作を HIGHER_CONSISTENCY で確かめる](../../means/openfga.md#即時に適用する取り消しは関係の削除をエンジンへ書き終えてから完了を返し保護する操作を-higher_consistency-で確かめる)（means/openfga.md）
  - [認証プロトコルのエンドポイントは、業務の操作でない匿名のエンドポイントとして routes に宣言する](../../means/skeleton/surfaces/server/layout.md#認証プロトコルのエンドポイントは業務の操作でない匿名のエンドポイントとして-routes-に宣言する)（means/skeleton/surfaces/server/layout.md）
- [evaluate-at-entry](./evaluate-at-entry.md)
  - [認可はエンドポイントごとの宣言として表し、ガードで強制する](./declarative-access-guards.md)（concerns/authorization/declarative-access-guards.md）
  - [認証を認可の前に置き、宣言のないエンドポイントを FallbackPolicy で拒否する](../../means/csharp/publication.md#認証を認可の前に置き宣言のないエンドポイントを-fallbackpolicy-で拒否する)（means/csharp/publication.md）
  - [即時に適用する取り消しは、関係の削除をエンジンへ書き終えてから完了を返し、保護する操作を HIGHER_CONSISTENCY で確かめる](../../means/openfga.md#即時に適用する取り消しは関係の削除をエンジンへ書き終えてから完了を返し保護する操作を-higher_consistency-で確かめる)（means/openfga.md）
  - [認可は公開エントリポイントで強制する](../../means/skeleton/README.md#認可は公開エントリポイントで強制する)（means/skeleton/README.md）
  - [カーソルは続きの位置だけを表し、続きの要求も同じ認可を通す](../../means/skeleton/contracts/canonical.md#カーソルは続きの位置だけを表し続きの要求も同じ認可を通す)（means/skeleton/contracts/canonical.md）
  - [入口の横断的な処理はリバースプロキシかゲートウェイの宣言に置いて業務の判断を持たせず、サービスメッシュは各サービスで揃えきれなくなるまで導入しない](../../means/skeleton/deploy/layout.md#入口の横断的な処理はリバースプロキシかゲートウェイの宣言に置いて業務の判断を持たせずサービスメッシュは各サービスで揃えきれなくなるまで導入しない)（means/skeleton/deploy/layout.md）
  - [viewer はクライアントで描画し、初回の表示か検索インデックスが要件になったときだけサーバーで描画する](../../means/skeleton/surfaces/viewer/layout.md#viewer-はクライアントで描画し初回の表示か検索インデックスが要件になったときだけサーバーで描画する)（means/skeleton/surfaces/viewer/layout.md）
  - [Chromium の拡張の認証は、配布物にシークレットを含めず、認可コードと PKCE とリダイレクトの照合で受ける](../../means/typescript/publication.md#chromium-の拡張の認証は配布物にシークレットを含めず認可コードと-pkce-とリダイレクトの照合で受ける)（means/typescript/publication.md）
- [filter-collections](./filter-collections.md)
  - [一覧は許された識別子を問い合わせの条件へ渡すか、関係を問い合わせ側にコピーして絞る](../../means/openfga.md#一覧は許された識別子を問い合わせの条件へ渡すか関係を問い合わせ側にコピーして絞る)（means/openfga.md）
- [least-privilege](./least-privilege.md)
  - [開発用の依存サービスは、本番のデータと本番の資格情報なしに起動と初期化ができる形にする](../../means/devenv.md#開発用の依存サービスは本番のデータと本番の資格情報なしに起動と初期化ができる形にする)（means/devenv.md）
  - [一台のマシンに載せる複数のデプロイは、デプロイごとの NixOS コンテナで分ける](../../means/nixos.md#一台のマシンに載せる複数のデプロイはデプロイごとの-nixos-コンテナで分ける)（means/nixos.md）
  - [一つのデプロイ先に複数のデプロイを載せるなら、デプロイごとに隔離した実行環境を用意し、反映は自分のデプロイだけを変える](../../means/skeleton/deploy/layout.md#一つのデプロイ先に複数のデプロイを載せるならデプロイごとに隔離した実行環境を用意し反映は自分のデプロイだけを変える)（means/skeleton/deploy/layout.md）
  - [手元で使う成果物と配る成果物は一つの実装にし、配布の経路ごとの違いはビルドの入力で組み立てる](../../means/skeleton/deploy/layout.md#手元で使う成果物と配る成果物は一つの実装にし配布の経路ごとの違いはビルドの入力で組み立てる)（means/skeleton/deploy/layout.md）
  - [成果物をコンテナイメージでデプロイするなら、最終イメージに実行に必要なものだけを入れ、`root` 以外のユーザーで動かす](../../means/skeleton/deploy/layout.md#成果物をコンテナイメージでデプロイするなら最終イメージに実行に必要なものだけを入れroot-以外のユーザーで動かす)（means/skeleton/deploy/layout.md）
  - [資格情報を保持する adapter は host が信頼する実行コンテキストに置き、コンテンツスクリプト、ページ、extension、viewer へ渡さない](../../means/skeleton/runtimes/browser-extension/layout.md#資格情報を保持する-adapter-は-host-が信頼する実行コンテキストに置きコンテンツスクリプトページextensionviewer-へ渡さない)（means/skeleton/runtimes/browser-extension/layout.md）
  - [配布するなら、シェル、ネイティブライブラリ、その依存ライブラリを一つの成果物にし、開発環境の無い端末で確かめる](../../means/skeleton/runtimes/mobile/layout.md#配布するならシェルネイティブライブラリその依存ライブラリを一つの成果物にし開発環境の無い端末で確かめる)（means/skeleton/runtimes/mobile/layout.md）
  - [所有者だけが使う extension は、host が認めるローカルの読み込みで導入し、そのために権限を広げない](../../means/skeleton/surfaces/extension/layout.md#所有者だけが使う-extension-はhost-が認めるローカルの読み込みで導入しそのために権限を広げない)（means/skeleton/surfaces/extension/layout.md）
  - [Chromium の権限は操作に要るものに限り、メッセージは送信者と内容の両方を検証する](../../means/typescript/publication.md#chromium-の権限は操作に要るものに限りメッセージは送信者と内容の両方を検証する)（means/typescript/publication.md）
- [opaque-denial](./opaque-denial.md)
  - [認証の失敗は 401、許されない操作は 403、読めない対象は 404 で返す](../../means/skeleton/contracts/http.md#認証の失敗は-401許されない操作は-403読めない対象は-404-で返す)（means/skeleton/contracts/http.md）
- [declarative-access-guards](./declarative-access-guards.md)
  - [axum は認証のミドルウェアで主体を特定し、ハンドラーは認証主体と生成 DTO を保護を適用するエントリポイントへ渡す](../../means/rust/publication.md#axum-は認証のミドルウェアで主体を特定しハンドラーは認証主体と生成-dto-を保護を適用するエントリポイントへ渡す)（means/rust/publication.md）
  - [認可は公開エントリポイントで強制する](../../means/skeleton/README.md#認可は公開エントリポイントで強制する)（means/skeleton/README.md）
  - [保護を宣言した操作は、宣言を適用するエントリポイントだけを surface と host へ渡す](../../means/skeleton/contracts/adapters.md#保護を宣言した操作は宣言を適用するエントリポイントだけを-surface-と-host-へ渡す)（means/skeleton/contracts/adapters.md）
  - [公開する入力の型を構築するときは受け取った項目を domain の検証付きコンストラクターに通し、保護を適用する位置を公開エントリポイントに設ける](../../means/skeleton/core/application.md#公開する入力の型を構築するときは受け取った項目を-domain-の検証付きコンストラクターに通し保護を適用する位置を公開エントリポイントに設ける)（means/skeleton/core/application.md）

<!-- generated:end -->
