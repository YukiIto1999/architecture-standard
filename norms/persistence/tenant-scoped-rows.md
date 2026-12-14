## tenant の行を持つ関係は、tenant を含む一意制約と複合外部キーで、他の tenant の行との衝突と参照を拒む

複数の tenant の行を同じ関係に置く場合は、tenant の識別子を各行に持たせ、一意制約と外部キーを tenant を含む形にする。tenant を含まない一意制約は他の tenant の値との衝突で書き込みを拒み、その拒否が他の tenant の値の存在を漏らす。tenant を含まない外部キーは、他の tenant の行を指す参照を許す。tenant の作り方と、問い合わせ、cache の鍵、非同期の仕事に tenant を含めることは [tenant-isolation](../authorization/tenant-isolation.md) が持つ。

- 強さ: 既定
- 前提: `tenant: 複数`。複数の tenant が一つのデータストアの同じ関係を共有する系。tenant ごとにデータストアかスキーマを分ける構成では、接続の選択が分離を担い、非適用。
- 引き換え: すべての鍵と索引に tenant の列が加わる。
- 実現する: [tenant-isolation](../authorization/tenant-isolation.md)
- 判定:
  - tenant の行を持つ関係の一意制約か外部キーに、tenant の列が含まれていない。
