# facts

facts は、業務の事実の正本をどこに一つ置き、変えずにどう残し、そこから何を導くかを決める規範のグループで、データストアの種類に依存しない。
守るのは、保持の契約がある事実を失わないこと、消すべき情報を残さないこと、古いコピーで書き込みを判断しないことであり、その範囲で正本を一つに保って変更を容易にする。
データの最適化どうしがぶつかるときの優先順位は [data-optimization-order](./data-optimization-order.md) が定める。

書き込みの判断と不変条件を確定する単位は [consistency](../consistency/README.md)、リレーショナルデータベースでの形は [persistence](../persistence/README.md)、時刻の軸は [time](../time/README.md)、個人情報の保持と消去は [privacy](../privacy/README.md) が定める。

## 語

データの規範は、次の語でデータを分けて使う。

| 語 | 意味 |
|---|---|
| リソース | 時刻を持たない同一性。キーの行があることで存在を表す |
| 業務事実 | 保持の契約がある活動。業務が起きた時刻を一つ持つ |
| 事実の行 | 業務事実の行と、削除を事実として残すリソースのキーの行 |
| 可変属性、現在の関係 | 事実の行から導けない今の値と今の結び付き。現在値が正本 |
| 定義 | 業務の操作では増減せず、規則の改定とともにコードと一緒に変わる一覧 |
| 期間 | 始まりの行と、それを指す終わりの業務事実の対で表す状態の一回 |
| 導出データ | 正本から導いた値を保存したもの。捨てても正本から作り直せる。更新の仕方で次の三つに分かれる |
| 同じコミットで更新する導出データ | 正本と同じコミットで更新し、反映した事実のバージョンを持つ導出データ。書き込みの判断に使ってよい導出データはこれだけである |
| 読み取りモデル | コミットの後に別の経路で更新する、読み取り用の導出データ |
| キャッシュ | 許容する古さの範囲で再利用する、短命な導出データ（[caching](../caching/README.md)） |

`保存義務: なし` のシステム（単純な CRUD、個人用のツール）では、すべてを現在値で持つので、事実の追記、期間、時刻の軸の規範は前提が成り立たない。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [保持期間中の事実の行に対する更新と削除は、業務の書き込みの経路から、権限か経路の検査で拒否する](./append-only-facts.md) | 必須 | `永続データ: 作り直せない`、`保存義務: あり`。 |
| [導出データの再構築は、正本に記録された値だけから、外部への副作用を起こさずに行う](./deterministic-rebuild.md) | 必須 | `永続データ: 作り直せる / 作り直せない`。 |
| [保存義務がある事実は意味と値を変えず、取り消しと訂正は元の事実を指す事実を足して表す](./retained-facts-unchanged.md) | 必須 | `永続データ: 作り直せない`、`保存義務: あり`。 |
| [保持期限を過ぎた事実は閉じた期間の単位で消し、開いた期間は残す](./retention-deletion.md) | 必須 | `保存義務: あり` で、さらに `個人情報: 含む` か `法令や契約の要求: あり`（記録を保存してよい期間の上限を定める法令や契約）。 |
| [締めた期間に属する事実は書き込みを拒み、締めの後に見つかった誤りは、訂正を記す期間の事実として元を指して足す](./closed-period-corrections.md) | 既定 | `保存義務: あり`。 |
| [データの最適化どうしがぶつかるときは、正本を一つに保つこと、宣言で守ること、読む件数の順に優先する](./data-optimization-order.md) | 既定 | `永続データ: 作り直せる / 作り直せない`。 |
| [導ける値は既定では導き、保存するなら正本から作り直せる導出データにする](./derive-state-from-facts.md) | 既定 | システムが導出値を持つ。 |
| [状態の行き来の履歴が要る対象は、状態の列を更新せず、始まりと終わりの事実の対で表す](./fact-state-time-relations.md) | 既定 | `永続データ: 作り直せない`、`保存義務: あり`。 |
| [一つの事実の正本を一箇所に置き、他の場所からは識別子で指す](./one-source-per-fact.md) | 既定 | システムが設定、利用者のデータ、業務の記録のような状態を持つ。 |
| [期間の閉じ方は一箇所に定義し、すべての読み書きがその定義から今の状態を導く](./period-state-views.md) | 既定 | [fact-state-time-relations](./fact-state-time-relations.md) の期間で状態を表す対象。 |
| [システムが受け取った原本のファイルは手を加えないバージョンとして保ち、参照する行と書く順、消す順、戻す時点を揃える](./received-originals.md) | 既定 | システムが、受け取ったファイルを保存して参照する。 |
| [正本がシステムの外の既存の置き場にあるなら、そこを直接読み書きし、システムの中に正本を作らない](./source-stays-in-place.md) | 既定 | `正本の所在: システム外`。 |

