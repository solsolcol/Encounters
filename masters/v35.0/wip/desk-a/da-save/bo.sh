#!/bin/bash
# bo.sh <commit> <tar address> <dist out> [asset file as key.glb=path ...] : that commit, my files laid over it (the chapter already put together), built
source /root/env.sh; D=/root/da/enc.$$; rm -rf $D; cp -al /root/enc $D; cd $D || exit 3; rm -rf dist .git/index.lock; git checkout -q -f . ; git fetch -q --depth 1 origin "$1" && git checkout -q -f "$1" || { echo "NO SUCH COMMIT $1"; exit 3; }
O=$(mktemp -d); [ "$2" = - ] || curl -sSf "$2" | tar xz -C $O || { echo "NO TAR"; exit 3; }; (cd $O; find . -type f) | while read f; do mkdir -p "$D/$(dirname $f)"; cp "$O/$f" "$D/$f.new" && mv "$D/$f.new" "$D/$f"; done; T=$3; shift 3
for a in "$@"; do cp "${a#*=}" "$D/assets/${a%%=*}.new" && mv "$D/assets/${a%%=*}.new" "$D/assets/${a%%=*}" && echo "laid ${a%%=*}"; done
sha1sum src/chapters/e5/e5c5.js | cut -c1-12; ENC_DISTLINK=1 ENC_NOZIP=1 npm run build > /root/da/build.$$.txt 2>&1; echo "BUILD_EXIT $?"; [ -f dist/index.html ] || { tail -n 8 /root/da/build.$$.txt; exit 3; }; rm -rf "$T"; mv dist "$T"; rm -rf "$T.tools"; cp -r tools/gpu "$T.tools"; cp -r tools "$T.alltools"; rm -rf $D; ls "$T/assets" | grep "^e5c5\.\|^game" | tr '\n' ' '; echo DONE
