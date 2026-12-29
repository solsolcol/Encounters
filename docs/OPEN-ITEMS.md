# What is still open — 31 Oct 2026 (after v24.23)

Chad, 31 Oct: *"What else is not done yet"* and *"Look at all my messages to you too"*.

Checked against: his 32 messages in this session's log (28–31 Oct; every ask in them is done, v24.1–v24.23), the
records of everything before (CLAUDE.md, the plan docs, docs/E3-MODELS.md, docs/E4-MODELS.md,
docs/AUDIT-2026-09.md, docs/V14.16-THE-AUDIT.md §4, docs/V24.0-EPISODE4-PLAN.md §5, docs/V24.0-E4C1-PLAN.md §2.3) and
the code as it stands at v24.23. Cross an item off here the day it is done, with the version.

## A. Can be done now, on his word

1. ~~**The Google Sheet is stale.**~~ **DONE 14 Nov 2026**: v145 published whole by a file reference and read back
   cell by cell (9,864 cells, none different): https://docs.google.com/spreadsheets/d/1yDHBCpg_ediTpfK1bCFsSxZTev-dNKlet4_S0mE_Fvw/edit
   (docs/EDITING-TEXT.md). Was: The link he has is v44; the game's text is v133 (`masters/v24.17/`). The Drive
   connector's base64 route is far past its wall (the v133 workbook is 118 KB; the wall is ~20 K characters of
   base64), so the v7.9 "split export" no longer fits either. The Google Sheets connector (update_values and friends)
   can write the cells directly: publish v133 that way, then diff every cell (`tools/verifytabs.py`).
2. **The three Sak Yant icons** (`yantgaoyord`, `yanthahtaew`, `yantsroi` in `ITEM_DEFS`) are the last line-drawn
   icons a player can get (the rifle is given by no chapter). Paint them in his torch-icon style (v24.20's recipe).
   (14 Nov: started without his ask and stopped at his word, "I only asked for the latest chapter": two of the three
   painted and the wiring made, all of it parked in masters/v26.12/parked, not in the game.)
3. **The last code-built vehicles:** episode 3 chapter 3's city buses (`makeCityBus` — the one he rides in the film,
   the lorong's passes, ending C's night bus) and the Hat Yai coach (`makeTourCoach`). Make real ones his way
   (a reference on white, checked, Meshy). (Episode 2 chapter 1's ferry is a code-built set too.)
4. **Music and voices picked by measurement, never by his ear:** episode 4 chapter 1's seven music cues
   (`masters/v24.0/previews/`) and its seven new voices; episode 3 chapter 4's opening score (take 3 of 4,
   `masters/v22.0/previews/film-music-1..4.mp3`) and closing music (c, against a); episode 3 chapter 5's music
   (`masters/v23.0/previews/`, and v24.3's twelve cues); episode 4 chapter 2's eleven pieces of music (v25.0, three
   takes each, loudness-matched: `masters/v25.0/music/previews/`) and Lersi Chin's voice (three Thai-accented voices
   reading his key lines, Mart-Podcast built: `masters/v25.0/audition/*-preview.mp3`); and the whisper of the piece on
   the shelf (v25.4: the black master's own whisper built; four previews, `masters/v25.4/previews/whisper-a..d.mp3`);
   and episode 4 chapter 3's three new voices (Grandmaster Pho, Ton, the woman at his bench: reels sent 12 Nov,
   `masters/v26.0/audition/`) and thirteen music cues (one reel a cue, `masters/v26.0/sound/previews/`, sent 12 Nov).
   Send the reels again.
4b. **Offered at v25.4, on his word** (docs/V25.4-E4C2-SHELF-PIECES.md): (i) the shelf moved to where his counter can
   see it (the tall wall cabinet hides it from behind the counter; it is seen from the middle of the shop on and from
   where he kneels); (ii) the same bigger sizes on chapter 1's tray, where the three still stand 7.5, 6.6 and 8.5 cm;
   (iii) the glow, the smoke and the whisper kept on the piece after it leaves the shelf (in his hand, on the cloth):
   built as he worded it, "as it sits on the shelf".
4c. **Put to him at v25.5** (docs/V25.5-E4-NOTES.md): (i) the woman at his counter (his woman in green, `e4stall`)
   is also chapter 1's woman at the roadside stall, far off in ending C: if he would rather she were not both, the
   stall takes another woman or stands empty; in ending D's close-up of the piece on the glass her cream apron stands
   behind it (pale on pale: a dark pad under the piece, or the lens turned a little, on his word); and the mantra's
   take is the measured pick of four chanted ones until his ear (masters/v25.5/previews/chant-1..4.mp3); (ii) the
   white aura's
   strength round Lersi Chin, about half of its first: his eye, a number each in `AURA_K.white`; (iii) the man at his
   counter in ending A is still only heard: he can be seen too, with a model or a stand-in; (iv) "Amulet Forums", his
   own name for the forum, may also be a real forum's name (no real brand on props, v9.3): his call; (v) the yard's
   new cars cost a phone about 208,000 more triangles where all three show (+46 %): if the yard is slow on his phone,
   lighter cars or a distance level; (vi) a car modelled by hand (his, or bought) would still beat any generator.
4d. **Put to him by the audit of 11 Nov** (docs/V25.5-AUDIT.md §6): (i) while the choice is open Lersi Chin sits
   upright with his eyes lowered and never lifts his head on a timer, which is how I read "his head does not face to
   look up every few seconds": if he meant the head should be UP, facing the player, it is one line; (ii) the light
   switch at night keeps its own small mark beside the flowers' mark: one word takes it off; (iii) the calculator's
   little screen looks crumpled when the opening's last shot comes close to the note (a generated model's paint, at
   the foot of the frame for two seconds): repainted flat on his word; (iv) in every close shot of Lersi Chin the look
   is locked on his living face, so the shop behind him slides as he talks (up to an eighth of a phone's width, there
   and back; measured as the films play, tools/probes/filmlive.mjs): since v25.0, not one of his notes, left as it
   was; on his word the look follows his head a third as far (one place, then every such shot photographed again),
   or rests where he sits (every close shot re-staged); (v) his woman in green, asked for as one "never been shown to
   the player before", stands once at the roadside stall in chapter 1's ending C: his to keep or to change. (The man
   only heard in ending A is 4c iii: the natural cast is the man who walks past his shop.)
5. ~~**Episode 4 chapter 2's build plan**~~ — WRITTEN at v24.40, docs/V25.0-E4C2-PLAN.md, and REVISED 9 Nov 2026 to his
   direction (Lersi Chin comes to his shop in Singapore, brought by Pong; all play in the shop; the decision rebuilt).
   **BUILT AND SHIPPED at v25.0** on his yes the same day (answer C his own: "ask Lersi Chin to send it back to whoever
   did it"); the §2.3 defaults were taken where he did not answer, each changeable (the plan's §2.2).
6. **Episode 3's statues and trays after a lost graphics context** (found at v24.30, outside its ask, left as it was).
   Every chapter of episode 3 gives its Buddha images, trays and a few pieces an envMap of their own — the scene's
   environment texture at the time they were built (`buddhaMat`, `trayMat`, e3c1–e3c5). When a phone drops the page's
   WebGL context and it comes back, main.js draws the room's environment again into a NEW texture (`roomEnvAgain`) and
   disposes the old, so those materials keep reflecting the dead one and their metal goes dark until the chapter is
   rebuilt. Rare (iOS under memory pressure), and nothing breaks. The fix is v24.30's: each such value as a lift on the
   scene's own environment (its absolute value over the scene's 0.05), the same frame to the pixel, proven per chapter.
   (14 Nov: started without his ask and stopped at his word; the unbuilt change is parked in masters/v26.12/parked.)
