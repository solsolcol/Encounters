import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:170]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('masters/v32.0/parts/c_zzahim.js',[
 ("    /* (at his altar in all four mornings he stands still and faces it: looks down at the bowl, and at half of it up at the Buddha) */\n    const himAltar54 = (T) => (T.altar == null || T.balcony == null ? [] : [[T.altar, (T.altar + T.balcony) / 2, [HIS.altar.x + 0.2, HIS.altar.top + 0.08, HIS.altar.z - 0.03]], [(T.altar + T.balcony) / 2, T.balcony, [HX - 4.28, 1.35, 0.35]]]);",
  "    /* (at his altar in all four mornings he stands still and faces it: looks at the Buddha's hands, and at half of it up into his face. Never down at the bowl: seen from in front a man who looks at a table is a man asleep) */\n    const himAltar54 = (T) => (T.altar == null || T.balcony == null ? [] : [[T.altar, (T.altar + T.balcony) / 2, [HX - 4.28, 1.46, 0.35]], [(T.altar + T.balcony) / 2, T.balcony, [HX - 4.28, 1.64, 0.35]]]);\n    /* THE FENCE, ELEVEN SECONDS ON HIS FACE (T.zv54f2: \"Don't call out. We came, we saw the outside. Enough.\"): what he says he says to Jason; at \"Enough.\" his eyes leave him and go up to the window it looks out of (c_yfilm.js FENCE: the lens that was up there), and stay. He feels it, and tells nobody: the inner brow, a breath held, a swallow, the lips shut on it (R184: small, and all of it his) */\n    const HIMHOUSE54 = [-22.9, 13.4, -157.7], himFence54 = (T) => [[T.zv54f2 - 0.2, T.zv54f2 + 4.45, 'jason'], [T.zv54f2 + 4.45, T.js54f3 - 0.16, HIMHOUSE54]];\n    const himFeels54 = (T) => { const u = T.zv54f2 + 4.6, e = T.js54f3 - 0.2; return [{ t: u + 0.25, to: e, a: 0.9, b: 0.6, v: { browInnerUp: 0.30, browDownLeft: 0.12, browDownRight: 0.12 } }, { t: u + 0.55, to: u + 1.75, a: 0.6, b: 0.7, v: { jawOpen: 0.06, mouthFunnel: 0.04 } }, { t: T.zv54f3 + 1.05, name: 'swallow', k: 1 }, { t: T.zv54f3 + 2.0, to: e, a: 0.7, b: 0.6, v: { mouthPressLeft: 0.20, mouthPressRight: 0.20 } }]; };"),
 ("zv54C3: [[0, 'ryan'], [1.7, 'lens']]", "zv54C3: [[0, 'ryan'], [1.75, 'jason'], [3.6, 'lily']]"),
 ("D: himAltar54,", "D: himAltar54, fence: himFence54,"),
 ("deeds: { open: (T) => [", "deeds: { fence: himFeels54, open: (T) => ["),
])
ed('src/people/him.mjs',[
 ("a[1] < -0.05 ? N.slackP * 0.25 : N.slackP);", "a[1] < -0.05 ? N.slackP * 0.25 : a[1] > 0.12 ? N.slackP * 2.4 : N.slackP);"),
 ("(down at somebody shorter his head goes all the way: eyes left low in a level head were read as asleep)", "(down at somebody shorter his head goes all the way: eyes left low in a level head were read as asleep; UP it goes less than his eyes: eyes that go up in a head that hardly does are the one feeling three readers could name)"),
])
