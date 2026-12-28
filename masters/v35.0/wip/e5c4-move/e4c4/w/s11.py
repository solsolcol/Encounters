# s11: ending B's throw seen on a phone too: his eyes go to it and then the water flies (the throw and all that follows from it 0.2 s later), and up after it in one move, no stop on the way
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib4 import rep
U='c_ufilm.js'
rep('z_tail.js', "B: { throw: 0.15, ml1: 0.25, splash: 0.62, wild: 0.65,", "B: { throw: 0.35, ml1: 0.25, splash: 0.82, wild: 0.85,")
rep(U, "          { t: E.splash + 0.95, name: 'burn', eye: B_LURCH, at: [B_SPC[0] - 0.05, 1.76, B_SPC[2]], fp: 60, fd: 54 },\n          { t: E.wail, name: 'wild',",
"          /* (v35.0: up after it in one move as it burns and tears itself off her: there was a stop on the way, half a second in) */\n          { t: E.wail + 0.1, name: t < E.splash + 0.6 ? 'burn' : 'wild',")
rep(U, "P.group.position.z = MALA_T.z + 0.10 * w; }", "P.group.position.z = MALA_T.z + 0.08 * w; }")
rep(U, "and 8 cm less far back than at first", "and 10 cm less far back than at first")
