import numpy as np
C = ['Anger', 'Contempt', 'Disgust', 'Fear', 'Happiness', 'Neutral', 'Sadness', 'Surprise']; W = {'ANG': 'Anger', 'DIS': 'Disgust', 'FEA': 'Fear', 'HAP': 'Happiness', 'SAD': 'Sadness'}
A = {a: np.load(f'emo-{a}.npz') for a in ('1052', '1063', '1091', '1001')}
print('%-10s' % 'feeling' + ' '.join('%-26s' % r for r in ('the actor', 'tracker 52', 'my solve', 'my solve + gains', 'resting face, same pose'))); print('           (probability of the acted feeling / most likely reading / arousal)')
for e, n in W.items():
    s = '%-10s' % n
    for r in ('real', 'mp52', 'solve', 'gain', 'rest'):
        y = np.concatenate([A[a][f'{r}|{e}'] for a in A]); s += ' %.2f %-10s %+.2f        ' % (y[:, C.index(n)].mean(), C[int(np.argmax(y[:, :8].mean(0)))], y[:, 9].mean())
    print(s)
R = {r: np.concatenate([A[a][f'{r}|{e}'].mean(0)[None] for a in A for e in list(W) + ['NEU']]) for r in ('real', 'mp52', 'solve', 'gain', 'rest')}
Z = lambda r: R[r] - 0
for r in ('mp52', 'solve', 'gain', 'rest'):
    d = lambda i: np.corrcoef(R['real'][:, i], R[r][:, i])[0, 1]; g = lambda i: np.polyfit(R['real'][:, i], R[r][:, i], 1)[0]; print('%-6s valence: match %.2f size %.2f | arousal: match %.2f size %.2f (24 clips)' % (r, d(8), g(8), d(9), g(9)))
