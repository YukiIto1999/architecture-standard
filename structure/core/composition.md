# composition

core の composition は、業務のコンテキストが二つ以上あるときに置き、各コンテキストを構築して組み立て済みの API を返す構築関数 `build_core` を持つ。コンテキストが一つなら、そのコンテキストの構築 API が core の構築入口であり、composition は置かない。語の意味は [layout](./layout.md) の冒頭による。

## build_core は組立点から設定と技術能力を受け取り、各コンテキストの構築 API だけを呼ぶ

`build_core` は、core を埋め込む surface か host の組立点から、解釈済みの型付き設定と、生成済みの技術能力を受け取る。設定源を読まず、プロセスを起動しない。
各コンテキストの組み立てのための公開面を呼び、返った利用側への公開面を束ねて返す。port、adapter、domain の型を名指さず、業務の判断、公開契約との写像、コミットの制御を持たない。
業務を知らない子プロセスの入口は [libs](../libs/layout.md) が持ち、core を経由しない。

- 実現する: [composition-root](../../principles/separation/composition-root.md)、[information-hiding](../../principles/separation/information-hiding.md)
- 判定:
  - `build_core` が設定ファイルか環境変数を読んでいる。
  - `build_core` がコンテキストの port か adapter を名指している。
  - core の外に、`build_core` を通らずに core を構築する入口がある。

## コンテキストのあいだの integration event は、送信側の outbox から libs の配送の機構へ配線する

受信側への接続と、公開 event から受信側の入力への翻訳は、翻訳を持つ [contracts/adapters](../contracts/adapters.md) を使う起動側の組立点が配線する。core の composition は contracts を参照しない。event にするか同期の公開の操作にするかは [async-only-events](../../concerns/messaging/async-only-events.md) による。

- 実現する: [transactional-outbox](../../concerns/resilience/transactional-outbox.md)、[domain-integration-events](../../concerns/messaging/domain-integration-events.md)
- 判定:
  - core の composition が、contracts の型を参照している。
  - あるコンテキストが、別のコンテキストの非公開の入口か内部の型を直接呼んでいる。

## 観測の仕込みは composition と infrastructure の殻に置く

- 実現する: [shell-instrumentation](../../concerns/observability/shell-instrumentation.md)
- 判定: domain か application が、観測の機構を直接呼んでいる。
