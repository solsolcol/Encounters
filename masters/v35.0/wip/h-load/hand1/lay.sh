#!/bin/bash
# H-LOAD, patch 1 (five cuts), on 244eabd0 (build 197). From the repo root: bash <this folder>/lay.sh
D="$(cd "$(dirname "$0")" && pwd)"; git apply --check "$D/patch.diff" && git apply "$D/patch.diff" && python3 -I masters/v33.0/assemble.py | tail -1 && sha1sum -c "$D/sha1.txt"
