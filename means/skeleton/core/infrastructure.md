# infrastructure 層

infrastructure 層は、コンテキストの I/O の層であり、application の port を実装する adapter と、コンテキストの構築 API の置き場である。語の意味と依存の向きは [layout](./layout.md) による。

## adapter は port を実装し、DB ドライバー、HTTP クライアント、ファイルシステム、時刻、乱数、外部 SDK はこの層でだけ使う

adapter は同じコンテキストの application と domain、libs の公開 API だけに依存し、use-case を参照しない。実装の方式を表す語で名付け、実装型はコンテキストの構築 API だけが参照する。

- 実現する: [effects-at-boundaries](../../../principles/effects/effects-at-boundaries.md)、[composition-root](../../../principles/modularity/composition-root.md)
- 判定:
  - infrastructure の外のモジュールが、DB ドライバー、HTTP クライアント、外部 SDK をインポートしている。
  - adapter が use-case を呼んでいる。

## 可変な正本を取得するキャッシュは、port の背後の adapter に置く

キャッシュの置き場は、正本を読む port の実装の内側である。外部システムの呼び出しを制限するカウンターもこの層に置き、流入のレート制限はエントリポイントの側に置く。

- 実現する: [bounded-staleness](../../../concerns/caching/bounded-staleness.md)
- 判定: use-case か domain が、キャッシュの読み書きと無効化を直接行っている。

## ストアはレコードの型と domain との間のマッピングを担い、use-case が制御するコミットの中で書き込む

ストアは型付きの SQL を発行する薄い adapter として書き、個別にコミットしない。

- 実現する: [application-owned-transactions](../../../concerns/consistency/application-owned-transactions.md)、[logical-physical-separation](../../../principles/data/logical-physical-separation.md)
- 判定:
  - ストアの関数が、自分でトランザクションを開始してコミットしている。
  - レコードの型が、永続化の外で使われている。

## スキーマのマイグレーションは所有者の置き場に集合ごとに置き、採用したライブラリのマイグレーションは別の集合にする

コンテキストが所有するスキーマのマイグレーションは、そのコンテキストの `infrastructure/migrations/` に置く。同じデータベースを共有しても、全コンテキストのマイグレーションをルートの `migrations/` へまとめない。
採用したライブラリが持つマイグレーションは、そのライブラリの原本を一つの集合として使い、アプリケーションの集合へコピーして番号を付け直さない。適用履歴のテーブルは集合ごとに分け、採用したツールの既定が一つのテーブルなら、ツールの設定で分ける（言語ごとの設定は [means](../../README.md) の採用ファイル）。

- 実現する: [migration-applier](../../../concerns/migration/migration-applier.md)
- 判定:
  - 複数のコンテキストのマイグレーションが、一つのフォルダと一つの履歴に混在している。
  - 採用したライブラリのマイグレーションが、アプリケーションの集合へコピーされている。

## 状態を扱う管理操作は application が制御し、この層は port の I/O だけを実装する

導出データと読み取りモデルの再構築、個人データの消去、鍵のローテーションは、application の use-case かワークフローのエントリポイントに置き、infrastructure には port の実装だけを置く。

- 実現する: [deterministic-rebuild](../../../concerns/persistence/deterministic-rebuild.md)、[retention-and-erasure](../../../concerns/privacy/retention-and-erasure.md)
- 判定: 管理操作の手順が、業務のエントリポイントを通らずにスクリプトか adapter の中に書かれている。

## 同じ能力を提供する外部の連携先は、同じ port の別の adapter として置く

製品の要件が名指す連携先と、利用者が複数の提供元から選ぶ機能の提供元は、同じ能力なら一つの port の背後に adapter として並べる。利用者が提供元を選ぶなら、選択を業務の入力か状態として扱う。連携先ごとの wire の型、認証の方式、上限と障害の差は adapter の中に閉じる。
利用者がサインインに選ぶ ID プロバイダーは業務の連携先ではなく、認証の境界で扱う（[concerns/authentication](../../../concerns/authentication/README.md)）。
連携先との通信には、[means](../../README.md) が採用した機構を使う。

- 実現する: [purpose-driven-ports](../../../principles/modularity/purpose-driven-ports.md)、[reuse-before-new](../../../principles/scope/reuse-before-new.md)
- 判定:
  - 連携先ごとに別の port があり、use-case が連携先で分岐している。
  - 外部システムの wire の型が、その adapter のファイルの外で使われている。
  - 採用した機構で実現できる連携先に、専用のクライアントを足している。
