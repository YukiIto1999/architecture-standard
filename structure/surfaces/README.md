# surfaces

surface は、対話様式ごとの入口である。
系が持つ対話様式の surface だけを置く。下の表は例であり、閉じた一覧ではない。
表にない入口は、変更理由を共有する最も近い surface の内側に置くか、同じ形（入口、組立点、依存の向き）で新しい surface として置く。

| surface | 種別 | 対話様式 | 文書 |
|---|---|---|---|
| server | 自己ホスト | API | [layout](./server/layout.md) |
| console | 自己ホスト | CLI | [layout](./console/layout.md) |
| worker | 自己ホスト | 背景処理、定時実行 | [layout](./worker/layout.md) |
| viewer | 被ホスト | GUI | [layout](./viewer/layout.md) |
| extension | 被ホスト | IDE、ブラウザ、ノートアプリなどの拡張と plugin | [layout](./extension/layout.md) |
| embedded | 埋め込み | ローカルの protocol | [layout](./embedded/layout.md) |

- 自己ホストの surface は core を埋め込み、自身でプロセスを起動する。
- 埋め込みの surface は core を埋め込んで protocol を公開し、host が同梱して起動または初期化する。
- 被ホストの surface は host に求める能力を port として定め、host（[runtimes](../runtimes/)）が実装を注入する。

## 組立点はプロセスごとに一つにし、surface が所有する

自己ホストと埋め込みの surface では `composition`、viewer では `app` が組立点である。
core の構築（[core/composition](../core/composition.md) の `build_core`）は組立点から呼ばれる部品であり、組立点を二つにしない。
組立点の他の単位は組立点を参照しない。surface の外との依存は [skeleton](../skeleton.md) が持つ。

- 実現する: [composition-root](../../principles/separation/composition-root.md)
- 判定: 組立点の外の単位が、具体の adapter を生成するか組立点を参照している。

## 入口は業務判断を持たず、core の公開入口か remote の操作へ渡す

入口は、埋め込んだ core への入力を [contracts/adapters](../contracts/adapters.md) の入口へ（contracts を置かない構成では core の公開 application の入口へ）、remote への入力を公開 API か protocol の操作へ渡す。
surface 自身の技術的な処理は [libs](../libs/layout.md) の公開 API を直接使い、core の操作を仲介にしない。

- 実現する: [effects-at-boundaries](../../principles/separation/effects-at-boundaries.md)
- 判定: surface の入口の単位（routes、commands、jobs、endpoints）に、業務の判断がある。

## 資格情報の検証は、core を埋め込む surface の組立点に一つ置き、被ホストの surface は持たない

core を埋め込み、資格情報を受け取る surface は、組立点に認証の境界を一つ置き、そこで検証してから core の入口へ渡す。core へは認証の型でなく、操作に要る業務の識別子だけを渡す（[core/layout](../core/layout.md)）。
被ホストの surface は資格情報を作らず、server、埋め込みの surface、host の認証の境界へ委ねる。
資格情報を受け取らない構成（自分の OS の権限で動く手元の道具など）では、認証の境界は置かない。

- 実現する: [credential-to-subject](../../concerns/authentication/credential-to-subject.md)、[subject-as-business-input](../../concerns/authentication/subject-as-business-input.md)
- 判定:
  - 同じ surface の中に、認証の境界を通らずに core の入口へ届く経路がある。
  - 被ホストの surface の状態か port の型に、資格情報がある。

## host ごとの違いは runtimes の host の実装に置き、被ホストの surface は host を分岐しない

- 実現する: [purpose-driven-ports](../../principles/separation/purpose-driven-ports.md)
- 判定: 被ホストの surface に、host の種別による分岐か、特定の host の API の import がある。
