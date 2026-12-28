# get.sh <n> <folder> : what lies at my n-th address, unpacked into a folder
A=$(dirname "$0")/addr.txt; mkdir -p "$2"; for i in 1 2 3 4 5 6; do curl -sSf -m 300 "$(sed -n ${1}p $A | cut -d' ' -f2)" -o "$2/.t.tar" 2>/dev/null && break; sleep 4; done; tar xf "$2/.t.tar" -C "$2" && tar tf "$2/.t.tar" | wc -l; rm -f "$2/.t.tar"
