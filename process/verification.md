# 検証の順序

検証は、変更を受け入れる前に待つ検証と、変更を止めない時点に置く検証を分けて進める。
何を変更ごとに待ち、何を別の時点に置くかは [change-verification-latency](../principles/verification/change-verification-latency.md)、検証の重さと段の数は [proportional-verification](../principles/verification/proportional-verification.md)、どの大きさのテストで確かめるかは [test-size-allocation](../principles/verification/test-size-allocation.md) が決める。この文書は、それらをどの時点の入口に割り当てるかの順序を持つ。

段の数は系の性質で決める。`寿命: 使い捨て` か `利用者: 所有者だけ` の系は、自動の入口を T1 の一つにし、利用者面に届く変更は、作業単位を終える前に起動した利用者面で受入を観測する（[user-facing-acceptance](../principles/verification/user-facing-acceptance.md)。T2 の入口は持たなくてよい）。T2 は、push の前に T1 で覆えない実結合か利用者面の受入を自動で走らせる系だけが持ち、T3 は、T1 と T2 が影響範囲で検査を選んで省く系か、分析で答えたい問いがある系だけが持つ。

| 段 | 時点 | 入口 | 割り当てるもの |
|---|---|---|---|
| T0 | 編集中 | なし | 変更に関係する型、lint、構造の検査と、選んだ振る舞いのテスト |
| T1 | 作業単位を終える前（Git のコミットの前） | `verify` | 影響範囲の静的検査、構造の検査（root の arch test を含む）、プロセスの中で確かめられるテスト、契約の迅速な確認 |
| T2 | push の前 | `verify-push` | 変更が触れる性質のうち実依存でしか確かめられないものと、利用者面の受入（[user-facing-acceptance](../principles/verification/user-facing-acceptance.md)） |
| T3 | push の後、本流への取り込みの後、または定期 | `verify-full` | T3a: 選択によらない全量の回帰。T3b: mutation の分析、長い負荷の計測などの分析 |

段の入口は root のタスク定義を正本にし、CI と hook はそれを呼ぶだけにする（[nx](../tools/build/nx.md)）。

## 順序

1. 受入条件と分析の問いを分ける。受入は、変更が触れる性質ごとに、検査、入力、観測する公開面、段を決める。分析で調べたい検出力の問いは別に立て、受入の条件に混ぜない（[coverage-and-mutation-as-hints](../principles/verification/coverage-and-mutation-as-hints.md)）。
2. 比較元と検査する source を定め、影響範囲を選ぶ。影響範囲で検査を選ぶ系は、宣言された依存を持つビルドグラフ、入力の閉包を鍵にした内容 cache、道具に備わった差分選択に選ばせる（[nx](../tools/build/nx.md)）。
   削除と改名は、変更前と変更後の両方の参照から影響を追う。lockfile と依存の版、toolchain、ビルド設定、検証入口、生成器と契約、スキーマの移行、認可の policy、設定のスキーマのように、ビルドグラフに現れずに多くの性質へ届く入力の変更は、その入力を使う性質の全範囲へ広げる。依存を定められない関係も、それが届きうる性質の全範囲へ広げる。どちらも無関係な性質を含む全量にはしない。
   受入に要る検査を省けるのは、触れる性質へ影響しないと示せる場合か、同じ対象と入力の有効な証跡を再利用できる場合だけである。
   検査を選んで実行した回は、実行した検査、省いた検査、比較元を残し、後の全量の回帰の失敗をそれに照らす。照らせない失敗は、選択が正しかった証拠にしない。
3. 有効な証跡を再利用する。同じリポジトリの証跡は内容 cache の task と鍵の一致で照合し、同じ検査を重ねない。証跡を共有する範囲は [nx](../tools/build/nx.md) の remote cache の有無による。
   共有の道具（契約の生成器、mutation の道具など、自身の検証入口と版を持つ道具）が保証する性質は、持ち主がその版で確かめた証跡を参照し、利用する側は接続、設定、生成物の drift、自身の型や契約との写像、実際の binding、業務の受入だけを確かめる。
4. T0 は選んだ振る舞いと局所の検査で回し、編集のたびに全量の入口を起動しない。判断に実 DB や画面の観測が要るなら、その時点で使う。
   T0 で性質ベースのテストの反復や入力を絞った結果は、絞った範囲の証拠であり、受入に要る入力領域の検査を代えない。
