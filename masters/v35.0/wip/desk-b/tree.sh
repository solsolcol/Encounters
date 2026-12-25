#!/bin/bash
# tree.sh <folder> [<commit>] : everything of the project a chapter's putting together, the build's scans and a patch may read: all of it but the assets, the other chapters' masters, the docs' big ones and the farm's asks
G="git -C /home/user/Encounters"; H=$($G rev-parse ${2:-HEAD}); rm -rf $1; mkdir $1; $G archive $H ':(exclude)assets' ':(exclude)masters' ':(exclude)docs' ':(exclude)tools/farm/ask' ':(exclude)tools/farm/card' . | tar xf - -C $1
$G archive $H $(for p in masters/v33.0/parts masters/v33.0/pinned masters/v33.0/assemble.py masters/v33.0/script masters/v33.0/props masters/v33.0/sound/breath/MADE.json docs/SEAMS.md docs/WORKFLOW.md docs/OPEN-ITEMS.md docs/LEARNINGS.md docs/inventory; do $G cat-file -e $H:$p 2>/dev/null && echo $p; done) | tar xf - -C $1
$G archive $H $($G ls-files 'masters/*chapter.json') | tar xf - -C $1      # (every chapter's own page of where its parts live: tools/chapters.mjs)
ln -s /home/user/Encounters/assets $1/assets
[ -n "$FULL" ] && $G archive $H $($G ls-files masters | grep -E "/(parts|pinned|script)/|/chapter\.json$|/assemble\.py$|/sound/breath/|/voices/phone\.json$") | tar xf - -C $1      # (every chapter's own parts too)
true
