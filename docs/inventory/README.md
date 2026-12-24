# docs/inventory · what each older chapter held before anybody touched it

Chad, R241 and R242 (24 Dec 2026): *"You should not remove or delete anything from the older chapters, but you can add to them"*; *"you can add more things or new things or improve, enhance, refine, upgrade, but not delete or remove anything"*. These files hold it.
- `<chapter>.json` is that chapter's BEFORE, from the live build 199. FROM ITS CODE AND FILES: every word and number of its page and code; every film with its length and each line and sound in it with its second; every game with its numbers; every order and award, phase, thing to press; each sound and spoken line with its length;
  its tables; its files; its people with their bones and takes. FROM THE CHAPTER AS IT RUNS (`stage`): in each phase the order on the screen, what can be pressed, what it says, whether it answers, who stands where; every prop and light by name; every film's true length, its shots, who is seen in it and how long.
- `<chapter>.cells` is its ROOM BY THE SPACE IT FILLS (tools/cells.mjs, HUNT-GONE's): the 10 cm cubes (20 in the largest places, a metre for roads and walls) that the surface of every still thing passes through, all phases together, seen or hidden. A cup merged into one mesh with fifty others has no name to miss; the space it left is empty.
- `allow.json`: what may go, with his own words.

    node tools/inventory.mjs                      the twenty-four against the tree: a few seconds, and the build runs it: words, films, cues, lines, games, files, takes
    node tools/inventory.mjs e5c4 --run           one chapter with its running stage and its room: 10 s to a minute and a half, from the build in dist/ (--dist <folder> another). BEFORE A PIECE OF THAT CHAPTER IS HANDED IN. The first time on a machine it fetches one package to ~/.cache/enc-net
    node tools/inventory.mjs --prove e4c4         takes one of each kind out of a throwaway copy: each must be caught
    node tools/inventory.mjs e5c4 --write --run   writes the BEFORE again. NEVER to make a red go away: only when what was ADDED is live and he has seen it, so that it too can no longer go

GONE or shorter stops (exit 1). ADDED is counted and welcome. MOVED (a cue's second, a person's place, a prop) is told and does not stop. **What may go stands in `allow.json` with his own words beside it, or it does not go**: `{ "e5c3": [{ "what": "<the finding's own line, or its beginning and a *>", "his": "R26 of docs/V31.0-E5C3-PLAN.md: ..." }] }`.
A prop made better (a new model in the old one's place) leaves the old one's edges empty: the same line, with R242's words, and the two pictures that show it is better. A table that goes from a chapter into a shared module: `"his": "R241 kept: moved whole to src/people/seat.mjs, tools/net says nothing of the game changed"`.
WHAT IT CANNOT SEE: a thing still there and no longer drawn, a sound at no volume, somebody behind a wall, a colour, a light's strength, how a thing moves: tools/net (moment by moment), the motion check and the two pictures side by side are for that. A name put together in code is listed under `namesBuilt` as its beginning. A still thing smaller than
about 25 cm that is merged with others.
