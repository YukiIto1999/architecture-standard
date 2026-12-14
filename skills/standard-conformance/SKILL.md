---
name: standard-conformance
description: 対象プロジェクトを指定した architecture-standard の規律に照らして読み取り専用で照合し、JSON で報告する。基線台帳との比較にも使う。
---

# standard-conformance

対象プロジェクトを、指定した規律の集合に照らして読み取り専用で照合し、違反、非適用、未確認を JSON で返す作業の機構である。
照合の順序は `process/audit.md`、指摘の形、委譲の上限、基線台帳は `process/rules/` の作業の規律（finding-reports、delegation-limits、baseline-ledger）、前提と非適用と逸脱は root `README.md` の「規範の読み方」に従う。この skill は範囲の決め方と JSON の形だけを持つ。
コード、基線台帳、標準の本文は編集しない。修正は standard-apply、標準の不備は standard-feedback へ渡す。JSON も台帳との比較も要らない監査は standard-apply で足りる。

## 前提

- 標準のルートは、依頼か host のエージェント方針（agent policy）が示すパスを使い、skill の配備先から推定しない。得られなければ始めずに尋ねる。以下のパスは標準のルートからの相対パスである。
- 規範の識別子は、規範のファイルのパスとする（例: `norms/authorization/evaluate-at-entry.md`）。手段は、置き場のファイルのパスと、その節が実現する規範の組で指す。
- JSON は応答で返す。ファイルに保存するなら、対象プロジェクトのリポジトリの外に置く。

## 範囲

範囲は次のどれかで、既定は 1 である。報告の `scope` に範囲と、照合した規範のパスの一覧を書く。

1. 指定した規律の集合: 依頼が示した規範のファイル、群のフォルダ（`norms/<群>/`）、領域。フォルダや領域なら、その中の規範のファイルを列挙する。
2. 更新の取り込み: 基線台帳が記録する標準の版から、取り込む版までに変わった規範のファイル。`git diff --name-only <from> <to>` と、その間の `docs/moves-*.tsv` の行で列挙する。台帳が版を持たなければ、差分は照合せず、取り込む版を記録するよう報告する。台帳の版は、標準本文を読むプロジェクトの機械検査が読む版でもあるので、版を更新すると、その検査は取り込んだ版の本文を読む。
3. 全体: 依頼が明示したときだけ行う。群か領域ごとに区切り、一回で終わらなければ、照合した範囲と残りを報告して次の回へ渡す。

範囲の外の規範は、照合済みにも非適用にもしない。

## 照合

1. 対象プロジェクトの系の性質を読み、無い性質は README、manifest、配備の定義で確かめる。
2. 範囲の規範ごとに、「前提」が性質で成り立つかを決める。
   - 成り立たない: `not-applicable`。前提の値と、対象の性質の値を残す。
   - 成り立つ: 規範の「判定」と、その規範を実現する手段のうち対象が使う構成、道具、言語の節の「判定」を対象で確かめ、`checked` にする。
   - 確かめられない: 必須の規範は成り立つものとして照合し、`checked` にして `assumed` に確かめられなかった性質を書く。既定の規範と手段だけを `unresolved` にし、足りない性質か根拠を残す。
3. 手段の判定に当たる違反は、その手段が実現する規範の違反として `rule` に規範のパス、`means` に手段のファイルを書く。同じ規範を別のやり方で満たしていれば違反にせず、決定の記録に逸脱が無ければ `deviation` に書く。
4. 照合の止め方は、範囲を照合し終えた、依頼の時間に達した、`process/rules/delegation-limits.md` の委譲の上限に達した、判断を左右する事実を確かめられない、のどれかである。止めたときは、照合した規範と残りを `scope` と結論に書く。

## 出力

```json
{
  "scope": {
    "kind": "rules | revision-diff | full",
    "from": "<更新の取り込みのときの起点の revision>",
    "to": "<照合した標準の revision>",
    "rules": ["<照合した規範の path>"]
  },
  "violations": [
    {
      "rule": "<規範の path>",
      "means": "<手段の判定に当たったときの手段のファイル>",
      "severity": "critical | major | minor",
      "judgment": "<当たる「判定」の項目>",
      "file": "<プロジェクト内の相対 path>",
      "line": 42,
      "evidence": "<観測した事実と、守るものへの効き方>"
    }
  ],
  "deviations": [
    {
      "rule": "<規範の path>",
      "means": "<外れた既定の手段のファイル>",
      "instead": "<代わりに満たしているやり方>",
      "recorded": "<決定の記録の場所。無ければ null>"
    }
  ],
  "entries": [
    {
      "rule": "<規範の path>",
      "disposition": "checked | not-applicable | unresolved",
      "evidence": ["<性質の値、対象の file:line、コマンドと結果、レビューの記録>"],
      "reason": "<not-applicable と unresolved の理由>",
      "assumed": ["<前提を確かめられずに成り立つものとして照合した必須の規範で、確かめられなかった性質。それ以外は空>"]
    }
  ],
  "baseline": {
    "file": "<基線台帳の相対 path>",
    "status": "matched | new-violations-found | baseline-unresolved | baseline-not-found",
    "newCount": 0,
    "baselineCount": 0,
    "resolvedCount": 0,
    "unverifiedCount": 0
  }
}
```

`baseline` は基線台帳と比べたときだけ置く。
結論は、範囲の中について「違反なし」「既存の違反だけ」「台帳に無い違反あり」のどれかを書き、`unresolved` の数と規範、`assumed` を持つ `checked` の数と規範を添える。`unresolved` が残っても報告は返し、照合した規範についての結論であって範囲の全体の適合ではないと書く。
実行しなかった検査と読めなかった資料は、合格として扱わない。

## 基線台帳との比較

- 既存の違反と認めるのは、台帳の項目の規範のパスと該当箇所が、報告の違反と一致する場合だけにする。推測で一致させない。
- 旧い形式の項目（`<path>#<見出し>`）はパスの部分で比べる。今の標準に無いパスは、`docs/moves-*.tsv` か Git 履歴で行き先を確かめ、移った先の規範で照合し直す。確かめられなければ照合できない項目として報告する。
- `newCount` は台帳に一致しない違反の数、`baselineCount` は台帳に一致した違反の数である。`resolvedCount` は、台帳の項目の規範を `checked` で照合し終え、項目の該当箇所を今の内容で確かめて違反が無かった数であり、`unverifiedCount` は、項目の規範が範囲の外、`unresolved`、該当箇所を確かめていない、のどれかで解消を確かめられなかった数である。報告に載らないことだけで解消に数えない。
- 台帳への記録と版の更新は、この skill ではなく、プロジェクトが更新を取り込む作業で行う。
