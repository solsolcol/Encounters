# A STAGE: a place made from photographs, with light worked out once (29 Dec 2026, Chad's R320 to R333)

Why it looks real: the shapes are the real place's (from photographs), and its light is followed by a machine with time for it, then kept in pictures. The game draws it with one plain paint: no lamp touches it, a phone does less than for the boxes it stands for.

1. PHOTOGRAPHS of the real place, his own first, kept on the working machine only (/home/user/ref, never committed), described in the set's own head with what they show.
2. THE SET: `masters/up/<chapter>/<name>/<set>.py`, on `kit.py`: boxes, turned things, tubes, letters, rooms from a picture, in the chapter's own metres and axes, so a number read off his film is a number there. A runner with look, bake, out and env: `masters/up/e2c1/tekong/set.py` (copy it).
3. LOOK through his own lens: `/home/user/bpyenv/bin/python <set>.py look <camera>`; then `BACK=1` with the same: every face seen from behind turns bright pink. Nothing pink may be left: the game does not draw such a face, or draws the dark inside behind it.
4. THE LIGHT, on the free machines, about two minutes whatever the size: push, then `/home/user/mpenv/bin/python tools/stage/far.py <set>.py <name> <pages> 6 12`. A capital letter is that page's NIGHT (its own lamps alone: paints with `nlamp`). `ASK=<ask>` brings an ask home again.
5. `<set>.py out` writes its shape, paints and light; `node tools/stage/pack.mjs /home/user/gm/out/<set>.glb /home/user/gm/out/<set>.json assets/ph_<key>.glb`; `<set>.py env` makes what its glass gives back.
6. IN THE CHAPTER: `ctx.props.place(host, 'ph_<key>', { light, shade, night, env, sun, gain, top, fog, with: () => the old things, then: (g, U) => .. })`; `U.hour({ amb, sun, night, lamps })` for an evening. `top` over 1.7 lifts the shade; a paint's `lift` takes that back for what stands under the sky; `grey` keeps a white ceiling white beside coloured seats. Other people's models in it: `ctx.props.dress`, then `ctx.props.stood`.
7. Its key goes in `own` in src/props/credits.json, a borrowed model under its maker's name in `models`.

What bit us: a sign two millimetres off its board fights it (keep 1 cm in a set wider than 50 m); a closed ring needs its first point twice, or two faces share one piece of light; lay old things aside by whole names (`props:sea\b` is not `props:seat`), and keep a group that holds the sky.

A NEW MACHINE: `uv venv -q --python 3.13 /home/user/bpyenv && uv pip install -q --python /home/user/bpyenv/bin/python bpy==5.2.3 numpy pillow scipy oidn`, then `/home/user/bpyenv/bin/python tools/stage/home.py <set>.py models`. Borrowed models: `masters/stage/obja` (find2.py searches, get.py fetches with its credit, look.py photographs), then `node tools/props/prep.mjs`.
