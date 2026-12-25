#!/bin/bash
# H-LOAD, hand7: three small cuts of the wait before the finale, over build 229 or later. From the repo root: bash <this folder>/lay.sh
D="$(cd "$(dirname "$0")" && pwd)"; git apply --check "$D/patch.diff" && git apply "$D/patch.diff" && python3 -I masters/v33.0/assemble.py | tail -1; sha1sum -c "$D/sha1.txt" 2>/dev/null | grep -v ": OK" || echo "every file as handed over"
