# data

data は、データの正本と保持と整合性について、データストアの種類に閉じない判断基準を置く。
守るのは、保持の契約がある事実を失わないこと、消すべき情報を残さないこと、同時に守る不変条件を破らないこと、古い写しで書き込みを判断しないことであり、その範囲で正本を一つに保って変更を容易にする。
関係データベースでの具体の形は [persistence](../../concerns/persistence/README.md) が、不可分な書き込みの範囲と書き込みの経路は [transaction](../../concerns/transaction/README.md) が、個人情報の保持と消去は [privacy](../../concerns/privacy/README.md) が扱う。

## 規律

- [一つの事実の正本を一箇所に置き、他の場所からは識別子で指す](./one-source-per-fact.md) — 既定
- [正本が系の外の既存の置き場にあるなら、そこを直接読み書きし、系の中に正本を作らない](./source-stays-in-place.md) — 既定
- [保持の義務がある事実は意味と値を変えず、取り消しと訂正は元の事実を指す事実を足して表す](./preserve-facts-and-current-state.md) — 必須
- [同時に守る不変条件は、一つの集約が所有し、一つの不可分な書き込みに閉じる](./aggregate-integrity.md) — 必須
- [導ける値は既定では導き、持つなら正本から作り直せる控えにする](./derive-state-from-facts.md) — 既定
- [書き込みの可否は、正本か、正本と一緒に更新された写しだけで判断する](./write-decisions-on-current-facts.md) — 必須
- [データの最適化どうしがぶつかるときは、正本を一つに保つことを先にし、宣言で守ること、読む件数の順に譲る](./precedence.md) — 既定
