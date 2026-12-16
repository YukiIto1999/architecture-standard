## 書き込みの判断が読む導出データは、事実と同じコミットで更新し、反映した事実のバージョンを確かめてから使う

書き込みの可否の判断が導出データを読む場合、導出データは事実の追記と同じコミットで更新し、どこまでの事実を反映したか（集約の中の事実の順序の末尾）をバージョンとして保持する。判断ではロックを取った後に、導出データのバージョンと事実の現在のバージョンが一致することを確かめ、欠けた導出データや一致しない導出データでは判断しない。事実を追記するすべての経路が導出データを更新し、導出データだけを更新する経路は事実から作り直す再構築に限る。更新前の導出データのバージョンが追記前の事実の末尾と一致しなければ、追記も導出データの更新もコミットしない。判断が時刻の経過や、導出データの反映範囲の外の値にも依存する場合は、バージョンの一致だけで許否を決めず、それらも同じ判断で確かめる。

- 強さ: 必須
- 前提: `永続データ: 作り直せない`。同じコミットで更新する導出データを置き、書き込みの検証がそれを読むシステム。書き込みの検証が導出データを読まず事実から導くシステムは非適用。
- 守るもの: 正しさ。古いか欠けた導出データで判断すると、コミット済みの事実に反する書き込み（残高を超える出金など）がコミットされる。
- トレードオフ: すべての追記の経路に導出データの更新が加わり、同じ集約の書き込みが導出データの行で直列になる。バージョンの一致は欠落とずれを検出するが値の破損は検出しないので、作り直した結果との照合を別に用意する（[deterministic-rebuild](../persistence/deterministic-rebuild.md)）。
- 詳細化する: [write-decisions-on-current-facts](./write-decisions-on-current-facts.md)
- 判定:
  - 導出データが事実の追記と別のコミットで更新されている。
  - 書き込みの検証が、バージョンを確かめずに導出データを読んでいる。
  - 導出データが他の行の外部キーの参照先になっている。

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
