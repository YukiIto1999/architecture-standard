# adapters 層

adapters は、公開契約と core の公開 application 入口との写像を所有する層である。
core の port を実装する adapter とは別の概念であり、名前だけで core の infrastructure の約束を当てない。

## adapter は公開操作ごとに置き、generated と core の公開面の間だけに依存する

```
contracts/adapters/
└─ <operation>    一つの公開操作と application の接続。
```

adapter は、core の業務操作へつなぐ公開操作ごとに置く。
同じ公開契約を使う surface と host は、同じ adapter の入口を使う。core を埋め込まないクライアントは generated の型と通信処理を使い、この層へ依存しない。

| 参照元 | 参照してよいもの | 参照しないもの |
|---|---|---|
| 操作の adapter | generated の型と提供側 Interface、core の公開 application Interface、libs の公開 API | core の domain と非公開の実装、surface、runtime、deploy、テスト |

adapter は、組み立て済みの core の API と、入口の保護に要る技術能力を、起動側の組立点から受け取る。通信の起動、資格情報の取得、DB driver の生成を adapter の中へ隠さない。

- 実現する: [consistent-patterns](../../principles/construction/consistent-patterns.md)、[composition-root](../../principles/separation/composition-root.md)
- 判定:
  - adapter が core の domain か非公開の実装を参照している。
  - adapter の中で DB driver、通信クライアント、資格情報の取得を生成している。

## 写像は adapter が手書きで持ち、業務の不変条件は domain の検証付き constructor に通す

adapter は生成した提供側 handler の Interface を実現し、生成型の値を application の入力の構築へ渡し、application の結果を契約の結果型とエラー型へ写す。
公開契約の形式と制約は生成した構築と復元が保証し、コンテキスト固有の不変条件は application の入力の構築から domain の検証付き constructor を通す。契約型と業務型の形が似ていることを理由に、業務型の検証を省かない。
adapter のために domain の型や constructor を公開しない。
公開契約の型と application の型は外部表現と業務の保証の違いで分け、その間に同じ保証の中間の型を足さない。

- 実現する: [parse-at-boundary](../../principles/modeling/parse-at-boundary.md)、[contract-model-separation](../../principles/modeling/contract-model-separation.md)
- 判定:
  - adapter が domain の型を、検証付き constructor を通さずに直接構築している。
  - 契約型と application の入力型の間に、同じフィールドと制約を持つ中間の型がある。

## 区分の対応は adapter に明示し、名前の一致で推測しない

公開する選択肢と、コンテキストの型がとりうる場合との対応を adapter が持つ。
公開しない場合と、複数の内側の場合を一つの公開区分へ写す場合も、その対応に含める。

- 実現する: [illegal-states-unrepresentable](../../principles/modeling/illegal-states-unrepresentable.md)
- 判定:
  - 公開区分と内側の区分を、名前の文字列の一致で変換している。
  - 区分の写像に既定の枝があり、内側の区分を足しても型検査に現れない。

## 保護を宣言した操作は、宣言を適用する入口だけを surface と host へ渡す

保護を宣言した操作では、adapter が公開操作、対象、認可方針と適用点の宣言を、core の公開入口の実行へ結び付け、surface と host へ渡す呼び出し口を宣言を適用する入口に限る。
adapter は use-case 全体をトランザクションで包まず、業務本体へ認可のエンジンの呼び出しを埋め込まない。
実行文脈（期限、取り消し、相関）は、業務入力と認証の文脈から分けて渡す。

- 実現する: [declarative-access-guards](../../concerns/authorization/declarative-access-guards.md)、[subject-as-business-input](../../concerns/authentication/subject-as-business-input.md)、[unified-request-context](../../concerns/context-propagation/unified-request-context.md)
- 判定:
  - surface か host が、保護を通らない adapter の入口や application を直接呼べる。
  - adapter がトランザクションを開くか、業務本体に認可の呼び出しを渡している。

## adapter は一つのコンテキストの公開 use-case か workflow へつなぎ、外部の event と鍵もここで写す

use-case の順序、分岐、再開、補償は [core/application](../core/application.md) が持ち、adapter はトランザクションや workflow の調整を持たない。複数のコンテキストの判断と状態変更を、adapter で一つの業務操作に束ねない。
外部から受ける公開 event、冪等キー、実行する主体の範囲を、外部の契約から取り出して application の公開入力へ写すのもこの層の写像である。
コンテキストのあいだで渡す integration event も、公開 event から受信側の application 入力への翻訳はこの層が持ち、その adapter を受信側へつなぐ配線は起動側の組立点が行う（[core/composition](../core/composition.md)）。外部の型を domain へ流さない。

- 実現する: [context-relationships](../../principles/separation/context-relationships.md)
- 判定:
  - 一つの adapter が、複数のコンテキストの use-case を呼んで一つの業務操作にしている。
  - 外部の event か契約の型が、domain の型の引数に現れる。
