#!/bin/sh
# lay.sh · THE INVENTORY, LAID ON THE TREE (PLAN-A, 24 Dec 2026, R241): sh lay.sh            from anywhere; it copies the tool, its runner, the space module, the twenty-four befores (words and stage in .json, the room in .cells) and their page, puts one check into tools/build.mjs by its own words (refuses if they are not there exactly once), and runs it.
set -e; H=$(cd "$(dirname "$0")" && pwd); R=${ENC_ROOT:-/home/user/Encounters}; mkdir -p "$R/docs/inventory"
for f in tools/inventory.mjs tools/inventory-run.mjs tools/cells.mjs; do cp "$H/$f" "$R/$f.new"; mv "$R/$f.new" "$R/$f"; done
for f in "$H"/docs/inventory/*.json "$H"/docs/inventory/*.cells; do cp "$f" "$R/docs/inventory/$(basename "$f").new"; mv "$R/docs/inventory/$(basename "$f").new" "$R/docs/inventory/$(basename "$f")"; done; [ -f "$R/docs/inventory/allow.json" ] || echo '{}' > "$R/docs/inventory/allow.json"; cp "$H/README.md" "$R/docs/inventory/README.md"
python3 -I - "$R" <<'PY'
import os, sys
p = sys.argv[1] + '/tools/build.mjs'; s = open(p, encoding='utf-8').read(); a = "run('clashscan', process.execPath, ['tools/clashscan.mjs'])].map(done);"; b = "run('clashscan', process.execPath, ['tools/clashscan.mjs']), run('inventory', process.execPath, ['tools/inventory.mjs', 'all', '--brief'])].map(done);"
if b in s: print('tools/build.mjs has it already')
else:
    assert s.count(a) == 1, 'tools/build.mjs has changed: put  ' + b + '  where its checks are listed'; open(p + '.new', 'w', encoding='utf-8').write(s.replace(a, b)); os.replace(p + '.new', p); print('tools/build.mjs: the inventory stands among its checks')
PY
cd "$R" && node tools/inventory.mjs all --brief | tail -n 3
