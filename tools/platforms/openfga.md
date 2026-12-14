# OpenFGA

## 用途

主体と資源の関係を辿って決まる権限のモデルを評価する、認可の engine。

## 採用

OpenFGA を既定とし、データストアは [PostgreSQL](./postgresql.md) を使う。
前提は `権限の差: あり` で、主体と資源の関係（所有、共有、組織や階層からの継承）を辿って決まる権限を持ち、さらに辿る関係が深いか多くて業務の問い合わせの中で辿ると遅くなるか、同じ関係を複数の系が許可に使うこと（[declarative-access-guards](../../norms/authorization/declarative-access-guards.md)）。
役割か属性の固定の検査で決まる権限（管理者と一般の二値など）と、関係が浅く一つの系だけが使う権限には非適用で、アプリケーションの認可の判定で表すか、関係を業務のデータから問い合わせで辿る。

現行の設定（2026-12-15 確認、OpenFGA v1.23.1）: `Check` の整合性の既定は `MINIMIZE_LATENCY` で、cache を有効にすると cache から答える。cache は `check-query-cache-enabled` と `check-iterator-cache-enabled` で有効にし、値は `check-query-cache-ttl` と `check-iterator-cache-ttl`（既定は 10s）の間残る。`HIGHER_CONSISTENCY` は cache を飛ばしてデータストアを直に読み、遅延と負荷を増やす。

## 判断基準

- 権限が主体と対象の関係（所有、共有、組織や階層からの継承）を辿って決まり、役割の固定の検査で表せない。
- 辿る関係が深いか多いか、同じ関係を複数の系が許可に使い、運用と関係の同期の費用を払っても一か所で評価する方が安い。
- 権限のモデルを、関係、役割、条件の組み合わせで宣言できる。
- engine のデータストアを、採用済みの PostgreSQL で賄える。
- 関係の書き込みを、業務のデータの変更と同じ順序で engine へ届ける経路を持てる（関係の遅れは、許すべき操作の拒否か、外すべき権限の残りになる）。
- モデルと関係の検査を、宣言した入力でテストできる。

## 撤回の契機

- OpenFGA のライセンスかリリースの方針の変更。
- OpenFGA の保守の停止か、PostgreSQL のデータストアへの対応の終了。

## 手段

### 一覧は許された識別子を問い合わせの条件へ渡すか、関係を問い合わせの側に写して絞る

許された対象が少ない一覧は、`ListObjects` で主体に許された識別子を引き、データストアへの問い合わせの条件に渡す。
`ListObjects` の結果は件数と時間の上限で打ち切られうるので、対象が多い一覧では、一覧の絞り込みに要る関係（所有者、共有先、所属）をデータストアの側にも写し、問い合わせの結合で絞る。

- 実現する: [filter-collections](../../norms/authorization/filter-collections.md)
- 判定:
  - 全件を取り出し、行ごとに `Check` してアプリケーションで捨てている。
  - 打ち切られうる `ListObjects` の結果を、許された対象のすべてとして扱っている。

### 即時に効かせる取り消しは、関係の削除を engine へ書き終えてから完了を返し、保護する操作を HIGHER_CONSISTENCY で確かめる

既定の `MINIMIZE_LATENCY` の `Check` は cache から答えうるので、関係を消した後も cache の TTL の間は古い許可を返しうる。`HIGHER_CONSISTENCY` は cache を飛ばすが、engine へまだ書いていない関係の削除は反映しない。
そこで取り消しを、遅れを許すもの（一覧の表示の更新）と、遅れを許さないもの（共有の解除、退職者や侵害された主体の権限の剥奪）に分ける。
遅れを許さない取り消しは、関係の削除の `Write` が成功してから取り消しの完了を利用者へ返し、その取り消しが守る操作の `Check` は `HIGHER_CONSISTENCY` で行う。関係の削除を業務のデータと別の経路（outbox など）で届けるなら、届く前は取り消しを完了と返さず、届く前に来た保護する操作は業務のデータの側の取り消しの印で拒む。
遅れを許す取り消しは、遅れの上限を cache の TTL と配送の遅れの和で見積もり、利用者に約束する上限より短く保つ。

- 実現する: [evaluate-at-entry](../../norms/authorization/evaluate-at-entry.md)、[default-deny](../../norms/authorization/default-deny.md)
- 判定:
  - 即時に効かせると約束した取り消しを、関係の削除が engine に届く前に完了と返している。
  - 即時の取り消しが守る操作の `Check` が、cache を使う `MINIMIZE_LATENCY` で行われている。
  - 遅れを許す取り消しで、cache の TTL と配送の遅れの和が、約束する上限を超える。
