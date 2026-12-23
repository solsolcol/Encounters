# The bridge into Season 2, "Through the mirror": how it goes in, and what is proven

It is OFF and OUT OF THE TREE until Chad says yes (R121; the design is docs/V34.0-S2-BRIDGE.md). Nothing here is written into the repository by itself.

**To switch it on**, from the repository's root, in this order:

    python3 -I <this folder>/on.py .
    python3 masters/v33.0/keys.py --write
    python3 -I masters/v33.0/script/registry.py --write
    python3 -I masters/v33.0/assemble.py
    node chaptertest.mjs

then the build, the motion check (its row for this film: tools/fc/page.js.diff, one line in tools/filmcheck/page.js) and the deploy as for any build. `on.py` refuses twice, or if any place it writes at is not
found exactly once; it copies two parts (with the switch set on), one picture sheet and nine sounds in both encodings, and adds thirteen rows (main.js: nine sounds' levels and the line's voice; lines.json;
prompts.json; props/keys.json). **To take it out again**: git restores the changed files; the two parts, the sheet and the sounds are new files.

**Never merge the two parts with the switch off**: the chapter test reads sound names straight from the source, so without the sounds it goes red. Off means out.

- `parts/c_zzbridge.js` the picture (inside build()), `parts/y_zbridge.js` the clock, the words, the sound cues, the door (`DATA.closing`: the engine's hundredth seam).
- `assets/w55season.webp` all twenty-five chapters: each one's picture, how deep each thing stands in it, and what stands behind the things in it. Made by `tools/season.py` from `tools/shots/` and
  `tools/picks.json`, together with the table SEASON55 in c_zzbridge.js: the sheet and the table always come from one run.
- `CUES.txt` every sound and its second. `tools/` everything it was made and looked at with.

**Where it lives** (23 Dec 2026): here, whole but for `tools/shots` (each chapter's picture and its depth) and `tools/takes` (every generated take, the unpicked ones too), 13 MB, which stand in
`masters/v33.0/src/bridge-s2/` on the working machine (never in git; the sources branch keeps them). `on.py` and the build need neither: they need `parts/` and `assets/`, which are here.
