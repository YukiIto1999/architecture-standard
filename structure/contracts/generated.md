# generated 層

generated は、canonical と binding から生成した型、検証付きの構築、codec、操作の両端（提供側の受理と dispatch、利用側の通信処理）と、参照用のスキーマの置き場である。
契約記述言語と生成器の採用は [tools/build/typespec](../../tools/build/typespec.md) が持つ。生成器が満たす能力の仕様と検証は、生成器のリポジトリの文書と検証入口が持ち、この標準では書き直さない。

## 契約の両端のコードが分かれるときは契約から生成する

[single-contract-source](../../principles/modeling/single-contract-source.md) の前提が成り立つ系で、両端の言語が違うときに generated と `toolchain/` を置き、canonical から型と操作の両端を生成する。
前提が成り立たない系（主体の外のスクリプトが読む CLI の出力だけの契約など）は置かず、契約記述言語と生成器を持ち込まない。その場合は提供側の言語の型を契約の正本にする。

- 実現する: [single-contract-source](../../principles/modeling/single-contract-source.md)、[proportional-mechanisms](../../principles/construction/proportional-mechanisms.md)
- 判定:
  - 両端が一つの言語の中にあり同時に変わるのに、契約記述言語と生成器を持ち込んでいる。
  - 両端が別の言語に分かれるのに、両端がそれぞれ手書きの型で契約を写している。

## 契約の形は canonical と binding だけで保守し、generated は再生成だけで作る

generated は生成器だけが書く。生成物と再生成の結果の差（drift）を、リポジトリの検証入口で検査して失敗させる。
生成物の不足は、意味の欠落を canonical で、wire への写像の欠落を binding で、生成の能力の欠落を生成器で直す。
生成器の拒否には、契約自身の不整合（空の値域、不正な既定値、重複する判別子、binding の欠落など）と、整合した契約の意味を生成器が実現できない能力の不足がある。前者は契約を直す。後者は、契約を生成器の能力の中へ書き直すか、生成器のリポジトリで能力を足す。
どちらもできない部分だけを手書きにし、既定の手段からの逸脱として、選んだもの、理由、見直しの契機（生成器の対応）を決定の記録に残す。

生成器の profile、内部モデル、各言語の emitter は共有の生成器が持ち、利用するリポジトリに置かない。
`toolchain/` には、生成器の option、出力先、namespace、生成対象の言語と binding の組のような、プロジェクト固有の生成入力だけを置く。
生成はリポジトリの task 定義の一つの入口から実行し、生成器の版と生成入力をその task の入力に含めて、再生成の結果を一つに定める。
生成器と生成入力は、製品の実行時と型検査の依存から分ける。
利用するプロジェクトが確かめるのは、現在の契約からの生成と drift、写像、実際の binding を通した両端の往復と業務の受入であり、生成器の能力は確かめ直さない。

- 実現する: [single-contract-source](../../principles/modeling/single-contract-source.md)
- 判定:
  - drift の検査が検証入口に無い。
  - 生成器で表せる部分まで手書きになっているか、手書きの部分に逸脱の記録が無い。
  - 利用するリポジトリに、独自の emitter、profile、内部モデルがある。

## 型・構築・codec と通信処理を別の依存単位にし、通信は所有する単位にだけ置く

型・構築・codec、提供側の接続、利用側の通信処理は、別の依存単位として生成され、型と codec だけを使う側は通信クライアントと通信の runtime に依存しない。
通信する利用側は、その通信を所有する単位（adapter や host の実装）に生成したクライアントか stub を置き、接続設定と transport を引数で受ける。
viewer と extension は型・構築・codec を使い、通信の実装は host から port として受け取る。

- 実現する: [purpose-driven-ports](../../principles/separation/purpose-driven-ports.md)
- 前提: 利用側が通信する系。
- 判定:
  - 型と codec だけを使う単位の依存に、生成したクライアントか通信の runtime がある。
  - viewer か extension が、生成したクライアントか transport を直接使う。

## 提供側は生成した受理を一つの入口にし、同じ言語からの直接呼び出しも同じ受理を通す

提供側は、生成した受理と dispatch を [adapters](./adapters.md) の写像へつなぐ。
同じ言語からの直接呼び出しも同じ受理処理を通し、未指定の入力への既定値の適用を迂回しない。
host が所有する技術操作（設定、要求の中継と取り消しなど）は、同じ正本から生成した型を両端で使い、core 向けの adapters を経由せず host の公開 Interface へつなぐ。

- 実現する: [parse-at-boundary](../../principles/modeling/parse-at-boundary.md)
- 前提: 提供側を持つ系。
- 判定:
  - 同じ言語の呼び出し側が、生成した受理を迂回して adapter か application を直接呼び、既定値の適用か検証が抜ける。
  - host の技術操作が、core 向けの adapters を経由している。

## 生成したクライアントの結果の区別を、失敗の分類へそのまま写す

生成したクライアントの結果は、契約が宣言した結果（成功と想定内の失敗）、契約に無い応答と decode の失敗（欠陥）、通信の失敗、時間上限の超過、取り消しを区別して返す。
利用側はこの区別を失敗の分類へそのまま写し、一つの例外や一つのエラー型に潰さず、生の応答を decode し直して結果を選び直さない。
時間上限の超過と取り消しの区別は [deadline-propagation](../../concerns/concurrency/deadline-propagation.md) が持つ。

- 実現する: [failure-defect-cancellation](../../concerns/effect/failure-defect-cancellation.md)
- 前提: generated のクライアントを使う系。
- 判定:
  - 利用側が、生成したクライアントの結果を一つの例外かエラー型に潰している。
  - 利用側が、status や body を自分で解釈し直して結果を選んでいる。
  - 取り消しか欠陥を、想定内の失敗か成功へ写している。
