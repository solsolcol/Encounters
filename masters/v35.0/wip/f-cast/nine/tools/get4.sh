# get4.sh <n, 41 on> <folder> : what lies at that address of links3.txt
cd "$(dirname "$0")/.."; mkdir -p "$2"; L=$(sed -n $(($1-40))p links3.txt | awk '{print $NF}'); for i in $(seq 1 25); do curl -sSf "$L" -o "$2/.t$1.tar" 2>/dev/null && break; sleep 2; done; tar xvf "$2/.t$1.tar" -C "$2" | tr '\n' ' '; rm -f "$2/.t$1.tar"
