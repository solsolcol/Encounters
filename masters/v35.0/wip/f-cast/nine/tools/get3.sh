# get3.sh <n> <folder> <a file that comes> : waits for what lies at my n-th address
cd "$(dirname "$0")/.."; mkdir -p "$2"; for i in $(seq 1 25); do curl -sSf "$(sed -n ${1}p links2.txt)" -o "$2/.t$1.tar" 2>/dev/null && break; sleep 3; done; tar xf "$2/.t$1.tar" -C "$2" && rm -f "$2/.t$1.tar"; ls -la "$2/$3" | awk '{print $5,$9}'
