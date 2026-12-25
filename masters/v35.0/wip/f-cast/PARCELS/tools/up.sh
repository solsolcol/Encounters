# up.sh <file> : a file from here to a machine, by the next free place of ids-z.txt; prints its plain link
cd "$(dirname "$0")/.."; n=$(cat ids-z.n 2>/dev/null || echo 0); n=$((n+1)); echo $n > ids-z.n; ID=$(tr ' ' '\n' < ids-z.txt | sed -n ${n}p); python3 -I tools/put.py $ID "$1" | tail -c 170
