# H-BREATH · THEY BREATHE (R198, 24 Dec 2026: "Your job is to bring everything up to until dawn's standard and you r not there yet")

Between their lines Cheryl and Zavier made no sound. Now thirty-six places in the finale's films have one: a caught breath, a shaky one let out, a small frightened sound, a sniff, a long breath let go. Twenty-three sounds, 27 seconds in all, in their own two voices. None in the opening's calm talk, at the desk or in play; none over a line or a thought (91 soundings over every variant of the films checked: 0 over a voice).

## How it is made
- ONE TABLE: masters/v33.0/script/breaths.json (film, who, the mark or line it hangs on, seconds after, the sound, its volume, what the lips do, why). masters/v33.0/assemble.py writes from it (a) each cue as a literal `sfx` in its film's own source, so the engine has it ready, and (b) AIR55 in c_zface.js, read by the lips (airKeeps, through `keeps`, a new entry of src/faces/cast.mjs: a chapter that gives none is as it was) and by the looped breaths' rests (c_yfilm.js airRest). To move one, make it louder or take it out: that file, then assemble.
- THE SOUNDS: masters/v33.0/sound/breath/make.py cuts them from the takes in raw/ (eleven_v3, their two voices, prompts.json). What it taught: eleven_v3 more often VOICES "Hhh" than breathes it (a hum in a woman's register reads as something else: refused by measure, R37); its clean air is the acted tag before a word ("[shaky inhale] Okay."), the word cut off.
- REFUSED: every take voiced over a third of its length, but one small catch of her voice (u55chstut, at the mirror's second blow and as the shape presses out in C). A first corridor breathing, partly voiced and three seconds long, made short and all air.
- LEVELS: a breath's loudest tenth of a second is -20 to -28 dBFS, about 16 dB under her lines' own (-10); louder only against the mirror's rattle and the shape in C. The music lies under 1 kHz and a breath above it, so a phone plays it clear: about 12 dB clear there in most places.
- THE LOOPED BREATHS (her fear, his held breath) go down for each of these, so nobody breathes twice at once.
- THE LIPS part a little as the air goes (a jaw 0.07 to 0.15 of its way, his smaller), eased; a breath by the nose moves the nostrils only. The quickest is 1.5 of its whole way a second (the check's own limit for a face is 1.7).

## Where
| film | who | when | sound (length) | volume: loudest, dBFS | why |
|---|---|---|---|---|---|
| the knock | Cheryl | 0.35 s after `hold` | `u55chshaky` (0.98 s) | 0.42: -26 | she has asked who was knocking, and waits for him to say |
| after the blow | Cheryl | 0.04 s before `turn` | `u55chcatch` (0.28 s) | 0.5: -24 | the wall is struck behind her: a quarter of a second after the blow |
| after the blow | Zavier | 0.45 s after `follow` | `u55zstep` (0.92 s) | 0.34: -27 | he goes in after her |
| after the blow | Cheryl | 0.50 s after zv55k4 ends | `u55chweak` (1.66 s) | 0.36: -26 | in her own room, facing that wall |
| the mirror | Cheryl | 0.24 s after `b1` | `u55chstart` (0.87 s) | 0.8: -20 | the first blow: caught, held, let go |
| the mirror | Cheryl | 0.24 s after `b2` | `u55chstut` (0.80 s) | 0.85: -21 | the second: her voice catches in it |
| the mirror | Cheryl | 0.24 s after `b3` | `u55chcatchb` (0.26 s) | 0.85: -20 | the third, before she sees the mirror |
| after her fall | Cheryl | 0.22 s after ch55m6 ends | `u55chhh` (0.66 s) | 0.38: -26 | her legs went weak: let out in two |
| after her fall | Cheryl | 0.22 s after zv55m4 ends | `u55chhh` (0.66 s) | 0.38: -26 | (not caught) getting up, her wrist hurt: let out in two |
| after her fall | Zavier | 0.95 s before `zv55m2` | `u55zfeel` (0.74 s) | 0.36: -27 | the familiar feeling comes |
| each glimpse | Zavier | 0.06 s after `back` | `u55zwake` (1.33 s) | 0.6: -25 | his own sight again |
| ending A | Zavier | 2.60 s before `zv55a2` | `u55zsettle` (2.07 s) | 0.36: -26 | she has gone out; he steadies himself, alone with it |
| ending A | Zavier | 0.28 s before `link` | `u55ztake` (0.59 s) | 0.5: -24 | the breath the connection takes |
| ending A | Zavier | 0.55 s after `catch` | `u55zlet` (0.82 s) | 0.42: -25 | the breath he held for the mirror, let go |
| ending A | Cheryl | 3.75 s after `out` | `u55chrelief` (0.95 s) | 0.36: -27 | the door opens and he is himself |
| ending A | Zavier | 3.00 s after `after` | `u55ztired` (1.23 s) | 0.34: -27 | another room, and nothing in it |
| ending A | Zavier | 0.55 s after zv55a6 ends | `u55zend` (0.92 s) | 0.32: -27 | the night's last breath |
| ending B | Cheryl | 0.25 s after ch55b1 ends | `u55chhurry` (2.75 s) | 0.38: -26 | hurrying for the door |
| ending B | Zavier | 0.28 s before `link` | `u55ztake` (0.59 s) | 0.5: -24 | it takes him at the door |
| ending B | Zavier | 0.30 s after `walkin` | `u55zrecover` (2.82 s) | 0.38: -26 | himself again, walking back in |
| ending B | Zavier | 0.55 s after `catch` | `u55zlet` (0.82 s) | 0.42: -25 | the breath he held for the mirror, let go |
| ending B | Cheryl | 0.35 s after `out` | `u55chran` (1.64 s) | 0.42: -25 | out in the corridor, frightened of the room and for him |
| ending B | Zavier | 3.00 s after `after` | `u55ztired` (1.23 s) | 0.36: -27 | his new room, her voice through the wall |
| ending C | Zavier | 0.28 s before `link` | `u55ztake` (0.59 s) | 0.5: -24 | the breath the connection takes |
| ending C | Cheryl | 1.15 s after `dm` | `u55chstut` (0.80 s) | 0.9: -20 | she sees it press out of the glass |
| ending C | Cheryl | 0.25 s after ch55c2 ends | `u55chpanic` (1.96 s) | 0.6: -23 | shaking him, and he does not wake |
| ending C | Cheryl | 0.45 s after `change` | `u55chin` (0.84 s) | 0.38: -26 | a breath drawn to say what she saw |
| ending C | Cheryl | 0.10 s after zv55c2 ends | `u55chsniff` (0.88 s) | 0.42: -25 | a sniff, and the breath after tears |
| ending C | Zavier | 0.40 s after zv55c3 ends | `u55zend` (0.92 s) | 0.3: -28 | the night's last breath |
| ending D | Zavier | 3.60 s before `link` | `u55zsettle` (2.07 s) | 0.36: -26 | he has sent her away; he steadies himself, alone with it |
| ending D | Zavier | 0.28 s before `link` | `u55ztake` (0.59 s) | 0.5: -24 | the breath the connection takes |
| ending D | Zavier | 0.55 s after `catch` | `u55zlet` (0.82 s) | 0.42: -25 | the breath he held for the mirror, let go |
| ending D | Cheryl | 0.45 s after `out` | `u55chhurry` (2.75 s) | 0.42: -26 | she comes down the corridor from what stood behind her |
| ending D | Cheryl | 1.55 s before `ch55d3` | `u55chshaky` (0.98 s) | 0.36: -27 | before she can tell him |
| ending D | Zavier | 0.20 s after ch55d10 ends | `u55zguilt` (1.01 s) | 0.36: -26 | next time, just tell me: taken |
| ending D | Zavier | 0.35 s after ch55d6 ends | `u55zend` (0.92 s) | 0.32: -27 | the night's last breath |

## The silences left alone (every stretch of 1.2 s or more was listed: ag/h-breath/gaps.py)
- The opening, all six (the ride before his first line, the porch, the walk in, the lift, the corridor, his door shut): a calm evening and small talk. A breath there would mean something it must not.
- The mirror film's last second and a half and the first two seconds after a missed catch: her cry, the crash and the exchange's first music stand there.
- The endings' arrivals in the lobby (1.9 to 2.0 s each), the small talk of the next morning, and the last fades: music and the place's own sounds hold them; one quiet breath of his closes A, C and D before the picture goes (B ends on her line).
- The exchange and the held breaths in play: his looped breath and the chant are there already.
