# BCP 47

## 言語と地域は BCP 47 の言語タグで保持し、システム間で渡す文字列にも付ける

利用者が選んだ表示言語と書式の地域、システム間で渡す自然言語の文字列の言語は、BCP 47 の言語タグ（`ja`、`ja-JP`、`ar-EG` など）で表す。独自のコードや国のコードだけで言語を表さない。

- 実現する: [locale-selection](../concerns/localization/locale-selection.md)、[string-language-direction](../concerns/localization/string-language-direction.md)
- 判定:
  - 言語と地域を、BCP 47 でない独自のコードで保持している。
  - システム間で渡す文字列の言語を、BCP 47 の言語タグ以外で表している。
