import sys, os, json, numpy as np
F = os.environ.get('FACERIG_DATA') or os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.dirname(os.path.abspath(__file__)) + '/../../../..')      # (FACERIG_DATA: a folder with ict/ict.npz, dump/ and eyes/, where fits and pictures are written too: README)
sys.path.insert(0, R + '/tools/face')
import facedraw as FD
WHO = {'zavier': dict(file='p55zavh', sc=0.87, lm=R + '/masters/v33.0/src/people/face-zavier/lm3d-tall.npy'),
       'cheryl': dict(file='p55cherylh', sc=0.81, lm=R + '/masters/v33.0/src/people/face-cheryl/lm3d.npy'),
       'clerk': dict(file='p55clerk', sc=0.86, lm=F + '/eyes/clerk-lm.npy'), 'ryan': dict(file='t1ryan', sc=0.865, lm=F + '/eyes/ryan-lm.npy'), 'grace': dict(file='t1grace', sc=0.80, lm=F + '/eyes/grace-lm.npy')}
for _k, _v in (json.load(open(F + '/who.json')) if os.path.exists(F + '/who.json') else {}).items(): WHO.setdefault(_k, dict(_v, lm=F + '/eyes/%s-lm.npy' % _k))      # (everyone since: newhead.sh writes them down)
def head(who):
    q = WHO[who]; h = FD.Head(F + '/dump/' + q['file']); h.who = who; h.k = q['sc']
    L = np.load(q['lm']); h.LMM = L; h.LMU = L / q['sc'] - np.array([0, 1, 0]); h.EY = []
    for e in np.load(F + '/eyes/%s.npz' % who, allow_pickle=True)['eyes']:      # (each eye as the face recipe found it: where its paint begins under the upper lid and ends on the lower, its corners, its iris: in the game's metres)
        X = lambda v: np.asarray(v, float) / q['sc'] * h.SC; Y = lambda v: (np.asarray(v, float) / q['sc'] - 1) * h.SC; h.EY.append(dict(xi=float(X(e['xi'])), yi=float(Y(e['yi'])), ir=float(X(e['ir'])), xa=float(X(e['xa'])), xb=float(X(e['xb'])), ex=X(e['ex']), ey=Y(e['ey']), bx=X(e['bx']), by=Y(e['by']), s=e['s']))
    return h      # landmarks: metres of the maker's frame; the file's own units
def centre(h, dy=0.0):
    L = h.LMU * h.SC; c = (L[10] + L[152]) / 2; c = np.array([L[168, 0], c[1] + dy, L[1, 2] - 0.05]); return c
