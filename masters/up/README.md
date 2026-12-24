# masters/up · the sixteen chapters that were written by hand in one file, each now made of parts

One folder a chapter (ch1 to ch5, e2c1 to e2c5, e3c1 to e3c5, e4c1). **THE PARTS ARE WHERE THE CHAPTER IS CHANGED** (`masters/up/<key>/parts/*.js`); `src/chapters/...` is made from them and is never edited by hand. Cut on 24 Dec 2026, each proved to the byte: put
together again the parts are the very file that was live. The nine that were always made of parts lie in `masters/v25.0` to `v33.0` and follow the same law.

**THE BUILD HOLDS EVERY ONE OF THE TWENTY-FIVE TO IT**: `tools/assemble.py --same` stands among its checks (tools/build.mjs). A chapter whose file is not what its parts make refuses the build, and says where the two part, which of them was changed, and the command that mends it.

- **A day's work**: change the parts, then `python3 -I tools/assemble.py --chapter e2c5`. Commit both.
- **After any patch is laid**, whatever it touched: `git status --porcelain | cut -c4- | python3 -I tools/assemble.py --touched`. A patch of parts: the file is put together. A patch made against the chapter's file (one from before the cut, or a word from his sheet): its change is laid on the
  parts. The farm and the rented card do this by themselves.
- **The chapter's file was changed by hand**: `python3 -I tools/chapterparts.py take ch5` lays the change on its parts, each line in the part it came from, and proves it. Where the parts hold work of their own it is laid on that work; a place both changed is shown and nothing is written.
- `python3 -I tools/chapterparts.py show e2c5` : its parts, each with its length and first line.
- **A new part**: a file in `parts/` and its name in `order` (chapter.json), where it belongs. A part not in `order` stops everything. A part ends with a line of its own (the next one begins on the line after it).
- **Who owns what**: every part that begins with the lane's name (docs/V35.0-STANDARD.md 3.2): head, look, sounds, world, light, people, cast, faces, films, endings, play, tail. `world_paint*` are the drawn surfaces.
- `ahead` in a chapter.json: its parts hold work that is not in the game yet, and the file is held at the sha1 told there (e5c2 since 24 Dec 2026: Darren's moving face, set aside). The day that work goes in, put the chapter together and take `ahead` out.
- `cuts` in a chapter.json: where the file was cut, by the words each part began with. Read once, on the day of the cut; `python3 -I tools/chapterparts.py --prove` holds all twenty-five chapters against their parts, and the nine against their own old assemblers too.

The nine read their constants from their folder's old `assemble.py` until `python3 -I tools/assemble.py --own <key>` takes them over (the day that chapter's work begins).
