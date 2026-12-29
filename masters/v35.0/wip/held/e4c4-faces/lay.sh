#!/bin/bash
# lay.sh [<the project's folder>] · lays episode 4 chapter 4's moving faces in: the patch, its three files, the chapter put together, chaptertest. Touches nothing if the patch does not lie
set -e; O=$(cd "$(dirname "$0")" && pwd); cd "${1:-/home/user/Encounters}"; git apply --check "$O/e4c4.patch"; git apply "$O/e4c4.patch"; for f in "$O"/assets/*; do cp "$f" assets/.lay && mv assets/.lay "assets/$(basename "$f")"; done; python3 -I tools/assemble.py --chapter e4c4 | tail -n 1; node chaptertest.mjs | tail -n 1
