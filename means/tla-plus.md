# TLA+

## 要求が条件にする場面への到達は、場面を否定した性質を TLC に掛け、反例が出ることで確かめる

場面が状態で書けるなら `~Scene` を `INVARIANT` に、状態の移り変わりで書くなら `[][~Scene]_vars` を `PROPERTY` に置き、要求の検査と同じ定数、`CONSTRAINT`、`SYMMETRY` で走らせる。反例が出れば、その探索は場面に到達している。`No error has been found` なら、定数、制約か動作の書き方が場面を消しているので、要求の合格を使わずにモデルを直す。
否定した性質は、反例が出るのを期待する検査として、要求の検査と別の設定ファイルに分ける。

- 実現する: [formal-model-scope](../principles/verification/formal-model-scope.md)
- 判定:
  - 条件を持つ要求の TLC の合格に、場面を否定した性質の反例が添えられていない。
  - 場面を否定した性質を、要求の検査と違う定数、`CONSTRAINT`、`SYMMETRY` で走らせている。

### 根拠となる事実

- 取消の後に結果が届かないモデルでは、下の例の照合を外した設計も、届いた結果を取消済みの仕事に足す設計も `No error has been found` になる。届くモデルに直すと、どちらも `CancelledIsFinal` の違反で落ちる（TLC で実行、tla2tools 1.7.4、2026-12-25 確認）
- 同じ要求を `applied => state = "done"` という状態の不変条件で書くと、照合を外した設計は取消済みの状態を `done` で上書きするので、届くモデルでも合格する（同上、2026-12-25 確認）

### 例

```tla
Cancel == state = "running" /\ state' = "cancelled" /\ UNCHANGED <<inflight, applied>>
Arrive == /\ inflight /\ inflight' = FALSE
          /\ IF state = "running" THEN state' = "done" /\ applied' = TRUE
                                  ELSE UNCHANGED <<state, applied>>
\* 要求: 取り消した仕事に結果を反映しない。状態を上書きする誤りも落とすよう、移り変わりで書く
CancelledIsFinal == [][state = "cancelled" => UNCHANGED <<state, applied>>]_<<state, inflight, applied>>
\* 場面の否定。Cancel が inflight を FALSE にするモデルでは合格し、要求の合格は空虚になる
LateResultNeverArrives == [][~(state = "cancelled" /\ Arrive)]_<<state, inflight, applied>>
```
