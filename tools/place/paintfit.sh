#!/bin/bash
# paintfit.sh <dist folder on the card> <chapter> [<chapter> ..] : WHICH PAINT HAS LEFT HIS COLOUR, in his films AND in every view while one walks about (the looks four ways round of round.txt), paint by paint (paintfit.py): by what each must be multiplied, as light, to stand where his stood on 26 December. Run it BEHIND; the words come home as /tmp/paintfit-<chapter>.txt
cd "$(dirname "$0")/../.." || exit 1; D=$1; shift; RUN=$(date +%H%M%S); P="timeout 60 python3 -I tools/gpu/pod.py"; J=/tmp/pfit-$RUN.sh
cat > $J <<E2
cd /root/enc; . /root/env.sh; export CHROMIUM_PATH=\${CHROMIUM_PATH:-\$(ls -d /root/.cache/ms-playwright/chromium*/chrome-linux*/chrome 2>/dev/null | head -1)}; PY=/root/bpyenv/bin/python; O=/root/pf$RUN; mkdir -p \$O; \$PY tools/place/paintfit.py js \$O/q.js
one() { c=\$1; H=\$O/his/\$c; mkdir -p \$H \$O/\$c; ln -sf /root/h24/\$c/*.jpg \$H/ 2>/dev/null; ln -sf /root/blkhis/\$c/*.jpg \$H/ 2>/dev/null; M="\$(grep "^\$c " /root/moments.txt | cut -d' ' -f2-) \$(grep "^\$c " /root/round.txt | cut -d' ' -f2-)"
  JSF=\$O/q.js JSALL=1 AS=1 K=1 ENC_DIST=$D timeout 2400 node tools/place/see.mjs \$c \$O/\$c \$M > \$O/\$c.words 2>&1; echo "\$c EXIT \$?"; \$PY tools/place/paintfit.py read \$O/\$c.words \$O/\$c \$H --all > \$O/\$c.txt 2>&1; }
for c in $@; do one \$c & done; wait; echo PAINTFIT_JOB_DONE
E2
for f in "$J /root/pfit-$RUN.sh" "tools/place/paintfit.py /root/enc/tools/place/paintfit.py" "tools/place/surfaces.js /root/enc/tools/place/surfaces.js" "tools/place/see.mjs /root/enc/tools/place/see.mjs" "tools/place/moments.txt /root/moments.txt" "tools/place/round.txt /root/round.txt"; do $P put $f > /dev/null; done
$P run pf$RUN "bash /root/pfit-$RUN.sh" > /dev/null; for i in $(seq 1 240); do R=$(TAIL=60 $P wait pf$RUN 25); echo "$R" | grep -q "^END" && break; read -t 6 < /dev/zero; done; echo "$R" | cut -c1-160
for c in "$@"; do $P get /root/pf$RUN/$c.txt /tmp/paintfit-$c.txt > /dev/null; echo "== $c"; grep "^place:" /tmp/paintfit-$c.txt | sort -t, -k2 | cut -c1-190 | head -${TOP:-16}; done; echo PAINTFIT_DONE
