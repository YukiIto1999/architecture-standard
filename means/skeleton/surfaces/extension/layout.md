# extension の構造

extension は、host（ブラウザ、IDE、Obsidian のようなアプリケーション）を拡張する extension とプラグインの surface である。
host にホストされる側であり、host の機能を remote の API か埋め込みのプロトコルの操作へマッピングする。
host は [runtimes](../../runtimes/) の [ide](../../runtimes/README.md#ide-は-core-をプロセス内に組み立てずローカルの関心は同梱した埋め込みの-surface-に任せる) や [browser-extension](../../runtimes/browser-extension/layout.md) が担う。UI を持つ機能は [viewer](../viewer/layout.md) を再利用する。

## extension の単位は features、shared、composition に分ける

```
extension/
├─ features/
│  └─ <feature>     remote の API か埋め込みの protocol を呼ぶ拡張の機能。
├─ shared/          host に依らない primitive と、host の能力を表す port。
└─ composition      host が呼ぶ組み立ての入口。port の注入と features の組み立て。
```

| 単位 | 持つもの | 依存してよいもの |
|---|---|---|
| features | 拡張の機能。注入されたクライアントかプロトコルの操作を呼ぶ | shared、generated の型・構築・codec、viewer の公開 API |
| shared | host に依存しないプリミティブと port | libs |
| composition | host の実行コンテキストごとの組み立て | features、shared |

features と shared は composition を参照しない。extension と viewer は、それぞれの shared を統合しない。
実行コンテキストごとのエントリポイント、host への登録、起動と停止は host が担い、extension は host から呼ばれる公開のエントリポイントを提供する。composition は実行コンテキストごとに必要な features を組み立て、常駐するインスタンスが一つだけあることを前提にしない。
実行コンテキスト間の通信は host の adapters に閉じ、extension は限られた操作と検証済みの入力だけを受け取る。

- 実現する: [consistent-patterns](../../../../principles/code/consistent-patterns.md)、[composition-root](../../../../principles/modularity/composition-root.md)
- 判定:
  - features が、host の登録か実行コンテキストの起動を自分で行っている。
  - 実行コンテキスト間のメッセージを、features が検証せずに受けている。

## 資格情報は host が取得して使い、extension と viewer の状態と port の型に入れない

- 実現する: [sealed-secret-type](../../../../concerns/secrets/sealed-secret-type.md)
- 前提: 認証付きの通信を使う extension。
- 判定: extension の状態か port の型に、トークンなどの資格情報が現れる。

## port は目的と操作を表し、host の型を port と公開契約に入れない

extension は host の分岐を持たず、host の API の型、実行コンテキスト、メッセージの wire の型を port と公開契約に含めない。host ごとの実装は runtimes に置く。

- 実現する: [purpose-driven-ports](../../../../principles/modularity/purpose-driven-ports.md)
- 判定: port の型か操作に、特定の host の API の型が現れる。

## core へは host が注入する接続で届き、extension は core を埋め込まない

remote の関心は、host が注入するクライアントでサーバーの API を呼ぶ。
ローカルの関心は、core を埋め込んだ [embedded](../embedded/layout.md) の surface へ、host が注入するプロトコルのクライアントで接続し、host が求める場合に限って使う。サーバーの API をこの接続で置き換えない。
extension 自身は [contracts/generated](../../contracts/generated.md) の型・構築・codec を使い、プロトコルの定義や通信の実装を実行時に直接インポートしない。

- 実現する: [purpose-driven-ports](../../../../principles/modularity/purpose-driven-ports.md)
- 判定:
  - extension が core を直接インポートしている。
  - extension が通信の実装かプロトコルの定義を直接インポートしている。

## 所有者だけが使う extension は、host が認めるローカルの読み込みで導入し、そのために権限を広げない

host が開発者に認める読み込み（展開したフォルダの読み込み、パッケージの手動の導入、プラグインのフォルダへの配置）で導入し、マーケットプレイスへの登録、審査、配布の署名を用意しない。
ローカルの読み込みのために、マニフェストの権限、host が求める検証、接続先の認証を、公開するときより緩めない。
配布へ移るときは、同じ実装に経路ごとの入力を足す（[deploy](../../deploy/layout.md) の「手元で使う成果物と配る成果物は一つの実装にし、配布の経路ごとの違いはビルドの入力で組み立てる」）。配布する extension の署名と更新は deploy の手段が持つ。

- 実現する: [proportional-mechanisms](../../../../principles/scope/proportional-mechanisms.md)、[least-privilege](../../../../concerns/authorization/least-privilege.md)
- 前提: `利用者: 所有者だけ`、`配布: しない`。
- 判定:
  - 所有者だけが使う extension に、マーケットプレイスの登録、審査への対応、配布の署名の運用がある。
  - ローカルの読み込みのために、権限、host の検証、接続先の認証を、公開するバージョンより緩めている。
