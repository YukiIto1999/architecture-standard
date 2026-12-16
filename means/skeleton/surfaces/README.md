# surfaces

surface は、対話様式ごとのエントリポイントである。
システムが持つ対話様式の surface だけを置く。下の表は例であり、閉じた一覧ではない。
表にないエントリポイントは、変更理由を共有する最も近い surface の内側に置くか、同じ形（エントリポイント、コンポジションルート、依存の向き）で新しい surface として置く。

| surface | 種別 | 対話様式 | 文書 |
|---|---|---|---|
| server | 自己ホスト | API | [layout](./server/layout.md) |
| console | 自己ホスト | CLI | [layout](./console/layout.md) |
| worker | 自己ホスト | バックグラウンド処理、定時実行 | [layout](./worker/layout.md) |
| viewer | ホストされる | GUI | [layout](./viewer/layout.md) |
| extension | ホストされる | IDE、ブラウザ、ノートアプリなどの拡張とプラグイン | [layout](./extension/layout.md) |
| embedded | 埋め込み | ローカルのプロトコル | [layout](./embedded/layout.md) |

- 自己ホストの surface は core を埋め込み、自身でプロセスを起動する。
- 埋め込みの surface は core を埋め込んでプロトコルを公開し、host が同梱して起動または初期化する。
- ホストされる surface は、host に求める能力を port として定め、host（[runtimes](../runtimes/)）が実装を注入する。

## コンポジションルートはプロセスごとに一つにし、surface が所有する

自己ホストと埋め込みの surface では `composition`、viewer では `app` がコンポジションルートである。
core の構築（[core/composition](../core/composition.md) の `build_core`）はコンポジションルートから呼ばれるコンポーネントであり、コンポジションルートを二つにしない。
コンポジションルート以外の単位は、コンポジションルートを参照しない。surface の外との依存は [skeleton](../README.md) で定める。

- 実現する: [composition-root](../../../principles/modularity/composition-root.md)
- 判定: コンポジションルートの外の単位が、具体的な adapter を生成するか、コンポジションルートを参照している。

## エントリポイントは業務判断を持たず、core の公開エントリポイントか remote の操作へ渡す

エントリポイントは、埋め込んだ core への入力を [contracts/adapters](../contracts/adapters.md) のエントリポイントへ（contracts を置かない構成では core が公開する application のエントリポイントへ）渡し、remote への入力を公開 API かプロトコルの操作へ渡す。
surface 自身の技術的な処理には [libs](../libs/layout.md) の公開 API を直接使い、core の操作を介さない。

- 実現する: [effects-at-boundaries](../../../principles/effects/effects-at-boundaries.md)
- 判定: surface のエントリポイントの単位（routes、commands、jobs、endpoints）に、業務の判断がある。

## 資格情報の検証は、core を埋め込む surface のコンポジションルートに一つ置き、ホストされる surface には置かない

core を埋め込み、資格情報を受け取る surface は、コンポジションルートに認証の境界を一つ置き、そこで検証してから core のエントリポイントへ渡す。core へは認証の型でなく、操作に必要な業務の識別子だけを渡す（[core/layout](../core/layout.md)）。
ホストされる surface は資格情報を作らず、server、埋め込みの surface、host の認証の境界へ委ねる。
資格情報を受け取らない構成（自分の OS の権限で動くローカルのツールなど）では、認証の境界は置かない。

- 実現する: [credential-to-subject](../../../concerns/authentication/credential-to-subject.md)、[subject-as-business-input](../../../concerns/authentication/subject-as-business-input.md)
- 判定:
  - 同じ surface の中に、認証の境界を通らずに core のエントリポイントへ届く経路がある。
  - ホストされる surface の状態か port の型に、資格情報がある。

## host ごとの違いは runtimes にある host の実装に置き、ホストされる surface では host によって分岐しない

- 実現する: [purpose-driven-ports](../../../principles/modularity/purpose-driven-ports.md)
- 判定: ホストされる surface に、host の種別による分岐か、特定の host の API のインポートがある。
