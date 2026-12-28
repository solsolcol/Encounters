# s11 (25 Dec 2026, the judge of cut 7: "the boy starts in the same moment as she does, right on her heels, his chin in her hair"; "three dolls in a row": in the mornings they come in one after another, and the last of them while we watch)
import sys; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move')
from lib import rep
F='c_ymorning.js'
rep(F, "ground asks, and each sets off when the one before has made room (0.45 m at the least, middle to middle, whoever stands or walks).", "ground asks, and each waits for the one before to be through the door (DOOR_NEXT) and has room (0.45 m at the least, middle to middle, whoever stands or walks).")
rep(F, "DOOR_ROOM = 0.45, DOOR_FIRST", "DOOR_ROOM = 0.45, DOOR_NEXT = 1.05, DOOR_FIRST")
rep(F, "MORNAT.inside[n], MORNAT.inside[n][2], tIn)), DOOR_ROOM, tIn + 14,", "MORNAT.inside[n], MORNAT.inside[n][2], tIn + DOOR_NEXT * j)), DOOR_ROOM, tIn + 14,")
# the lens stays with the door until he who waits there has come through it: it went in with her and had half a picture of bare wall
rep(F, "It stays with them now, and goes in as Lily does, on her face: D's own way) */\n", "It stays with them now: on Lily's face as she comes in past his eyes, then on Ryan, who waits behind her in the doorway, and in with him) */\n")
rep(F, "if (inAt != null) keys.push(keyAt(inAt + 1.2, 'door', doorClose, headOfN('lily', 0.02), { fp: 46, fd: 38 }));\n", "if (inAt != null) keys.push(keyAt(inAt + 1.2, 'door', doorClose, headOfN('lily', 0.02), { fp: 46, fd: 38 }), keyAt(inAt + 2.35, 'door', doorClose, headOfN('ryan', 0.02), { fp: 50, fd: 41 }), keyAt(inAt + 3.9, 'door', doorClose, headOfN('ryan', 0.02), { fp: 54, fd: 44 }));\n")
rep(F, "if (inAt != null && inAt + 4.4 < T.altar - 1) keys.push(keyAt(inAt + 4.4, 'door', doorClose, [HX - 3.23, 1.36, -1.6], { fp: 55, fd: 45 }));", "const long = inAt == null || inAt + 5.4 < T.altar - 1; if (inAt != null && long) keys.push(keyAt(inAt + 5.4, 'door', doorClose, [HX - 3.23, 1.36, -1.6], { fp: 55, fd: 45 }));")
rep(F, "(and is there as Ryan is, where the shot is longer)", "(and on both, once he is there, where the shot is long enough)")
rep(F, "      keys.push(keyAt(T.altar - 0.01, 'door', doorClose, [HX - 3.2, 1.35, -1.6], { fp: 56, fd: 46 }));\n", "      keys.push(keyAt(T.altar - 0.01, 'door', doorClose, long ? [HX - 3.2, 1.35, -1.6] : headOfN('ryan', 0.02), { fp: 56, fd: 46 }));\n")
rep(F, "[HX - 3.84, -2.25], [HX - 3.96, -1.8]], benny:", "[HX - 3.84, -2.25], [HX - 3.93, -1.8]], benny:")
rep(F, "meiling: [HX - 4.04, -1.42, 0.9]", "meiling: [HX - 4.02, -1.42, 0.9]")
# the soft shade under each of them came and went as they walked over the road's painted light (two sheets of it, clear, drawn in the same turn as the shade: which came first went by how far each lay from the lens)
rep('c_cast.js', "      if (E) P.then.push(() => standEasy(P, R.rest, E));\n", "      if (E) P.then.push(() => standEasy(P, R.rest, E));\n      P.then.push(() => { if (P.blob) P.blob.renderOrder = 3; });                 // (v35.0: their shade is laid over the road's painted light, always: in one turn with it, it came and went under them as they walked)\n")