7. **Episode 4 chapter 1's room: what the v24.39 reviewer found that was there before the jar** (v24.40 fixed only what
   the jar's change or the jar's shots owned: its contact shadow and the four see-through vessels). Each was in the room
   since v24.0–v24.31 and is outside his ask, so it is listed with the reason and left: the old woman in the doorway
   drawn as a coarse stipple (her fade's dither; it reads as static at desktop size); the two lagging wall shadows'
   stair-stepped edges and a pinhole at the neck (their low-resolution silhouette — they are scene B's subject); the
   smoke the player is told to tap is faint in play and its plume starts above the stick; the incense tip lands on his
   toes in the wide shots; a faint box beside the thermos; the altar's ribbons over the clock; the HUD covering the
   altar and the clock on a phone; the fan's cable and a wall pipe ending mid-wall; the shelf's posts ending in mid-air;
   the yellow block reading as a sponge; the tablet's text unreadable on a phone; the plate's faceted rim; the seat as a
   plain red block; the hands' smooth mitts. Fix any on his word (the photographs: the session's review2439).

## B. Episode 1 (the reference game) — only with his OK

CLOSED 14 Nov 2026: items 6 to 8 below were put to him together (docs/V26.12-WHAT-IS-LEFT.md), his answer "Skip": episode
1 is left as it is and these are not asked again. Kept below as the record of what is there.

6. Three bugs from docs/AUDIT-2026-09.md Part Two, still in the code:
   - #1 chapter 3: the scripted head tilts of the medium in the intro, `scWatch` and `scJoin` write the hidden
     primitive head (`stage.medium.userData.head.rotation`), never the model's head bone (`medHead` only takes the
     ambient sway, under the `cine` return) — so "head tilted the way no one tilts a head" never shows.
   - #2 chapter 4: `scProvoke` ducks the fan's sound and never sets `stage.fanSpeed`, so the blades spin through
     "everything stops at once" (chapter 5's identical beat does it right).
   - #4 chapter 4: `polterUpdate` returns before a light dip in progress, so a decision opened mid-dip leaves the
     ceiling light dim, and the scene's `snap()` keeps it dim.
   - (#3, the volume slider skipping a scene, was fixed at v6.6.)
7. "Step back" in chapters 2–5 still says "Tap the glowing pile of notes to look again" (`world.actLineTouch` /
   `actLineKey`; none of the four declares its own words).
8. Chapter 1's four choices are still the placeholders (pick it up / kick it / look around / recite a chant); the
   trial's real THE OFFERINGS set (pick up / examine / leave / ask an adult) is in docs/source/trial-game-chapters.md.
   Two of its scenes would be new (examine, ask an adult).

## C. Waiting on Chad

9. **Models.** Nothing NEEDED for episode 4 (docs/E4-MODELS.md): the taxi uncle's ask CLOSED at his word (15 Nov 2026,
   "Stop asking for the taxi uncle."): its stand-in stays, never asked again. (The woman at his counter in episode 4 chapter 2 is his own
   woman in green since 11 Nov 2026, `e4stall`, his pick: no longer needed.) Episode 3 still on stand-ins (docs/E3-MODELS.md): chapter
   3's shop staff man and the customers (the kneeling girl and man, the auntie, the youth, the shrine's wife and
   father, the passer-by); chapter 4's Chinatown towkay. To come for episode 4: Grandmaster Pho's voice (his model arrived
   3 Nov 2026 and is prepared, `pho`, v24.49: made upright at his word (v24.44), the drape on his left arm given a
   hanging-cloth rig at his word (v24.45, done), the notch at his right armpit eased (v24.46, done), his LOOK picked: D,
   his skin and necklaces unlit and the robe lit (4 Nov, "Option 2 and look D"; a material patch when chapter 3 casts
   him), REAL LEGS under a robe made cloth at his word (v24.47, his "Option 2", "Cloth simulation" and "Calmer
   running"), and every fault of that robe fixed at his word (v24.48, "Fix all of it"; masters/v24.48/PLAN.md,
   masters/v24.48/shots/pho-*.jpg: the floor sit's crossed legs covered, the sack, the tears and shards, the crumples
   inside a lifted hem and the chair sits' band gone; better than his saved file in 15 takes, about even in 2, worse in
   2 — the first Charged cast and talking with hands open, for small white bits at the hem), and those white bits fixed
   at his word (v24.49, "Yes, fix all of it"; masters/v24.49/PLAN.md: the first build better than his saved file in 366
   pictures, worse in 54; the shipped file against it better in 96, worse in 77). The robe under his right
   armpit, tied to that arm, re-tied to his chest and cut free of it at his word (v24.50, "Its the other arm", "Do it,
   go"; masters/v24.50/PLAN.md), and the jagged robe edge there and the floating pieces fixed at his word (v24.51, "Fix
   the jagged part, and there are some floating pieces that needs fixing"; masters/v24.51/PLAN.md; left and said: a
   small skin patch on the robe in the chair sit seen from his right), and that armpit cleaned in look D, the look he
   is drawn in, with pictures of him in the real game (v24.52, "It is still not clean enough", "I want to see how he
   will actually look in the game"; his look is D, said again: "unlit, except for the robe"; masters/v24.52/PLAN.md;
   left and said: a faint pale line at the robe's edge under his arm, seen close), and those last faults fixed (v24.53,
   "Fix those remaining issues cleanly and efficiently"; masters/v24.53/PLAN.md: the skin patch on the robe gone, the
   pale dots mostly gone; left and said: a hairline where the patch was), and his right arm freed from his side in
   Blender (v24.54, "Ok, install blender on your end"; masters/v24.54/PLAN.md: the hairline, cast 6's seams and the
   robe's teeth under the arm gone; left and said: raised, the armpit's skin is one plain colour, a soft blend his
   choice), and his face and hands given his scan's full detail in a sheet of their own baked in Blender (v24.55, "you
   are not using it to its fullest potential and capacity"; masters/v24.55/PLAN.md: his face sharper close, his hair his
   own paint unlit; its cost, +21 MB of texture memory, put to him with a lighter 1448 sheet at +10 MB; left and said: his
   robe's ragged edge across his back and the skin-coloured patches on it are his scan's paint, his choice), and his right
   armpit cleaned up (v24.56, "why cant u just clean up that entire armpit area, remove all those popping out parts";
   masters/v24.56/PLAN.md: the skin flap and every fold, fin and strip gone, the worst stretch 95 → 28 times; left and
   said: in a few arm-down moments a small bit of his robe's own ragged edge shows at the front of the armpit, his
   choice). His choice
   waits on one thing: sitting
   cross-legged, his hands rest under the robe — raise them about 10 cm onto it, his saved file's robe for that take, or
   leave it; and, if he prefers cleaner talking over clean chair sits, the first build instead. Left and said: a sliver
   of thigh at the wrap's front edge in three takes (his knee behind the cloth, seen through a slit)), Lersi Chin's voice (cast at v25.0, `lersichin`: Mart-Podcast, the
   measured pick of three, A.4), chapter 4's lady; the Ah Pek later
   in the casebook.
10. **Episode 4's next chapters** (docs/V24.0-EPISODE4-PLAN.md §5): how Pho and Lersi Chin speak (Thai captioned in
    English recommended, or simple English); the five proposed chapter titles; chapter 4's lady (model, language,
    place); Pali only if he names one.
11. **Episode 4 chapter 1's defaults** (docs/V24.0-E4C1-PLAN.md §2.3): the trimmed lesson line (Q7) or the case
    file's three sentences; the master's Thai lines unchecked by Master Zavier (Q4); the bag's figure stays the adult
    `zav` unless he has a shop-owner figure (Q8).
