#!/bin/bash
# send.sh · my whole difference from b6212da6 (text, and the lips' file), packed and sent; prints the link
S=/tmp/claude-0/s/917798009212/scratchpad; cd $S/ag/him/tree
( git diff --name-only HEAD; ls tools/films/*; git ls-files -o --exclude-standard ) | sort -u | grep -v "node_modules\|hf\.glb$\|^dist\|wrapped.html\|hellnote.html\|bundle.js$" | while read f; do [ -f "$f" ] && echo "$f"; done > ../w/files.txt
rm -f ../w/up/x.tar; mkdir -p ../w/ask; cp ../w/q*.js ../w/ask/; tar czf ../w/up/x.tar -T ../w/files.txt -C ../w ask; A=$(ls -v ../w/up/r* | head -1); [ -n "$A" ] || { echo NO ADDRESS; exit 1; }
U=$(sed -n 1p $A); L=$(sed -n 2p $A); C=$(curl -sS -X PUT -H "Content-Type: application/octet-stream" -H "If-None-Match: *" -w '%{http_code}' --data-binary @../w/up/x.tar "$U"); rm -f $A; echo "$C $(stat -c %s ../w/up/x.tar) bytes, $(wc -l < ../w/files.txt) files"; echo "$L"
