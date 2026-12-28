#!/bin/sh
# lay.sh <the project's folder> : lays the set in (it writes nothing if one of its places is not found exactly once); the engine's one file, no chapter to assemble
set -e; H=$(cd "$(dirname "$0")" && pwd); cd "$1"; python3 -I "$H/lay.py" "$1"
