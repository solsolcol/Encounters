# emoceil.py: the ceiling of the grey head itself: a full, textbook expression set by hand (Ekman's action units), read by the same reader. If this is not read either, the head's skin is the limit, not the tracker
import numpy as np, ictdraw as D, emo as M, cv2
E = D.EXPN
P = {'Fear (1+2+4+5+20+25)': dict(browInnerUp=1, browOuterUp=.7, browDown=.5, eyeWide=1, mouthStretch=.9, jawOpen=.25, mouthLowerDown=.4),
     'Anger (4+5+7+23)': dict(browDown=1, eyeWide=.4, eyeSquint=.8, mouthPress=.7, noseSneer=.4), 'Anger, teeth (4+5+7+10+25)': dict(browDown=1, eyeWide=.4, eyeSquint=.8, mouthUpperUp=.6, mouthLowerDown=.8, noseSneer=.7, jawOpen=.1),
     'Disgust (9+10+17)': dict(noseSneer=1, mouthUpperUp=.8, browDown=.6, eyeSquint=.6, mouthShrugLower=.5, mouthFrown=.4), 'Sadness (1+4+15)': dict(browInnerUp=1, browDown=.3, mouthFrown=.8, mouthShrugLower=.4, eyeSquint=.3), 'Happiness (6+12)': dict(mouthSmile=1, cheekSquint=1, eyeSquint=.4), 'Surprise (1+2+5+26)': dict(browInnerUp=1, browOuterUp=1, eyeWide=.9, jawOpen=.5), 'rest': {}}
ims = []
for n, d in P.items():
    w = np.zeros(53)
    for k, v in d.items():
        for i, e in enumerate(E):
            if e == k or e[:-2] == k: w[i] = v
    im = D.draw(D.verts(w), 300, 300, s=300 / 19.0, c=np.array([0, -1.2, 0])); y = M.read(im); o = np.argsort(-y[:8])[:3]; print('%-28s' % n, ' '.join('%s %.2f' % (M.C[j], y[j]) for j in o), '| arousal %+.2f' % y[9]); g = D.draw(D.verts(w), 560, 640, s=640 / 25.0, c=np.array([0, -2.2, 0])); g = cv2.cvtColor(g, cv2.COLOR_RGB2BGR); cv2.putText(g, n, (10, 24), cv2.FONT_HERSHEY_SIMPLEX, .6, (255, 255, 255), 1, cv2.LINE_AA); ims.append(g)
cv2.imwrite('../pics/ceiling.png', np.vstack([np.hstack(ims[:4]), np.hstack(ims[4:])]))
