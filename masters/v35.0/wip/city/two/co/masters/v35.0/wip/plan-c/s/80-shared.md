## 16 · People who are in several chapters: a face made once serves them all

Nobody in these fifteen has a jaw, an eye, a brow or a lip bone; nobody but he (his voice) moves a mouth today. FACE-CAST measured each (docs/research/V34.0-FACES-CAST.md; masters/v34.0/faces/cast/CAST.md): all but the bought ones stop the recipe at their bones' names, and none of his own may be altered, so each needs a face laid on as a file of its own ("as delivered": shut eyes and an open mouth are new to his scans, everything else exactly him). **That way of making a face does not exist yet** (nothing in tools/face knows it): it is the first thing to build, about 3 hours, and Ajahn Krukai is not the one to learn it on.

| who | chapters (lines) | head triangles | what stands in the way | worth |
|---|---|---|---|---|
| the encik | e2c1 (5), e2c2 (8), e2c5 (16) | 4,387 | the fewest triangles for the longest talk; a missing bone; a moustache that must ride the lip | high: e2c5 is him |
| the amulet shop owner | e3c3 (12), e3c4 (3), e3c5 (11), e4c1 | 20,118 | specks of stray paint near the eyes | highest: four chapters, 0.86 to 1.1 m |
| the monk (and his lighter body) | e3c1 (4), e3c3 (1), e3c4 (1), e3c5 (2), e4c3 | 12,295 (3,683 light) | the light body is the one the films draw: the full one near (v26.5's rule) | high, mostly chant and blessing |
| the medium | e3c3 (18) | 23,100 | HIS EYES ARE BROKEN IN THE PAINT (black and pink squares): lids laid over them hide it only when shut: his word, or lens and light that never show them sharp | high, 699 px |
| Ajahn Krukai | e3c1 (14), Season 2 | 9,606 | pinned; heavy dark lids the tools cannot read, set by hand | high, last to be tried |
| the towkay (his congregation man) | e3c4 (18), silent in e3c2, e3c3 | 11,598 | a STAND-IN; an eye and a mouth corner broken in the paint | his word: a face on him, or his own towkay at last |
| the Yin keeper | e3c4 (5, in play) | 25,455 | bones' names only | middle |
| the kneeling woman (Yai, the laywoman, the shop girl) | e3c2 (4), e3c3 (2) | 14,747 | one body for three people | small: eyes and a jaw |
| the auntie at the paper table | ch3 (5) | 5,416 | a coarse sheet; episode 1 | middle, his word |
| Ma | ch2 (1), ch5 (2); a voice in ch4, e3c5 | 3,072 | bought; stands in another pose than the tools expect | middle |
| the tang-ki | ch5 (7), ch3 (silent, 985 px) | 450 | no face can be made on 450 triangles | his word: light him, or a finer body of the same man |
| staff man; the soldiers; bunkmates; sitters; the father | 20-odd lines, small, dark, helmeted or a word each | | | a blink and a jaw at most; never the first |

Sizes to expect: about 1.65 MB a face to download; three alive at once are enough (FACE-CAST, 99.9 % of film time).

## 17 · What must exist before the first old chapter is touched

1. **Faces "as delivered"** (section 16): the recipe's new mode, the check's new class, the engine laying a face file on a body it did not come with. 6 to 8 agent-hours, once.
2. **A small kit of people for a hand-written chapter**: the finale's body, eye, lid, light and focus code, taken out of its own names, so a chapter gains it by a few lines in its `mkRig` or `mkPerson` (every one of the fifteen has its own copy of one of these two). 4 to 6 hours, once.
3. **Lamps by a list**: the finale lights its people from tables of its own rooms (b_worldz_people.js). Said as a chapter's own list (where a lamp hangs, how strong, which box it lights, when it is on), it serves every old chapter whose lamps today are only painted. 4 hours, once.
4. **The motion check for any chapter**: its page.js knows the finale's names. `census.mjs` beside this file steps any chapter's films in its page and finds cuts, walks and bodies; the snap, tremble, glide and wall readings go on top of it. 4 to 6 hours, once.
5. **The before**: every film as it is today on a phone's page and a desktop's (the second machine, R239), kept, because every change must beat it blind.
6. **A freeze of the copies**: ch4's memories copy ch1, ch2 and ch3 ("must look exactly like"); e2c2's bunk copies e2c1's; e3c2 copies ch4's flat and e3c1's table; e3c5 copies e3c4's shop, room and temple; e4c1 copies e3c4's. Whatever is lifted in the first is lifted in its copies in the same build, or his "exactly" is broken.

## 18 · Which files become parts first, and how, without a letter of what plays changing

THE WAY, by script and proved: a file is cut at lines that begin a top-level function (or a marked line inside `build()`), each slice saved as a part, and `assemble.py` does nothing but join them; the sha1 of what it writes equals the sha1 of the file it was cut from, or it stops. Nothing is rewritten, renamed or moved, so nothing can differ. After that a lift is a NEW part and a one-line hook, and several agents can work in one chapter at once with patches that do not touch one another. One script does all fifteen in one sitting (1 hour, with the proof).

| first | why | cuts |
|---|---|---|
| e3c5 (10,233), e3c4 (10,753), e3c3 (9,834) | many films, many hands at once; their worlds, films, endings and picture-makers already lie one after another | head and words; each world of `build()`; the films' frames; the endings' frames; per-frame and phases; cues; picture-makers |
| e3c1 (6,122), e2c1 (5,537) | long, and their films stand outside `build()` | words; world; people; play; picture-makers; opening; endings |
| the other ten (1,516 to 4,248) | three slices each are enough: words and world, people and play, films | the same script |

The cut and an edit never go in together: the cut is a build of its own, and the chapter's file after it is, byte for byte, the file before it.
