# application 層

application 層は、一つのコンテキストが所有する業務操作を呼び出し側への公開 API として提供し、その手順、進行、コミットの範囲を組み立てる単位の置き場である。語の意味と依存の向きは [layout](./layout.md) に基づく。
この部でワークフローは、同じコンテキストの複数の業務操作にまたがる順序、分岐、再開、補償を受け持つ application の単位（[orchestration-choreography](../../../concerns/workflow/orchestration-choreography.md) の調整役）を指す。

## port は application の ports/ に能力の名で置き、use-case は port を直接受け取る

port は、use-case やワークフローが要求する能力を宣言するインターフェースである。application は port の抽象だけに依存し、port を呼び出すときに共有のラッパー層を挟まない。

- 実現する: [purpose-driven-ports](../../../principles/modularity/purpose-driven-ports.md)、[composition-root](../../../principles/modularity/composition-root.md)
- 判定:
  - port が技術の名（`PostgresRepository`、`HttpClient`）で分けられている。
  - application が adapter の実装型を参照している。
  - use-case と port のあいだに、転送するだけの共有の層がある。

## use-case は一つの業務操作を一つのファイルに置き、別の use-case を呼ばない

use-case は単一の動作を表す動詞と名詞の組で名付け、同じコンテキストの port と domain、libs の公開 API だけに依存する。

- 実現する: [split-by-change-reason](../../../principles/modularity/split-by-change-reason.md)、[consistent-patterns](../../../principles/code/consistent-patterns.md)
- 判定:
  - use-case が別の use-case を呼んでいる。
  - アクターの人数、認証のロール、テーブルやエンティティの数に合わせて use-case が分かれている。

## ワークフローは独立した進行の責務があるときだけ置き、use-case の公開エントリポイントを呼ぶ

一つの use-case で完結する業務操作は、複数のモデルを扱う場合も停止を越えて再開する場合もその use-case が受け持ち、転送するだけのワークフローを置かない。
ワークフローは use-case の公開エントリポイントを呼び、順序、型付きの結果による分岐、再開点、補償の開始を受け持つ。分岐の意味を決める業務規則は domain に置く。ワークフローは直接の I/O をせず、adapter の実装型、別のコンテキスト、別のワークフローを参照しない。

- 実現する: [orchestration-choreography](../../../concerns/workflow/orchestration-choreography.md)、[context-relationships](../../../principles/architecture/context-relationships.md)
- 判定:
  - 一つの use-case を呼ぶだけのワークフローがある。
  - ワークフローが直接の I/O をするか、別のコンテキストの非公開のエントリポイントか内部の型を呼んでいる。

## 公開する入力の型を構築するときは受け取った項目を domain の検証付きコンストラクターに通し、保護を適用する位置を公開エントリポイントに設ける

呼び出し側への公開 API のコマンド、result、outcome は、application が業務操作の責務に基づいて手で定義し、contracts から生成しない。
公開エントリポイントには、操作に対する保護と、対象を取り出した後の保護を適用する位置を設け、認可の宣言は [contracts/adapters](../contracts/adapters.md) がその位置へ接続する。ワークフローは、保護された子の use-case のエントリポイントを受け取る。
実行の期限、キャンセル、相関のコンテキストは、業務入力と domain の型へ混ぜない。

- 実現する: [parse-at-boundary](../../../principles/types/parse-at-boundary.md)、[contract-model-separation](../../../concerns/contracts/contract-model-separation.md)、[declarative-access-guards](../../../concerns/authorization/declarative-access-guards.md)、[unified-request-context](../../../concerns/observability/unified-request-context.md)
- 判定:
  - application の型が、contracts の生成物から作られているか、生成したインターフェースを実装している。
  - 業務の本体が、認可エンジンか許可と拒否の結果を受け取っている。
  - コマンドか domain の型に、期限、キャンセルのシグナル、相関 ID の項目がある。

## 呼び出し側が意図を識別する冪等キーは、コマンドの項目にする

再実行で同じ意図を識別するキーは、実行コンテキストからでなく、その操作の入力として公開するコマンドの項目として受け取る。use-case は、重複の判定と適用済みの記録を同じコミットに含める。

- 実現する: [idempotent-operations](../../../concerns/idempotency/idempotent-operations.md)、[idempotency-key-scope](../../../concerns/idempotency/idempotency-key-scope.md)
- 前提: 呼び出し側がキーを指定する操作。
- 判定:
  - 冪等キーが、コマンドの項目でなく実行コンテキスト（ヘッダーの値をコンテキストに載せたものなど）からだけ読まれている。
  - 重複の判定を、読んでから書く二つの操作で行っている。

## 外部の副作用は port を通し、停止をまたぐ再試行の状態は進行の状態として port から永続化する

use-case は直接の I/O、現在時刻の取得、乱数の生成、ログを行わず、port か libs の公開 API を通す。
停止をまたぐ再試行の試行回数、次に実行してよい時刻、期限は、進行を受け持つワークフローか use-case が、進行を記録する port を通して永続化する（ジョブキューが永続化するならキューを正本にしてよい）。バックオフ間隔の計算と一時的な失敗の分類は port の実装か libs に置く。

- 実現する: [effects-at-boundaries](../../../principles/effects/effects-at-boundaries.md)、[retry-budget](../../../concerns/resilience/retry-budget.md)、[resumable-progress](../../../concerns/workflow/resumable-progress.md)
- 判定:
  - use-case が時刻、乱数、ログ、I/O の API を直接呼んでいる。
  - 試行回数が、業務の集約の状態か業務判断の分岐として保持されている。

## 更新と参照の use-case を分け、書き込みの判断はコミットの範囲にある正本か同じコミットで更新する導出データだけを読む

参照の形（一覧、集計、検索）は、更新に使う集約の形から独立して決める。この分離は、別のデータストア、読み取りモデル、ブローカーの採用を意味しない。同じデータストアの正本を、更新では集約を通して、参照では port の問い合わせで読んでよい。

- 実現する: [write-decisions-on-current-facts](../../../concerns/consistency/write-decisions-on-current-facts.md)、[proportional-mechanisms](../../../principles/scope/proportional-mechanisms.md)
- 判定:
  - 書き込みの検証が、コミットの後に更新する読み取りモデルかキャッシュを読んでいる。
  - 更新と参照を分けることだけを理由に、別のデータストアかブローカーが置かれている。

## コミットの範囲の抽象は application が port として宣言し、infrastructure が実装する

use-case が開始からコミットかロールバックまでを制御する。composition は能力を配線するだけで、成否に応じてコミットするかを決めるラッパーを持たない。ワークフローは各 use-case のコミットと結果を使って進む。ドライバーのトランザクションの型は application のインターフェースに出さない。

- 実現する: [application-owned-transactions](../../../concerns/consistency/application-owned-transactions.md)、[commit-outcome](../../../concerns/consistency/commit-outcome.md)、[state-event-atomicity](../../../concerns/consistency/state-event-atomicity.md)
- 判定:
  - application のインターフェースに、ドライバーのトランザクションの型が現れる。
  - composition か infrastructure に、use-case の成否からコミットかロールバックかを決めるラッパーがある。
  - ワークフローが複数の use-case を一つのコミットで包んでいる。
