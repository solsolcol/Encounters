# get.sh <n> <folder> : what lies at my n-th address, unpacked into a folder
cd "$(dirname "$0")/.."; mkdir -p $2; for i in 1 2 3 4 5 6 7 8 9 10; do curl -sSf "$(sed -n ${1}p links2.txt)" -o $2/.t.tar 2>/dev/null && break; sleep 4; done; tar xf $2/.t.tar -C $2 && rm -f $2/.t.tar; ls $2 | tr '\n' ' '
