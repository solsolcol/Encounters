# H-BASE: the before of every older chapter (24 Dec 2026, 21:01 to 22:40 UTC)

What was made: docs/V35.0-BEFORE.md. The tools: tools/gpu/recany.mjs (a recorder for any chapter), recall.sh (many of them), recsheets.py (their pages).

What it taught:
1. **A film played, not sought.** The page's whole time (performance.now, Date.now, frames, timers) is one clock the tool moves a thirtieth of a second a picture; loads are waited for with that clock standing. So bodies, lamps and timers go on together however slow the machine is, and two recordings of one build have the same length to the frame.
2. **What a picture costs is the way out of the card.** Read as plain colours (5.3 MB a picture, through page, file and encoder) two thirds of the machine went to its kernel (it is a sandbox: every copy and call is dear). Turned into the encoder's own planes on the card first (2 MB, bars and fades laid in): 8 to 11 ms a picture from 40 to 60.
3. **The card's encoder is not for a crowd** (docs/WORKFLOW.md, section 4). Nothing was slow to look at: the card stood at a third, twenty cores idle, and every page crawled. Found by asking WHO WAITS, not who works. And a find on one machine is not a law: on the other, with four recorders, it was a draw (I had already told three agents otherwise, and told them again).
4. **One page a chapter.** Opening it is most of the cost, so the chapter is begun again before each film as the game does it (E.restart). The first film after the opening must not be begun so: the title card's own timers break in (a film stood still at half a second).
5. **A player who stands and waits in chapters 1 and 2 is found by her and faints** within 45 seconds: any probe that waits there ends in "lost".
6. **A film that waits on his hand** (four in e5c1, e3c5's stamp, e4c5's guard, e5c4's ending A) needs START pressed where it is drawn (E.evPress at the button's middle) and, for a circle, real pointer moves on #event.
7. **A running shell script is never written over**: bash reads it as it goes, and a new version laid on it ended a run in a syntax error. A new file, then `mv`; and a long script is one `{ ... }`, read whole before it begins.
8. **A name used twice.** My runner read DESK=9 as "nine desktop recorders", and every recorder it started read the same word as "I am a desktop": phones filmed desktops, two wrote one film, and the only word of it was "No such file". A runner's own settings are never handed on by accident: it now says each child's word itself.
9. **`pkill chrome` is everybody's Chrome.** I stopped eight of another agent's checks with it. Only what carries one's own folder's name is stopped.
10. **A page's picture at the phone's real pixels** is Playwright's `scale: 'device'`; the browser's own capture gave 390 points across.
