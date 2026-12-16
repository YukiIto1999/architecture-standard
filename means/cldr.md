# CLDR

## 日付、時刻、数値、通貨は CLDR のロケールデータを使うライブラリで書式化する

表示の時点の書式化は、CLDR のロケールデータを使うライブラリ（ブラウザやランタイムの国際化 API など）で行う。桁区切り、小数点、通貨記号とその位置、日付の並び順の表を自分で持たない。

- 実現する: [locale-formatting](../concerns/localization/locale-formatting.md)
- 判定:
  - ロケールごとの書式の表を、CLDR とは別にコードか設定に持っている。

## 変数を含む文言は MessageFormat 2 か ICU MessageFormat で書き、既定の方向の隔離を無効にしない

変数、複数形、性の分岐を含む一文は、MessageFormat 2 か ICU MessageFormat で書く。MessageFormat 2 の書式処理が既定で行う隔離（Default Bidi Strategy）は、表示の見た目の都合で無効にしない。

- 実現する: [translatable-messages](../concerns/localization/translatable-messages.md)、[direction-isolation](../concerns/localization/direction-isolation.md)
- 判定:
  - 変数を含む文言を、MessageFormat でなく文字列の連結か独自の置換で組んでいる。
  - MessageFormat 2 の既定の隔離を無効にしている。

### 根拠となる事実

- MessageFormat 2 は、変数を埋め込んだ値を隔離制御文字で囲む Default Bidi Strategy を、書式処理の既定の隔離方法にすることを MUST とする（[UTS #35 Part 9: MessageFormat](https://www.unicode.org/reports/tr35/tr35-messageFormat.html)、2026-12-15 確認）
