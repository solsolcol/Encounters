#!/bin/sh
# lay2.sh · THE ROOMS, READ WHOLE (PLAN-A for HUNT-GONE, 25 Dec 2026): sh lay2.sh [the tree]. The inventory's room guard held only the trees in view (a chapter that puts away what is far from the player had them written down as not there): the runner now has every still thing drawn once, wherever it stands, and the twenty-four rooms are written again by it from build 199's own chapters. Nothing else of the inventory is touched
set -e; H=$(cd "$(dirname "$0")" && pwd); R=${1:-/home/user/Encounters}; cd "$R"; git apply --check "$H/whole.diff"; git apply "$H/whole.diff"; n=0
for f in "$H"/new/*.cells; do b=$(basename "$f"); cp "$f" "docs/inventory/$b.new"; mv "docs/inventory/$b.new" "docs/inventory/$b"; n=$((n+1)); done; echo "$n rooms laid"
