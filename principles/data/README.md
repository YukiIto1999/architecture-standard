# data

data は、業務の事実の正本をどこに一つ置き、そこから何を導くかを決める規範の主題で、データを保存するかどうかとデータストアの種類に依存しない。
守るのは、古いコピーで書き込みを判断しないことであり、その範囲で正本を一つに保って変更を容易にする。

書き込みの判断と不変条件を確定する単位は [consistency](../../concerns/consistency/README.md)、保存するデータの形は [persistence](../../concerns/persistence/README.md)、残す事実の保持と訂正と消去は [retention](../../concerns/retention/README.md)、時刻の軸は [time](../../concerns/time/README.md)、個人情報の保持と消去は [privacy](../../concerns/privacy/README.md) が定める。

- 対象: 情報を同一性（キー）、事実、属性、導出に分ける型と、事実ごとに一つの正本。保存するかどうかに依らない（保存の形とデータストアは persistence、保持の期間と訂正は retention）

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
| キャッシュ | 許容する古さの範囲で再利用する、短命な導出データ（[caching](../../concerns/caching/README.md)） |

`保存義務: なし` のシステム（単純な CRUD、個人用のツール）では、すべてを現在値で持つので、事実の追記、期間、時刻の軸の規範は前提が成り立たない。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [導ける値は既定では導き、保存するなら正本から作り直せる導出データにする](./derive-state-from-facts.md) | 既定 | システムが導出値を持つ。 |
| [状態の行き来の履歴が要る対象は、状態の列を更新せず、始まりと終わりの事実の対で表す](./fact-state-time-relations.md) | 既定 | `永続データ: 作り直せない`、`保存義務: あり`。 |
| [業務の意味のモデルと、格納や転送の表現を分ける](./logical-physical-separation.md) | 既定 | 物理的な表現が業務の意味と異なるか、意味と独立して変わる場合（インデックス、パーティション分割、非正規化、バージョンの異なるエンコーディング）。 |
| [可変属性は変更、保持、消去の単位ごとにテーブルへ分け、業務事実の行には正本を指す識別子だけを持たせる](./normalization.md) | 既定 | `永続データ: 作り直せる / 作り直せない`。 |
| [一つの事実の正本を一箇所に置き、他の場所からは識別子で指す](./one-source-per-fact.md) | 既定 | システムが設定、利用者のデータ、業務の記録のような状態を持つ。 |
| [期間の閉じ方は一箇所に定義し、すべての読み書きがその定義から今の状態を導く](./period-state-views.md) | 既定 | [fact-state-time-relations](./fact-state-time-relations.md) の期間で状態を表す対象。 |
| [リソースの単位と同一性を業務の言葉で決めてから、生成した後に変えないキーを置く](./resource-identity.md) | 既定 | `永続データ: 作り直せる / 作り直せない`。 |
| [正本がシステムの外の既存の置き場にあるなら、そこを直接読み書きし、システムの中に正本を作らない](./source-stays-in-place.md) | 既定 | `正本の所在: システム外`。 |

### 手段

- [logical-physical-separation](./logical-physical-separation.md)
  - [構造化データは JSON、ファイル本体はそのファイル形式のメディアタイプで表す](../../means/skeleton/contracts/http.md#構造化データは-jsonファイル本体はそのファイル形式のメディアタイプで表す)（means/skeleton/contracts/http.md）
  - [ネイティブの ABI では、生成した codec のペイロードを渡し、両端のスタブを同じ定義から生成する](../../means/skeleton/contracts/protocol.md#ネイティブの-abi-では生成した-codec-のペイロードを渡し両端のスタブを同じ定義から生成する)（means/skeleton/contracts/protocol.md）
  - [domain は値と純粋な関数だけで書き、レコード、wire の型、公開契約の型を参照しない](../../means/skeleton/core/domain.md#domain-は値と純粋な関数だけで書きレコードwire-の型公開契約の型を参照しない)（means/skeleton/core/domain.md）
  - [ストアはレコードの型と domain との間のマッピングを担い、use-case が制御するコミットの中で書き込む](../../means/skeleton/core/infrastructure.md#ストアはレコードの型と-domain-との間のマッピングを担いuse-case-が制御するコミットの中で書き込む)（means/skeleton/core/infrastructure.md）
- [one-source-per-fact](./one-source-per-fact.md)
  - [共有するマシンのデプロイの一覧は各デプロイの宣言から作り、反映は自分のデプロイのエンドポイントで確かめる](../../means/nixos.md#共有するマシンのデプロイの一覧は各デプロイの宣言から作り反映は自分のデプロイのエンドポイントで確かめる)（means/nixos.md）
  - [共有するデプロイ先そのものの事実は、そのデプロイ先を所有する一か所に置き、各プロジェクトは参照する](../../means/skeleton/deploy/layout.md#共有するデプロイ先そのものの事実はそのデプロイ先を所有する一か所に置き各プロジェクトは参照する)（means/skeleton/deploy/layout.md）
  - [デプロイ先は宣言で定義し、同じ宣言から同じデプロイ先を再現する](../../means/skeleton/deploy/layout.md#デプロイ先は宣言で定義し同じ宣言から同じデプロイ先を再現する)（means/skeleton/deploy/layout.md）
  - [remote の値は `async` の `createMemo` で読み、ストアへコピーしない](../../means/typescript/viewer.md#remote-の値は-async-の-creatememo-で読みストアへコピーしない)（means/typescript/viewer.md）
- [period-state-views](./period-state-views.md)
  - [期間の閉じた時刻はビューに置き、到来の判定は statement_timestamp() で行う](../../means/postgresql.md#期間の閉じた時刻はビューに置き到来の判定は-statement_timestamp-で行う)（means/postgresql.md）
  - [domain は値と純粋な関数だけで書き、レコード、wire の型、公開契約の型を参照しない](../../means/skeleton/core/domain.md#domain-は値と純粋な関数だけで書きレコードwire-の型公開契約の型を参照しない)（means/skeleton/core/domain.md）
- [resource-identity](./resource-identity.md)
  - [代理キーは識別列で採番し、外部に公開するキーか外部で採番するキーは `uuidv7()` を既定値にし、作成時刻を隠す対象には別に乱数の公開識別子を置く](../../means/postgresql.md#代理キーは識別列で採番し外部に公開するキーか外部で採番するキーは-uuidv7-を既定値にし作成時刻を隠す対象には別に乱数の公開識別子を置く)（means/postgresql.md）
- [source-stays-in-place](./source-stays-in-place.md)
  - [正本がシステムの外の既存の置き場にあれば、core の adapter がそこを直接読み書きする](../../means/skeleton/README.md#正本がシステムの外の既存の置き場にあればcore-の-adapter-がそこを直接読み書きする)（means/skeleton/README.md）

<!-- generated:end -->
