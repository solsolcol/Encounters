# lidsD.py <game folder> : the pages: the face standard, the seam's row
import os, sys
R = sys.argv[1].rstrip('/') + '/'
def ed(f, *pairs):
    s = open(R + f, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a[:90]); s = s.replace(a, b)
    open(R + f + '.new', 'w', encoding='utf-8').write(s); os.replace(R + f + '.new', R + f); print(f, len(pairs))
ed('docs/FACE-STANDARD.md',
 ("41 numbers are held to their limits", "42 numbers are held to their limits"),
 ("plants 37 faults", "plants 38 faults"),
 ("| dark over or under the eyes (R132, R165); a crack on the white | 0.60 and 0.70 of the cheek; 0.03 |\n",
  "| a shut eye like a pale coin laid on the face: pinker than the skin over it, a dark ring round it, a comb of lashes (a judge of her asleep, 25 Dec 2026) | `lid_red`: at most 1.07 times redder than the skin right over it. The ring was the shade traced a point with the eyes OPEN, the comb a lash thinner than a point: both cured in the engine for every face whose `shut` is 1 (src/faces/lids.mjs; in a person's own row 0 keeps a lid that Chad picked, to the point: Zavier's); `--code` refuses a chapter whose traced shade does not give way to a lid |\n| dark over or under the eyes (R132, R165); a crack on the white | 0.60 and 0.70 of the cheek; 0.03 |\n"),
 ("| eyes that twitch (R169), a blink that snaps, lips too fast (R74) | `--code`; and as it plays, on every build, the motion check's kind `face` |",
  "| eyes that twitch (R169), a blink that snaps, lips too fast (R74) | `--code`; and as it plays, on every build, the motion check's kind `face` |\n| eyes shut too long and too often; a shot that opens on shut eyes (29 of the finale's 271 did, 25 Dec 2026) | no limit of the file: the blink stands within 0.02 of the 270 real ones (src/faces/mix.mjs `lid`; over half shut 5 of every 100 readable moments, real 3 to 6), and none is carried over a cut or begins in its first quarter of a second (`blinkAt`: a chapter says since when its shot stands, `film().shot`) |"))
ed('docs/SEAMS.md',
 ("drawn from our own list a point (`fxLay`…).", "drawn from our own list a point (`fxLay`…). SINCE 25 DEC 2026: `film()` may say `shot`, the film's second its present shot began at: no blink is carried over a cut (absent: as before); whoever lights a face by a shade of its own reads `fcLidS` (how much of this place is lid now) and `fcShut` (how far down it is) under `#ifdef FC_LIDS`; the engine itself tells the cast how many points the picture has (`px`, main.js), so that no lash is drawn thinner than one."))
