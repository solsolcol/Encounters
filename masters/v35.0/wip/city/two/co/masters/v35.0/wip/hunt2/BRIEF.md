# THE SECOND HUNT: every change to the finale and the engine since the first one (258ce68b, 24 Dec 17:30 UTC) up to build 233, each with its own verdict

Chad: "your bug hunts need to be super comprehensive, exhaustive, checking every changes, updates, code, merges, everything from today and yesterday to look for any potential bugs, breakages, regressions, missing items and objects or whatever, things being replaced and gone, disappeared, or unexpected outcomes" (R225);
"You are being too careless" (R224); "You don't think you need to go back and check on everything before i asked for it?" (R220). About fifty builds went in since the first hunt. This is the finale's last reading before it is called done.

THE LIST: <reader>.txt (one line a change), <reader>.json (its whole text: `text`, its file and place `at` today). WRITE <reader>.verdicts.tsv as you go, a line a change or a range: number <tab> sound|meant|FAULT <tab> why, in a few words. `python3 -I tools/hunkledger.py check $S/hunt2` says what has no verdict. NOTHING IS LEFT WITHOUT ONE.
HOW TO READ A CHANGE: not alone: open the file where it stands TODAY, forty lines round it, and whoever calls it; most lists hold many changes of one function: read the function as it is now, then its changes. For each ask what no picture shows:
  - what a second playing of the chapter finds (reset(): every value, take, light, sound and thing a run changes put back; seeded streams rewound);
  - a film skipped at 3 s, sought back, begun again; an ending after another ending; Continue at every saved phase; the chapter entered from the one before, from the title, by its address;
  - a phone's frame against a desktop's (a wide page, a page turned sideways); a page that lost its graphics card; a slow phone (a step of 0.25 s); a tab hidden for a minute;
  - a number that can be NaN or a division by nothing; a bone, a take, a file not landed yet; a promise nobody awaits; a listener or a loop left behind after dispose(); a thing given back twice or never;
  - two changes made side by side that each assumed the other's old way (this is where the last hunt found most: 53 faults);
  - A THING THAT WAS THERE AND IS NOT: a line, a sound, a shadow, a prop, a look, one of Chad's own picks (docs/V33.0-E5C5-PLAN.md section 0);
  - a check that can pass by finding nothing (a search, a replace, a list that reads empty).
A FAULT IS PROVED BEFORE IT IS TOLD: default to "refuted", quote today's line, say how a player gets there, and show it (Node, the fixture, a page on a free machine, `node tools/filmcheck/see.mjs`, tools/net). Known and named already: docs/V33.0-E5C5-BUILD.md, docs/V34.0-MERGE-AUDIT.md, docs/v34-notes/, docs/OPEN-ITEMS.md: not told again.
A FAULT PROVED: its smallest mend as a clean diff over the tip, with what it was proved by, into $S/hunt2/mends/<number>.diff, and one line to me. Never two mends in one diff. Commit nothing, push nothing.
MACHINES: `python3 -I tools/farm/farm.py ask` (free machines) for what draws nothing; the second rented machine for what does. This machine's disk is short: nothing large here.
AT THE END: a table of what you found (number, what a player saw, since which build, the mend) and what you looked at beyond the list. Say what you did not check.
