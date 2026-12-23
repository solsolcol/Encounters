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

## BEFORE IT GOES IN: his room on build 170 (found 23 Dec 2026, NOT mended here)

The video is build 169's room. Build 170 gave the two ninth-floor bedrooms their real light, and this film's first ten seconds are in his (914), with every lamp off and the curtains 0.72 drawn: there it comes
out far too dark (the picture's mean at 5 s 17 where the video has 43; at 2.5 s 9 for 24). Past the glass nothing changes. Two ways, neither photographed yet: hold the real light off while this film runs
(`WORLD.RL.U.uRLw.value.set(0, 0)` every frame of picBridge's frame(), given back in its end()), which should give the video's room again; or give the window's own light its strength
(`WORLD.ROOMS.r914.rl = { win: 4..18 }`). `tools/video/run.sh ONLY=140,152,164,176 AT='{...}'` tries both in one run (its snapshot is build 170's); then only frames 0 to 319 are recorded again.
