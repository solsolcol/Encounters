D = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/tree/masters/v29.0/parts/'
def edit(name, pairs):
    s = open(D + name, encoding='utf-8').read()
    for a, b in pairs:
        c = s.count(a); assert c == 1, (name, c, a[:140]); s = s.replace(a, b)
    open(D + name, 'w', encoding='utf-8').write(s)
edit('c_yfilm.js', [
 ("{ t: T.land, name: 'land', eye: [OPEN1.land.eye[0], EYE, OPEN1.land.eye[2] - (isNarrow() ? 0.32 : 0.12)], at: [-3.038, 1.229, -2.194],",
  "{ t: T.land, name: 'land', eye: isNarrow() ? [OPEN1.land.eye[0], EYE, OPEN1.land.eye[2] - 0.32] : [OPEN1.land.eye[0], EYE - 0.12, OPEN1.land.eye[2] - 0.12], at: [-3.038, 1.209, -2.194],"),
 ("{ t: T.lock + 0.15, name: 'land', eye: [OPEN1.land.eye[0] + 0.02, EYE, OPEN1.land.eye[2] - (isNarrow() ? 0.28 : 0.1)], at: [-3.038, 1.229, -2.194],",
  "{ t: T.lock + 0.15, name: 'land', eye: isNarrow() ? [OPEN1.land.eye[0] + 0.02, EYE, OPEN1.land.eye[2] - 0.28] : [OPEN1.land.eye[0] + 0.02, EYE - 0.12, OPEN1.land.eye[2] - 0.1], at: [-3.038, 1.209, -2.194],"),
])
print('laid')
