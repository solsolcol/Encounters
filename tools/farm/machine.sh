#!/bin/bash
# machine.sh · WHAT ONE OF THE FARM'S MACHINES DOES (.github/workflows/farm.yml): the asked commit, alone and shallow, its patch if it has one, the packages, the browser, the build, the command; and its words home. It always ends well: the verdict is in the words.
#   For the command: FARM_OUT (what it leaves there comes home), ENC_DIST (the build), 4 cores, 16 GB, no graphics card (testlib.mjs draws in software, as on our own machine), the time FARM_MINS.
set -u; T0=$(date +%s); say() { echo "$(( $(date +%s) - T0 ))s $*" | tee -a "$OUT/machine.txt"; }; OUT=$RUNNER_TEMP/out; mkdir -p "$OUT"; HERE=$(cd "$(dirname "$0")" && pwd); FARM=$(cd "$HERE/../.." && pwd); W=$HOME/enc; WORDS=$OUT/words.txt; : > "$WORDS"
tell() { node "$HERE/say.mjs" "$1" "$2" "$(( $(date +%s) - T0 ))" "$OUT"; exit 0; }      # (verdict, the command's own seconds)
want() { case " $FARM_WANT " in *" $1 "*) return 0;; *) return 1;; esac; }
say "$FARM_NAME · $(nproc) cores, $(free -g | awk 'NR==2 {print $2}') GB, $(lscpu | sed -n 's/^Model name: *//p' | head -1) · commit ${FARM_COMMIT:0:8}"
# the browser is fetched beside the project
(cd "$RUNNER_TEMP" && mkdir -p pw && cd pw && want browser && npx -y playwright@1.62.1 install chromium > "$OUT/browser.txt" 2>&1; echo $? > "$RUNNER_TEMP/browser.ok") &
# the packages the tools and three harnesses use that the project's own list does not name (sharp, gltf-transform): beside the project, in the folder above it, as on our own machine; the same versions
(npm i --no-save --no-audit --no-fund --ignore-scripts --prefix "$HOME" sharp@0.35.5 @gltf-transform/core@4.5.1 @gltf-transform/extensions@4.5.1 @gltf-transform/functions@4.5.1 meshoptimizer@1.3.0 > "$OUT/npm-tools.txt" 2>&1; [ -d "$HOME/node_modules/sharp" ] || echo "the tools' packages did not come: $(tail -n 2 "$OUT/npm-tools.txt")" >> "$OUT/machine.txt") &
# (the project's store, the browser and what the build remembers are kept between runs: farm.yml, the cache. The store is only ever added to; the files are laid out fresh)
if [ -d "$W/.git" ]; then cd "$W" && rm -f .git/index .git/*.lock .git/shallow.lock && say "its store was kept ($(du -sm .git | cut -f1) MB)"; else git init -q "$W" && cd "$W" && git remote add origin "https://github.com/$GITHUB_REPOSITORY" && git config gc.auto 0; fi
git sparse-checkout init --no-cone && { echo '/*'; for e in mp3 wav jpg png webp glb xlsx ogg osm gz csv npz npy blend fbx zip tar mp4; do echo "!/masters/**/*.$e"; done; want build || echo '!/assets/'; } > .git/info/sparse-checkout
for i in 1 2 3; do git fetch -q --depth 1 --filter=blob:none origin "$FARM_COMMIT" 2>> "$OUT/machine.txt" && break; sleep 4; done
git -c advice.detachedHead=false checkout -q -f FETCH_HEAD 2>> "$OUT/machine.txt" || tell "NOT RUN: the commit $FARM_COMMIT could not be fetched" 0
say "the project: $(git log -1 --format='%h %s' | cut -c1-90) ($(du -sm --exclude=.git . | cut -f1) MB)"
if [ -n "${FARM_PATCH:-}" ]; then git apply --whitespace=nowarn "$FARM/$FARM_PATCH" 2>> "$OUT/machine.txt" && say "the patch is on it" || tell "NOT RUN: the patch does not apply to ${FARM_COMMIT:0:8}" 0; fi
PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm ci --ignore-scripts --no-audit --no-fund > "$OUT/npm.txt" 2>&1 || PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm ci --ignore-scripts --no-audit --no-fund > "$OUT/npm.txt" 2>&1 || tell "NOT RUN: the packages did not install" 0; say "packages"
# (a patch of a chapter's parts: the chapter is put together from them, as at home)
if [ -n "${FARM_PATCH:-}" ]; then for v in $(git status --porcelain | cut -c4- | sed -n 's#^\(masters/[^/]*\)/parts/.*#\1#p' | sort -u); do python3 -I "$v/assemble.py" > "$OUT/assemble.txt" 2>&1 && say "$(tail -n 1 "$OUT/assemble.txt" | cut -c1-160)" || { cat "$OUT/assemble.txt" >> "$WORDS"; tell "NOT RUN: $v does not assemble" 0; }; done; fi
mkdir -p node_modules/.cache "$HOME/.enc-kept"; cp -r "$HOME/.enc-kept/." node_modules/.cache/ 2> /dev/null
if want build; then ENC_DISTLINK=1 ENC_NOZIP=1 npm run build > "$OUT/build.txt" 2>&1; x=$?; say "built: $x"; [ -f dist/index.html ] || { cat "$OUT/build.txt" >> "$WORDS"; tell "NOT RUN: it does not build" 0; }; rm -rf "$HOME/.enc-kept"; cp -r node_modules/.cache "$HOME/.enc-kept"; fi
wait; want browser && { npx playwright install chromium >> "$OUT/browser.txt" 2>&1 || tell "NOT RUN: no browser" 0; say "browser"; }      # (the project's own version of it: a word and done where it is there already)
export FARM_OUT=$OUT ENC_DIST=${ENC_DIST:-$W/dist}; touch "$RUNNER_TEMP/mark"; T1=$(date +%s); say "$FARM_RUN"
timeout -k 20 "${FARM_MINS}m" bash -c "$FARM_RUN" >> "$WORDS" 2>&1; x=$?; S=$(( $(date +%s) - T1 )); say "ended $x after ${S}s"
mkdir -p "$OUT/files"; find . \( -path ./node_modules -o -path ./.git -o -path ./dist -o -path ./dist.refused \) -prune -o -type f -newer "$RUNNER_TEMP/mark" -size -25M \( -name '*.png' -o -name '*.jpg' -o -name '*.json' -o -name '*.txt' -o -name '*.csv' -o -name '*.mp4' \) -print0 2> /dev/null | head -z -n 500 | xargs -0 -r cp --parents -t "$OUT/files" 2> /dev/null; rmdir "$OUT/files" 2> /dev/null
case $x in 0) tell ok $S;; 124|137) tell "LATE: stopped after $FARM_MINS minutes" $S;; *) tell "RED: exit $x" $S;; esac
