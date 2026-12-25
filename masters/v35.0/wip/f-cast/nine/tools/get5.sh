# get5.sh <n, 61 on> <folder> : what lies at that address of links4.txt (the second machine's)
cd "$(dirname "$0")/.."; mkdir -p "$2"; L=$(sed -n $(($1-60))p links4.txt | awk '{print $NF}'); for i in $(seq 1 25); do curl -sSf "$L" -o "$2/.t$1.tar" 2>/dev/null && break; sleep 2; done; tar xvf "$2/.t$1.tar" -C "$2" | tr '\n' ' '; rm -f "$2/.t$1.tar"
