# facts

facts は、事実の正本、導出、保持、訂正、期間をどう決めるかの規範の群で、データストアの種類に閉じない。
守るのは、保持の契約がある事実を失わないこと、消すべき情報を残さないこと、古い写しで書き込みを判断しないことであり、その範囲で正本を一つに保って変更を容易にする。
データの最適化どうしがぶつかるときの順は [data-optimization-order](./data-optimization-order.md) が持つ。

書き込みの判断と不変条件を確定する単位は [consistency](../consistency/README.md)、関係データベースでの形は [persistence](../persistence/README.md)、時刻の軸は [time](../time/README.md)、個人情報の保持と消去は [privacy](../privacy/README.md) が持つ。

## 語

データの規範は、次の語でデータを分けて使う。

| 語 | 意味 |
|---|---|
| リソース | 時刻を持たない同一性。キーの行があることで存在を表す |
| 業務事実 | 保持の契約がある活動。業務が起きた時刻を一つ持つ |
| 事実の行 | 業務事実の行と、削除を事実として残すリソースのキーの行 |
| 可変属性、現在関係 | 事実の行から導けない今の値と今の結び付き。現在値が正本 |
| 定義 | 業務の操作では増減せず、規則の改定とともにコードと一緒に変わる一覧 |
| 期間 | 始まりの行と、それを指す終わりの業務事実の対で表す状態の一回 |
| 控え | 正本から導いた値を保存したもの。捨てても正本から作り直せる。更新の仕方で次の三つに分かれる |
| 同じコミットの控え | 正本と同じコミットで更新し、反映した事実の版を持つ控え。書き込みの判断に使ってよい控えはこれだけである |
| 派生読みモデル | コミットの後に別の経路で更新する、読み取り用の控え |
| cache | 許す古さの範囲で再利用する、短命な控え（[caching](../caching/README.md)） |

`保持の義務: なし` の系（単純な CRUD、個人の道具）では、すべてを現在値で持ち、事実の追記、期間、時刻の軸の規範は前提が成り立たない。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [保持期間の事実の行への更新と削除は、業務の書き込みの経路から権限か経路の検査で拒む](./append-only-facts.md) | 必須 | `永続データ: 作り直せない`、`保持の義務: あり`。 |
| [派生の再構築は、正本に記録された値だけから、外部への効果を起こさずに行う](./deterministic-rebuild.md) | 必須 | `永続データ: 作り直せる / 作り直せない`。 |
| [保持の義務がある事実は意味と値を変えず、取り消しと訂正は元の事実を指す事実を足して表す](./retained-facts-unchanged.md) | 必須 | `永続データ: 作り直せない`、`保持の義務: あり`。 |
| [保持期限を過ぎた事実は閉じた期間の単位で消し、開いた期間は残す](./retention-deletion.md) | 必須 | `保持の義務: あり` で、さらに `個人情報: 含む` か `法令や契約の要求: あり`（記録を保存してよい期間の上限を定める法令や契約）。 |
| [締めた期間に属する事実は書き込みを拒み、締めの後に見つかった誤りは、訂正を記す期間の事実として元を指して足す](./closed-period-corrections.md) | 既定 | `保持の義務: あり`。 |
| [データの最適化どうしがぶつかるときは、正本を一つに保つことを先にし、宣言で守ること、読む件数の順に譲る](./data-optimization-order.md) | 既定 | `永続データ: 作り直せる / 作り直せない`。 |
| [導ける値は既定では導き、持つなら正本から作り直せる控えにする](./derive-state-from-facts.md) | 既定 | 系が導出値を持つ。 |
| [状態の行き来の履歴が要る対象は、状態の列を更新せず、始まりと終わりの事実の対で表す](./fact-state-time-relations.md) | 既定 | `永続データ: 作り直せない`、`保持の義務: あり`。 |
| [一つの事実の正本を一箇所に置き、他の場所からは識別子で指す](./one-source-per-fact.md) | 既定 | 系が設定、利用者のデータ、業務の記録のような状態を持つ。 |
| [期間の閉じ方は一箇所に定義し、すべての読み書きがその定義から今の状態を導く](./period-state-views.md) | 既定 | [fact-state-time-relations](./fact-state-time-relations.md) の期間で状態を表す対象。 |
| [系が受け取った原本のファイルは手を加えない版として保ち、参照する行と書く順、消す順、戻す時点を揃える](./received-originals.md) | 既定 | 系が、受け取ったファイルを保存して参照する。 |
| [正本が系の外の既存の置き場にあるなら、そこを直接読み書きし、系の中に正本を作らない](./source-stays-in-place.md) | 既定 | `正本の所在: 系の外の既存の置き場`。 |

### 手段

- [append-only-facts](./append-only-facts.md)
  - [事実の関係には、業務の role へ追記の権限だけを与える](../../tools/platforms/postgresql.md#事実の関係には業務の-role-へ追記の権限だけを与える)（tools/platforms/postgresql.md）
- [deterministic-rebuild](./deterministic-rebuild.md)
  - [状態を扱う管理操作は application が制御し、この層は port の I/O だけを実装する](../../structure/core/infrastructure.md#状態を扱う管理操作は-application-が制御しこの層は-port-の-io-だけを実装する)（structure/core/infrastructure.md）
- [retention-deletion](./retention-deletion.md)
  - [保持期限の削除は、消せる行だけを示すビューと、そのビューへの削除だけを許す role で行う](../../tools/platforms/postgresql.md#保持期限の削除は消せる行だけを示すビューとそのビューへの削除だけを許す-role-で行う)（tools/platforms/postgresql.md）
- [one-source-per-fact](./one-source-per-fact.md)
  - [remote の値は async の createMemo で読み、store へ写さない](../../languages/typescript/viewer.md#remote-の値は-async-の-creatememo-で読みstore-へ写さない)（languages/typescript/viewer.md）
  - [共有する配備先そのものの事実は、その配備先を所有する一か所に置き、各プロジェクトは参照する](../../structure/deploy/layout.md#共有する配備先そのものの事実はその配備先を所有する一か所に置き各プロジェクトは参照する)（structure/deploy/layout.md）
  - [配備先は宣言で定義し、同じ宣言から同じ配備先を再現する](../../structure/deploy/layout.md#配備先は宣言で定義し同じ宣言から同じ配備先を再現する)（structure/deploy/layout.md）
  - [共有する計算機の配備の一覧は各配備の宣言から作り、反映は自分の配備の面で確かめる](../../tools/platforms/nixos.md#共有する計算機の配備の一覧は各配備の宣言から作り反映は自分の配備の面で確かめる)（tools/platforms/nixos.md）
- [period-state-views](./period-state-views.md)
  - [domain は値と純粋な関数だけで書き、record、wire の型、公開契約の型を参照しない](../../structure/core/domain.md#domain-は値と純粋な関数だけで書きrecordwire-の型公開契約の型を参照しない)（structure/core/domain.md）
  - [期間の閉じた時刻はビューに置き、到来の判定は statement_timestamp() で行う](../../tools/platforms/postgresql.md#期間の閉じた時刻はビューに置き到来の判定は-statement_timestamp-で行う)（tools/platforms/postgresql.md）
- [source-stays-in-place](./source-stays-in-place.md)
  - [正本が系の外の既存の置き場にあれば、core の adapter がそこを直接読み書きする](../../structure/skeleton.md#正本が系の外の既存の置き場にあればcore-の-adapter-がそこを直接読み書きする)（structure/skeleton.md）

<!-- generated:end -->
