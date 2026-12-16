# contracts の構造

contracts は、システムの外部の利用者と交わす公開契約の置き場である。
contracts を置くのは、`外部の利用者: いる` の相手が別のプロセス、別の言語、別のリポジトリにいて、公開契約をコードで扱うシステムである。
各層の中身は [canonical](./canonical.md)・[http](./http.md)・[protocol](./protocol.md)・[generated](./generated.md)・[adapters](./adapters.md) で定める。

## contracts と各層は、その層の契機があるときだけ置く

外部の利用者とコードで交わす契約があるときに contracts を置き、層は次の表の契機があるものだけを置く。
契約が一つの surface の出力の形だけ（外部のスクリプトが読む CLI の出力など）なら、contracts を置かず、その surface の言語の型を契約の正本にする。その型も公開契約である。
generated とツールチェーンを置く契機は [generated](./generated.md) の「契約の両端のコードが分かれるときは契約から生成する」で定める。

```
contracts/
├─ canonical/    公開する操作と値の意味。型、結果、制約。
├─ http/         canonical を HTTP の wire へ束ねる binding。
├─ protocol/     canonical を非 HTTP のローカル通信へ束ねる binding。
├─ rpc/          canonical を、内部の呼び出しのために選んだ別の RPC の媒体へ束ねる binding。
├─ toolchain/    共有のジェネレーターへ渡す、プロジェクト固有の生成入力。
├─ generated/    canonical と binding から生成した型、構築、codec、操作の両端。
└─ adapters/     公開契約と core の公開 application のエントリポイントとの対応付け。
```

| 層 | 置く契機 | 変わる理由 |
|---|---|---|
| canonical | 公開契約がある | 公開する操作、型、エラー、制約の変化 |
| http | HTTP でプロセスをまたぐ通信がある | HTTP の wire の形式の変化 |
| protocol | webview と host の IPC、ネイティブライブラリの ABI、ローカルの別プロセスとの非 HTTP の通信がある | ローカルの protocol の形式の変化 |
| rpc | 下の条件で、ネットワークをまたぐ内部の呼び出しに http 以外の RPC の媒体を選んだ | その RPC の媒体の形式の変化 |
| toolchain | generated を置く | 生成の対象と設定の変化 |
| generated | 契約の両端のコードが分かれる（[generated](./generated.md)） | canonical と binding からの再生成 |
| adapters | 公開契約を core の業務操作へつなぐ | 外で交わす意味と業務の保証の対応の変化 |

ここでの adapters は公開契約をマッピングする層であり、core の port を実装する adapter とは別の概念である。

ネットワークをまたぐ公開契約の binding は http を既定にする。見知らぬ利用者やブラウザが、既存のクライアント、仲介、キャッシュでそのまま使えるからである。
別の RPC の媒体を選ぶのは、所有者が両端を管理する内部の呼び出しで、型付きの双方向の流れが要るときだけである。その binding は `contracts/rpc/` に置き、http と同じく canonical の意味を書き直さずに媒体への対応だけを定める。依存の表では http・protocol と同じ binding の行に従い、[skeleton](../README.md#依存はエントリポイントと-adapter-から業務の判断へ一方向に張りルートの単位をまたぐ依存は表の辺を既定にする) のルートの単位をまたぐ辺も http・protocol と同じにする。
HTTP の上に別の問い合わせ言語を載せる公開 API（GraphQL など）は、canonical の操作を http の binding で表せる間は置かない。置くなら http の binding の一つとして canonical の操作からマッピングし、受け付けるクエリの大きさと深さを契約の上限までに制限する（[bounded-operations](../../../concerns/apis/bounded-operations.md)）。
発行と購読で交わすイベントの契約では、同期の呼び出しで足りるかを [async-only-events](../../../concerns/messaging/async-only-events.md) で、公開するイベントの型を [domain-integration-events](../../../concerns/messaging/domain-integration-events.md) で決め、イベントの意味を canonical に置く。

- 実現する: [proportional-mechanisms](../../../principles/scope/proportional-mechanisms.md)、[consistent-patterns](../../../principles/code/consistent-patterns.md)、[simplicity-by-default](../../../principles/scope/simplicity-by-default.md)
- 判定:
  - 外部の利用者がいないのに contracts がある。
  - 契機の無い層がある。
  - 内部の呼び出しの要件が無いのに、ネットワークをまたぐ公開契約が http 以外の binding だけを持つ。
  - 別の RPC の媒体の binding が、`contracts/rpc/` の外にあるか、canonical に無い操作か型を持つ。
  - canonical の操作を http の binding で表せるのに、別の問い合わせ言語の公開 API を足している。

## 層の間の依存は、意味の正本から binding、導出物、マッピングへ一方向に向ける

| 参照元 | 参照してよいもの |
|---|---|
| canonical | インターフェース定義言語（IDL）と、採用したジェネレーターのプロファイルの宣言 |
| http・protocol・rpc | canonical、binding の宣言 |
| toolchain | canonical、binding、取り込んだ共有のジェネレーター |
| generated | canonical と binding（ジェネレーターが解釈したもの） |
| adapters | generated の型と提供側のインターフェース、core の公開 application のインターフェース、libs の公開 API |

contracts とルートの他の単位の間の依存は [skeleton](../README.md) で定める。

- 実現する: [stable-abstract-dependencies](../../../principles/modularity/stable-abstract-dependencies.md)
- 判定: 表に無い参照がある（canonical が生成物を参照する、binding が別の binding を参照するなど）。

## 契約の意味は canonical だけに書き、binding は媒体への対応だけを定める

契約の意味（操作、結果、型、制約）は canonical に一度だけ書く。
http と protocol は媒体への対応だけを定め、canonical の意味を書き直さない。
generated は canonical と binding から作り直す導出物であり、扱いは [generated](./generated.md) で定める。

- 実現する: [single-contract-source](../../../concerns/contracts/single-contract-source.md)
- 判定: 同じ公開契約のフィールド、バリアント、制約が、canonical の外（binding、手書きの言語の型、利用者の DTO）でも保守されている。

## core と contracts は公開 application のエントリポイントでだけつなぎ、マッピングは adapters に置く

core は composition を含めて generated と adapters を参照せず、canonical から domain や application の型を生成しない。公開する形と業務の保証の違いは [adapters](./adapters.md) のマッピングで吸収する。
契約の型を強くするときは、canonical の型と制約で書き、生成した構築と codec で実行時に検査する。
canonical の制約は公開 API の値だけで判定できる性質に限り、業務状態の照会、認可、domain の呼び出しを持ち込まない。

- 実現する: [contract-model-separation](../../../concerns/contracts/contract-model-separation.md)
- 判定:
  - core が generated、binding、通信の実装を参照している。
  - domain や application の型と公開契約の型が、共通のモデル定義から生成されている。
  - canonical の制約が、業務状態の照会、認可、domain の呼び出しを要する。
