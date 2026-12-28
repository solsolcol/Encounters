# seatpatch.py <chapter in> <chapter out> : the two seats' places and what goes with their heads, on trial
import sys; s=open(sys.argv[1],encoding='utf-8').read()
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:100]); s=s.replace(a,b)
one("seats: { cheryl: [-0.39, 0.1395, 0.8277, 8 * Math.PI / 180], zavier: [0.39, 0.0216, 0.7414, 8 * Math.PI / 180]","seats: { cheryl: [-0.39, 0.0890, 0.8384, 8 * Math.PI / 180], zavier: [0.39, 0.0400, 0.7601, 8 * Math.PI / 180]")
one("her: [-0.39, 1.2, 0.9], him: [0.39, 1.24, 0.9]","her: [-0.39, 1.145, 0.965], him: [0.39, 1.262, 0.895]")
open(sys.argv[2],'w',encoding='utf-8').write(s); print('laid')
