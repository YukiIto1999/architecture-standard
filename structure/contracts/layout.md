# contracts の構造

contracts は、システムの外の利用側と交わす公開契約の置き場である。
ここでの外の利用側は、`外の利用側: いる` の相手のうち、別のプロセス、別の言語、別のリポジトリにいて、公開契約をコードで扱う consumer を指す。
各層の中身は [canonical](./canonical.md)・[http](./http.md)・[protocol](./protocol.md)・[generated](./generated.md)・[adapters](./adapters.md) が持つ。

## contracts と各層は、その層の契機があるときだけ置く

外の利用側とコードで交わす契約があるときに contracts を置き、層は次の表の契機があるものだけを置く。
契約が一つの surface の出力の形だけ（主体の外のスクリプトが読む CLI の出力など）なら、contracts を置かず、その surface の言語の型を契約の正本にする。その型も公開契約である。
generated と toolchain を置く契機は [generated](./generated.md) の「契約の両端のコードが分かれるときは契約から生成する」が持つ。

```
contracts/
├─ canonical/    公開する操作と値の意味。型、結果、制約。
├─ http/         canonical を HTTP の wire へ束ねる binding。
├─ protocol/     canonical を非 HTTP のローカル通信へ束ねる binding。
├─ toolchain/    共有の生成器へ渡す、プロジェクト固有の生成入力。
├─ generated/    canonical と binding から生成した型、構築、codec、操作の両端。
└─ adapters/     公開契約と core の公開 application 入口との写像。
```

| 層 | 置く契機 | 変わる理由 |
|---|---|---|
| canonical | 公開契約がある | 公開する操作、型、エラー、制約の変化 |
| http | HTTP でプロセスをまたぐ通信がある | HTTP の wire の形式の変化 |
| protocol | webview と host の IPC、native ライブラリの ABI、ローカルの別プロセスとの非 HTTP の通信がある | ローカルの protocol の形式の変化 |
| toolchain | generated を置く | 生成の対象と設定の変化 |
| generated | 契約の両端のコードが分かれる（[generated](./generated.md)） | canonical と binding からの再生成 |
| adapters | 公開契約を core の業務操作へつなぐ | 外で交わす意味と業務の保証の対応の変化 |

ここでの adapters は公開契約の写像の層であり、core の port を実装する adapter とは別の概念である。

- 実現する: [proportional-mechanisms](../../principles/construction/proportional-mechanisms.md)、[consistent-patterns](../../principles/construction/consistent-patterns.md)
- 判定:
  - 外の利用側がいないのに contracts がある。
  - 契機の無い層がある。

## 層の間の依存は、意味の正本から binding、導出物、写像へ一方向に向ける

| 参照元 | 参照してよいもの |
|---|---|
| canonical | 契約記述言語と、採用した生成器の profile の宣言 |
| http・protocol | canonical、binding の宣言 |
| toolchain | canonical、binding、取り込んだ共有の生成器 |
| generated | canonical と binding（生成器が解釈したもの） |
| adapters | generated の型と提供側 Interface、core の公開 application Interface、libs の公開 API |

contracts と他の root の間の依存は [skeleton](../skeleton.md) が持つ。

- 実現する: [stable-abstract-dependencies](../../principles/separation/stable-abstract-dependencies.md)
- 判定: 表に無い参照がある（canonical が生成物を参照する、binding が別の binding を参照するなど）。

## 契約の意味は canonical だけに書き、binding は媒体への対応だけを持つ

契約の意味（操作、結果、型、制約）は canonical に一度だけ書く。
http と protocol は媒体への対応だけを持ち、canonical の意味を書き直さない。
generated は canonical と binding から作り直す導出物であり、扱いは [generated](./generated.md) が持つ。

- 実現する: [single-contract-source](../../principles/modeling/single-contract-source.md)
- 判定: 同じ公開契約のフィールド、variant、制約が、canonical の外（binding、手書きの言語の型、利用側の DTO）でも保守されている。

## core と contracts は公開 application の入口でだけつなぎ、写像は adapters に置く

core は composition を含めて generated と adapters を参照せず、canonical から domain や application の型を生成しない。公開形と業務の保証の違いは [adapters](./adapters.md) の写像が吸収する。
契約の型を強くするときは、canonical の型と制約で書き、生成した構築と codec で実行時に検査する。
canonical の制約は公開面の値だけで判定できる性質に限り、業務状態の照会、認可、domain の呼び出しを持ち込まない。

- 実現する: [contract-model-separation](../../principles/modeling/contract-model-separation.md)
- 判定:
  - core が generated、binding、通信の実装を参照している。
  - domain や application の型と公開契約の型が、共通のモデル定義から生成されている。
  - canonical の制約が、業務状態の照会、認可、domain の呼び出しを要する。
