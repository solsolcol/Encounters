import sys, pathlib
p=pathlib.Path(sys.argv[1])/'docs/FARM.md'; s=p.read_text(encoding='utf-8')
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
rep("and each touched chapter's that has a table), every chapter's data and names, the text. With neither the tree nor a rented machine touched.",
    "and each touched chapter's that has a table), every chapter's data and names, the text. With neither the tree nor a rented machine touched.\n  OF AN OLDER CHAPTER'S PIECE ALSO THAT NOTHING IN IT IS GONE (R241, R242: `inventory e5c4`, `tools/inventory.mjs` with its phases, its films and its rooms as they run, 10 to 75 s a chapter, no browser): what went by accident is red, by name. What is meant to go stands in `docs/inventory/allow.json` with his own words beside it, IN THE SAME PATCH.")
rep("A test whose turn comes after a newer build has been pushed leaves itself to it;",
    "A test whose turn comes after a newer build has been pushed leaves itself to it. And the inventory of the older chapters, an episode a machine, when a chapter's own files, what is kept of it or the list of what may go have changed since it was last held (how the ENGINE draws and moves them is the net's, on every build);")
p.write_text(s,encoding='utf-8'); print('page')
