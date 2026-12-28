P='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-a/'
s=open(P+'s3.md',encoding='utf-8').read()
def rep(a,b):
    global s; assert s.count(a)==1,(a[:80],s.count(a)); s=s.replace(a,b)
rep("Everything that needs no graphics card goes to GitHub's\nmachines (`python3 -I tools/farm/farm.py ask ...`: free, twenty at once, each 4 cores); the rented card (71 credits an hour, one, stopped the moment it is idle) films, bakes light and does nothing else.","What needs no graphics card and can wait ten minutes goes to GitHub's\nmachines (`python3 -I tools/farm/farm.py ask ...`: free, twenty at once for ALL of us together: on 24 Dec 2026 at 21:18 UTC eight asks stood in their queue for over seven minutes); what an agent waits on goes to a rented machine with cores enough (3.3); the card itself films, bakes light and does nothing else.")
rep("| 2 | THE BEFORE | the card |","| 1b | THE INVENTORY | tools lane | `node tools/inventory.mjs <ch> --run` | the live build | `docs/inventory/<ch>.json` (written for all 24 from build 199) | it says nothing is gone, before the first line is written and after every parcel | 4 s to a minute |\n| 2 | THE BEFORE | the card |")
rep("each shot kept, mended or shot again with the reason in six words, where a breath, a silence, a look; what stays untouched because he settled it; which lines read badly (a LIST for him, none changed)","EACH FILM ONE OF THREE VERDICTS: LEAVE (it is right), LIFT (named things of this list are added, or a thing that stays is shown better), ADD (a new shot or moment beside what is there), and the same for each shot, with the reason in six words; where a breath, a silence, a look; his picks in it, by film and moment, that nobody touches; which lines read badly (a LIST for him, none changed). There is no verdict that removes")
rep("| C CAMERA (two agents where a chapter has over 400 s of film) | `c_yfilm.js`, `y_endings.js`, `z_tail.js` | each film shot again to its page:","| **C CAMERA, FIRST OF ALL** (R244; two agents where a chapter has over 400 s of film) | `c_yfilm.js`, `y_endings.js`, `z_tail.js` | ROUND ONE, the first hour, before any other lane shows anything: `filmLife` on every film (2.5: the hand, the breath, the settle, the focus that finds the face), its strengths by film and shot, both screens, judged, LIVE. ROUND TWO, after light and faces: the shots the direction marked LIFT or ADD, each to its page:")
rep("a film written in the engine's words first gets `filmLife`, then the shots the direction marks are written with the kit | films, each with its sizes read back |","no shot is taken out, no film shorter (K0); a shot is made nearer, better placed, or a new one stands beside it | films, each with its sizes read back |")
rep("ORDER OF MERGING, for what one lane shows to the next: T's check table and P's mends, B, F1 with F3 and F2, L, C, S, G, then everyone's second round. The camera is judged only after the light and the faces are in: a judge marks what is there.","ORDER OF MERGING: **C's round one and T's check table first (the camera of R244 is live in a chapter's first hour)**, then P's mends, B, F1 with F3 and F2, L, S, G, C's round two, then everyone's second round. A shot that is made again is judged after the light and the faces are in: a judge marks what is there.")
a=s.index("About 160 hours one after another."); b=s.index("### 3.4")
s=s[:a]+'''About 160 hours one after another. A lane that has handed in starts on the next chapter (the wave is two chapters deep, never three: two desks cannot read more): 95 to 110 hours. The first two of each kind take half as long again.

**WHAT THE MACHINES DO IN IT, counted from section 1's last column for a middle chapter** (four people with faces, four places, 400 s of film):

| | processor, core minutes | the card, minutes |
|---|---|---|
| the things themselves, one good try: faces 160, bodies 70, camera 55, light 150, picture 25, sound 20, play 25, loading 85 and the rest | 620 | 70 |
| what every parcel has (18 of them): the build 3, the inventory 1, the 25 chapters' net 5, the motion check on both frames 12, the films it touches before and after on both screens 3, the pairs 1, the same-picture proof 4 | 520 | 80 |
| second tries, about six in ten of all of it | 680 | 90 |
| **a middle chapter** | **1,800, thirty core hours** | **240, or forty minutes with six pages side by side** |

A small chapter a third of it, a large one twice, the Wai Kru three times. **So the card is idle and the processor is what is waited for**: thirty core hours in six hours of work are five cores on the average and sixty at the worst minute, when ten agents each want their check now.

**HOW MANY TO RENT** (his R239; prices of 24 Dec 2026, credits an hour: L40S with 4 cores of its own and some 20 lent 71; 16 cores 85.16; 32 cores 104.04; 64 not offered; about 1.18 a core; two cards 142):
- One chapter at a time: ONE machine with 32 cores (104.04). A second card buys nothing: the first is under 40 % busy.
- Two chapters side by side (the plan): TWO machines with 32 cores (208 together), one a chapter, so no lane of one waits for the other; the second is a helper (`HELPER=1` before up.sh: it never builds a release).
- More than two: no. The two desks and the main session are then the narrow place, not the machines.
- Both off whenever nothing is ready for them; what may wait goes to GitHub. IN CREDITS: with the machines on for about four hours in ten of the work, 24 chapters are 95 to 110 hours x 0.4 x 208 = 8,000 to 9,000; with one machine and GitHub doing all that can wait, about 3,500 to 4,500 and a third longer. 753 were left at 19:47 UTC on 24 Dec 2026: ENOUGH FOR THE FIRST ONE OR TWO CHAPTERS, and he is told the
  number after the first, measured, not worked out. Meshy: 0 unless a take is missing (3 a take). Voices: some 20 breaths a chapter, a few credits.

'''+s[b:]
open(P+'s3.md','w',encoding='utf-8').write(s)
t=open(P+'s4.md',encoding='utf-8').read()
t=t.replace("| 1 | HIS OWN MODELS CHANGED","| 0 | SOMETHING OF HIS IS GONE: a line, a shot, a prop, a sound, a beat (R241, R242) | `tools/inventory.mjs` in the build: gone or shorter stops it; what may go stands in docs/inventory/allow.json with his own words beside it. What it cannot see (a thing still there and no longer drawn): the net's pictures, moment by moment, and the hunters' question \"what is missing?\" |\n| 0b | OUR BETTER IS NOT HIS (R240: \"carefully curated and done with my taste\") | the judge's tie keeps the old; his picks listed first; three to five small builds a chapter, each with one line saying what to look at and Netlify's two taps back; what he sends back is put back the same hour, by the piece |\n| 1 | HIS OWN MODELS CHANGED",1).replace("the fingerprint of all 25 chapters (M0) after EVERY move","the net of all 25 chapters (M0: tools/net, L-NET's) after EVERY move").replace("measured before and after; what is added is paid for first","2.7's ceilings measured before and after; what is added is paid for first").replace("2.6's ceilings 2.7's ceilings","2.7's ceilings")
open(P+'s4.md','w',encoding='utf-8').write(t)
