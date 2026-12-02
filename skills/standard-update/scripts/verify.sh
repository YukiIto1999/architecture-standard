#!/usr/bin/env bash
# 標準本文の機械検査の入口。検査の本体は verify.mjs。
# usage: verify.sh [--standard-root ROOT] [--only CHECKS]
set -euo pipefail
exec node "$(dirname "${BASH_SOURCE[0]}")/verify.mjs" "$@"
