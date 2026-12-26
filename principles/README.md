# principles

principles は、対象がどのシステムにもある主題の規範を、主題ごとのディレクトリに置く。
規範は常に適用され、規範の前提だけが適用を狭める。設計の判断では、下の主題の表から対象で主題を引き、主題の README から当たる規範だけを読む。
主題の README の冒頭の段落は、その主題で守るものと最適化するもの（原理）を述べ、`対象` は隣の主題との境を名で示す。
規範は言語や製品を名指さず、技術に依らない既定のやり方まで本文に書く。

## 主題

<!-- generated:begin -->

| 主題 | 対象 |
|---|---|
| [architecture](./architecture/README.md) | 業務のコンテキストの境界と関係、処理の間の連携の方式（同期の呼び出しかイベントか、相手のデータストアを使わないこと）、デプロイの単位の切り方（コードの単位の分け方と依存の向きは modularity） |
| [change](./change/README.md) | コードと設定の変更の刻み方、段階的な反映、置き換え、変更の後に揃える範囲、戻し方（成果物の出所と改ざんの防止は dependencies） |
| [code](./code/README.md) | 名前以外のコードの書き方と注釈（識別子の名付け方は naming、コードの単位の分け方と依存の向きは modularity） |
| [data](./data/README.md) | 情報を同一性（キー）、事実、属性、導出に分ける型と、事実ごとに一つの正本。保存するかどうかに依らない（値と型に持たせる意味は types） |
| [dependencies](./dependencies/README.md) | 取り込む依存とビルドの入力の採否、出所、固定、既知の脆弱性と、それらを実行するビルド環境の権限（作るか足すかの判断は scope、変更を組み立てて検証する仕組みは verification） |
| [documentation](./documentation/README.md) | 文書と決定の記録の置き場と書き方 |
| [effects](./effects/README.md) | 副作用の置き場と表し方（処理の結末の表し方は failures） |
| [failures](./failures/README.md) | 処理の結末（想定内の失敗、欠陥、キャンセル）の分け方と表し方 |
| [modularity](./modularity/README.md) | コードの単位（関数、型、ファイル、モジュール、パッケージ）の分け方と、単位の間の依存の向き（業務のコンテキストとデプロイの単位は architecture、副作用の置き場は effects） |
| [naming](./naming/README.md) | 識別子の名付け方（名前以外のコードの書き方と注釈は code） |
| [requirements](./requirements/README.md) | 満たすべきことを何から導き、どう書くかと、仕様を書く形式モデル、要件どうしの矛盾や守るものどうしの衝突を含む仕様の欠陥（実装が要件を満たすかをどの技法で確かめるかは verification） |
| [scope](./scope/README.md) | 何を作り何を作らないかと、作るものの形と仕組みの重さ（依存の採否は dependencies、型に何を持たせるかは types、副作用の置き場は effects、コードの規約は code） |
| [types](./types/README.md) | 業務の意味、規則、保証を値と型にどう持たせるか（情報をどの単位に分けて記録するかは data、処理の結末の型は failures） |
| [verification](./verification/README.md) | 確かめる性質ごとの技法の選び方、期待値の出所、テストオラクルの宣言、既存の違反の追跡、検査が読む外部の入力の版、検査を頼る前の確かめ方、検証の重さ |

<!-- generated:end -->
