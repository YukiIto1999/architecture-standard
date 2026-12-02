#!/usr/bin/env bash
# Skill package の検査: SKILL.md の frontmatter と、skills/ 以下の script の構文。
# usage: skill-package-check.sh [--standard-root ROOT]
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)"
ROOT_ARG=""
while [ "$#" -gt 0 ]; do
  case "$1" in
    --standard-root)
      if [ -n "$ROOT_ARG" ] || [ "$#" -lt 2 ] || [ -z "$2" ]; then
        printf 'FAIL: --standard-root には空でないパスを一度だけ指定する\nusage: %s [--standard-root ROOT]\n' "${BASH_SOURCE[0]##*/}" >&2
        exit 2
      fi
      ROOT_ARG="$2"
      shift 2
      ;;
    *)
      printf 'FAIL: 不明な引数: %s\nusage: %s [--standard-root ROOT]\n' "$1" "${BASH_SOURCE[0]##*/}" >&2
      exit 2
      ;;
  esac
done
ROOT="${ROOT_ARG:-$SCRIPT_DIR/../../..}"
if [ ! -d "$ROOT/skills" ]; then
  printf 'FAIL: skills ディレクトリがない: %s\n' "$ROOT" >&2
  exit 2
fi

status=0
node "$SCRIPT_DIR/verify.mjs" --standard-root "$ROOT" --only skills || status=1

syntax_failed=0
while IFS= read -r -d '' script; do
  case "$script" in
    *.sh) bash -n "$script" || { printf '  構文エラー: %s\n' "$script"; syntax_failed=1; } ;;
    *) node --check "$script" || { printf '  構文エラー: %s\n' "$script"; syntax_failed=1; } ;;
  esac
done < <(find "$ROOT/skills" -type f \( -name '*.sh' -o -name '*.mjs' -o -name '*.js' \) -print0 | sort -z)
if [ "$syntax_failed" = 0 ]; then
  printf 'PASS syntax: skills/ 以下の script の構文\n'
else
  printf 'FAIL syntax: skills/ 以下の script の構文\n'
  status=1
fi
exit "$status"
