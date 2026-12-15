# 廃止の順序

廃止は、外部の利用者がいる契約、バージョン、経路、利用者に見える機能を、利用者を移行させてから止めて消す作業である。
止めた後に残る互換の仕組みと古い経路を消すまでを含む。利用者のいない形を変えるだけなら、廃止ではなく [implementation](./implementation.md) か [migration](./migration.md) で、その場で変える。

## 順序

### 止める対象と残る利用を確かめる

止める契約、バージョン、経路、機能を特定し、それを使う利用者を利用の記録で測る（[compatibility](../norms/compatibility/README.md) の [announced-retirement](../norms/compatibility/announced-retirement.md)、[observability](../norms/observability/README.md)）。
利用を測れなければ、測る仕組みを先に足し、測れるまで止める日を決めない。

### 移行先と移し方を用意する

利用者の移行先となる契約か機能と、移行の手順を用意する。移行先の契約は [contracts](../norms/contracts/README.md) と [apis](../norms/apis/README.md) の規範を満たす形で先に公開し、古い契約と並存させる間の互換の仕組みの置き場は [compatibility](../norms/compatibility/README.md) で決める。

### 止める日を告げる

止める日と移行先を、利用者が読む場所と機械が読むマーカーの両方で告知する（[announced-retirement](../norms/compatibility/announced-retirement.md)）。HTTP でのマーカーは [http](../structure/contracts/http.md) で定める。

### 残る利用者を移行させる

測った利用が減るのを見ながら、残る利用者へ働きかけて移行させる。止める日までに移行できない利用者がいれば、止める日を延ばすか、その利用者と止め方を合意する。

### 止めて、互換と古い経路を消す

告知した日に古い契約か機能を止め、利用が無いことを確かめてから、互換の仕組み、古い経路、古い契約の定義を消す（[compatibility-only-for-real-consumers](../norms/compatibility/compatibility-only-for-real-consumers.md)）。保存したデータの形も変えるなら、[migration](./migration.md) の順序で移行する。
[independent-review](./rules/independent-review.md) の列挙に当たる廃止（公開した契約の停止、保護するエンドポイントの削除、永続データの形の変更など）か、依頼でレビューを求められた廃止は、完了の前に独立したレビューを受ける。

## 止める条件

- 残る利用を測れない: 止める日を決めない。
- 告知した日に、合意の無い利用者が残っている: 止めない。
- 止める操作か、古い定義と経路の削除が不可逆で、依頼かホストの方針が許していない: [confirm-irreversible-operations](./rules/confirm-irreversible-operations.md) で止めて確かめる。
- 廃止の完了は、古い契約と機能への要求が無いこと、互換の仕組みと古い経路が消えたこと、移行先のセーフティネットが緑であること、[independent-review](./rules/independent-review.md) の列挙に当たるなら独立したレビューを終えたことで判断する。

## 戻り先

- 移行先の形が決まっていない: [design](./design.md)。
- 保存したデータの形を変える必要がある: [migration](./migration.md)。
- 止めた後に利用者側で障害が出た: 止める前のステップへ戻り、古い契約を一時的に戻せるかを決める。

## 範囲外

- 事業の判断としての、機能や製品を止めるかどうか。
- 依存する外部の契約が止まることへの備え（[check-contract-changes](../norms/compatibility/check-contract-changes.md)）。
