# application 層

application 層は、一つのコンテキストが所有する業務操作を利用側への公開面として出し、その手順、進行、コミットの範囲を組み立てる単位の置き場である。語の意味と依存の向きは [layout](./layout.md) による。
この部で workflow は、同じコンテキストの複数の業務動作にまたがる順序、分岐、再開、補償を受け持つ application の単位（[orchestration-choreography](../../concerns/workflow/orchestration-choreography.md) の調整役）を指す。

## port は application の ports/ に能力の名で置き、use-case は port を直接受け取る

port は、use-case や workflow が要求する能力を宣言する interface である。application は port の抽象だけに依存し、port への到達に共有の wrapper の層を挟まない。

- 実現する: [purpose-driven-ports](../../principles/separation/purpose-driven-ports.md)、[composition-root](../../principles/separation/composition-root.md)
- 判定:
  - port が技術の名（`PostgresRepository`、`HttpClient`）で分けられている。
  - application が adapter の実装型を参照している。
  - use-case と port のあいだに、転送するだけの共有の層がある。

## use-case は一つの業務動作を一つのファイルに置き、別の use-case を呼ばない

use-case は単一の動作を表す動詞と名詞の組で名付け、同じコンテキストの port と domain、libs の公開面だけに依存する。

- 実現する: [split-by-change-reason](../../principles/separation/split-by-change-reason.md)、[consistent-patterns](../../principles/construction/consistent-patterns.md)
- 判定:
  - use-case が別の use-case を呼んでいる。
  - アクターの人数、認証の role、table や entity の数に合わせて use-case が分かれている。

## workflow は独立した進行の責務があるときだけ置き、use-case の公開入口を呼ぶ

一つの use-case で完結する業務動作は、複数のモデルを扱う場合も停止を越えて再開する場合もその use-case が持ち、転送するだけの workflow を置かない。
workflow は use-case の公開入口を呼び、順序、型付きの outcome による分岐、再開点、打ち消しの開始を受け持つ。分岐の意味を決める業務規則は domain に置く。workflow は直接の I/O をせず、adapter の実装型、別のコンテキスト、別の workflow を参照しない。

- 実現する: [orchestration-choreography](../../concerns/workflow/orchestration-choreography.md)、[context-relationships](../../principles/separation/context-relationships.md)
- 判定:
  - 一つの use-case を呼ぶだけの workflow がある。
  - workflow が直接の I/O をするか、別のコンテキストの非公開の入口か内部の型を呼んでいる。

## 公開入力の構築は受け取った項目を domain の検証付きの constructor へ通し、保護の適用点を公開入口に持つ

利用側への公開面のコマンド、result、outcome は、application が業務操作の責務から手で定義し、contracts から生成しない。
公開入口は、操作の保護と、対象を取り出した後の保護を適用する位置を持ち、認可の宣言は [contracts/adapters](../contracts/adapters.md) がその位置へ接続する。workflow は保護された子の use-case の入口を受け取る。
実行の期限、取り消し、相関の文脈は、業務入力と domain の型へ混ぜない。

- 実現する: [parse-at-boundary](../../principles/modeling/parse-at-boundary.md)、[contract-model-separation](../../principles/modeling/contract-model-separation.md)、[declarative-access-guards](../../concerns/authorization/declarative-access-guards.md)、[unified-request-context](../../concerns/context-propagation/unified-request-context.md)
- 判定:
  - application の型が、contracts の生成物から作られているか、生成した Interface を実装している。
  - 業務の本体が、認可 engine か許可と拒否の結果を受け取っている。
  - コマンドか domain の型に、期限、取り消しの合図、相関の識別子の項目がある。

## 呼び出し側が意図を識別する冪等の鍵は、コマンドの項目にする

再実行で同じ意図を識別する鍵は、実行の文脈でなく、その操作の公開入力のコマンドの項目として受け取り、use-case が重複の判定と適用済みの記録を同じコミットに含める。

- 実現する: [idempotent-operations](../../concerns/resilience/idempotent-operations.md)、[idempotency-key-scope](../../concerns/resilience/idempotency-key-scope.md)
- 前提: 呼び出し側が鍵を指定する操作。
- 判定:
  - 冪等の鍵が、コマンドの項目でなく実行の文脈（header の値を文脈に載せたものなど）からだけ読まれている。
  - 重複の判定を、読んでから書く二つの操作で行っている。

## 外部の副作用は port を通し、停止をまたぐ再試行の状態は進行の状態として port から永続化する

use-case は直接の I/O、現在時刻の取得、乱数の生成、ログを行わず、port か libs の公開面を通す。
停止をまたぐ再試行の試行回数、次に実行してよい時刻、期限は、進行を持つ workflow か use-case が、進行を記録する port を通して永続化する（job の queue が永続化するなら queue を正本にしてよい）。間隔の計算と一時的な失敗の分類は port の実装か libs に置く。

- 実現する: [effects-at-boundaries](../../principles/separation/effects-at-boundaries.md)、[retry-budget](../../concerns/resilience/retry-budget.md)、[resumable-progress](../../concerns/workflow/resumable-progress.md)
- 判定:
  - use-case が時刻、乱数、ログ、I/O の API を直接呼んでいる。
  - 試行回数が、業務の集約の状態か業務の判断の分岐として持たれている。

## 更新と参照の use-case を分け、書き込みの判断はコミットの範囲の正本か同じコミットで更新する控えだけを読む

参照の形（一覧、集計、検索）は、更新に使う集約の形から独立に決める。この分離は、別のデータストア、派生の読みモデル、broker の採用を意味しない。同じデータストアの正本を、更新は集約を通して、参照は port の問い合わせで読んでよい。

- 実現する: [write-decisions-on-current-facts](../../principles/data/write-decisions-on-current-facts.md)、[proportional-mechanisms](../../principles/construction/proportional-mechanisms.md)
- 判定:
  - 書き込みの検証が、コミットの後に更新する派生の読みモデルか cache を読んでいる。
  - 更新と参照を分けることだけを理由に、別のデータストアか broker が置かれている。

## コミットの範囲の抽象は application が port として宣言し、infrastructure が実装する

use-case が開始からコミットかロールバックまでを制御し、composition は能力を配線するだけで、成否からコミットかを決める包みを持たない。workflow は各 use-case のコミットと outcome を使って進む。driver のトランザクションの型は application の Interface に出さない。

- 実現する: [application-owned-transactions](../../concerns/transaction/application-owned-transactions.md)、[commit-outcome](../../concerns/transaction/commit-outcome.md)、[state-event-atomicity](../../concerns/transaction/state-event-atomicity.md)
- 判定:
  - application の Interface に、driver のトランザクションの型が現れる。
  - composition か infrastructure に、use-case の成否からコミットかロールバックかを決める包みがある。
  - workflow が複数の use-case を一つのコミットで包んでいる。
