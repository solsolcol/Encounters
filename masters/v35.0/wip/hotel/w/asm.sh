#!/bin/bash
# asm.sh: tree/'s chapter put together from its parts and scanned
cd /tmp/claude-0/s/917798009212/scratchpad/ag/hotel/tree; git show HEAD:src/chapters/e5/e5c3.js > /tmp/hh.js && rm -f src/chapters/e5/e5c3.js && mv /tmp/hh.js src/chapters/e5/e5c3.js; python3 -I tools/assemble.py --chapter e5c3 2>&1 | grep "wrote\|assemble:\|Error" | cut -c1-200; node --check src/chapters/e5/e5c3.js && echo OK; node tools/clashscan.mjs | tail -1 | grep -o "[0-9]* not yet.*"; node tools/namescan.mjs | tail -1 | grep -o "[0-9]* not yet.*"; node tools/askscan.mjs --ch e5c3 | tail -2
