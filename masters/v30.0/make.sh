#!/bin/sh
# v30.0 · EPISODE 5 CHAPTER 2, "The Language I Couldn't Understand" (e5c2): THE RECIPE OF RECORD (begun 4 Dec 2026 by WORDS,
# M1; every piece adds its section as it lands: every job id, every pick and why, as masters/v29.0/make.sh does).
# The plan is docs/V30.0-E5C2-PLAN.md; where the build stands is docs/V30.0-E5C2-BUILD.md (read it first).
# Run from the repo root. Nothing here spends a credit: the generations are recorded, never re-run from this file
# (a model is made ONCE: the tracker's 2).
set -e

# ---------------------------------------------------------------------------------------------------------------- 1 · WORDS (M1)
# THE CHAPTER IS GENERATED: src/chapters/e5/e5c2.js from masters/v30.0/parts/*.js (joined in name order) and the one copy of
# its words, masters/v30.0/script/lines.json (40 rows: Master Zavier 18 with the four lines under the cards, Grandmaster Pho 11,
# Darren 9, the amulet's maker 2; every length PROVISIONAL until its take is measured). The words are the plan's (its 5, 7
# and 8), exactly, as Chad approved them (R9); his name is written Pho and said Puu (`say` on the six lines that say it).
#   the machinery is COPIED from src/chapters/e5/e5c1.js by pinned ranges (assemble.py COPY_FROM: its sha1 on 4 Dec 2026,
#   869f385e7559d6aebca4592203d25fd83f411e9f): the build's head (481-623), one parse per asset (678-1055), the people
#   (1064-3188), the drawn surfaces' helpers (5050-5056), Grandmaster Pho's laws, look D, his seat and the dark specks of his
#   robe (5075-6852), the elbow lift its people's machinery lays (6991-7020), and the films' machinery (9353-9512: the looks,
#   the lens, the aim, the hold solved for the screen, the tilt, the track). If e5c1.js changes, assemble.py refuses until
#   every range is checked and re-pinned. The phone and the glass he carries float in the hands' own scene (c_play.js, after
#   chapter 1's flRoot, flShow and flPutAway, written out here: chapter 1's are tied to its bowl).
#   the asset keys: masters/v30.0/keys.py writes build.py's rows, its hosted-only set and the head's list from its table and
#   from masters/v30.0/people/keys.json (CAST) and masters/v30.0/props/keys.json (THINGS); a key only when its file is in assets/.
#   the voice registry: masters/v30.0/script/registry.py writes src/voicelines.js's rows (between E5C2 LINES BEGIN/END) for
#   every line whose take is on disk and measured (chaptertest takes no row without its take: this chapter is never a preview).
#   the stand-ins (each marked TODO-<piece> where it stands): the café, its street, the back lane, the bus stop and Thailand as
#   plain shells (WORLD); Darren worn by p4ravi, Ravi of episode 4 chapter 4, standing only, hidden where Darren sits or lies
#   (CAST); the films and the endings as held shots with their lines as captions (FILMS); the tug of war is the engine's own
#   kind at its own numbers (ENGINE's eighty-third seam, wired with its forehead point and the wall clock; PLAY tunes it).
# THE SKELETON, CHECKED (4 Dec 2026): node --check, tools/probes/usebefore.mjs, undefscan.mjs and dupfuncs.mjs (assemble.py runs
#   the same before it writes), chaptertest exit 0; built on a snapshot (tools/buildlock.sh) and booted (CH=e5c2
#   tools/probes/bootcheck.mjs on a phone: its film, then play, no error); pressed through by tools/probes/e5c2skel.mjs from the
#   title: keep him safe's four orders, the tug of war (START, a held mouse, to its end), the call and the teaching, sit with
#   him, the decision's four answers on the card, ending A to its card, with no page error.
words() {
  python3 -I masters/v30.0/keys.py --write
  python3 -I masters/v30.0/script/registry.py --write
  python3 -I masters/v30.0/assemble.py
  node chaptertest.mjs > /dev/null
}

# ---------------------------------------------------------------------------------------------------------------- 2 · CAST (M3)
# (CAST's section: Darren, every job id, every take, every measure: masters/v30.0/people/RECORD.md)

# ---------------------------------------------------------------------------------------------------------------- 3 · THINGS (M4)
# (THINGS' section: the amulet and the café's things: masters/v30.0/props/RECORD.md, docs/research/V30.0-YIN.md)

# ---------------------------------------------------------------------------------------------------------------- 4 · SOUND (M8)
# (SOUND's section: masters/v30.0/sound/ picks.json and its recipe)

case "$1" in
  words) words ;;
  *) echo "usage: sh masters/v30.0/make.sh words" ;;
esac
