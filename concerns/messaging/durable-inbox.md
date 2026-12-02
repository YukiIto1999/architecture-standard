## 消費の重複は、consumer のデータストアに置く処理済みの記録の挿入で見分ける

durable inbox は、consumer のデータストアに、消費の契約の範囲と event の識別子の組を一意にした処理済みの記録を置く仕組みである。
consumer は処理の初めに記録を挿入して処理権を取り、挿入できた場合だけ結果を書く。
記録が結果と同じデータストアにあるので、記録と結果を一つのコミットにでき、broker や queue の重複排除の機能の期間と範囲に頼らずに済む。
鍵の組の決め方と外部効果を伴う場合の記録の順序は [idempotent-operations](../resilience/idempotent-operations.md)、記録の寿命は [applied-record-lifetime](../resilience/applied-record-lifetime.md) が持つ。

- 強さ: 既定
- 前提: idempotent-operations が効く消費（broker、job の queue、webhook の受信）で、処理が元から冪等ではなく、重複した効果が consumer の状態か外部に残ること。
- 引き換え: 記録の書き込みと、記録の刈り取り。消費を元から冪等な処理（版を比べて古いものを捨てる上書き）に書けるなら、そちらの方が記録を持たずに済む。
- 実現する: [idempotent-operations](../resilience/idempotent-operations.md)
- 判定:
  - 複数の契約が共有する記録で、event の識別子だけを一意にしている。
  - 結果を書いた後に記録を挿入していて、挿入の失敗を重複として扱えない。
