# ai

ai は、LLM か学習した model（確率的な部品）を系に入れるかを何で決め、入れたらどう評価し、どう替え、どう観測し、どう守るかを決める規範の群である。
model を使うかは、先に数で決めた受入の基準と、使わない基準の実装との比較で決める。評価は実際の出力の誤り分析から作り、評価の集合は本番の入力から取って調整に使った例と分ける。
model とプロンプトと生成の設定の組は版にし、替えるときは同じ評価で比べて段階的に切り替え、本番の質を分布と利用者の反応で観測する。
信頼できない内容を読んだ model にできる操作は設計で絞り、自律の agent には上限と承認を置き、agent の長期記憶には残してよい内容と失効を決め、誤りうる出力は根拠とともに確かめて直せる形で出す。
金銭、安全、権利に直結する判断では、上限と値を規則か人が決め、model は退けるか減らす向きにだけ効かせる。

開発の作業に使う agent（コードを書く agent、レビューの agent）の判断は、この群でなく [process](../../process/README.md) の作業の規律が持つ。
期待値の独立と model の判定器の扱いは [verification](../verification/README.md)、外部依存の呼び出しの期限と再試行と流入の上限は [resilience](../resilience/README.md)、出力を解釈系へ渡すことと agent の権限は [security](../security/README.md)、出力の parse は [types](../types/README.md) が持ち、この群はそれらを model に当てる点だけを書く。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [確率的な部品で作る機能は、受入の基準を数で先に決め、使わない基準の実装と比べて採否と方式を決める](./adoption-against-baseline.md) | 既定 | 機能を model で作るかを決めるときと、`確率的な部品: あり` の系で model と方式を選ぶとき。 |
| [agent の長期記憶は、書き手と読み手、残してよい内容、出所、用途ごとの失効を決め、失効した記憶を後の実行の判断に使わない](./agent-memory.md) | 既定 | `確率的な部品: あり` の系で、model か agent が一つの実行を越えて残す記憶を書き、後の実行の文脈に入れるとき。 |
| [agent に使わせる道具の面は、既存の API で仕事が足りないときだけ作り、API を包んで利用者の仕事の単位でまとめ、委任元の権限で動かす](./agent-tool-surface.md) | 既定 | 系の操作を AI の agent に使わせるとき。 |
| [評価の集合は本番で受ける入力の分布から取り、調整と学習に使った例と分け、版を固定して結果に結びつける](./eval-data-separation.md) | 既定 | `確率的な部品: あり` の系で、評価の集合を作るときと、model を学習か調整するとき。 |
| [model の出力の評価は、実際の出力の誤り分析で失敗の種類を決め、種類ごとに合否と理由で判定する](./evals-from-error-analysis.md) | 既定 | `確率的な部品: あり` の系で、model の出力の質を評価するとき。 |
| [誤りうる model の出力は、AI の出力であることと根拠を示し、利用者が確かめて直せる形で出す](./fallible-output-presentation.md) | 既定 | `確率的な部品: あり` の系で、model の出力を人の利用者に見せるとき。 |
| [model の呼び出しは期限と再試行と費用に上限を置き、token と費用を呼び出しごとに記録する](./model-call-limits.md) | 既定 | `確率的な部品: あり` の系で、model をネットワークの先の API か共有の推論の資源で呼ぶとき。 |
| [model と素材の利用は、利用条件、法令、任意の指針を分けて、立場と用途ごとに当たるものを確かめ、確かめた版と日とともに記録する](./model-terms-and-obligations.md) | 既定 | `確率的な部品: あり` の系。 |
| [本番の model の質は入力と出力の分布と利用者の反応で観測し、本番の失敗を評価の集合へ戻す](./production-quality-monitoring.md) | 既定 | `確率的な部品: あり` の系で、model の出力を本番の利用者に出すとき。 |
| [金銭、安全、権利に直結する判断の値は決定的な規則か人が決め、model には規則が作った候補を退けるかどうかだけを返させる](./rule-bounded-model-decisions.md) | 既定 | `確率的な部品: あり` の系で、model の出力が、誤りが金銭、安全、権利の損失に直結する判断に効くとき。 |
| [model の出力は構造で受けて境界で検証し、業務の語へ訳してから業務の判断に使う](./structured-model-output.md) | 既定 | `確率的な部品: あり` の系で、model の出力を値として処理か業務の判断に使うとき。 |
| [信頼できない内容を読んだ model の出力で起こせる操作を設計で絞り、私的なデータと外への送信を同じ実行に揃えない](./untrusted-content-capability-limits.md) | 既定 | `確率的な部品: あり` の系で、model が信頼境界の外の内容を読み、その出力が道具の呼び出しか利用者以外への送信を起こすとき。 |
| [model とプロンプトと生成の設定の組を版にし、替えるときは旧と新を同じ回帰の評価で比べて段階的に切り替える](./versioned-model-changes.md) | 既定 | `確率的な部品: あり` の系で、model、プロンプト、生成の設定のどれかを替える変更。 |
| [手順を事前に決められる仕事は固定の workflow で作り、自律の agent には反復と権限の上限と、取り消せない操作の前の人の承認を置く](./workflow-before-autonomy.md) | 既定 | `確率的な部品: あり` の系で、model の出力が次の操作か道具の呼び出しを選ぶとき。 |

### 手段

- [eval-data-separation](./eval-data-separation.md)
  - [製品が読む model を同じリポジトリで学習するなら、学習の工程を root の training に置き、製品との境界を版の付いた包みだけにする](../../structure/skeleton.md#製品が読む-model-を同じリポジトリで学習するなら学習の工程を-root-の-training-に置き製品との境界を版の付いた包みだけにする)（structure/skeleton.md）
- [versioned-model-changes](./versioned-model-changes.md)
  - [model の学習と推論で言語を分けるなら、model と前処理と後処理を一つの版の包みにして受け渡す](../../languages/selection.md#model-の学習と推論で言語を分けるならmodel-と前処理と後処理を一つの版の包みにして受け渡す)（languages/selection.md）
  - [製品が読む model を同じリポジトリで学習するなら、学習の工程を root の training に置き、製品との境界を版の付いた包みだけにする](../../structure/skeleton.md#製品が読む-model-を同じリポジトリで学習するなら学習の工程を-root-の-training-に置き製品との境界を版の付いた包みだけにする)（structure/skeleton.md）

<!-- generated:end -->
