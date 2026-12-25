#!/bin/bash
# H-LOAD, patch 1 with the new pre-roll (cuts A B C P E D), laid on ff5f5380. From the repo root: bash <this folder>/lay.sh
# (the sums in sha1.txt are of the whole files on the commit named above: where the branch has moved in the same files since, the assembler's own word and the harnesses are the proof, not the sums)
D="$(cd "$(dirname "$0")" && pwd)"; git apply --check "$D/patch.diff" && git apply "$D/patch.diff" && python3 -I masters/v33.0/assemble.py | tail -1; sha1sum -c "$D/sha1.txt" 2>/dev/null | grep -v ": OK" || echo "every file as handed over"
