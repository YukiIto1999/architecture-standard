# principles

principles は、対象がどのシステムにもある主題の規範を、主題ごとのディレクトリに置く。
規範は常に適用され、規範の前提だけが適用を狭める。設計の判断では、下の主題の表から対象で主題を引き、主題の README から当たる規範だけを読む。
主題の README の冒頭の段落は、その主題で守るものと最適化するもの（原理）を述べる。主題の境は各 README の `対象` にある。
規範は言語や製品に依存せず、技術で実現する手段は [means](../means/README.md) が「実現する」で規範を指す。
一部のシステムにしか無い対象の規範は [concerns](../concerns/README.md) にある。
強さ、前提の語彙、関係と衝突の扱いはルートの [README](../README.md) が、規範の書き方は [CONTRIBUTING](../CONTRIBUTING.md#規律の型) が定める。

## 主題

<!-- generated:begin -->

| 主題 | 対象 |
|---|---|
| [architecture](./architecture/README.md) | 業務のコンテキストとデプロイの単位の切り方と、単位の間のつなぎ方 |
| [change](./change/README.md) | コードと設定の変更の刻み方、確定、段階的な反映、戻し方 |
| [code](./code/README.md) | 名前以外のコードの書き方と注釈 |
| [data](./data/README.md) | 情報を同一性（キー）、事実、属性、導出に分ける型と、事実ごとに一つの正本。保存するかどうかに依らない（保存の形とデータストアは persistence、保持の期間と訂正は retention） |
| [dependencies](./dependencies/README.md) | 取り込む依存とビルドの入力の採否、出所、固定、既知の脆弱性（配布する成果物は distribution） |
| [documentation](./documentation/README.md) | 文書と決定の記録の置き場と書き方（UI の操作手順の文書は interaction） |
| [effects](./effects/README.md) | 副作用の置き場と表し方 |
| [failures](./failures/README.md) | 処理の結末（想定内の失敗、欠陥、キャンセル）の分け方と表し方 |
| [modularity](./modularity/README.md) | コードの単位の分け方と単位の間の依存の向き（デプロイの単位は architecture） |
| [naming](./naming/README.md) | 識別子の名付け方 |
| [requirements](./requirements/README.md) | 満たすべきことを何から導き、どう書くかと、仕様の欠陥、守るものどうしの衝突の決め方 |
| [scope](./scope/README.md) | 何を作り何を作らないかと、作るものの形と仕組みの重さ（依存の採否は dependencies） |
| [test-code](./test-code/README.md) | 自動テストのコードの範囲、単位、順序、実行の独立 |
| [types](./types/README.md) | 業務の意味、規則、保証を値と型にどう持たせるか（情報をどの単位に分けて記録するかは data） |
| [verification](./verification/README.md) | 確かめる性質ごとの技法と期待値、受入の判定（テストのコードは test-code） |

<!-- generated:end -->
