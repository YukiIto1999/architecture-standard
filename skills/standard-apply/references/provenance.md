# Provenance

このファイルは standard-apply と standard-update に取り込んだ外部知見の出典記録であり、skill の実行時参照ではない。

## Ponytail

- Source: https://github.com/DietrichGebert/ponytail/blob/main/skills/ponytail/SKILL.md
- Retrieved: 2026-08-29
- License: MIT (https://raw.githubusercontent.com/DietrichGebert/ponytail/main/LICENSE)
- Adopted: 変更不要と削除を先に判定する実現順、全条件を満たす最初の段で止める規律、短さより安全・互換性・明示要求を優先する境界。実現順の正本は `principles/construction/reuse-before-new.md` にあり、skill はそこを参照する。
- Adapted: architecture-standard が明示する機構を、一般的な標準機能または導入済み依存より先に置いた。
- Rejected: intensity mode、行数・ファイル数の最小化、検査数の固定、専用 comment、未完成版の先行出荷。
