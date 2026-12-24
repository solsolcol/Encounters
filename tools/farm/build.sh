#!/bin/bash
# build.sh · A WHOLE BUILD AND ITS CHECK ON ONE OF GITHUB'S MACHINES (24 Dec 2026, MAIN's ask after R236): the same parcel the rented machine sends home (tools/gpu/all.sh: res/commit.txt, build.txt, sha1.txt, over.tgz, lates.txt, filmcheck.txt, pass.json), so that a push with a new BUILD
# number goes live from whichever has it first, and goes live at all when the card is switched off. No film is made here. In the project's folder, its packages and the browser there (machine.sh); it leaves $FARM_OUT/res.tar.
R=$FARM_OUT/res; mkdir -p "$R"; T0=$(date +%s); say() { echo "$(( $(date +%s) - T0 ))s $*"; }; pack() { tar cf "$FARM_OUT/res.tar" -C "$FARM_OUT" res; rm -rf "$R"; say "the parcel: $(du -m "$FARM_OUT/res.tar" | cut -f1) MB"; }
git log -1 --format=%h > "$R/commit.txt"; ENC_DISTLINK=1 ENC_NOZIP=1 npm run build > "$R/build.txt" 2>&1; echo "BUILD_EXIT $?" >> "$R/build.txt"; say "build $(sed -n 's/^BUILD = "\([0-9]*\)".*/\1/p' build.py): $(tail -n 1 "$R/build.txt")"
grep -q "BUILD_EXIT 0" "$R/build.txt" || { tail -n 12 "$R/build.txt"; pack; exit 1; }
rm -rf "$HOME/.enc-kept"; cp -r node_modules/.cache "$HOME/.enc-kept" 2> /dev/null; W=$PWD; L=$W/tools/gpu/list.txt; T=$(mktemp -d)
# (what the live build has not: every file whose name is not in its list, and always those whose name carries no hash of their own, as all.sh)
cd dist && find . -type f | sed 's#^\./##' | sort > "$T/new.txt"; xargs -a "$T/new.txt" sha1sum > "$R/sha1.txt"; grep -v -x -F -f "$L" "$T/new.txt" > "$T/over.txt"; for f in $(grep -v -E '\.[0-9a-f]{10}\.' "$T/new.txt"); do grep -qx "$f" "$T/over.txt" || echo "$f" >> "$T/over.txt"; done
tar cf - -T "$T/over.txt" | gzip -1 > "$R/over.tgz"; cd "$W"; say "$(wc -l < "$T/over.txt") files changed, $(du -m "$R/over.tgz" | cut -f1) MB"
export ENC_DIST=$W/dist; (timeout 90 node tools/face/lates.mjs > "$R/lates.txt" 2>&1; echo "LATES_EXIT $?" >> "$R/lates.txt") & L=$!
PAGES=${PAGES:-4} QUICK=1 timeout 400 node tools/filmcheck/filmcheck.mjs > "$R/filmcheck.txt" 2>&1; x=$?; echo "CHECK_EXIT $x" >> "$R/filmcheck.txt"; cp tools/filmcheck/pass.json tools/filmcheck/last.json "$R/" 2> /dev/null; wait $L
say "faces on the lines: $(tail -n 2 "$R/lates.txt" | tr '\n' ' ')"; say "check: $(tail -n 2 "$R/filmcheck.txt" | head -1)"; grep -E " NEW " "$R/filmcheck.txt" | head -40; grep -q "LATES_EXIT 0" "$R/lates.txt" || x=1; pack; exit $x
