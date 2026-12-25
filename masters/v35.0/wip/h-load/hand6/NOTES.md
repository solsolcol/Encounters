# The lost press (H-LOAD, 25 Dec 2026): a tap on the title is always heard, and answered before anything is built

**What a player had.** On a phone's page at a quarter speed START stands on the screen from 0.45 s, but the page can hear it from 1.84 s (at a sixth: 0.84 and 2.98 s). A real tap in between was not late, it was LOST: 7 of 7. By the time the page looks, the
logo and the words have come and the button has moved 48 px from under the finger. A tap after that was answered by the first change of picture 0.6 to 2.0 s after the finger. CONTINUE into another chapter was heard at once, and then the title stood
frozen 4.5 to 7.8 s: that chapter's whole world was built inside the press.

**What is changed (4 files, 173 lines of diff, 3 lines taken away, each written again beside its place):**
- `shell.html`: the title's card, and the sound's button in the corner, are not shown until the script has wired them (`#title.hears`); the loading word stands there until then, where every other wait has it. Its word is the string `chapter.loading`, already on the sheet.
- `src/main.js`, five places: `hears` set right after the buttons are wired; CONTINUE into another chapter, and a NEW GAME that has chapter 1 to build, go through `goDark` first (black with the word, then the build), as the chapter list has done since v15.3;
  under that black the chapter's card stands at once instead of fading in (else the title shows through the two of them as they change over); the film's black is drawn before the heavy part of the wait begins (`painted`).
- `resumetest.mjs`: five new checks (startSeenOnlyOnceItHears, loadingWordUntilThen, continueGoesDarkBeforeTheBuild, newGameGoesDarkBeforeTheBuild, oneOfThemBuilt).
- `tools/probes/pressanswer.mjs`, new: a real tap so long after the button is seen, a new page a tap, at any speed; says when it was heard, when the picture changed, or that it was lost.

**Measured after (GitHub's quiet machine, the browser's own tap):** quarter speed: 8 of 8 heard, the picture changes 0.04 to 0.18 s after the finger (it was lost, or 0.6 to 1.4 s); a sixth: 6 of 6, 0.06 to 0.20 s; CONTINUE into the finale: 0.06 to 0.29 s (it was 4.8 to 6.3 s
on the same machine). The button comes when the page first heard before (1.5 s for 1.8), so nobody waits longer. The wait after the press is the same work as today, half a second of fade less or more.

**Proved to catch what they guard** (three copies broken on purpose, each red, the real one green): the card shown early (30 frames of a deaf button of 30); the build left inside the press (built under no black); the card fading in under the cover (the title seen
through for 42 frames).

**Reaches every chapter** (the title and CONTINUE are the engine's). Not touched: any chapter's file, the wait's own work, a chapter picked in the list, the advance.

**Left as it is, said:** 1.3 s after it comes, at a quarter speed, the title's card moves up 17 px as its letters' own font lands: a finger still falls on the button (55 px tall). A tap in the first 3 s can be held up to 0.2 s by a model being unpacked.

Lay: `bash lay.sh`. The finale's chapter keeps its sha1.
