D = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/tree/masters/v29.0/parts/'
def edit(name, pairs):
    s = open(D + name, encoding='utf-8').read()
    for a, b in pairs:
        c = s.count(a); assert c == 1, (name, c, a[:140]); s = s.replace(a, b)
    open(D + name, 'w', encoding='utf-8').write(s)
edit('c_yfilm.js', [
 ("{ t: T.land, name: 'land', eye: [OPEN1.land.eye[0], EYE, OPEN1.land.eye[2] - 0.32], at: [-3.06, 1.29, -2.385], atP: [-3.2, 1.42, -2.332], fp: 60, fd: 44, cut: true },",
  "{ t: T.land, name: 'land', eye: [OPEN1.land.eye[0], EYE, OPEN1.land.eye[2] - (isNarrow() ? 0.32 : 0.12)], at: [-2.993, 1.237, -2.215], atP: [-3.2, 1.42, -2.332], fp: 60, fd: 48.5, cut: true },"),
 ("{ t: T.lock + 0.15, name: 'land', eye: [OPEN1.land.eye[0] + 0.02, EYE, OPEN1.land.eye[2] - 0.28], at: [-3.06, 1.29, -2.385], atP: [-3.2, 1.42, -2.332], fp: 58.5, fd: 43.4 },",
  "{ t: T.lock + 0.15, name: 'land', eye: [OPEN1.land.eye[0] + 0.02, EYE, OPEN1.land.eye[2] - (isNarrow() ? 0.28 : 0.1)], at: [-2.993, 1.237, -2.215], atP: [-3.2, 1.42, -2.332], fp: 58.5, fd: 47.8 },"),
 ("""The lens goes with him and stays on the two of them until the door begins to open, and
           only then goes to it: it was sliding off his face all through his line, and on a phone he spoke it out of the picture) */""",
  """The lens stands a step further back, so his arm is in the picture as it goes to
           the door, and stays on him until the door begins to open, and only then goes to it: it was sliding off his face all through his line, and on a phone he spoke it half out of the picture) */"""),
])
print('laid')
