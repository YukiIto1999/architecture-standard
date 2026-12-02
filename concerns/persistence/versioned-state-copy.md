## 書き込みの判断が読む控えは、事実と同じコミットで更新し、反映した事実の版を確かめてから使う

書き込みの可否の判断が控えを読む場合、控えは事実の追記と同じコミットで更新し、どこまでの事実を反映したか（集約の中の事実の順序の末尾）を版として持つ。判断は鍵を取った後に控えの版と事実の現在の版の一致を確かめ、欠けた控えと一致しない控えでは判断しない。事実を追記するすべての経路が控えを更新し、控えだけを更新する経路は事実から作り直す再構築に限る。更新前の控えの版が追記前の事実の末尾と一致しなければ、追記も控えの更新もコミットしない。判断が時刻の経過や控えの反映範囲の外の値にも依存する場合は、版の一致だけで許否を決めず、それらも同じ判断で確かめる。

- 強さ: 必須
- 前提: `永続データ: 作り直せない`。同じコミットの控えを置き、書き込みの検証がそれを読む系。書き込みの検証が控えを読まず事実から導く系は非適用。
- 守るもの: 正しさ。古いか欠けた控えで判断すると、コミット済みの事実に反する書き込み（残高を超える出金など）がコミットされる。
- 引き換え: すべての追記の経路に控えの更新が加わり、同じ集約の書き込みが控えの行で直列になる。版の一致は欠落とずれを検出するが値の破損は検出しないので、作り直した結果との照合を別に持つ（[deterministic-rebuild](./deterministic-rebuild.md)）。
- 詳細化する: [write-decisions-on-current-facts](../../principles/data/write-decisions-on-current-facts.md)
- 判定:
  - 控えが事実の追記と別のコミットで更新されている。
  - 書き込みの検証が、版を確かめずに控えを読んでいる。
  - 控えが他の行の外部キーの参照先になっている。

### 例

```text
ledger(accountId, seq, amount, at)
accountBalance(accountId, balance, reflectedSeq)

withdraw(accountId, amount):
  exclusive accountAggregate(accountId)
  require accountBalance.reflectedSeq = latest ledger seq of accountId
  require accountBalance.balance >= amount
  add ledger(accountId, nextSeq, -amount, now)
  set accountBalance(accountId) = (balance - amount, reflectedSeq = nextSeq)
```
