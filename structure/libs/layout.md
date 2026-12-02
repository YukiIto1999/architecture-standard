# libs の構造

libs は、core と並べて root に置く、業務を知らない技術契約の置き場である。core、surface、runtime がそれぞれ直接使う。root をまたぐ依存は [skeleton](../skeleton.md) の表による。

この部では、domain、application、infrastructure、testing を、機構の内部の層として次の意味で使う。core の同名の層と違い、domain も公開する。

| 層 | 置くもの | 公開面 |
|---|---|---|
| domain | 純粋な値、演算、技術の不変条件 | 契約を持つ型と演算 |
| application | 効果の宣言と合成 | port と合成の API |
| infrastructure | 技術 port の具体の実装 | 消費側の組立点が adapter を構築する API だけ |
| testing | 消費側の検査を実行するテスト専用の機構 | テストパッケージだけが使う検査の API |

## 自作すると決めた技術契約を、機構ごとのフォルダに要る層だけで置く

```
libs/
└─ <mechanism>/
   ├─ domain/
   ├─ application/
   ├─ infrastructure/
   └─ testing/
```

機構を自作するかは [reuse-before-new](../../principles/construction/reuse-before-new.md) の段で決め、ここは自作すると決めた後の置き方を書く。
純粋な型や演算だけで成り立つ機構に、port や infrastructure を作らない。一つの業務の境界の port を実装するだけの接続、業務型を技術契約へ写す adapter、観測の配線は、利用側の単位に置く。
名前は提供する能力を表し、effect、clock、common、util のような一般名を付けない。

- 実現する: [reuse-before-new](../../principles/construction/reuse-before-new.md)、[consistent-patterns](../../principles/construction/consistent-patterns.md)
- 判定:
  - 既存の API を包むだけで技術契約を足さない機構か、雑多な共通コードの置き場がある。
  - 業務の型か、一つの業務の境界の port の実装が libs にある。

## 機構は公開 domain と application だけを外へ見せ、業務と core を参照せず、機構のあいだを循環させない

機構の内部は infrastructure から application、application から domain へ向け、公開面のほかは言語の可視性の機構で閉じる。消費側の組立点も構築の API だけを使う。`testing/` は同じ機構の公開 domain と application だけを参照し、production のパッケージは `testing/` を参照しない。
別の機構へは公開 domain と application にだけ依存する。一方が他方の内部実装にしか意味を持たないなら、一つの機構にまとめる。
root の arch テストは `libs/` 直下のディレクトリを機構として列挙し、機構のあいだの参照先と循環を検査する。

- 実現する: [information-hiding](../../principles/separation/information-hiding.md)、[stable-abstract-dependencies](../../principles/separation/stable-abstract-dependencies.md)、[machine-enforced-constraints](../../principles/verification/machine-enforced-constraints.md)
- 判定:
  - 消費側か別の機構が、機構の infrastructure、testing、非公開の型を参照している。
  - production のパッケージが `testing/` を参照している。
  - 機構が core か業務の型を参照しているか、機構のあいだに循環がある。

## 自分の実行ファイルを子プロセスとして使う技術機構は、子の入口を機構の公開面に置く

起動の識別、入力と出力、失敗と終了を機構の技術契約に含める。surface か host の main は通常の起動と子プロセスの起動を分け、子の経路を機構の公開面へつなぎ、core の構築や業務の入口を経由させない。

- 実現する: [split-by-change-reason](../../principles/separation/split-by-change-reason.md)
- 判定: 子プロセスの入口が core を構築するか、業務の入口を通っている。

## compile 時の検査と生成の道具は libs の機構に置き、消費側のビルド設定の共通の入口で一度だけ取り込む

道具はビルドの時だけ参照し、実行時の依存と出荷物に現れない。公開契約の共有の生成器も libs の機構として取り込み、生成の task から実行する（[contracts](../contracts/layout.md)）。
取り込みは消費側の全 compile 単位を覆う共通の入口で行い、道具の欠落、検査の停止、診断を弱める設定を、その compile 単位のビルドの失敗にする。取り込みと診断の具体は [languages](../../languages/) の採用ファイルにある。

- 実現する: [machine-enforced-constraints](../../principles/verification/machine-enforced-constraints.md)
- 判定:
  - 検査の道具が、compile 単位ごとの設定で個別に取り込まれ、届かない compile 単位がある。
  - compile 時の道具が、実行時の依存か出荷物に現れる。

## 機構は対象プロジェクトの中と配布で同じ実装を使う

機構は公開 API の契約、内部の隠蔽、契約を確かめるテストを持つ。他のプロジェクトへ配るか、独立したリポジトリへ分けるかは、この形と別に決める。

- 実現する: [information-hiding](../../principles/separation/information-hiding.md)、[no-speculation](../../principles/construction/no-speculation.md)
- 判定: 手元用と配布用で、別の実装が保守されている。

## 他のプロジェクトへ配るライブラリは、英語の README を正本にし、日本語版を同じ変更で合わせ、CHANGELOG を英語で書く

- 実現する: [consistent-patterns](../../principles/construction/consistent-patterns.md)
- 前提: `外の利用側: いる`。
- 判定: 配るライブラリの README の英語版と日本語版の内容が食い違っている。

## 独立したリポジトリの機構は、origin、固定した Git のコミット、libs/\<mechanism\> のパスで取り込む

clean clone が追加の取得なしに、記録した Git のコミットのコードを同じパスで使える状態にする。リポジトリ名は、一つの言語で使う機構では機構名に言語の接尾辞を付け、複数の言語へ出力する機構では機構名にする。取得の機構は [tools/build/vendoring](../../tools/build/vendoring.md) が、初期化の順序は [process/bootstrap](../../process/bootstrap.md) が持つ。対象プロジェクトの中で管理する機構には、外部の origin を求めない。

- 実現する: [pinned-dependencies](../../concerns/security/pinned-dependencies.md)、[consistent-patterns](../../principles/construction/consistent-patterns.md)
- 判定: 取り込んだ機構のコードが、固定した Git のコミットでなく可変の参照（ブランチ）で取得されている。
