# modularity

modularity は、コードの単位をどう分け、依存をどの向きにするかを決める規範の群である。
何を同じモデルやモジュールに入れて何を分けるか、境界を越える結合をどこまで弱めるか、依存をどちらへ向けるかを決める。
組立点と port は、依存の向きを実現する既定のやり方である。
同じ階層の兄弟を同じ分類の問いに同じ粒度で答えさせることも、ここで決める。

業務のコンテキストと配備の単位の切り方は [architecture](../architecture/README.md)、副作用の置き場と効果の表し方は [effects](../effects/README.md)、プロセスと core の組み立ての置き場は [structure/core/composition](../../structure/core/composition.md) が持つ。

## 規範

- [業務モデルは変更を求める役割と理由で分け、形の似たデータや処理を理由にまとめない](./split-by-change-reason.md) — 既定
- [依存は変わりにくい方針へ一方向に向け、循環を作らない](./stable-abstract-dependencies.md) — 既定
- [結合の強さを、要素の距離と変わりやすさに見合わせる](./coupling-by-distance.md) — 既定
- [モジュールは変わりやすい決定を隠し、目的を表す最小の契約だけを公開する](./information-hiding.md) — 既定
- [外界との接点は、技術でなく目的で名付けた port にする](./purpose-driven-ports.md) — 既定
- [具体の選択は組立点だけが行い、構成要素は依存を型に現れる形で受け取る](./composition-root.md) — 既定
- [同じ階層の兄弟は、同じ分類の問いに同じ粒度で答える](./classification-granularity.md) — 既定
