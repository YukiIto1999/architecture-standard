---
name: property-testing
description: 公開契約の不変条件、境界入力、操作列を生成で検査する property-based testing を作る、補強する、失敗を分類する手順。
---

# 契約を入力と操作列で検査する

生成による検査を作る、補強する、失敗を分類する作業の入口である。
検査の規律は標準の `norms/verification/` の規範と、言語ごとの採用ファイルにあり、この skill は作業の順序と報告の形だけを持つ。以下のパスは標準のルートからの相対パスである。
機能の実装全般の TDD、関数ごとのテストの自動追加、binary の fuzzing、性能の計測、UI の実結合には使わない。

## 入口

1. 対象プロジェクト、公開の入口、検査する保証、作るのか読むだけか、実行してよい範囲を決める。標準のルートと系の性質の扱いは standard-apply の入口に従う。
2. 次を読む。
   - 規範: `norms/verification/` の choose-technique-by-property、generate-input-domains、model-based-state-testing、independent-oracle、exploratory-testing、judges-fail-on-violation、deterministic-tests と、`process/rules/` の no-vacuous-pass。
   - 手段と採用: 対象の言語の採用ファイル（`languages/rust/proptest.md`、`languages/typescript/fast-check.md`、`languages/csharp/cscheck.md`）と、テストの置き場の `structure/tests/layout.md`。
3. 対象の公開契約、入力の channel、producer と consumer、関連するテスト、manifest と lockfile、検証の task を読む。生成器と runner の API は、使っている版のもので確かめる。

## 順序

1. 保証ごとに、契約、入力の領域、oracle、その保証を破る小さな変更、観測点を一行に対応させる。契約が決まっていなければ、その決定を未確定として返す。
2. 入力の領域、oracle、操作列を、2 で読んだ規範に沿って組み、生成数、棄却数、判定数を runner の結果に残す。その数と生成した値の分布で、生成器が契約の境界と拒否の領域に届き、前提による棄却が領域を消していないことを確かめる。生成器を持たないプロジェクトには、その言語で採用したライブラリを入れる。
3. 頼る性質ごとに、破る変更で検査が失敗することを確かめる。手で変異を加えるのは実行を許された場合だけにし、試した差分だけを戻す。利用者の変更を stash や reset で消さない。
4. 失敗した入力を縮め、再生に要る情報を残し、分類する。

## 止める条件

- 契約から oracle を決められない保証は、未確定の仕様として返す。
- 実行を許されていない範囲に、検査の実行や変異の適用が要る。
- runner の待機の上限や観測の不足で成否を確かめられない実行は、未確認として残す。

## 報告

契約と性質、実際に判定した領域と件数、oracle、観測点ごとの観測、縮めた反例と分類、検出の証拠、実行したコマンドと結果を返す。
反例が見つからなかった実行は、その領域と観測に限った結果として書く。
