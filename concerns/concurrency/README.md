# concurrency

concurrency は、非同期と並行に動く実行の寿命を扱う。始めた処理には所有者があり、取り消しと期限は下流へ届き、途中で捨てられない効果は捨てられず、終了は一つに決まり、資源はすべての終了経路で解放される。取り消し、期限、合流、終了の分類、資源の解放の語はこの概念が定め、[effect](../effect/README.md)、[context-propagation](../context-propagation/README.md)、[lifecycle](../lifecycle/README.md) はここを参照する。

業務の判断に非同期と並行の制御を持ち込まないことは [effects-at-boundaries](../../principles/separation/effects-at-boundaries.md) が持つ。上限に達したときの拒否は [admission-control](../resilience/admission-control.md)、一回の呼び出しの中の再試行は [dependency-call-control](../resilience/dependency-call-control.md)、停止をまたぐ再試行は [resumable-progress](../workflow/resumable-progress.md) が持つ。性能のための並列化は扱わない。

## 語

| 語 | 意味 |
|---|---|
| 所有者 | 始めた処理（子）の寿命を持ち、子の終了を待ち、子の失敗を観測する責任を負うもの。要求の処理、並行の組、常駐処理を持つ host など |
| 取り消し | 結果を待つ側がその結果を要らなくなったことを実行へ伝える合図。実行の制御であり、業務の取消（注文の取消など）とは別の概念として扱い、業務の事実として記録しない |
| 取り消しの要求、停止、終了の観測 | 取り消しを送ること、処理が実際に止まること、所有者がその終了を観測すること、の三つは別の出来事である。要求を送っても、合図を観測しない処理は止まらず、止まっても所有者が観測するまで終了は決まらない |
| 期限 | 実行を打ち切る絶対時刻。期限を設けた側にとって超過は想定内の失敗で、内側の処理にとっては取り消しである。cache の有効期間、停止の猶予、保持期間には別の語を使う |
| 合流 | 子の処理と、その後始末が終わるのを待つこと。取り消しの要求を送ること、待機の時間切れ、完了の手掛かり（handle）を捨てることは合流ではない。合流は実行の終了であって、業務の完了の証拠ではない。業務の完了は状態の正本で観測する |
| 終了 | 実行の結末。成功、想定内の失敗、欠陥、取り消しのどれか一つ。型での表し方は [failure-defect-cancellation](../effect/failure-defect-cancellation.md) が持つ |
| 途中で捨てられない効果 | 途中で放棄すると、起きたかどうかが分からなくなる効果。コミット、外部への送信、補償、後始末 |
| 資源 | 取得したら解放が要るもの。接続、ファイル、lock、一時領域、所有者が子に貸すもの |

## 規範

| 規範 | 強さ |
|---|---|
| [始めた処理は所有者を持ち、所有者はすべての子に合流してから終わる](./structured-concurrency.md) | 必須 |
| [実行の終了は一つに決め、後から書き換えない](./single-termination.md) | 必須 |
| [取り消しと期限は下流へ渡し、受けた処理は新しい外部効果を始めない](./cooperative-cancellation.md) | 必須 |
| [途中で捨てられない効果と取り消しで止まらない処理は、捨てずに終わらせて結果を観測する](./non-abandonable-effects.md) | 必須 |
| [期限の超過は内側では取り消し、設けた側だけで想定内の失敗とする](./deadline-propagation.md) | 既定 |
| [資源はすべての終了経路で、使う子の合流の後に解放する](./resource-release.md) | 必須 |
| [複数の実行が書く可変状態は、一つの同期の仕組みの内側に閉じる](./no-shared-mutable-state.md) | 必須 |
| [制御できない入力に対して、流入と同時実行と滞留に上限を置く](./bounded-concurrency-backpressure.md) | 必須 |
| [並行の駆動は言語か採用したランタイムに委ね、スケジューラを自作しない](./delegate-to-language-async.md) | 既定 |
