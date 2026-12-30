#!/bin/bash
# fresh.sh: my landing ground (e2/tree) as its commit has it again
L=${LAND:-/tmp/claude-0/s/917798009212/scratchpad/ag/lens/e2/tree}; cd "$L" || exit 1; case "$PWD" in */ag/lens/e*) ;; *) exit 1;; esac
git checkout -q -- . 2>&1 | tail -2; git clean -fdq -- masters/v32.0 assets src tools docs 2>&1 | tail -2; git status --short | grep -v node_modules | head -5; git log -1 --format='%h %s' | cut -c1-80
