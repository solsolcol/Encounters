#!/bin/bash
# up.sh <upload url>: my tree's changed tools, packed and sent
D=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools; cd $D/tree
find . -name __pycache__ -prune -exec rm -rf {} + 2>/dev/null; tar -chf $D/w/mine.tar tools/filmcheck tools/lab/door.mjs && ls -la $D/w/mine.tar | awk '{print $5}'
curl -sS -o /dev/null -w '%{http_code}\n' -X PUT -H 'Content-Type: application/octet-stream' -H 'If-None-Match: *' --data-binary @$D/w/mine.tar "$1"
