# masters/up · the sixteen chapters written by hand in one file, and how each is cut into parts

One folder a chapter (ch1 to ch5, e2c1 to e2c5, e3c1 to e3c5, e4c1): `chapter.json` says where it is cut, by the words each part begins with (never by a line's number). The parts themselves are made the day the chapter's work begins, not before: until
then `src/chapters/...` is still the file one edits.

- `python3 -I tools/chapterparts.py show e2c5` : the parts it would be cut into.
- `python3 -I tools/chapterparts.py split e2c5` : cuts it into `masters/up/e2c5/parts/*.js` and proves them the file to the byte. FROM THEN ON THE PARTS ARE CHANGED, and `python3 -I tools/assemble.py --chapter e2c5` makes `src/chapters/e2/e2c5.js`, which is
  never edited by hand again. Commit the parts with the message naming the split; nothing else in that commit.
- A new part: a file in `parts/` and its name in `order`, where it belongs. A part not in `order` stops the assembly.
- Who owns what: every part that begins with the lane's name (docs/V35.0-STANDARD.md 3.2): head, look, sounds, world, light, people, cast, faces, films, endings, play, tail. `world_paint*` are the drawn surfaces.
- `python3 -I tools/chapterparts.py --prove` : all twenty-five chapters, to the byte. `python3 -I tools/assemble.py --same` : is every chapter that has parts still what its parts make? (e5c2's are ahead of it since 24 Dec 2026: Darren's moving face, set aside.)

The nine that were always made of parts are told in `masters/v25.0` to `v33.0/chapter.json`, which reads its constants from that folder's old `assemble.py` until `python3 -I tools/assemble.py --own <key>` takes them over (the day that chapter's work begins).
