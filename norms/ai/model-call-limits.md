## model の呼び出しは期限と再試行と費用に上限を置き、token と費用を呼び出しごとに記録する

model の呼び出しは、応答時間の裾が長く、提供者の過負荷による拒否が多い。期限、再試行、遮断は [dependency-call-control](../resilience/dependency-call-control.md) に従い、出力を流し出す呼び出しには、最初の出力までの期限と全体の期限を分けて置く。
呼び出しごとに、組の版（[versioned-model-changes](./versioned-model-changes.md)）、入力と出力の token、費用を記録し、利用者、tenant、機能ごとに集計できるようにする。
費用の上限は、呼び出しの数でなく token か費用の重みで数え、利用者ごと（[client-quotas](../resilience/client-quotas.md)）と agent の一つの実行ごと（[workflow-before-autonomy](./workflow-before-autonomy.md)）に置き、全体の予算には警報を置く。agent は一つの要求で何倍もの呼び出しをし、外から無制限に消費を起こせる入口は費用を増やす攻撃の面になる（[bounded-input-cost](../security/bounded-input-cost.md)）。
費用と遅延を下げる手段（小さい model への振り分け、プロンプトの cache、まとめての処理、蒸留、量子化）は、同じ評価で質が基準を満たすことを確かめてから入れる。まとめての処理は単価が安いが遅延が伸びるので、待てる処理だけに使う。
model の応答を再利用するのは memo でない（[deterministic-memo](../caching/deterministic-memo.md)）。同じ入力の応答を固定して使い回すなら、組の版を key に含める。意味の近さで引く応答の cache は、違う問いに別の問いの答えを返しうるので、誤りを許す用途に限り、取り違えの率を評価で測ってから入れる。
障害のときだけ別の提供者の model へ切り替える経路は置かない。プロンプトの互換が無く、質が変わる。別の model を使うなら、評価で基準を満たした組として平常時から一部の流量を通す（[no-untested-fallback](../resilience/no-untested-fallback.md)）。

- 強さ: 既定
- 前提: `確率的な部品: あり` の系で、model をネットワークの先の API か共有の推論の資源で呼ぶとき。
- 引き換え: token と費用を記録して集計する手間と、上限に当たった利用者の要求を拒む不便。
- 詳細化する: [dependency-call-control](../resilience/dependency-call-control.md)、[client-quotas](../resilience/client-quotas.md)
- 判定:
  - model の呼び出しに、期限か再試行の上限が無い。
  - 呼び出しごとの token と費用が記録されないか、利用者と機能ごとに集計できない。
  - 費用の上限を呼び出しの数だけで数えているか、利用者ごとの上限と予算の警報が無い。
  - 小さい model への振り分けか cache を、質の評価なしに入れている。
  - 意味の近さで引く応答の cache を、正しさを要する応答に使っている。
  - 障害のときだけ別の提供者の model へ切り替える経路がある。
