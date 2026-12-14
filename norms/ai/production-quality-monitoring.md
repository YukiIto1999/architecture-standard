## 本番の model の質は入力と出力の分布と利用者の反応で観測し、本番の失敗を評価の集合へ戻す

model の質の低下は、例外も失敗の応答も出さずに起きる。本番では、入力の分布のずれ、出力の分布（長さ、拒否の率、選んだ種類の割合）、決定的な判定器の本番での不合格の率を観測する。正解が遅れて届く用途は、届いた正解で質を後から測り、それまでは代わりの指標で見る。可用性と遅延の目標は [service-level-objectives](../reliability/service-level-objectives.md) が持つ。
利用者の反応は、明示の評価（良い、悪い、訂正）と暗黙の行動（採用、書き直し、やり直し、放棄）を集め、表示した出力と、それを出した組の版に結べる記録にする（[structured-events](../observability/structured-events.md)）。入出力の記録に個人情報が含まれるなら [minimize-personal-data](../privacy/minimize-personal-data.md) による。
事前の評価は出す前の門であり（model が信頼境界の外の内容を読む系では、門に敵対的な評価を含める。[untrusted-content-capability-limits](./untrusted-content-capability-limits.md)）、本番の反応とずれる前提で、本番の失敗と反応を誤り分析にかけて評価の集合へ足す（[evals-from-error-analysis](./evals-from-error-analysis.md)）。
再学習か更新の時期を、定期にするか、ずれの検知で起こすかは、過去のデータで頻度ごとの効果を評価して決める。

- 強さ: 既定
- 前提: `確率的な部品: あり` の系で、model の出力を本番の利用者に出すとき。
- 引き換え: 出力と反応を結ぶ記録の保存と、本番の記録を読む人の時間。入出力の記録は個人情報と秘密を含みうるので、保持と閲覧の管理が要る。
- 詳細化する: [service-level-objectives](../reliability/service-level-objectives.md)
- 判定:
  - 本番の model を、例外と遅延と可用性だけで監視している。
  - 出力の記録を、表示した内容、組の版、利用者の反応と結べない。
  - 本番の失敗を評価の集合へ戻す経路が無い。
  - 再学習か更新の頻度を、効果を評価せずに決めている。
