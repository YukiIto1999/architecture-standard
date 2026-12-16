# adapters 層

adapters は、公開契約と core の公開 application のエントリポイントとのマッピングを所有する層である。
core の port を実装する adapter とは別の概念であり、名前が同じというだけで core の infrastructure の規約を当てはめない。

## adapter は公開する操作ごとに置き、generated と core の公開 API の間だけに依存する

```
contracts/adapters/
└─ <operation>    一つの公開する操作と application の接続。
```

adapter は、core の業務操作へつなぐ公開する操作ごとに置く。
同じ公開契約を使う surface と host は、同じ adapter のエントリポイントを使う。core を埋め込まないクライアントは generated の型と通信処理を使い、この層へ依存しない。

| 参照元 | 参照してよいもの | 参照しないもの |
|---|---|---|
| 操作の adapter | generated の型と提供側のインターフェース、core の公開 application のインターフェース、libs の公開 API | core の domain と非公開の実装、surface、runtime、deploy、テスト |

adapter は、組み立て済みの core の API と、エントリポイントの保護に必要な技術的な機能を、起動側のコンポジションルートから受け取る。通信の起動、資格情報の取得、DB ドライバーの生成を adapter の中へ隠さない。

- 実現する: [consistent-patterns](../../../principles/code/consistent-patterns.md)、[composition-root](../../../principles/modularity/composition-root.md)
- 判定:
  - adapter が core の domain か非公開の実装を参照している。
  - adapter の中で DB ドライバー、通信クライアント、資格情報の取得を生成している。

## マッピングは adapter が手書きで実装し、業務の不変条件は domain の検証付きコンストラクターに通す

adapter は生成した提供側ハンドラーのインターフェースを実装し、生成型の値を application の入力の構築へ渡し、application の結果を契約の結果型とエラー型へ変換する。
公開契約の形式と制約は生成した構築と復元の処理が保証し、コンテキスト固有の不変条件は application の入力を構築する際に domain の検証付きコンストラクターを通して検証する。契約の型と業務の型の形が似ていることを理由に、業務の型の検証を省かない。
adapter のために domain の型やコンストラクターを公開しない。
公開契約の型と application の型は外部表現と業務の保証の違いで分け、その間に同じ保証の中間の型を足さない。

- 実現する: [parse-at-boundary](../../../principles/types/parse-at-boundary.md)、[contract-model-separation](../../../concerns/contracts/contract-model-separation.md)
- 判定:
  - adapter が domain の型を、検証付きコンストラクターを通さずに直接構築している。
  - 契約の型と application の入力型の間に、同じフィールドと制約を持つ中間の型がある。

## 区分の対応は adapter に明示し、名前の一致で推測しない

公開する選択肢と、コンテキストの型がとりうる場合との対応を adapter に記述する。
公開しない場合と、複数の内側の場合を一つの公開区分へマッピングする場合も、その対応に含める。

- 実現する: [illegal-states-unrepresentable](../../../principles/types/illegal-states-unrepresentable.md)
- 判定:
  - 公開区分と内側の区分を、名前の文字列の一致で変換している。
  - 区分のマッピングに既定の分岐があり、内側の区分を足しても型検査でエラーにならない。

## 保護を宣言した操作は、宣言を適用するエントリポイントだけを surface と host へ渡す

保護を宣言した操作では、adapter が、公開する操作、対象、認可方針と適用点の宣言を core の公開エントリポイントの実行へ結び付ける。surface と host へ渡すエントリポイントは、宣言を適用するものに限る。
adapter は use-case 全体をトランザクションで包まず、業務本体へ認可エンジンの呼び出しを埋め込まない。
実行コンテキスト（期限、キャンセル、相関）は、業務入力と認証コンテキストから分けて渡す。

- 実現する: [declarative-access-guards](../../../concerns/authorization/declarative-access-guards.md)、[subject-as-business-input](../../../concerns/authentication/subject-as-business-input.md)、[unified-request-context](../../../concerns/observability/unified-request-context.md)
- 判定:
  - surface か host が、保護を通らない adapter のエントリポイントや application を直接呼べる。
  - adapter がトランザクションを開くか、業務本体に認可の呼び出しを渡している。

## adapter は一つのコンテキストの公開 use-case かワークフローへつなぎ、外部のイベントとキーもここでマッピングする

use-case の順序、分岐、再開、補償は [core/application](../core/application.md) が担い、adapter はトランザクションやワークフローの調整を担わない。複数のコンテキストの判断と状態変更を、adapter で一つの業務操作に束ねない。
外部から受ける公開イベント、冪等キー、実行する主体の範囲を外部の契約から取り出し、application が公開する入力の型へマッピングするのもこの層の役割である。
コンテキスト間で渡す統合イベントについても、公開イベントから受信側の application 入力への変換はこの層が担う。その adapter を受信側へつなぐ配線は起動側のコンポジションルートが行う（[core/composition](../core/composition.md)）。外部の型を domain へ流さない。

- 実現する: [context-relationships](../../../principles/architecture/context-relationships.md)
- 判定:
  - 一つの adapter が、複数のコンテキストの use-case を呼んで一つの業務操作にしている。
  - 外部のイベントか契約の型が、domain の型の引数に現れる。
