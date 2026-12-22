# The season's close (the ending credits), kept

Chad, 22 Dec 2026 (R121 of docs/V33.0-E5C5-PLAN.md): "The ending credits scene, i think take that out and keep it safe
somewhere first. I want the player to go straight into season 2."

**What it is.** The film that played after Season 1's last card from build 129 to build 157: the Bangkok street at first
light, Master Zavier's last thought (the case file's own lesson, two lines: `zv55e1`, `zv55e2`), then the season's
credits rolling over the dimmed picture to the end of the theme (the five episodes, the people he met, the case files,
everyone else's work). 92 seconds. Engine seams 100 (`closing`) and 101 (`api.roll`), both still in the engine and still
proven by the fixture.

**Where it is.** Nothing of it was deleted. In the chapter's parts, working and still read by the motion check (its film
`close`):
- `masters/v33.0/parts/z_tail.js`: `CL55` (its clock), `creditRows()` (the credits, read from the sheet), `closing()` (the film)
- `masters/v33.0/parts/c_yfilm.js`: `picClose()` (its picture)
- `masters/v33.0/parts/a_head.js`: its words (`titleSeries`, `cred*`); the street at first light
- `masters/v33.0/script/lines.json`: `zv55e1`, `zv55e2`; their takes in `masters/v33.0/voices`
- its music is the opening's theme, `u55theme`

`closing.film.js.txt` here is a copy of all of that as it last played, in case the parts change later. The last commit
that played it: the one before "9ed11d12" (build 157 is deploy `6b2aa1f9bf4bcc53a3606006` on Netlify, which can be opened to see it).

**To put it back.** In `masters/v33.0/parts/z_tail.js`, in the chapter's registration at the foot of the file, add the line
`closing,` under `intro,` (the comment there marks the place); assemble; build. That is all.

**Why it stays in the build unplayed (v20.0's rule asks for the reason).** The bridge into season 2 is being designed and
is likely to use its two lines (they are the hinge between the seasons: "I could receive the signal ... understanding
what was said needs another level of cultivation entirely") and its street at first light. What the bridge does not use
is retired properly when the bridge is built.
