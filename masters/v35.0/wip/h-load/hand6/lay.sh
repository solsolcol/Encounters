#!/bin/bash
# lay.sh [<project>] : lays the press's mend on it (main.js, shell.html, resumetest.mjs, one probe); the finale's chapter is not touched
cd "${1:-/home/user/Encounters}" || exit 1; P="$(cd "$(dirname "$0")" && pwd)/patch.diff"; git apply --check "$P" || exit 1; git apply "$P" && sha1sum src/main.js shell.html resumetest.mjs tools/probes/pressanswer.mjs && node --check src/main.js 2>/dev/null; echo laid
