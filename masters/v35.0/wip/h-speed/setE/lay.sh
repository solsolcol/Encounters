#!/bin/sh
# lay.sh <the project's folder> : lays the set in (it writes nothing if one of its places is not found exactly once), assembles the chapter
set -e; H=$(cd "$(dirname "$0")" && pwd); cd "$1"; python3 -I "$H/lay.py" "$1"; python3 -I masters/v26.0/assemble.py | tail -n 1
