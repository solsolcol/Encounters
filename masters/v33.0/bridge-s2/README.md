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

## The film as a video, and what seeing it move and hearing it mended (23 Dec 2026)

`tools/video/`: `run.sh` plays the switched-on film in the lab as a phone (390 x 844, two pixels a point) on a clock of its own, `rec.mjs`: performance.now, Date.now, the frames, the timers and the
page's own fades all move exactly 1/30 s a step, so the film runs forward from its first second to its last and is never jumped; every frame is photographed whole and kept (a stopped run goes on).
`mkmix.py` + `mix.sh`: the film's cues, the room's hum and the hush at the glass through the game's own buses (tools/probes/mixrender.mjs), written out. `enc.sh`: one MP4. `motion.py` reads the
frames as motion, `check.py` reads the finished file back.

What no still had shown, each mended in the parts here:
- each pane's light vanished in one frame as the pane slipped past the lens, a flicker over the whole picture (it goes out softly now);
- at 10.67 s, where the glass takes the whole screen, the picture jumped a fifth larger in one frame (its stretch begins from nothing there now);
- near the lens the pictures' depth tore what stands in front in them (held to a sixth at arm's length, less again in the cafe's).
What nobody had heard:
- the low note under the first seconds and the quiet was almost all under 150 Hz, which a phone does not play: 40 dB down on one. Made again with a body in the middle; it comes in sooner after the
  fire (35.50) and goes out under the music (7.8 to 10.8);
- the last seconds of the flight were a hiss: a shelf takes 9 dB off over 3.6 kHz as the panes crowd.

## SWITCHED ON, 24 Dec 2026 (R173 to R177), and what changed first

Chad: "The bridge is good, but the images of each chapter shown can pick better ones" ... "I said the most memorable not just peak moment" ... "Also i am not sure whats on the phone at the ending shot?"

- **The twenty-five pictures** are each chapter's most memorable scene, thought about one chapter at a time (the list and why: docs/V34.0-S2-BRIDGE.md, section 7); the wheelchair's kept as it was. Taken by
  hand with `tools/mlab.mjs` (a chapter held open in play, the lens laid where the picture wants it, his own hands and the game's own marks left in where they are the memory: the nine Prai's fight with its
  tiles and its FIRE button, Darren's streaks of light). `tools/picks.json` holds every pick, its crop, and `cut`: a ghost one sees through leaves no depth of its own, so its outline is cut by hand and given
  the depth of its feet, or it lay flat on the road behind it. The last pane is the first night's scare, and the way goes into her face.
- **The telephone** is found now: a dial screen open on *My mobile number*, eight digits that come on one by one and never stand still; and the case file's own next words over it (zv55s2). Its first digit
  never shows 3, 6, 8 or 9, so no frame of it can be a number that belongs to anyone here.
- **His room** is lit as it was when he saw it: `WORLD.rlHold` holds build 170's real light off while the film runs.

- **Chapter 1's pane taken again, 1 Jan 2027** (Chad's R396: "During the later flashbacks to this scene, make sure those flashbacks are also updated to this new look as well, for the burner and the offerings"): ending A at 5.25 s on a desktop's page (mlab: `E.decide()`, `E.pick(0)`, `E.cine.seek(5.25)`), cut so that she stands
  as she stood. One pane by itself: season.py on a folder that holds only it, its three cells pasted into the sheet that is there (the twenty-four others: 0.7 of 255 on average from being written once more), its row of SEASON55 laid in.