12. **Older questions put to him and never answered:**
    - a. Episode 3 chapter 2 (v18.5): the core lesson leaves out the case file's own "went and sought to understand it
      properly"; ending A's card ("I forced it down. It did not go away.") against its scene ("I could feel it
      waiting").
    - b. Episode 3 chapter 5's memory at the decision (renderer ~1.9 GB, v24.3): keep, or free the finished scenes'
      sounds.
    - c. Episode 3's film M (e3c5) and chapter 4's merit film still show the HDB estate behind the temple (v24.8 changed
      only ending D's garden).
    - d. The engine's menu dings inside rituals (v24.3 L3-14, every chapter).
    - e. Voiced, captioned chants for the wordless ones (episode 1 chapter 1 ending D; e3c1's morning chant; e3c2's
      evening chant) (v21.31).
    - f. Phone layout and feel (v11.7, v19.2, v21.23): the bag and menu buttons over the outcome cards; the "Sealed"
      stamp under the bag button; "Case file complete" after chapter 2 of 5; the card creeping up as its teaching
      types; the reduce-motion rule flickering; a way back into a finished gallery.
    - g. His episode 1 Phiboon item text ("born during the reign of King Rama 4", "Second Batch") against the sources
      (v21.10).
    - h. The LP Tim and the Phiboon share the neck slot, so they never stack (v14.13).
    - i. The game starts muted on desktop (AUDIT-2026-09 Part Four).
    - j. docs/V14.16-THE-AUDIT.md §4: pausing sound when an Android phone is put away; a lower frame rate behind the
      equipment screen; sharing chapter 3's two Phiboon parses; rebuilding an episode-2 chapter on a selector replay;
      an engine-owned clock for new chapters.
    - k. On a phone, a hotspot's mark rides its thing, so when the thing stands at the top of the view its mark sits
      under the HUD's stats until he turns to it (every chapter with marks; seen in episode 4 chapter 2's search, v25.1,
      docs/V25.1-E4C2-DEBUG.md "Seen and left alone"). The engine's, so listed and not changed.
    - k. Kept and put to him at v21.16: the range's Figure 11 boards and e3c2's painted shadow on the mats.
    - ~~l. (v24.28) Per-material reflection strengths do nothing: three r185 gives every material lit by the scene's
      environment the scene's own strength (0.05; 0.025 for the hands), so the torch's 30 (e2), the shop's bronze 10
      and the pickup's 14 (e4c1) are ignored — measured in the program's uniforms, and 100x changes no pixel. The game
      looks as it has; making them work changes how metal looks in every chapter, so it is his call.~~
      **DONE v24.29** (Chad: "Can you update the 3d library so that it does not ignore the metal shine"): three
      patched at build (tools/patchthree.mjs), every lift photographed and set from the pictures.
    - m. (v24.28) Pong's pickup as delivered costs a phone ~390–400k triangles wherever it is in view (the cut cost
      108k) and 160–220k standing beside it looking away (its joined parts span the whole truck, so sphere culling
      keeps them). If the yard is slow on his phone: roll back to v24.27 on Netlify, or a distance level that keeps
      the clear-coated paint whole and cuts the rest (~170k, +~2 MB, photographed before it ships).
    - n. (v25.2) On a phone the decision panel covers the lower half of the screen in every chapter, so what a decision
      is about can stand under it: in episode 4 chapter 2, "Lersi Chin is packing his things" and, on a phone, only the
      top of his headdress shows above the panel (Step back shows him, bent to his bowl). Lifting the view while the
      panel is open on a phone would change every chapter's decision, so it is listed and not changed.
      **DONE FOR EPISODE 4 CHAPTER 2 at v25.5** (Chad: "when player is choosing options, lersi chin is in a very strange
      super hunchback position, dont make him so hunchback, and his head does not face to look up every few seconds, the
      look is a bit strange and unnatural"): he waits upright, and while the
      window is open the chapter eases the look so his face stands in the clear band above it on the screen in hand
      (six screen sizes photographed). The chapter's own; the engine and every other chapter's decision are as they were.

11. **The beds' loop seams (found at v24.34, every chapter).** The engine loops a bed over [0.06, duration − 0.06] because
    mp3 decoding once padded both ends with silence; measured in today's Chromium, neither the game's mp3s nor its Opus
    files are padded, so every bed skips 120 ms of its own sound at each seam (a noise bed hides it; music would stutter —
    e4c1's two music beds are padded to fit, LEARNINGS v24.34). Changing the engine's insets would move every bed in every
    chapter, episode 1's included, so it waits on his word. Also his: the new music's decoded cost in episode 4
    chapter 1 — 52 MB from the start of play, 51 MB more from the decision (docs/HISTORY.md, v24.34).
13. **Episode 4 chapter 3 (v26.0), put to him 11 to 12 Nov 2026 and not yet answered** (each is one word from him to
    change; the chapter stands on the default in docs/V26.0-E4C3-BUILD.md §3):
    - a. Grandmaster Pho's 39 lines (docs/V26.0-PHO-LINES.md), and two BY NAME: `ph3n3` "What you feel was not put into
      you. It was there already, asleep." and `ph3n4` "The ink, the chanting, the pieces you held... they did not give
      it to you. They woke it." give a part of the answer to "why" that the casebook withholds
      (docs/research/V26.0-WAIKRU-VERDICTS.md).
    - b. The three new voices and the thirteen music cues, by his ear (A4).
    - c. ANSWERED 14 Nov, "Keep these ranks": unchanged. The ranks of his four answers (accept best, ask why good, challenge bad, make it stop worst).
    - d. Which man in the photographs Grandmaster Pho is; a picture of the real dancers' dress; what the real music is.
    - e. The small dark seated image before the wheel's hub in his photograph 10: which image is it? It is not made
      (a sacred image is made only from photographs of the real one).
    - f. ANSWERED 14 Nov, "[No preference]": kept orange, his model as he made it. The monks' robes: his model's are orange, photograph 2's are maroon. His paint is not altered unless he says.
    - g. His Facebook album of the Wai Kru: it opens only behind a login, which is not worked round. Asked as files
      (in the chat, or a Google Drive folder).
    - h. An engine finding left as it is (it touches every chapter): only a film from play gives his hands back; an
      opening film or an ending that hides them must show them itself. Chapter 3 does. Widen the engine's net?
    - i. ANSWERED 14 Nov, "Petal on his hand": BUILT at v26.12, the close ends on his open right hand with one of his
      teacher's petals on it, reached by a cut on the last line's comma, then black; no gold flood (c_zfx.js myOpenHand).
      Two things of the plan's direction (its 3.7) that the close as built (its 4.6) does not carry: the last image
      "one petal left on his open hand. Black.", and "the flood" as a fade in gold over the whole screen. One word adds
      either.
    - j. ANSWERED 14 Nov, "Keep as is": unchanged. Grandmaster Pho's gold was set at one strength from the close's photographs, never photographed at three:
      stronger or fainter is one word.
    - k. The chapter is the game's biggest download: 117 MB of models and pictures and 17 MB of sound (it was 121
      before each body was given only the takes it plays; episode 3 chapter 4: 105 and 13; episode 4 chapter 1: 89
      and 18). Nothing is compressed to make it smaller; it loads
      behind the title card as every chapter does. Said so he knows the price of eighteen people at three levels.
    - l. The dancers' walk is a written take (made for them): a planted toe creeps a centimetre or two each quarter
      second, in the take itself. A walk with none would have to be motion-captured.
    - m. ANSWERED 14 Nov, "Add a second": BUILT at v26.12, the children follow him to the offering tables along his own
      trail and throw a second handful over him as he raises his bai sri (c_crowd.js kidsFollow, d_play.js kidsTables).
      The petals in play are thrown beside him at Ton's table (a girl's handful, as the bai sri comes into his
      hands); the plan had them "as he reaches the tables". One word sends the children up for a second handful there.
    - n. ANSWERED 14 Nov, "Leave as is": unchanged. The plan's "a bed for each tent": the ground's sound is mixed by where he stands (the music nearer the horns,
      the crowd fuller among the people, each noise at its place); no tent has a sound of its own. One word makes some
      (the monks' tent, the masters' tent).
    - o. Left of his four asks of 12 Nov (build 77, the tracker's §15.5 and §15.6, said in the report): at the very
      corner of Grandmaster Pho's right armpit a notch about a centimetre across and a tooth of the robe's top edge,
      seen close from his front as he talks; in the petals' throw, his arm overhead, a thin white sliver of robe along
      it (his file's own). And Chad's monk's arms rest near straight (his arms are long for his chair: the reach to his
      thighs is 0.87 to 0.93 of the arm wherever the hand is laid), his open hands flat on the cloth. Each is being
      worked or is one word: none is hidden.
    - p. ANSWERED 14 Nov, "Leave both": unchanged. Found and left, the same kind as his bobbing (§15.2, not asked): the four other masters' rest rocks slowly (18 cm
      end to end every 5.7 s), and Ton kneeling before the homage sways 8.7 cm. One word calms either.
    - q. v26.1 (his nine notes of 12 Nov, evening; the tracker's §16): his feet on the grass are reel C (a real walk on a
      lawn cut into eight steps) until his ear picks among the five reels sent (masters/v26.1/sound/previews); the
      clouds, the sun's glare and rays are set by measure, one word to change any. PUT TO HIM, ANSWERED 14 Nov, "Leave it"
      (unchanged): the red plank building
      behind the chief bench stands on stilts in his photograph 5, open beneath; the game's wall goes to the ground
      (raising it changes the background of every film at the bench).
    - r. v26.2 (the full debug, docs/V26.1-E4C3-DEBUG.md): PUT TO HIM: Grandmaster Pho's left wrist, a band of his
      robe's web wrapped round it as a white ribbon with a hole, seated (his model's weights: V-1a); and a few triangles
      of one woman's generated hair wound backwards (`e4deva`, third in the line at the tables, the largest about 1.3
      cm at mid-back, drawn dark; tools/probes/openings.mjs finds them): turning them round, and reading every generated
      body for the same, is one word. ANSWERED 14 Nov, "Fix and check all (Recommended)": TRIED AND PUT BACK at v26.12.
      Turning the 5,944 triangles of the 63 body files, checked first only by numbers, was photographed after his word ("I
      think your fix without visually checking the models is a little dangerous") and found to darken Ton's far body (a
      dark wedge on his collar): all 63 files are as they were (masters/v26.12/make.sh §1). The hair's slivers stay: unseen
      where a player meets her. A cure would be in the normals at those places: not attempted.
    - s. v26.3 (docs/V26.3-E4C3-NOTES.md): ASKED: THE PLAYER'S OWN HAND, every chapter's (the base game's, so his word
      first): tools/probes/jointscan.mjs reads its middle, ring and little fingers bent 28 to 37 degrees sideways at
      their middle joints, and the left wrist 49 degrees toward the thumb, in its walking rest; photographed in play,
      the middle finger hangs down and aside under the pointing first finger. Holding its fingers true, as every
      person's are held in episode 4 chapter 3 since v26.3 (c_cast.js handsTrue), is the fix offered.
    - t. v26.3: SAID, left as they are: the taper woman's wrist bends 29 degrees toward the thumb at the far wick (her
      arm all but straight there, reaching; past the 25 the scan flags, short of a wrist's limit); Ton's orange mark (the
      objective's) stands on his eye as he is walked up to (it is set at his head, d_play.js TON_HEAD); the master in
      white's open hand at moments of his seated take (32 to 36 degrees between two fingers, a gesture of the take);
      Grandmaster Pho's and the young man's forearms turned 75 to 91 degrees at the elbow where their takes turn the
      palm up (a rig with no twist bones shares such a turn between the elbow and the wrist, never along the forearm).
    - u. v26.4 (docs/V26.3-E4C3-NOTES.md, items I and J): ANSWERED, DONE at v26.5: the other people drawn close up from a
      lighter body. Told that a full body costs about 50 MB of a phone's graphics memory, his answer: "Only the important
      people like ton, candle lighter female, seated masters, pho, and those that already are built this way can
      retain." The four seated masters and the woman lighting the candles have their full models within 2.2 m (Ton and
      the bench woman had theirs; Grandmaster Pho is his own model, drawn whole); the monks made here, the dancers, the
      devotees of the crowd and the children keep their lighter bodies (the full models of five devotees and the two
      monks, made before his answer, are kept outside the repository, not shipped).
    - v. v26.6 (Chad: "Look at the fingers of the red master, its butchered"): DONE for the red master and the master
      in white (palms at their knees, measured and photographed: docs/V26.3-E4C3-NOTES.md, L), and the hermit in the pale
      yellow shawl (palms up on his knees: K). ~~TO DO: his palm-up rest set beside a reference picture~~ DONE at v26.7:
      his fingers, thumbs and wrists closed against the picture (K, v26.7). SAID: the red master's thumb tips are flat
      pale wedges (his model's own); the hermit in the yellow shawl's hands rest on his knees where the picture's rest
      mid-thigh, and he leans a little forward (his take's own). FOUND at v26.7 by jointscan's new resting-hand check, not
      fixed: the master in white's right wrist 25 to 26 degrees toward the little finger at two moments in twelve; the
      brown hermit's left 20 to 27 at most moments (the same solve, `wristSolve`, can be tried on both).
    - w. v26.5: ASKED: making the chapter faster with nothing on screen changed: measured, and four ways in the order of
      what they save (docs/V26.6-E4C3-OPTIMIZE-PLAN.md). BUILT at v26.11, each behind its own switch and each proved exact:
      (1) flat see-through cards in one pass and no per-frame lists (17 draws and 34 shader look-ups a frame fewer); (2) a
      bone's angles worked out only when read (the bodies' animation 5.62 -> 3.77 ms a run on this box); (3) the load's own
      measuring without the overhead (to play 99.8 -> 67.9 s here, the chapter's main-thread time 33.7 -> 11.5 s); (4) the
      page's decoded copy of each picture freed once it is on the chip, his answer "Yes, free the copies (Recommended)"
      (1,316 -> 130.5 MB), with every way a freed picture could be asked for again closed in the engine first (one was in
      every play-through: the festival's film-only body shared the sheets of a man in the waiting line and gave them back
      as the film ended, which would have drawn him black when the player walked up to him; and at its root a stutter
      since v26.8, his body put back on the chip on screen: fixed, `keepShared`). Live at v26.11, deploy `6af7ed1b6d57421ceffbce18`.
      LEFT, with the reason: three's animation sampler rewritten to the same bits (a large surface for
      a third of a few milliseconds); drawing on its own thread (OffscreenCanvas), the plan's item 5: put to him 14 Nov with
      its cost, his answer "Skip it (Recommended)": CLOSED, not asked again.
      FOUND on the way and left, no player can reach it: the head damping (v26.3) is the one pose laid after the take that
      armsBack does not take off (v11.5's rule), so a film held on a step (eventWait, which this chapter no longer has) would
      compound it and turn a kneeler's head toward the middle while the film stood still.
    - x. v26.8: his notes of 13 Nov evening (thirteen, docs/V26.8-E4C3-NOTES.md): ALL LIVE, at v26.8, v26.9 and v26.10
      (row M, v26.10: his own two arms drawn in the world on his bai sri in the close, the hold his photograph 7's,
      shaking in his light; measured by jointscan and lensread, the engine hand's disposal guard proved by breaking it).
      The petal bowl (row R) made again, then TAKEN OUT at his word ("Remove it", v26.9). The speed-ups (w) are next.
    - y. v26.9: MEASURED AND LEFT, each said to him (jointscan on the v26.9 build): the brown hermit's right hand turned
      51 to 56 degrees on its forearm, and his fingers' gaps (both older than v26.8); two kneelers in the blessing's
      kneeling wai (a wrist 30 degrees toward the thumb, a shoulder 15 over its A pose; a wai lifts the hands to the
      chest); the middle monk's shoulders 11 to 12 over, the red master's left 10 to 11. Fixable on his word.
    - z. v26.13: FOUR NEW SOUNDS BY HIS EAR (his messages of 14 Nov, docs/V26.12-WHAT-IS-LEFT.md §6): the brown hermit's
      murmur, the yellow-shawl hermit's, the man's cry in trance, and ending D's closing sound, each the pick by measure
      until he hears every candidate (masters/v26.12/previews, made by its make.sh; the picks and why in
      masters/v26.12/make.sh §3 and §4).
    - aa. v26.13: FOUND AND LEFT FOR HIM, THE WHOLE GAME (v19.2): the engine's picture loader (main.js loadImageTexture)
      decodes with createImageBitmap(blob) and no options, which in Chrome multiplies each pixel's colour by its alpha,
      and the material multiplies again, so every soft edge of a picture the engine loads is drawn darker than it is
      (measured on chapter 3's clouds: a band 30 under the sky; masters/v26.12/make.sh §5). Fixed for the clouds alone,
      in the chapter. One option in the loader ({ premultiplyAlpha: 'none' }) would lighten the soft edges of every
      chapter's pictures (banners, cut-out leaves, signs): his word, and then every chapter photographed.
    - ab. v26.16 and v26.17: THE FULL DEBUG'S LAST ROUND (his ask of 12 Nov; docs/V26.1-E4C3-DEBUG.md §6): every film's
      camera measured as a move on a phone and a desktop, every shot of every film, ending and play beat photographed on
      both and read at its own size, the endings each from a fresh boot. Six found and FIXED, all live (v26.16: ending D's
      black a frame behind its lens, the compressor at his feet in the opening, the banner out of Ton's head, the
      notebook's frozen camera; v26.17: the telling's half face on a desktop, the bench's white seat). SEEN AND LEFT, each
      with its reason in §6: the generated trees read faceted through a narrow lens (a remake of the trees is his call);
      the night window's treeline card's ragged top; the folded shirt's two seam marks; the bench's small notch at its
      front slat (the generated model's own).
      On v26.17 the round's last checks passed: the four play-throughs by finger with the sound on, Continue at all 23
      saved phases, the same-chapter replay (nothing a player sees differs), the minigame's band on a slowed clock. THE
      ROUND IS COMPLETE.
    - ac. v26.18 (THE MORNING INSIDE THE HALL, his ask of 16 Nov; docs/V26.18-E4C3-HALL.md): LIVE. Waiting on his word:
      (1) THE HALL'S OWN THEME, by his ear (his "I think the hall should have its own music theme as well but i dont know
      what it should be"): four loudness-matched previews sent 16 Nov (masters/v26.18/sound/previews/hall-theme-A..D.mp3:
      A a khim solo, B a drone with a singing bowl and the bamboo flute, C the fiddle with the low wooden xylophone, D a
      hushed ensemble); C is in the game until he says a letter (`THEME=<letter> bash masters/v26.18/sound/make.sh`, then
      build and deploy). (2) One word of Ton's ending-A line, `tn3A1` "New ones roll the mats, bro.": the hall's mats are
      stacked, so "stack" (the plan's §3.1 row 5); not re-said until he says yes. (3) The small white figure before the
      Emerald Buddha in his photographs 5 and 10 is not made (not identified: the research's Q2; a sacred image is never
      guessed). Not asked, only if he offers: what the hall calls the white Buddha (Q1), what the brown bai sri are made
      of (Q6), a photograph of the white Buddha's lap (Q7). Build 14 (deploy `6afb8163c0eb3d86d74ea970`): every one of
      his eleven photographs taken again from its place and laid beside; four differences closed (the posts, the east
      sofas, the dais's candles, the bench), and what was seen and left, each with its reason (the matte floor, the fans'
      guards and tripods, the mattress piles, the cushion bundles, a fan his two photographs place differently, his
      photograph 7's place), is in the tracker's entry of 16 Nov night. (4) In the close, as the woman who serves him
      sets his bai sri on the second altar (his note of 17 Nov fixed: she no longer passes through it), the black tablet
      on its stand, where his photograph 4 has it, stands between his eye and her and hides her head: moved only on his
      word.
    - ad. (24 Dec 2026) MASTER Z'S OWN WORD ON TRANCE IS WRITTEN IN THE GAME AND SHOWN NOWHERE: a short note for the player, that at a
      Wai Kru some people tremble, raise their arms or dance when a master blesses them, ending on "Do not imitate these states, do
      not provoke them, and do not chase them out of curiosity." Nothing in the chapter opens it. Cost: one place that shows it, or
      the note taken off the sheet; no credits, one build.

### C14 · Samsung Internet's forced dark recolours the game's HTML and dims its pictures (17 Nov 2026; the pictures fixed at v26.18 build 21)

His screenshot from Samsung Internet: the HUD's bars and words recoloured by the browser's own dark mode for
websites (measured: docs/LEARNINGS.md, v26.18). The game's `color-scheme: only light` (v15.2) does not stop it. His
own phone: Settings, Labs, "Use website dark theme" (or the browser's light theme). For every Samsung player, three
ways, his pick: (1) declare the game's own dark theme (`color-scheme: dark` and a `prefers-color-scheme: dark` rule;
one line, one build; reports differ on whether Samsung Internet 30 honours it, so it is tested on his phone with the
Labs setting off, and Chrome's own forced dark checked again); (2) draw the HUD's bars on a canvas, which the
recolouring does not reach (the words and panels would still be recoloured); (3) leave it, and tell players.
HIS PICK (1), "Try the one line change but make sure it does not affect or break anything unintended": LIVE at v26.18
build 19 (deploy `6afc4a36ba6888e064b2154e`), `light dark` on the root with the body pinned `only light`, proven to draw
every screen as before (docs/LEARNINGS.md). Then: "As of 2026, what is the best solution to this samsung problem that
dont require the end user to change their settings? It is not like i can control my players settings", and "Cant you
see even the graphics got affected": measured, the world's decoded pictures are toned down about 30 % too. Waiting on his
phone: does build 19 look like Chrome in Samsung Internet, and if not, its ?diag screenshot (five rows). The setting-free
fixes if not: the HUD drawn in canvas; the world's textures decoded by the game itself rather than by the browser (both
put to him with their cost before they are built).
HIS ?diag (17 Nov, Samsung Internet 31, build 19): rows 1, 4 and 5 dimmed ("Rows 1, 4,5 are dimmed"): the page's colours
recoloured (the declaration does nothing in Samsung's default mode), every decoded picture exactly 0.70, a canvas and
WebGL's own drawing exact (docs/LEARNINGS.md). **The world's pictures: FIXED in the game, LIVE at v26.18 build 21**
(deploy `6afc53223a7521a76d81e038`; build 22 `6afc5a02afd87bfe8bd9386b` adds ?diag's numbers and its video rows): a check
at the first decode, and on a browser that dims, the pictures decoded by a worker (or, failing that, read back and turned
back); every other browser keeps its own decode, untouched (main.js `PICR`; tools/probes/picroute.mjs proves it under a
simulated phone on a JPEG, a WebP and a PNG, and the hall's 449 pictures hash the same). He asked "Does this affect other
browsers?", "Are you sure whatever you just did is the best way forward" and "Is it sustainable": answered (nothing drawn
changes elsewhere; it measures itself on every load; never worse than before). WAITING ON HIS PHONE: does the hall look
like Chrome now, and ?diag again (rows 6 and 7 say which way his phone took; 8 to 10 whether the title's film is dimmed).
STILL OPEN, his pick when he has seen it: the page's own colours (row 1): the HUD's bars, coloured words, the bag's item
pictures (page images, row 5): only by drawing them in a canvas; the cost to be put to him first.
v30.0 build 20 (R66, his screen recording, 7 Dec 2026: the bars still dark in Samsung Internet): on Samsung Internet ALONE
the root's colour scheme is now `dark` only (every other browser `light dark`; the body `only light`, so nothing drawn
changes: tools/probes/colorscheme.mjs v3), as a page with its own dark theme declares: v26.18's `light dark` read as LIGHT
on his phone, which tells pages it prefers light, so the page looked like one with no dark theme. WAITING ON HIS PHONE:
are the HUD's bars their own colours now (?diag's Samsung row and row 1).

### C15 · v29.1's checks (R113): three things put to him, one lead listed (3 Dec 2026)

DONE at his word (R115, "Do all of it", build 3, deploy `6b118a1e7c2e109c90101a0a`): 1, 2 and 3 below (Pong 20 cm
further aside; the Phra Ngan across the tray; the samnak endings' music dark). Item 4 stays a lead, listed.

Each found by measurement on the live build (docs/V29.1-OLDER-BATCH.md, C7) and left as built until his word:
1. Episode 4 chapter 2, Pong on the floor: on a WIDE DESKTOP screen his blurred hand and arm sit at the right edge of a
   few close shots of Lersi Chin (the examination 0-1 s and 10-11 s, the clearing 0-20.5 s; on a phone none of him
   shows in those shots). The fix if he wants it: Pong a hand's width further from Lersi Chin, every shot of him then
   photographed again.
2. Episode 4 chapter 1, the tray: after the choice the player's own resting hand covers most of the Phra Ngan from the
   kneel (where the Nang Kwak sat). The fix if he wants it: the piece a few cm across the tray.
3. Episode 4 chapter 1, the endings' own music at the samnak (A's tender khaen, B's questioning phin, D's warm Thai folk
   and phin; C's is a dark pulse already): each the outcome's own feeling; made darker only on his word.
5. (R116's blind look, 3 Dec 2026) Pong's seated hands in episode 4 chapter 2 (his own cross-legged take holds them
   hanging beside his knees, fingers spread): CLOSED AT HIS WORD (R119, "Keep it as it is"): his take stays as delivered,
   here and in e4c1's samnak; never ask again. Pong's floor spot moved to x 1.5, z 0 at build 4 (deploy
   6b11c65a49019974a7eacc8d): in no close shot on a phone, 16:10 or 16:9.
4. LISTED, NOT TOUCHED (a lead, never verified by ear): the voice pickers of masters/v25.0 to v29.0 read a take's end from
   the mp3's container length and some transcribed with the script as their prompt (fixed in masters/v29.1/voices/
   pick.py). A scan of every shipped line's last 10 ms against its own speech (no credits) found none cut in episodes 4
   and 5, and 66 old lines in episodes 1 to 3 that end loud (ch3 8, e2c3 13, ch2 4, ch5 6, e2c1 9, ch1 3, ch4 6, e2c2 4,
   e2c4 4, e3c1 4, e3c2 1, e3c3 2, the haunting 2): many may end on a breath or a shout by design. Old chapters: never
   started unasked.

### C16 · R120 to R124's checks: one thing put to him (closed at his word: leave it), four listed (3 Dec 2026)

Found by code and by measure (docs/V29.1-OLDER-BATCH.md §7); everything else they found was fixed in the batch.
1. CLOSED AT HIS WORD (4 Dec 2026, R126 of docs/V29.0-E5C1-PLAN.md: "Leave it"): left exactly as it is, never put to him
   again (v5.23). ASKED AGAIN BY HIMSELF (29 Dec 2026, R345: "Is it because there is that issue from ep 1 chp 1 where the fire light stays on throughout the entire game? And alters all the lighting ?"): PUT OUT in every chapter, build 298. What it was: episode 1 chapter 1's fire light
   is added to the scene and never freed (src/chapters/ch1.js: `scene.add(fireLight)` with no `owned.push`), and the page
   always builds chapter 1 first, so every Continue carries an orange light (11.8, reaching 16 m, at -1.2, 0.95, -7.5)
   into the saved chapter, and a replay of chapter 1 adds another (tools/probes/leakdiag.mjs MODE=lights). Measured the
   same frame with and without it (tools/probes/lightleak.mjs): Ton's shop in episode 4 chapter 2 warmer at the top (a
   tenth of the picture changed); episode 5 chapter 1 and episode 3 chapter 5 untouched (too far off). It is also one more
   light in every lit pixel's sum on his phone. The fix: one line in chapter 1 (the light freed with the chapter).
2. LISTED, NOT TOUCHED: episode 4 chapter 5's film code (masters/v28.0/parts/c_yfilm.js f1Solve / its hold) has the gap
   episode 5 chapter 1's had: a shot's hold widens only where a wall stops the eye's pull, so a pull that runs out at its
   limit holds nothing more, and a held point may stand under the film's bars (0.88 of the half-height where 0.78 is
   seen). Whether any of its shots shows it is unmeasured (tools/probes/edgecut.py reads a films probe's rows).
3. LISTED, NOT TOUCHED: episode 4 chapter 2's shutter spot (PONG_DOOR, 0.9, 2.5: the endings' and the warning walk's end):
   Pong's shoulder within a centimetre or two of the flower stand's hanging ribbon (tools/probes/pongsweep.mjs, 2 cm
   cells), as since v25.0.
4. LISTED (episode 5 chapter 1, small): hairline dotted seams along a few wall and door edges on a desktop
   (tools/probes/cracks.mjs measures them by colour).
5. LISTED (the engine's Spirit Vision, build 6's measure): its glowing things are drawn on a layer half the screen's size
   with no smoothing (src/vision.js V.spirit), so a thin red line far off and nearly level climbs in steps and reads as a
   broken dashed line (episode 5 chapter 1's ending C at 20.4 s, its threads across his floor; DUMP=1 in
   tools/probes/e5c1ends.mjs names each one, its red pixels read row by row: whole lines, about two pixels thick). The
   cure is that layer drawn smoothed, as the world is; it changes how the vision looks in episode 4 chapters 4 and 5 too,
   so it is his word.

### C17 · Episode 5 chapter 2 (S1·17), what stands on a default until his word (4 Dec 2026, build 6)

The chapter is built end to end and live (docs/V30.0-E5C2-BUILD.md, its log). On a measured default until he hears it
(v10.6, v5.18: his ear decides):
1. The voices: Darren and the maker in ending B (Tristan), each the pick of three auditioned by measure; the reels in
   masters/v30.0/voices (91a415d). Darren since R28 (5 Dec 2026, Chad: "darren's voice sound extremely muffled. Change all
   of his voicelines to another voice"): Kai in place of Adam Faris, every line said again (build 11); Lee and Roy read his
   long line beside Kai, loudness-matched (masters/v30.0/previews/darren-voice/reel-kai-lee-roy.mp3, sent to him): his ear
   picks, Kai stands until he does.
2. The music: eleven cues, each the measured pick of two or three takes (masters/v30.0/sound/picks.json, the reels in
   masters/v30.0/sound/previews); ending B's is take a (b plays only 36 % of itself where a phone plays). The ten reels
   not yet heard, the maker's voices, Thep and Pee SENT TO HIM 5 Dec 2026 (R29), with which take plays in the game.
3. Pho's Thep (his murmur through the phone) is a HUM in his own voice: whether it reads as a language is his ear's
   (masters/v30.0/sound/previews/u52thep.mp3, every take).
3a. (build 9, R23) The rhythm game's music, u52m3beat: take a of two (120.02 beats a minute, steady, building to its end;
   b beats at half the tempo and wanders early), the reel at masters/v30.0/sound/previews/u52m3beat.mp3; and the game's
   difficulty as built (its first bars a second apart, its last four a second with chords; about 17 lost bars end it): his
   play decides whether it is too hard or too easy (EV_DEFAULT.rhythm and the chapter's numbers, one line each).
3b. (build 10, R25 and R26) The rhythm game's look as the spirit world: threads of light from his forehead, dark streaks
   of smoke edged in their light, small circles of light, in soft moonlight blue, lotus pink and candle amber (RH_COLORS,
   one line): his eye decides. Its music (3a) was left as it is (drums, plucked strings, a dark bass): whether it should
   sound more like a temple's drums and gongs is his ear's, put to him in build 10's report.
LISTED, NOT TOUCHED:
4. The amulet's thread through Spirit Vision climbs in small steps along its edge, as C16's item 5 says of every glowing
   line (the vision's layer drawn at half the screen with no smoothing): the same engine cure would smooth it, his word.
5. Darren's lighter body (drawn past 2.2 m) opens a seam at his right elbow in his seated talk, 2.8 cm; small at that
   distance.
6. (build 10, mine) fixturetest on this one-frame-a-second box: every proof build 10 can touch passes in every run (the
   rhythm game 19 of 19, the tug of war, the tag mode); the harness was made to hold (5733948: the faint of its test game
   before the tag block, the early press, the mash, the vision lock's words, the no-skip film, a slot wait that crashed),
   but old timing checks still flip from run to run here (the screen-press effect's middle reading, a 0.2 s tap sequence)
   and in two runs of nine its test game still fainted where no pin held: a watch now names the section (9b0a943).
   Mine to finish; it is the harness, not the game.
7. (24 Dec 2026) DARREN'S SHOES GO THROUGH THE TABLE'S FOOT while the thing has him ("Keep him safe"): a black shoe stands inside one arm of the
   foot, seen only by a player who walks round and looks down beside the table. Cost: the foot turned an eighth of a turn, no credits, one build.

### C18 · His own look at build 40 on his Samsung phone (9 Dec 2026, R102)

Every Samsung phone had been drawn as a desktop (the tall stat rows, the big subtitle across the middle): the game's
phone test asked that the device "cannot hover", and a Samsung touchscreen says a finger can. Mended in build 40 (the
test is the pointer alone, a net under it) and proved here with his phone's own answers given to the page by the
browser's settings (tools/hud/phonetest.mjs), on the live site too. WHAT NO LAB HERE CAN RUN is the real Samsung
Internet on his phone. Asked of him in build 40's report: reload the game; the three stat bars should be one line each
and the subtitle a small box at the foot. If it still looks as in his screenshot: the game's address with `?diag` on
its end, and a screenshot of that page (its "Phone test" row says what his browser answers and what the game made of
it). Closed the day he says it is right.

SINCE BUILDS 41 AND 42 (R103 to R111): any Samsung browser or device is a phone to the game by any of four signs, with no
exception (his ruling), and the title screen says which build a phone has, under the Credits link ("v29.1 · build 42"):
so the ask is now: reload, read that line, and look at the fight. `?diag` has a "Samsung" row beside the "Phone test" row.

### C19 · A big tablet's picture quality (9 Dec 2026, R109: "How about tablets?") · CLOSED AT HIS WORD, 9 Dec 2026

HIS TAP (R113): "Keep as it is". A tablet 1,100 px and longer keeps the desktop's picture quality. Never asked again.
What it was:

A touch screen whose page is under 1,100 px on its longer side is drawn at the phone's quality (no cast shadows, the
phone's counts of stars and rain); a longer one at the desktop's. An 11 inch tablet is therefore drawn as a desktop is,
on a tablet's graphics chip; a 10 inch one as a phone. His to pick, put to him as a tap in build 42's report: keep it,
or draw every device whose main pointer is a finger at the phone's quality (cooler, steadier; no cast shadows on big
tablets). Everything else about a tablet is settled in build 41 (touch-first, the thumbs' hint, nothing of the mouse's).

### C20 · Episode 5 chapter 3 (S1·18), what stands on a default until his word (10 Dec 2026, build 8)

The chapter is built and live (docs/V31.0-E5C3-BUILD.md, its log). On a measured default until he hears it (v10.6, v5.18:
his ear decides), the reels in masters/v31.0/sound/previews (loudness-matched, every take in letter order):
1. The voices: Desmond (David), Pim (Anna), Auntie Lily (Ann), the group's voice note (Ericio), each the measured pick
   of the ones auditioned (masters/v31.0/voices/picks.json); reels voice_desmond, voice_pim, voice_lily, voice_voicenote.
2. The music: nine cues, two takes each, the take that plays picked by measure (masters/v31.0/sound/picks.json: how much
   a phone plays, its level, holes in its body); reels u53m1open, u53mwalk, u53mback, u53mlift, u53mendA to u53mendD,
   u53mcard (RETIRED in build 11: cued at each ending's black, it was stopped with the scene 2.2 s later and the engine's
   own card bed rose under the card; the cards keep the engine's bed, as in every chapter; its takes kept in masters).
LISTED, NOT TOUCHED:
3. ~~(R7's measures) Desmond's soles stand 1.1 to 1.7 cm under the floor~~ CLOSED in R14's debug (build 17): his soles
   stand 2 to 3 mm in, as designed (every take on both bodies, and live: tools/probes/e5c3feet.mjs, e5c3feetlive.mjs); the
   scan read his own painted contact shadow, 1.4 cm up and walking with him, as the floor. The scan mended (nothing in a
   person's own group is a floor): 0 feet under on build 17.
4. The people's collars carry a frayed pale edge in their own paint (seen close in the singles): the generator's.
5. The beds in the rooms are made in code (white boxes with a red runner): read as a cheap hotel's in the dark of 508.
6. (episode 5 chapter 2, seen during R127's pictures, 10 Dec 2026) A light seam down the front of the café shelf model's
   wooden box (w52shelf, on its top board; there since build 6: build 10's pictures have it), which in ending C's shelf
   shot shows under the amulet for half a second as it comes down onto the board in front of it: the model's own paint
   (a chart's edge), a prep change (prepmeshy CHARTFIX) if he wants it gone.
7. (the code read, 10 Dec 2026) Six older chapters (e3c5, e4c3, e4c4, e4c5, e5c1, e5c2) choose a minigame brief's words
   with their own copy of the engine's old touch test (TOUCHY: a coarse pointer or touch events), which a Samsung browser
   on a Windows PC or DeX with a mouse answers "no": there it reads the key words where R105 to R107 have every Samsung
   as a phone. e5c3 asks the engine's own answer (its fine-pointer mark) since build 11; the six left as they are (old
   chapters, his ruling to change only what he asks).
8. (build 15, 10 Dec 2026: found by the window pictures) THE ENGINE'S WARM-UP AND A CHAPTER'S RENDER HOOK. warmGeometry
   shows every hidden thing for one frame and then turns each one back by flipping it; a chapter whose scene hook switches
   its places' visibility inside that frame has its switch inverted. e5c3's hook switched only when the lens changed place,
   so after the opening was skipped in the street room 304 stood invisible (live from build 2 to 14): fixed in the chapter
   in build 15 (b_world.js worldTick puts the places right whenever the lens's own is hidden). e5c1 and e5c2 write their
   places every frame and are not caught. An engine fix would cover any later chapter (restore each thing's own earlier
   visibility instead of flipping, and hold the scene's hook still during the warm frame): an engine change for every
   chapter, left for his word.
9. (build 16's proof, 10 Dec 2026) A thin pale fringe where the skin meets the collar on Desmond (his tee's neckline) and Pim
   (her uniform's collar), seen in their closest shots on a low phone: their paint's chart edge at the cloth's line (the
   kind episode 4's Pho had, cured by pointing those triangles at skin inside a chart, EDGEBLEED). Their paint made again
   with that cure is a re-preparation of two bodies the films are built round: left for a round of its own.
10. (R14's debug, build 17: L7 of docs/V31.0-E5C3-CODEREVIEW.md) THE ROUND BUTTONS TAKE NO TAP WHILE THE OTHER THUMB HOLDS
   THE STICK. A browser makes no click of a tap made while another finger is on the glass, and the eye, the torch, the bag
   and the menu are pressed by their click (measured for the eye: tools/probes/e5c3blowtap.mjs). BACK AWAY's BLOW, played
   under the stick, is pressed as the finger comes down since build 17 (kit.button's `down`, opt-in); the others would
   need the same in the engine for every chapter: an engine change, left for his word.
11. (R14's debug, L26) A chapter's spirit materials (Spirit Vision's glows) stay in the vision's own set when the next
   chapter also has Spirit Vision (the vision is not set up again between two that have it): nothing of them is drawn
   (their bodies left with their chapter), and a chapter with none would still have its spirits' layer drawn. Harmless;
   noted.
12. (build 19, R15) PIM'S VOICE across her 4 lines reads 0.40 to itself (tools/voiceid.py; Desmond's eleven_v3 lines read
   0.33 before they were said again, Auntie Lily's 0.61, Master Zavier's 0.6 to 0.76): she may drift between lines as
   Desmond did. Not changed unasked; said again on eleven_v4 like his (about 70 credits) on his word.
13. (build 19) THE SHEET'S VOICE LINES carry Desmond's old lengths (his 19 lines were said again with the same words; the
   sheet's words are right, its measured seconds stale by up to 1.9 s). The next sheet version carries them.

### C21 · Episode 5 chapter 4 (S1·19), what stands on a default until his word (16 Dec 2026, build 99)

The chapter is built and live (v32.0 build 99, deployed at his R64; docs/V32.0-E5C4-BUILD.md, its log and §8, every
default taken under his R37). On a measured default until he hears it (v10.6, v5.18: his ear decides):
1. THE VOICES: five new (Ryan: Ivan; Jason: Edison; Uncle Benny: George; Auntie Rose: Jacqueline; Mei Ling: Lilian),
   each the measured pick of an audition whose takes are kept (masters/v32.0/voices); all seven who walk with him on
   eleven_v4 at stability 0.8 and similarity 0.9. Every line two takes, each pick by measure (picks.json says why).
2. THE MUSIC: the films' seven pieces and the game's layered score (the way back split into its layers here), each the
   measured pick of two takes (masters/v32.0/sound/picks.json, music-made.json).
3. THE WORDS: the game's 194 lines, the endings' and the cards' are mine, written plain as each would say them; on the
   sheet (v177) for him to change.
4. THE GAME'S STAKES: Sanity floors 45 and 60, a strand grows back in 24 s, a fast look lands in 0.85 s.
PUT TO HIM (a model is never made twice without his yes, v28.0):
5. FOUR RESTING FACES SMILE: Jason, Uncle Benny, Auntie Rose and Mei Ling were made from pictures that asked a "warm
   closed smile", so their faces smile through the night's frightened moments. Kept to the back of the line and the ends
   of the ring, behind the lens in the tense shots, each speaker held in a lens of his own (code review L19, L20). A new
   body each, from a picture with a still face, would cost about 60 Meshy credits each (the body, its rig, its takes),
   and every shot of theirs is fitted again; or they stay as they are.
LISTED, NOT TOUCHED:
6. The walk back's own bed (u54mback) and the walk in's second layer (M2b) were never made: the game's score plays from
   the fence to the question, and a second piece under it would double the music (tracker §8, 10).
7. (build 100) THE SHEET'S VOICE LINES carry one old length: "I know." (`voice.zv54A10`) is 1.02 s since build 100 (0.15 s
   of quiet before it), v177 says 0.87; its words are right. The next sheet version carries it. DONE 16 Dec 2026: sheet v178 carries it (1.02 s), with
   build 101's shorter game instructions (`e5c4.words.rgBrief`); 16,416 cells read back, 0 mismatched.
SINCE 24 DEC 2026 (the road looked at every 20 m, four ways, on a phone and a computer; no fault in play, and his hands on it: nothing touched):
8. SMALL VIOLET HOLES IN THE GROUND at both ends of the open drain beside the footway (18, 127, 138 and 268 m along the road). Cost: one line, one build. DONE 28 Dec 2026 (v35.0, the road at night).
9. THE BLACK WALL OF FOREST behind the bank begins with a bare straight edge at 46 m, and by the hospital's steps (263 to 283 m) its ends stand like
   black boards. Cost: three more clumps of trees, no credits, one build. DONE 28 Dec 2026 (v35.0): its last metres are let go in the shape of crowns.
10. ACROSS THE ROAD, from 143 m on, the far trees' tops are smooth round humps with straight cut sides. Cost: that one picture painted again, one build. DONE 28 Dec 2026 (v35.0): fourteen of the road's own trees stand before them.
11. HIS TORCH LIGHTS THE BUSHES ON THE BANK BUT HARDLY THE SLOPE UNDER THEM, so they look as if they float, and the grass stays black where a lamp lights
   the ground round it. Cost: the bank's own light set again and the whole road photographed again, the largest of these. DONE IN PART 28 Dec 2026
   (v35.0): the lamps' light lies on the bank's slope, its plants, the grass, the hedge and the trees; the slope between two lamps is still dark.

### C22 · Episode 5 chapter 5 (S1·20, the season finale), what stands on a default until his word (18 Dec 2026, build 121)

The chapter is built and live, whole (v33.0 build 121; docs/V33.0-E5C5-BUILD.md, its log and §8, every default taken under
his R3, "Build all as written"). On a measured default until he hears it (v10.6, v5.18: his ear decides):
1. THE MUSIC: thirteen pieces, two takes each, each the measured pick (masters/v33.0/sound/picks.json says why), all
   twenty-six on a page for his ear, loudness-matched: https://claude.ai/artifact/WWLFYbexPVuTs6d9mdSLJp ("Ending C: b"
   swaps one).
2. THE VOICES: Cheryl (iHoo), the night clerk (Pat), the taxi driver (Ham), each the pick of an audition
   (masters/v33.0/voices/audition.json); every line two takes, each pick by measure.
3. THE WORDS: the finale's lines and its cards are mine, written plain as each would say them; on the sheet (v181).
LISTED, NOT TOUCHED (outside the finale; never started unasked, v26.12):
4. THE FILMS' LOOK BETWEEN TWO KEYS in episode 5's earlier chapters: the camera code they share drew a straight line
   between two aim points, so a turn from something in front of him to something beside or behind him swept past his
   eye and whipped round for an instant (the finale's measure found it at 375 to 426 degrees a second; mended there by
   turning the look by its angle, masters/v33.0/assemble.py). Whether any shot of chapters 1 to 4 turns that far has not
   been measured (tools/probes/filmpace.mjs LENS=1 would say, chapter by chapter).
5. A NAME GIVEN AGAIN INSIDE ITS OWN SCOPE: tools/shadowscan.mjs finds 47 in the older chapters (none in the finale):
   harmless as they stand, a trap for whoever edits near them later.
6. THE FEET SCAN cannot measure people while a question is open (the chapter's clock stands still under the decision, and
   it waits on that clock): the finale's people were measured in his room and hers, which hold the same people.
7. The offline backup copies wait for his word before they go to his Drive: part 4 (to the tree chapter, 493 MB) and part
   5 (the finale, 149 MB, sha256 544b4b55...ce54d5a17), both in /home/user, verified.
SINCE BUILD 148 (21 Dec 2026, his R65: "what else is not done yet?"), what only he can give, or no lab here can run:
8. DON'T MOVE by the phone's own stillness (the hold kind's `motion`, the engine's ninety-seventh seam) has never run on a
   real phone: no lab here has a phone's motion sensor. Asked of him once, beside the report.
9. His ear on the music (item 1) and the voices (item 2) stands as it was.
10. THE ENGINE TEST'S visionHandsHidden judges two pictures of the hands against their own noise, which on this box ranges
   from 1.5 to 18.6 between runs: it failed all three tries on build 150 and passed on build 148 with the same code. To
   hold it: the picture held still while it measures (the hands' breath and the fixture's spirit's flicker stopped for the
   check), so the noise it judges against is the renderer's alone. Not started: the test, not the game.
SINCE BUILD 170 (23 Dec 2026, R125's debug, docs/V33.0-E5C5-CODEREVIEW.md). LISTED FOR HIM, NOT TOUCHED (outside the finale, or his to say):
11. EPISODE 2 CHAPTER 1 DOES NOT LOAD ON AN OLDER PHONE: src/chapters/e2/e2c1.js draws four things with the canvas's roundRect inside build() with no fallback, live since v7.1: Safari before 16 and Samsung
   Internet before 18 have none, the call throws, and the chapter has no world there. The finale had the same (mended in 170); one line each; chaptertest counts them and refuses it in any other chapter.
12. AFTER A BLACK-OUT in the exchange the white at the edges of his sight and the thin high tone stay through the whole talk at the doors, until the lobby (34 to 71 s, by ending). It reads as dazed, and looks meant
   (every ending names the lobby for both); and while he is out he is still asked to catch the mirror and to press CHANGE THE ROOM.
13. PLAY'S TALK SHOWS NO WORDS ON SCREEN while every film's does: the lines said as he looks about the two rooms.
14. ENDINGS C AND D never speak of her wrist when she fell; A and B do.
15. WITH "REDUCE MOTION" ON, every minigame's looping picture flickers instead of standing still (every chapter; one line).
16. THE MOTH'S BANNER keeps its full size on a page squeezed by a phone browser's two bars, where the rest of the HUD is drawn smaller.
17. THE WET ROAD'S MIRROR draws the opening's street lamps at half their size (the rooms' mirrors had the same fault, mended); the opening's pictures were judged with it so, and mending it would double them.
18. HIS AND THE CLERK'S HANDS ARE PAINTED REDDER THAN THEIR FACES (measured on their own sheets, 25 Dec 2026: his 14.6 degrees of hue against 21.2, the clerk's 15.0 against 21.6, hers 18.0 against 20.6). The light no longer adds to it (build 222); the paint itself is the models' own and is left as it is until his word.

## D. Not built yet

- Episode 4 chapter 5; Episode 5 (S1·16–S1·20); Episodes 6–10 (names still the v6.0 list).
  - ~~Episode 4 chapter 3 (S1·12)~~ — SHIPPED at v26.0 (12 Nov 2026): docs/V26.0-E4C3-BUILD.md (its §13 is every ask of
    his against the build). What it stands on until his word is C13 above. Chapter 4 (S1·13, case one: the woman who
    rose from her wheelchair) is next and has no plan yet.
  - ~~Episode 4 chapter 4 (S1·13)~~ — SHIPPED at v27.0 (18 Nov 2026, in the run from its first release: no chapter is a
    preview again, his word): docs/V27.0-E4C4-BUILD.md (§11 every ask against the live build). What it stands on until
    his word is its plan's §9 (voices, music, the picks made by measure). Chapter 5 (S1·14 and S1·15) is next and has no
    plan yet. ~~Its backup bundle was not made: the history is 2.7 GB and the working machine had 0.3 GB free (offered).~~ Made at
    v28.0 (24 Nov 2026) for the whole history to that day, chapter 5 included: two halves, 142 pieces, verified, sent.
    Open, mine to check (18 Nov): a thin blue line across Grandmaster Pho in ending C's last shot, photographed once
    after a probe's 4 s seek and gone at a direct seek (the vision's afterimage of the jump, by every test so far): to be
    confirmed in a live play of the ending (tools/probes/filmlive.mjs) before it is called nothing.
  - **Episode 4 chapter 5 (S1·14 and S1·15): PLANNED, nothing built** (21 Nov 2026). docs/V28.0-E4C5-PLAN.md is its
    second draft (attacked by an independent reader, then corrected from a second reader's check of its research: its
    §0.2 and §0.3). Made so far: Master Zavier's body (`p5zavier`, `p5zavierh`: the FIRST of four made, his pick of 21
    Nov, "just use the first model"; what is still wrong with it is in the plan's §0.1) and the Naga stick (`w5nagastaff`).
    WAITING ON HIM before anything is built: the plan's §16 (26 questions, each with a default; the five that shape
    everything are its first table), every line of Grandmaster Pho's (docs/V28.0-PHO-LINES.md), and one photograph
    asked of him (the fan of case three). NOTHING RUNS UNTIL HE SAYS GO (21 Nov: "I can't believe you spent my entire
    week of fable credits just doing this zavier model"; the measure and what changes are the plan's R11). A generated
    model is never made a second time without his yes (CLAUDE.md, v28.0).
- Deferred by choice: ghost mesh compression (the biggest download saving left), a service worker / offline,
  canvas-resolution and backdrop-blur thermal options.

## E. Housekeeping

- **fixturetest leaves play partway through its press block on this box** (found 2 Dec 2026, build 24, outside the ask,
  left as it was). Run alone on build 24's snapshot, the fixture's two film checks there were refused (the game already in
  a cutscene: `started` false, `cineSeen` true) and the run then timed out at its hotspot event (line 1590); on build 23's
  snapshot, before build 24's engine change, it left play in the same block and timed out sooner (line 1083). Build 24's
  own new checks pass (tintRed, tintGone in the run; hurtNoFrame alone). To do: find what takes the fixture out of play
  over that long block on a slow box (its haunting draining him to a faint is the first suspect) and hold it in play there.
- **restarttest's finished path is stale** (found 19 Nov 2026, build 43, outside the ask, left as it was). It was
  written when chapter 1 was the only chapter: "walk it again" restarted it in place. Since chapter 2 exists the button
  ADVANCES to it (its opening film, its own spawn and pile), so six of its checks (playing, hudBack, backAtSpawn,
  blackCleared, decisionOpensAgain, choosableAgain) read false, unseen: that path only ever printed its booleans,
  and runtests reads exit codes and "errors: [" lines (the v6.3 rule). Measured the same on build 43 and on a copy
  of it without its change. The lost path now fails on a false check (it carries R102's red-edge check, all true);
  the finished path still only prints, with this reason beside it. To do: rewrite it for the advance (wait the
  next chapter's film out, then check play, the HUD, the black and the red cleared, and that chapter's own spawn).
- ~~**CLAUDE.md is ~663 KB (~165k tokens), loaded every session**; this session was summarised 26 times in three days.
  Moving the release history verbatim to its own file was left for Chad at v14.16 (it was ~84k then); recommended.~~
  **DONE 31 Oct (after v24.23)**, Chad: "Do what you recommend". The diary is docs/HISTORY.md word for word, its
  standing rules are CLAUDE.md's "Chad's standing rules", CLAUDE.md is ~115 KB (~29k tokens); the proof and the
  independent reader's list are masters/history-split/.
- The release zip (`masterz-encounters-vN.N.zip`, ~570 MB) is built every release and has not been handed to him
  since the site outgrew a phone's upload; Netlify keeps every published deploy for two-tap rollback.
- Tags stay local (`git push --tags` → 403); every release commit's message begins with its version.
- **The working machine's disk** (asked 8 Nov, v24.54: "Is it possible to increase the space? ... But i dont want to
  compress anything"). The allowance is fixed per session (about 39 GB) and a new session starts on a fresh machine; the
  game itself (the checkout, its history, node_modules and both builds) takes about 4.5 GB. Put to him, waiting on his
  yes, each losing nothing: the old build snapshots of v24.13–v24.17 beside the repo (3 GB; Netlify keeps every deploy),
  the v24.40 release zip (0.6 GB), the backup bundle's 65 pieces cut for sending (1.3 GB; the whole bundle stays), and
  Pho's in-between files of older versions under masters/*/prep (2 GB; each recipe remakes them).
- **The Meshy sources live only on the working machine** (found 8 Nov, v24.54): masters/*/src/*.glb is gitignored
  (since v11.2, for the large unshrunk sources), so the 64 originals and remeshes Meshy made for episode 4 (1.31 GB: the
  trees, cars, Phra Rahu, the amulets and kumanthong) are in no commit and no bundle, and Meshy deletes its own after
  three days. Chad's own models came from his Drive. Put to him: A, keep them on GitHub on a branch of their own that a
  fresh copy of the project does not download (recommended); B, send them to him in 20 MB pieces; C, leave them here.
  **DONE 14 Nov 2026 (v26.12)**, his pick "GitHub branch (Recommended)": every source GENERATED here (822 files, 9.24
  GiB: masters/v24.19, v24.20, v24.22, v24.36, v25.0, v25.2, v25.5 and v26.0's src, by then far more than the 64 counted
  above) is on the branch `claude/model-sources`, its last commit 5836c937 holding every file at its own path, a
  manifest in sha256sum's format and a README on restoring; none of his own models, no bought model, no photograph
  (tools/srcbackup.py, which says how to restore: fetch the branch by name and unpack it with git archive, never a
  checkout into the game's copy). Three files over GitHub's limit went up in two pieces each. Read back from GitHub
  (the README and the folder's listing). A correction to what was put to him: a full `git clone` of the project would
  download the branch too; the copies these sessions make are shallow and of one branch, which do not, and this
  machine's copy fetches the game's branch only (`remote.origin.fetch`). Never fetch it into a working copy unless
  restoring, and never put it in the backup bundle (CLAUDE.md, rule 3).
  **Added 21 Nov 2026:** episode 4 chapter 4's sources (masters/v27.0/src, 381 files) and chapter 5's so far (the body
  of Master Zavier then in the game's files, the fourth, and the Naga stick, 22 files), 4,502
  MiB in chunks 26 to 78; the branch then held 1,464 files, its tip 9d232f73 read back from GitHub. The same day, after
  his word that the first body looked the best, that body's 14 source files went up too (193 MiB, chunks 79 and 80, tip
  4588c25c read back); only his second and third bodies, which nothing uses, are left out by rule. Chapter 4's had
  sat on this machine alone for three days after Meshy's own copies were due to go.

- **E (2 Dec 2026, found while reading for e5c1's R109): episode 3 chapter 1's stair cheek, `sh.closePath()` swallowed into a
  `//` comment** (src/chapters/e3/e3c1.js, the line ending "where the model's own cheek walls were cut sh.closePath();"). An
  extruded shape closes its own outline, so nothing drawn differs; an old chapter's finding, listed for Chad and left (v26.12).
  chaptertest's new check (no code swallowed by a comment) names it as a reminder on every run instead of failing.
- **F (24 Dec 2026, found while playing the finale whole): the paper's rustle as a question opens is silent the first time in every chapter** (main.js startDecision plays `paper` before it asks for it to be unpacked). One line
  in the engine; it touches every chapter, so it is listed and left (v19.2). The finale unpacks it ahead for itself since build 171.
- **G (24 Dec 2026, found by the faces' research): episode 4 chapter 4's films draw Amma, Mala and Ravi from their lighter bodies however near the lens comes** (Amma at 0.74 m, Mala 0.95, Ravi 0.67; 185 s of readable faces; their full
  bodies are loaded and hidden). Its films never call the code that chooses the body (src/chapters/e4/e4c4.js: `peopleLevels` runs only in play; every later chapter calls it in films too). Against v26.5, live since that chapter's build. An
  old chapter's fault: listed for his word, not touched (v26.12).
- **H (24 Dec 2026, found by H-SPEED while proving the frames' cost): episode 5 chapter 4's opening film is not quite the same picture from one start to the next.** The same build beside itself on a phone's page, the same seconds,
  eleven starts: in five of them, at 3, 10 and 20 s of the opening, 28,000 to 83,000 of the picture's 1.3 million points differ by a level or two (under a thousand of them by more), which nobody could see; and in one start the picture at
  3 s stood at another moment of the shot (the lens 6 cm aside, a body 25 cm). So something there waits on a file or on the real clock; what it is was not looked for. An old chapter's finding: listed for his word, not touched (v26.12).
