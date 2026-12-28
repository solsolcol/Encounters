#!/bin/bash
# cut.sh <out.diff> [paths...] · my whole work as one diff over the tree's own tip
T=/tmp/claude-0/s/917798009212/scratchpad/ag/words/tree; O=$1; shift
git -C $T add -N .gitignore src/saidcuts.json src/saidlow.json tools/said.mjs tools/saidheard.py tools/hud/saidtest.mjs tools/hud/saidbox.mjs tools/hud/saidface.mjs tools/hud/saidlook.mjs $(cd $T; ls tools/net/allow/*-said.json) 2>/dev/null
git -C $T diff --binary HEAD -- "${@:-.}" ':!node_modules' > $O; ls -la $O; git -C $T diff --stat HEAD -- "${@:-.}" ':!node_modules' | tail -1
