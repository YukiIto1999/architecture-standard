# 依存の更新の順序

依存の更新は、固定した依存（ライブラリ、イメージ、CI のアクション、モデル、実行基盤）のバージョンを新しくするか別の依存へ移し、変更が持ち込むリスクと振る舞いの違いを確かめてから取り込む。
脆弱性の修正、取り下げ、バージョンの終了の予告、自動の更新の提案を契機に始める。

## 順序

### 更新の理由と急ぎを決める

契機ごとに急ぎを決める。脆弱性の修正は、[known-vulnerabilities](../norms/supply-chain/known-vulnerabilities.md) が深刻さと悪用の事実ごとに決めた扱いの期限で取り込む。待つ期間を置くかは [dependency-admission](../norms/supply-chain/dependency-admission.md) の条件で決める。その期限が待つ期間より短いバージョンだけを待たずに取り込み、そのときも公開した主体が前のバージョンと同じで、変更がその修正に限ることを確かめる。期限が待つ期間より長い修正は、待つ期間を過ぎてから期限までに取り込む。
固定したバージョンの取り下げは、取り込みを止めて理由を確かめる。それ以外の新しいバージョンは、公開から待つ期間を過ぎてから取り込む。レジストリを経由しない依存（直接取得するスクリプトと成果物）では、公開の時刻を配布元の公開の記録で、取り下げを配布元の告知で確かめる（[dependency-admission](../norms/supply-chain/dependency-admission.md)）。

### 新しいバージョンの出所と変更を確かめる

新しいバージョンを公開した主体、変更点、依存関係ツリーの増え方、インストールスクリプトの有無を確かめる（[dependency-admission](../norms/supply-chain/dependency-admission.md)）。新しく足す依存と、保守者が変わった依存には、足すときと同じ確認をする。破壊的な変更は、依存の契約の変化として扱う（[compatibility](../norms/compatibility/README.md)）。

### ロックファイルを更新して照合する

固定を緩めずにロックファイルとダイジェスト（レジストリを経由しない依存では内容のハッシュ）を更新し（[pinned-dependencies](../norms/supply-chain/pinned-dependencies.md)）、更新した依存の一覧で既知の脆弱性を照合する（[known-vulnerabilities](../norms/supply-chain/known-vulnerabilities.md)）。

### 検証して取り込む

更新した依存で [verification](./verification.md) を通し、他の変更と混ぜずに取り込む。依存の更新と振る舞いの変更を一つの変更にすると、リグレッションの原因を切り分けられない。
更新が [independent-review](./rules/independent-review.md) の列挙に該当する（配った公開 API の契約、認証と認可の判定、保護するエンドポイントの設定、永続データの形を変える）か、依頼がレビューを求めたなら、取り込む前に独立したレビューを受ける。取り込んだバージョンを配るかデプロイするなら [release](./release.md) へ進む。

## 止める条件

- 新しいバージョンの出所か変更点を確かめられない: 取り込まない。
- 待つ期間内のバージョンで、修正する脆弱性の扱いの期限が待つ期間より短いわけでもない: 期間が過ぎるまで取り込まない。
- 待たずに取り込むバージョンで、公開した主体が前のバージョンと違うか、変更が修正の範囲を超える: 待たずには取り込まない。
- [independent-review](./rules/independent-review.md) の列挙に該当する更新で、独立したレビューを終えていない: 取り込まない。
- 照合の結果、許容の記録が無い重大な脆弱性が残る: 取り込まない。
- バージョンの終了までに移れるバージョンが無い: [design](./design.md) で依存を替えるかを決める。

## 戻り先

- 依存の契約の変化に合わせて呼び出し側を直す: [implementation](./implementation.md)。
- 依存を別のものへ替えるか、依存をやめる: [design](./design.md)、動いているシステムの切り替えは [migration](./migration.md)。

## 範囲外

- 自分が公開したバージョンの取り下げと廃止（[retirement](./retirement.md)）。
