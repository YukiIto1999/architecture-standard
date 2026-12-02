# infrastructure 層

infrastructure 層は、コンテキストの I/O の層であり、application の port を実装する adapter と、コンテキストの構築 API の置き場である。語の意味と依存の向きは [layout](./layout.md) による。

## adapter は port を実装し、DB driver、HTTP client、ファイルシステム、時刻、乱数、外部 SDK はこの層でだけ使う

adapter は同じコンテキストの application と domain、libs の公開面だけに依存し、use-case を参照しない。実装の方式を表す語で名付け、実装型はコンテキストの構築 API だけが参照する。

- 実現する: [effects-at-boundaries](../../principles/separation/effects-at-boundaries.md)、[composition-root](../../principles/separation/composition-root.md)
- 判定:
  - infrastructure の外のモジュールが、DB driver、HTTP client、外部 SDK を import している。
  - adapter が use-case を呼んでいる。

## 可変な正本を取得する cache は、port の背後の adapter に置く

cache の置き場は、正本を読む port の実装の内側である。外部システムの呼び出しを制限するカウンタもこの層に置き、流入の制限は入口の側に置く。

- 実現する: [bounded-staleness](../../concerns/caching/bounded-staleness.md)
- 判定: use-case か domain が、cache の読み書きと無効化を直接行っている。

## store は record の型と domain との写像を持ち、use-case が制御するコミットの中で書く

store は型付きの SQL を発行する薄い adapter として書き、個別にコミットしない。

- 実現する: [application-owned-transactions](../../concerns/transaction/application-owned-transactions.md)、[logical-physical-separation](../../principles/modeling/logical-physical-separation.md)
- 判定:
  - store の関数が、自分でトランザクションを開始してコミットしている。
  - record の型が、persistence の外で使われている。

## スキーマの移行はその所有者の置き場に集合ごとに置き、採用したライブラリの移行は別の集合にする

コンテキストが所有するスキーマの移行は、そのコンテキストの `infrastructure/migrations/` に置く。同じデータベースを共有しても、全コンテキストの移行を root の `migrations/` へまとめない。
採用したライブラリが持つ移行は、そのライブラリの原本を一つの集合として使い、アプリケーションの集合へ写して番号を付け直さない。適用の履歴の表は集合ごとに分け、採用した道具の既定が一つの表なら、道具の設定で分ける（言語ごとの設定は [languages](../../languages/) の採用ファイル）。

- 実現する: [migration-applier](../../concerns/migration/migration-applier.md)
- 判定:
  - 複数のコンテキストの移行が、一つのフォルダと一つの履歴に混ざっている。
  - 採用したライブラリの移行が、アプリケーションの集合へ複写されている。

## 状態を扱う管理操作は application が制御し、この層は port の I/O だけを実装する

控えと派生の読みモデルの再構築、個人データの消去、鍵の入れ替えは、application の use-case か workflow の入口に置き、infrastructure には port の実装だけを置く。

- 実現する: [deterministic-rebuild](../../concerns/persistence/deterministic-rebuild.md)、[retention-and-erasure](../../concerns/privacy/retention-and-erasure.md)
- 判定: 管理操作の手順が、スクリプトか adapter の中に業務の入口を通らずに書かれている。

## 同じ能力を提供する外部の連携先は、同じ port の別の adapter として置く

製品の要件が名指す連携先と、利用者が複数の提供元から選ぶ機能の提供元は、同じ能力なら一つの port の背後に adapter として並べる。利用者が提供元を選ぶなら、選択を業務の入力か状態として扱う。連携先ごとの wire の型、認証の方式、上限と障害の差は adapter の中に閉じる。
利用者が sign-in に選ぶ identity provider は業務の連携先ではなく、認証の境界で扱う（[concerns/authentication](../../concerns/authentication/README.md)）。
連携先との通信には、[tools](../../tools/README.md) と [languages](../../languages/) が採用した機構を使う。

- 実現する: [purpose-driven-ports](../../principles/separation/purpose-driven-ports.md)、[reuse-before-new](../../principles/construction/reuse-before-new.md)
- 判定:
  - 連携先ごとに別の port があり、use-case が連携先で分岐している。
  - 外部システムの wire の型が、その adapter のファイルの外で使われている。
  - 採用した機構で実現できる連携先に、専用の client を足している。