### 手段

- [append-only-facts](./append-only-facts.md)
  - [事実のテーブルには、業務のロールへ追記の権限だけを与える](../../tools/platforms/postgresql.md#事実のテーブルには業務のロールへ追記の権限だけを与える)（tools/platforms/postgresql.md）
- [deterministic-rebuild](./deterministic-rebuild.md)
  - [状態を扱う管理操作は application が制御し、この層は port の I/O だけを実装する](../../structure/core/infrastructure.md#状態を扱う管理操作は-application-が制御しこの層は-port-の-io-だけを実装する)（structure/core/infrastructure.md）
- [retention-deletion](./retention-deletion.md)
  - [保持期限の削除は、消せる行だけを示すビューと、そのビューへの削除だけを許すロールで行う](../../tools/platforms/postgresql.md#保持期限の削除は消せる行だけを示すビューとそのビューへの削除だけを許すロールで行う)（tools/platforms/postgresql.md）
- [one-source-per-fact](./one-source-per-fact.md)
  - [remote の値は `async` の `createMemo` で読み、ストアへコピーしない](../../languages/typescript/viewer.md#remote-の値は-async-の-creatememo-で読みストアへコピーしない)（languages/typescript/viewer.md）
  - [共有するデプロイ先そのものの事実は、そのデプロイ先を所有する一か所に置き、各プロジェクトは参照する](../../structure/deploy/layout.md#共有するデプロイ先そのものの事実はそのデプロイ先を所有する一か所に置き各プロジェクトは参照する)（structure/deploy/layout.md）
  - [デプロイ先は宣言で定義し、同じ宣言から同じデプロイ先を再現する](../../structure/deploy/layout.md#デプロイ先は宣言で定義し同じ宣言から同じデプロイ先を再現する)（structure/deploy/layout.md）
  - [共有するマシンのデプロイの一覧は各デプロイの宣言から作り、反映は自分のデプロイのエンドポイントで確かめる](../../tools/platforms/nixos.md#共有するマシンのデプロイの一覧は各デプロイの宣言から作り反映は自分のデプロイのエンドポイントで確かめる)（tools/platforms/nixos.md）
- [period-state-views](./period-state-views.md)
  - [domain は値と純粋な関数だけで書き、レコード、wire の型、公開契約の型を参照しない](../../structure/core/domain.md#domain-は値と純粋な関数だけで書きレコードwire-の型公開契約の型を参照しない)（structure/core/domain.md）
  - [期間の閉じた時刻はビューに置き、到来の判定は statement_timestamp() で行う](../../tools/platforms/postgresql.md#期間の閉じた時刻はビューに置き到来の判定は-statement_timestamp-で行う)（tools/platforms/postgresql.md）
- [source-stays-in-place](./source-stays-in-place.md)
  - [正本がシステムの外の既存の置き場にあれば、core の adapter がそこを直接読み書きする](../../structure/skeleton.md#正本がシステムの外の既存の置き場にあればcore-の-adapter-がそこを直接読み書きする)（structure/skeleton.md）

<!-- generated:end -->
