# 埋め込み surface の構造

埋め込み surface は、core を埋め込み、言語に依存しないプロトコルを公開する surface である。
自身では起動せず、ホストされる surface を抱える host が、別プロセスとして起動するかネイティブライブラリとして初期化する。
ホストされる surface が core をローカルの別プロセスか別言語のネイティブライブラリとして使うときに、サーバーの有無にかかわらず置く。surface の名前は、公開するプロトコルの対話様式に基づいて付ける。

## 埋め込み surface の単位は endpoints と composition に分ける

```
<embedded>/
├─ endpoints/       生成した protocol の提供側接続の登録と、adapters の入口への配線。
└─ composition      コンポジションルート。core の構築、認証の境界、プロトコルの公開、起動か初期化のエントリポイント。
```

| 単位 | 持つもの | 依存してよいもの |
|---|---|---|
| endpoints | 生成したデコード・ディスパッチ・エンコードと adapters のエントリポイントの接続 | generated の提供側接続、composition から受け取ったエントリポイント |
| composition | 組み立て、認証の境界、liveness と readiness、停止 | すべての単位、core の構築 |

endpoints は composition を参照せず、操作の識別や codec を手書きで重ねない。公開するプロトコルの binding は [contracts/protocol](../../contracts/protocol.md) が持つ。

- 実現する: [consistent-patterns](../../../../principles/code/consistent-patterns.md)、[composition-root](../../../../principles/modularity/composition-root.md)
- 判定: endpoints に、生成したディスパッチと同じ操作の手書きの識別か codec がある。

## host が信頼するコード以外から届く要求は、同じプロセスでも composition の認証の境界と生成したディスパッチの検証を通す

WebView の内容や他のプロセスのように、host が信頼するコード以外から要求が届く場合は、同じプロセスにあることを理由に認証と契約の検査を省かない。
composition の認証の境界が要求の資格情報を検証し、接続のどの証拠に基づいて主体を特定するかを composition に書く。要求側が指定した主体は信頼しない。
送り手が host 自身のコードだけの場合も、生成したディスパッチの契約の検査は通す。

- 実現する: [credential-to-subject](../../../../concerns/authentication/credential-to-subject.md)、[parse-at-boundary](../../../../principles/types/parse-at-boundary.md)
- 判定:
  - WebView から届く要求が、検証なしに core の操作へ届く。
  - 送り手が host の信頼するコードだけかどうかを確かめずに、認証の境界を省いている。

## host は readiness を確かめてから要求を振り分け、停止時には実行中の要求の完了を待つ

liveness と readiness の確認は、プロトコルの予約した操作で公開する。host はプロセスの起動やライブラリのロードの成功を準備完了とみなさず、readiness を確かめてから要求を振り分ける。
ネイティブライブラリの正常な停止では、新しい要求の受付を止め、実行中の要求とコールバックの完了を待ってからリソースを解放する。

- 実現する: [liveness-vs-readiness](../../../../concerns/lifecycle/liveness-vs-readiness.md)、[graceful-shutdown](../../../../concerns/lifecycle/graceful-shutdown.md)、[resource-release](../../../../concerns/concurrency/resource-release.md)
- 判定:
  - host が、起動かロードの直後に readiness を確かめずに要求を送っている。
  - ネイティブライブラリの停止が、実行中の要求かコールバックの完了を待たずにリソースを解放する。

## host は要求を振り分けるだけで、業務判断とマッピングを重複して持たない

host は業務判断と [contracts/adapters](../../contracts/adapters.md) のマッピングを持たず、実行の期限、キャンセル、相関を業務入力から分けて渡す。

- 実現する: [effects-at-boundaries](../../../../principles/effects/effects-at-boundaries.md)、[unified-request-context](../../../../concerns/observability/unified-request-context.md)
- 判定: host に、core と同じ業務判断か、adapters と同じマッピングがある。
