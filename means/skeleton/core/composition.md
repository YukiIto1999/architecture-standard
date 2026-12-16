# composition

core の composition は、業務のコンテキストが二つ以上あるときに置き、各コンテキストを構築して組み立て済みの API を返すファクトリ関数 `build_core` を持つ。コンテキストが一つなら、そのコンテキストの構築 API が core を構築するエントリポイントであり、composition は置かない。語の意味は [layout](./layout.md) の冒頭に基づく。

## build_core はコンポジションルートから設定と技術的な依存を受け取り、各コンテキストの構築 API だけを呼ぶ

`build_core` は、core を埋め込む surface か host のコンポジションルートから、パース済みの型付き設定と、生成済みの技術的な依存（DB の接続や HTTP クライアントなど）を受け取る。設定のソースを読まず、プロセスを起動しない。
各コンテキストを組み立てる公開 API を呼び、返ってきた呼び出し側への公開 API を束ねて返す。port、adapter、domain の型を名指さず、業務の判断、公開契約とのマッピング、コミットの制御を持たない。
業務を知らない子プロセスのエントリポイントは [libs](../libs/layout.md) が持ち、core を経由しない。

- 実現する: [composition-root](../../../principles/modularity/composition-root.md)、[information-hiding](../../../principles/modularity/information-hiding.md)
- 判定:
  - `build_core` が設定ファイルか環境変数を読んでいる。
  - `build_core` がコンテキストの port か adapter を名指している。
  - core の外に、`build_core` を通らずに core を構築するエントリポイントがある。

## コンテキスト間の統合イベントは、送信側のアウトボックスから libs の配信の仕組みへ配線する

受信側への接続と、公開イベントから受信側の入力への変換は、変換を持つ [contracts/adapters](../contracts/adapters.md) を使う起動側のコンポジションルートが配線する。core の composition は contracts を参照しない。イベントにするか同期で公開する操作にするかは [async-only-events](../../../concerns/messaging/async-only-events.md) に基づく。

- 実現する: [transactional-outbox](../../../concerns/messaging/transactional-outbox.md)、[domain-integration-events](../../../concerns/messaging/domain-integration-events.md)
- 判定:
  - core の composition が、contracts の型を参照している。
  - あるコンテキストが、別のコンテキストの非公開のエントリポイントか内部の型を直接呼んでいる。

## 観測の計装は composition と infrastructure のシェルに置く

- 実現する: [effects-at-boundaries](../../../principles/effects/effects-at-boundaries.md)
- 判定: domain か application が、観測の仕組みを直接呼んでいる。
