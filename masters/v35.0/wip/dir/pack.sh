#!/bin/bash
# pack.sh <out.txz>: everything of my copy that is not in its commit, but the near heads (they lie on the card already): for tip2.sh there
cd /tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree || exit 1; T=$(git rev-parse HEAD)
(git diff --name-only $T; git ls-files -o --exclude-standard) | sort -u | grep -v "^src/chapters/\|^dist\|^docs/[^i]\|hf\.glb$\|^bundle.js\|^hellnote\|^wrapped" | while read f; do [ -f "$f" ] && echo "$f"; done > /tmp/pk_$$; wc -l < /tmp/pk_$$; tar cJf "$1" -T /tmp/pk_$$; ls -la "$1" | awk '{print $5}'; rm -f /tmp/pk_$$; git log --oneline -1 | cut -c1-60
