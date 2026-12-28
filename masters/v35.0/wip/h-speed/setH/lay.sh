#!/bin/sh
# lay.sh <the project's folder> : lays the set in (it writes nothing if one of its places is not found exactly once). Tools and the manual alone: no build is needed
set -e; H=$(cd "$(dirname "$0")" && pwd); cd "$1"; python3 -I "$H/lay.py" "$1"; for f in hsame still whole; do node --check tools/gpu/$f.mjs; done
