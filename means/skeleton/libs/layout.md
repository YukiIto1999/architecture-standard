# libs の構造

libs は、core と並べてルートに置く、業務を知らない技術契約の置き場である。core、surface、runtime がそれぞれ直接使う。ルートの単位をまたぐ依存は [skeleton](../README.md) の表に基づく。

この部では、domain、application、infrastructure、testing を、機構の内部の層として次の意味で使う。core の同名の層と違い、domain も公開する。

| 層 | 置くもの | 公開 API |
|---|---|---|
| domain | 純粋な値、演算、技術の不変条件 | 契約を持つ型と演算 |
| application | 副作用の宣言と合成 | port と合成の API |
| infrastructure | 技術 port の具体の実装 | 使う側のコンポジションルートが adapter を構築する API だけ |
| testing | 使う側の検査を実行するテスト専用の機構 | テストパッケージだけが使う検査の API |

## 自作すると決めた技術契約を、機構ごとのフォルダに要る層だけで置く

```
libs/
└─ <mechanism>/
   ├─ domain/
   ├─ application/
   ├─ infrastructure/
   └─ testing/
```

機構を自作するかは [reuse-before-new](../../../principles/scope/reuse-before-new.md) のステップで決める。ここには自作すると決めた後の置き方を書く。
純粋な型や演算だけで成り立つ機構に、port や infrastructure を作らない。一つのコンテキストの port を実装するだけの接続、業務の型を技術契約へマッピングする adapter、観測の配線は、利用する側の単位に置く。
名前は提供する能力を表し、`effect`、`clock`、`common`、`util` のような一般名を付けない。

- 実現する: [reuse-before-new](../../../principles/scope/reuse-before-new.md)、[consistent-patterns](../../../principles/code/consistent-patterns.md)
- 判定:
  - 既存の API をラップするだけで技術契約を足さない機構か、雑多な共通コードの置き場がある。
  - 業務の型か、一つのコンテキストの port の実装が libs にある。

## 機構は公開 domain と application だけを外へ見せ、業務と core を参照せず、機構のあいだを循環させない

機構の内部の依存は infrastructure から application、application から domain へ向け、公開 API 以外は言語の可視性の機構で閉じる。使う側のコンポジションルートも構築の API だけを使う。`testing/` は同じ機構の公開 domain と application だけを参照し、本番のパッケージは `testing/` を参照しない。
別の機構へは公開 domain と application にだけ依存する。一方が他方の内部実装でしか意味を持たないなら、一つの機構にまとめる。
ルートのアーキテクチャテストは `libs/` 直下のディレクトリを機構として列挙し、機構のあいだの参照先と循環を検査する。

- 実現する: [information-hiding](../../../principles/modularity/information-hiding.md)、[stable-abstract-dependencies](../../../principles/modularity/stable-abstract-dependencies.md)、[machine-enforced-constraints](../../../principles/verification/machine-enforced-constraints.md)
- 判定:
  - 使う側か別の機構が、機構の infrastructure、testing、非公開の型を参照している。
  - 本番のパッケージが `testing/` を参照している。
  - 機構が core か業務の型を参照しているか、機構のあいだに循環がある。

## 自分の実行ファイルを子プロセスとして使う技術機構は、子のエントリポイントを機構の公開 API に置く

起動の識別、入力と出力、失敗と終了を機構の技術契約に含める。surface か host の `main` は通常の起動と子プロセスの起動を分け、子の経路を機構の公開 API へつなぐ。core の構築や業務のエントリポイントは経由させない。

- 実現する: [split-by-change-reason](../../../principles/modularity/split-by-change-reason.md)
- 判定: 子プロセスのエントリポイントが core を構築するか、業務のエントリポイントを通っている。

## コンパイル時の検査と生成のツールは libs の機構に置き、使う側のビルド設定の共通のエントリポイントで一度だけ取り込む

ツールはビルドの時だけ参照し、実行時の依存と出荷物に現れない。公開契約で共有するジェネレーターも libs の機構として取り込み、生成のタスクから実行する（[contracts](../contracts/layout.md)）。
取り込みは、使う側のすべてのコンパイル単位を覆う共通のエントリポイントで行う。ツールの欠落、検査の停止、診断を弱める設定は、そのコンパイル単位のビルドの失敗にする。取り込みと診断の具体は [means](../../README.md) の採用ファイルにある。

- 実現する: [machine-enforced-constraints](../../../principles/verification/machine-enforced-constraints.md)
- 判定:
  - 検査のツールがコンパイル単位ごとの設定で個別に取り込まれ、届かないコンパイル単位がある。
  - コンパイル時のツールが、実行時の依存か出荷物に現れる。

## 機構は対象プロジェクトの中と配布で同じ実装を使う

機構は公開 API の契約、内部の隠蔽、契約を確かめるテストを持つ。他のプロジェクトへ配るか、独立したリポジトリへ分けるかは、この形と別に決める。

- 実現する: [information-hiding](../../../principles/modularity/information-hiding.md)、[no-speculation](../../../principles/scope/no-speculation.md)
- 判定: 手元用と配布用で、別の実装が保守されている。

## 独立したリポジトリの機構は、出所、固定した Git のコミット、libs/\<mechanism\> のパスで取り込む

クリーンなクローンが追加の取得なしに、記録した Git コミットのコードを同じパスで使える状態にする。リポジトリ名は、一つの言語で使う機構では機構名に言語の接尾辞を付け、複数の言語へ出力する機構では機構名にする。取得の機構は [means/vendoring](../../vendoring.md) が、クローンからの再現は [process/new-system](../../../process/new-system.md#開発環境と依存サービスを宣言とロックファイルから再現できるようにする) が定める。対象プロジェクトの中で管理する機構には、外部の出所を求めない。

- 実現する: [pinned-dependencies](../../../principles/dependencies/pinned-dependencies.md)、[consistent-patterns](../../../principles/code/consistent-patterns.md)
- 判定: 取り込んだ機構のコードが、固定した Git のコミットでなく可変の参照（ブランチ）で取得されている。
