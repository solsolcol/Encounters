# swap.sh <p55zav or p55cheryl> <file.glb> : that person's file in my own copy of the build (never the snapshot's own bytes: the link is broken first)
A=/home/user/e55-hbody/assets; f=$(ls $A | grep "^$1\.[0-9a-f]*\.glb$"); rm -f "$A/$f" && cp "$2" "$A/$f" && echo "$f <- $(basename $2)"
