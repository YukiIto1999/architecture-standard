## tenant の受け入れ、停止、退去は、手作業でなく製品の操作として作る

tenant の受け入れ（識別子の発行、利用者の IdP と tenant の対応、資源の用意、初期の設定）、設定の変更、停止、退去を、製品の操作として作り、手作業の手順にしない。手作業の受け入れは tenant の数に比例して遅れ、tenant ごとに設定が食い違い、識別子と資源の対応の誤りが他の tenant への漏れになる。
利用者と tenant の対応は受け入れの操作で確立し、要求ごとの tenant はこの対応と検証した資格情報から作る（[tenant-isolation](./tenant-isolation.md)）。
停止は、tenant のデータを保ったまま利用者の操作を止める。退去は、契約と法令で決めた保持の期間の後に、tenant のデータ、資源、識別子と IdP との対応、アクセスの経路を除き、除いたことを記録する。退去の前に、tenant が自分のデータを取り出せる経路を持つ。

- 強さ: 既定
- 前提: `tenant: 複数` で、tenant が契約で増減する系（複数の顧客に提供する SaaS など）。tenant の数が固定で増減しない系は非適用。
- 引き換え: 受け入れから退去までの操作と、その制御の面を製品の一部として作る費用を、最初の tenant の前から払う。
- 判定:
  - tenant の受け入れか退去が、文書の手順に従う手作業である。
  - 退去した tenant のデータ、資源、識別子、アクセスの経路のどれかが、保持の期間の後も残る。
  - 停止した tenant の利用者が操作できるか、停止でデータを失う。

### 依る事実

- Microsoft の Azure Architecture Center は、tenant の受け入れの自動化、停止（tenant のデータを保ったまま利用を止める）、保持の期間の後の退去（データ、資源、識別子、アクセスを除く）を tenant の lifecycle として扱う（Azure Architecture Center「Tenant Life Cycle Considerations in Multitenant Solutions」、https://learn.microsoft.com/azure/architecture/guide/multitenant/considerations/tenant-lifecycle 、2026-12-15 確認）