5. T1 を通してから作業単位を終える。T2 を持つ系は、T2 を pre-push hook から起動する。CI は同じ root の task を使う。
   本流が更新されたら、実際に取り込む内容への影響を判定し、該当する検査だけを更新する。
   選んだテストと実行したテストの集合を照らしてから合否を決める（[no-vacuous-pass](../principles/verification/no-vacuous-pass.md)）。
6. T3 を持つ系は、T3 を製品の入口から切り離して非同期に走らせ、T3a と T3b は上限、取り消し、終了 status を共有しない別の走行にする。
   T3a の失敗が選択で省いた検査なら、見逃した関係をビルドグラフの依存として、失効しなかった証跡は cache の鍵に欠けた入力として宣言する。
   mutation の分析は、変更した箇所と、そこから契約、設定、生成物、依存を通して振る舞いへ影響が届く箇所から対象を選ぶ。道具の差分選択や結果の継承が照合しない入力が変わった部分は未分析として残す。全量の分析は、それが要る問いがあるときだけ選ぶ。各走行に有限の時間枠を置き、判定できた変異と未判定の変異を分け、道具の生の結果と終了 status を残す。
7. 分析とカバレッジの結果は、[coverage-and-mutation-as-hints](../principles/verification/coverage-and-mutation-as-hints.md) に従って原因を確かめ、具体的な欠陥か受入の検査の不足が分かったものを通常の修正へ返す。修正は該当する回帰検査と修正の影響範囲で確かめ、無関係な分析の再完了を待たない。
8. 失敗の後は、失敗した検査と修正の影響範囲を選び直し、影響しない有効な証跡を再利用する。保存された進捗からの再開と、未完了の範囲の再試行を分ける。
9. 待ち時間が問題になったら、[change-verification-latency](../principles/verification/change-verification-latency.md) に従って割当を直す。性質を小さいテストへ移す、触れない検証を外す、重い検証を T3 へ移す、の順に試し、起動とビルド、資源の競合、検査本体のどこに時間が掛かるかは道具の出力で確かめる。

## 止める条件

- 各走行は、終わらない走行と資源の占有を止める有限の上限を持ち、上限を超えたら取り消す。走行中に上限を延長しない。
- 取り消し、時間切れ、未実行、中断は未確認として報告する（[no-vacuous-pass](../principles/verification/no-vacuous-pass.md)）。確認できた範囲の結果と、判定できなかった条件を分ける。
- 新しい証拠、再開できる進捗、原因に対応する変更のどれも無い自動の再実行はしない。試行の回数やログの増加は再実行の根拠にならない。
- 変更を受け入れるかは T1 と T2 の結果で決める。T3 の結果は、欠陥が分かったときに修正へ返す。
- 受入に要る実観測を、時間を理由に T3 へ先送りしない。
- 標準本文を読む検査の受入は、[作業に共通の規律](./README.md) の基線台帳の規律で決める。

## 戻り先

- 製品の欠陥: [implementation](./implementation.md) で、欠陥で失敗するテストを先に足してから直す（[defects-as-property-tests](../principles/verification/defects-as-property-tests.md)）。
- 期待値が決まっていない、または仕様が矛盾する: [design](./design.md)。
- 選択の見逃しや cache の失効の不備: 段 2 でビルドグラフの依存か cache の鍵を直し、選び直す。
- テストランナーや実行環境の失敗: 原因を直し、必要な範囲だけを再実行する。製品の不合格に数えない。
- 性質ベースのテストや全件の列挙が上限に収まらない: 入力領域を削らず、反復の数を段に割り当て直す（T0 で絞り、受入の領域は T1 か T2 で確かめる）か、実行の資源を見直す。
- 上限に届き続ける、または長い待ちが常態になる: 段 9。上限の延長、待機点を後段へ移すこと、task を分けて最後に全量を待つことでは解決としない。

## 範囲外

- 検証の技法、入力領域、oracle の選び方（[choose-technique-by-property](../principles/verification/choose-technique-by-property.md)、[input-domain](../principles/verification/input-domain.md)、[independent-oracle](../principles/verification/independent-oracle.md)）。
- テストの区画、size、size ごとのテストランナーの資源（[テストの構造](../structure/tests/layout.md)）。
- 探索的テストの結果は、検証入口の合否に使わない（[exploratory-testing](../principles/verification/exploratory-testing.md)）。
