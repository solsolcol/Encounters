#!/bin/bash
# lay.sh [<project>] : lays patch.diff on it and proves the parts put together are the chapter in it
cd "${1:-/home/user/Encounters}" || exit 1; P="$(cd "$(dirname "$0")" && pwd)/patch.diff"; git apply --check "$P" || exit 1; git apply "$P" && python3 -I masters/v33.0/assemble.py | tail -1 && sha1sum src/chapters/e5/e5c5.js && node chaptertest.mjs | grep "seams\|errors"
