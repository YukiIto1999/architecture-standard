# 埋め込み surface の構造

埋め込み surface は、core を埋め込み、言語に依らない protocol を公開する surface である。
自身では起動せず、被ホストの surface を抱える host が、別プロセスとして起動するか native ライブラリとして初期化する。
被ホストの surface が core をローカルの別プロセスか別言語の native ライブラリとして使うときに、server の有無によらず置く。surface の名前は、公開する protocol の対話様式で付ける。

## 埋め込み surface の単位は endpoints と composition に分ける

```
<embedded>/
├─ endpoints/       生成した protocol の提供側接続の登録と、adapters の入口への配線。
└─ composition      組立点。core の構築、認証の境界、protocol の公開、起動か初期化の入口。
```

| 単位 | 持つもの | 依存してよいもの |
|---|---|---|
| endpoints | 生成した decode・dispatch・encode と adapters の入口の接続 | generated の提供側接続、composition から受け取った呼び出し口 |
| composition | 組み立て、認証の境界、生存と準備、停止 | すべての単位、core の構築 |

endpoints は composition を参照せず、操作の識別や codec を手書きで重ねない。公開する protocol の binding は [contracts/protocol](../../contracts/protocol.md) が持つ。

- 実現する: [consistent-patterns](../../../principles/construction/consistent-patterns.md)、[composition-root](../../../principles/separation/composition-root.md)
- 判定: endpoints に、生成した dispatch と同じ操作の手書きの識別か codec がある。

## host の信頼するコードでない側から届く要求は、同じプロセスでも composition の認証の境界と生成した dispatch の検証を通す

webview の内容や他のプロセスのように、host の信頼するコードでない側から要求が届く場合は、同じプロセスにあることを理由に認証と契約の検査を省かない。
composition の認証の境界が要求の資格情報を検証し、接続のどの証拠で主体を特定するかを composition に書く。要求側が指定した主体を信頼しない。
送り手が host 自身のコードだけの場合も、生成した dispatch の契約の検査は通す。

- 実現する: [credential-to-subject](../../../concerns/authentication/credential-to-subject.md)、[parse-at-boundary](../../../principles/modeling/parse-at-boundary.md)
- 判定:
  - webview から届く要求が、検証なしに core の操作へ届く。
  - 送り手が host の信頼するコードだけかどうかを確かめずに、認証の境界を省いている。

## host は準備の完了を確かめてから要求を振り分け、停止では実行中の要求を待つ

生存と準備の面は protocol の予約した操作で公開する。host はプロセスの起動やライブラリの load の成功を準備の完了とみなさず、準備を確かめてから要求を振り分ける。
native ライブラリの正常な停止は、新しい要求の受付を止め、実行中の要求と callback の完了を待ってから資源を解放する。

- 実現する: [liveness-vs-readiness](../../../concerns/lifecycle/liveness-vs-readiness.md)、[graceful-shutdown](../../../concerns/lifecycle/graceful-shutdown.md)、[resource-release](../../../concerns/concurrency/resource-release.md)
- 判定:
  - host が、起動か load の直後に準備を確かめずに要求を送っている。
  - native ライブラリの停止が、実行中の要求か callback の完了を待たずに資源を解放する。

## host は要求を振り分けるだけで、業務判断と写像を複製しない

host は業務判断と [contracts/adapters](../../contracts/adapters.md) の写像を持たず、実行の期限、取り消し、相関を業務入力から分けて渡す。

- 実現する: [effects-at-boundaries](../../../principles/separation/effects-at-boundaries.md)、[unified-request-context](../../../concerns/context-propagation/unified-request-context.md)
- 判定: host に、core と同じ業務判断か、adapters と同じ写像がある。
