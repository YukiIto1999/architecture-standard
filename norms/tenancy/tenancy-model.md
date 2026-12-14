## tenant を分ける単位は、層ごとに分離の要求と費用で選び、選んだ形を tenant ごとに記録する

tenant ごとに資源を専有させる形（サイロ）と、全ての tenant で資源を共有する形（プール）を、配備、データストア、計算の層ごとに選ぶ。一つの系で層ごとに混ぜてよく、料金の階層や規制の要求で tenant ごとに違う形を選んでもよい。
専有は分離と、tenant ごとの規制、データの所在、暗号鍵、版の要求に応えやすいが、tenant の数に比例して費用と運用の手間が増える。共有は費用の効率が高いが、分離を読み書きごとに作り込む必要があり（[tenant-isolation](./tenant-isolation.md)）、一つの tenant の負荷が他の tenant の性能を落とす（騒がしい隣人）。共有する層では、tenant ごとの量の上限と計測を持つ。
どの tenant がどの形のどの資源に載っているかを tenant ごとに記録し、配備、移行、障害の調査の入力にする。形を後から変える（共有から専有へ移す）経路も、データの移行として設計する（[migration](../migration/README.md)）。

- 強さ: 既定
- 前提: `tenant: 複数` の系。
- 引き換え: 層ごとと tenant ごとに形を選べる仕組み（tenant と資源の対応の記録、形ごとの配備と移行の経路）を作る費用を払う。全ての層を一つの形に揃えれば仕組みは単純になるが、規制か費用のどちらかの要求に応えられない tenant が出る。
- 判定:
  - 層ごとの分離の形と、その選択の理由（規制、費用、性能の要求）が記録されていない。
  - 資源を共有する層に、tenant ごとの量の上限か計測が無い。
  - どの tenant がどの資源に載っているかを、記録から引けない。

### 依る事実

- Microsoft の Azure Architecture Center は、tenancy のモデルを専有と共有の間の連続として扱い、分離と費用、規制とデータの所在、騒がしい隣人、運用の複雑さの比較を挙げ、一つの解の中で層ごとに異なるモデルを組み合わせられるとする（Azure Architecture Center「Tenancy Models for a Multitenant Solution」、https://learn.microsoft.com/azure/architecture/guide/multitenant/considerations/tenancy-models 、2026-12-15 確認）
