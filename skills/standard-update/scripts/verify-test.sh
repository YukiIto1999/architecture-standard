#!/usr/bin/env bash
# 検査器（verify.mjs、skill-package-check.sh）の回帰テスト。fixture は一時ディレクトリに作る。
set -euo pipefail
if [ "$#" -gt 0 ]; then
  printf 'FAIL: 引数は取らない: %s\nusage: %s\n' "$*" "${BASH_SOURCE[0]##*/}" >&2
  exit 2
fi
exec node --test "$(dirname "${BASH_SOURCE[0]}")/verify.test.mjs"
