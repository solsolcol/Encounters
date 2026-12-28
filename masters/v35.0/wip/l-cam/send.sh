# send.sh <n> : tars run/*.mjs, t/src/films, game.new.js and puts it at the nth prepared address (kept in puts.txt)
cd /tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam; tar czf send.tgz run/*.mjs t/src/films game.new.js; ls -la send.tgz | awk '{print $5}'
curl -sS -o /dev/null -w "%{http_code}\n" -X PUT -H "Content-Type: application/octet-stream" --data-binary @send.tgz "$(sed -n ${1}p puts.txt)"
