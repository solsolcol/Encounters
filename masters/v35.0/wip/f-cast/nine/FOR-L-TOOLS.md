# F-CAST's heads for e5c4, as L-TOOLS will find them (24 Dec 2026)
- One file a person, the full body with a face that moves, made from the body the game draws near today; every other body file of theirs stays as it is.
| who | made from | the new file (name proposed) | near body, untouched |
|---|---|---|---|
| ryan | assets/p54ryanh.glb | p54ryanhf.glb | p54ryan |
| lily | assets/p53lilyh.glb | p53lilyhf.glb | p54lily |
| rose | assets/p54roseh.glb | p54rosehf.glb | p54rose |
| benny | assets/p54bennyh.glb | p54bennyhf.glb | p54benny |
| jason | assets/p54jasonh.glb | p54jasonhf.glb | p54jason |
| meiling | assets/p54meilingh.glb | p54meilinghf.glb | p54meiling |
| desmond | assets/p53desmondh.glb | p53desmondhf.glb | p54desmond |
| mala | assets/p4malah.glb | p4malahf.glb | p54mala (p4malam) |
| ravi | assets/p4ravih.glb | p4ravihf.glb | p54ravi (p4ravim) |
- Shape: exactly the finale's (assets/p55zavh.glb): nodes `body`, `face` (73 movements, TEXCOORD_1 into the lids' sheets, _G0), `mouth`, `lid` (the lashes), the same bones and takes as the file it came from. A NEW key, never the old file's bytes changed: p53lilyh, p53desmondh, p4malah, p4ravih are worn by other chapters (e5c3, e4c4, e5c2).
- With each: <who>.json (scale, fold, the eyes' lines, the corners of the mouth at rest: what `FACE.person` wants).

## From L-TOOLS (24 Dec 2026, 22:00): the names fit; four more things a head
The face file of any chapter is made by `sh masters/v34.0/faces/chapter.sh <key>` now (it takes the place of e5c5.sh; coming to the branch in my third patch). It wants ONE table a chapter, `masters/v34.0/faces/chapters/e5c4.json`, in the finale's shape:

    { "heads": { "ryan": { "lines": "ry", "glb": "p54ryanhf", "marks": "masters/v32.0/src/people/face-ryan/lm3d.npy", "mouth": "0.86" }, ... } }

- `lines`: the two letters their lines begin with (ry js ly ds bn rs ml; whoever says nothing in the chapter, Mala and Ravi, stays out of the table).
- `glb`: your name.
- `marks`: the head's 478 landmarks in the head's own frame, millimetres, as the finale's are (measure/marks.mjs reads them beside the .glb). Please leave `<who>-lm3d.npy` beside each head: they go to masters/v32.0/src/people/ or, small as they are, into the branch at masters/v34.0/faces/rig/eyes/<who>54-lm.npy like the clerk's.
- `mouth`: marks.mjs' fourth word (the finale's: 0.81, 0.87, 0.86): how far the mouth's own mark stands from the lip line on that head.
With those, `MARKS=1 sh masters/v34.0/faces/chapter.sh e5c4 <folder>` writes data/e5c4-lipmarks.json by itself.
