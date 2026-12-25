cd "$(dirname "$0")"; UA="Mozilla/5.0 (compatible; research)"; n=0
while IFS= read -r s; do n=$((n+1)); for t in 1 2 3 4; do curl -sS -m 25 -A "$UA" -G "https://commons.wikimedia.org/w/api.php" --data-urlencode "action=query" --data-urlencode "format=json" --data-urlencode "generator=search" --data-urlencode "gsrnamespace=6" --data-urlencode "gsrlimit=24" --data-urlencode "gsrsearch=$s filetype:bitmap" --data-urlencode "prop=imageinfo" --data-urlencode "iiprop=url|size|extmetadata" --data-urlencode "iiurlwidth=1100" -o q$n.json; head -c 1 q$n.json | grep -q "{" && break; sleep 25; done; sleep 12; done <<'L'
man standing arms at sides full body front
woman standing full body front relaxed
standing posture lateral view man
full length portrait man standing street
full length portrait woman standing street
people standing waiting platform full length
L
echo DONE
