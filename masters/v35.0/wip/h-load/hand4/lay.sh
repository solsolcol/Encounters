#!/bin/bash
# H-LOAD, the title does the curtain's work (cuts T N M), laid after hand2 and hand3. From the repo root: bash <this folder>/lay.sh
# (the sums in sha1.txt are of the whole files on 8d6548b2 with the hand-overs before it: where the branch has moved in the same files since, the assembler's own word and the harnesses are the proof, not the sums)
D="$(cd "$(dirname "$0")" && pwd)"; git apply --check "$D/patch.diff" && git apply "$D/patch.diff" && python3 -I masters/v33.0/assemble.py | tail -1; sha1sum -c "$D/sha1.txt" 2>/dev/null | grep -v ": OK" || echo "every file as handed over"
