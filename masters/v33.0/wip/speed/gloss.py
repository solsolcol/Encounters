import json
b='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/speed/'
G={'e4sedanfar':6,'e4suvfar':6,'w55taxi':6,'e4moto':2,'w55foodcart':4,'w55plant':1.5,'w55sofa':2,'w55chair':2,'w52chair':2,'w52napkin':2,'e4phone':2,'w55wires':2,'w55mstand':2,'w55tuk':4,'w55bus':4,'w55grill':3,'w55fruit':3,'w55trash':2}
L=json.load(open(b+'cuts.json'))
for r in L:
    if r['key'] in G: r['gloss']=G[r['key']]
json.dump(L,open(b+'cuts.json','w'),indent=1)
open('/home/user/Encounters/masters/v33.0/props/cuts.json','w').write('[\n'+',\n'.join(' '+json.dumps(r) for r in L)+'\n]\n')
p='/home/user/Encounters/tools/cutlists.mjs'; s=open(p,encoding='utf-8').read()
def rep(a,c):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,c)
rep("d: S.shape ? 1 : 0 }, toM ?","d: S.shape ? 1 : 0, g: S.gloss || 1 }, toM ?")
rep('"min": 2000, "tall": <metres, a skinned body\'s> }] */','"min": 2000, "tall": <metres, a skinned body\'s>, "gloss": <how many times stricter the picture is> }]\n   (GLOSS, found by the first proof, tools/probes/e5c5same.mjs: a car\'s paint mirrors the street, and a cut that strayed under a third of a pixel still turned its surface by a degree or two, enough to\n   move the lights in its rear window. So a shining thing asks for its lighter level only that many times farther off; the soft focus\'s depth has no shine and takes it at once.) */')
open(p,'w',encoding='utf-8').write(s)
p=b+'parts/b_world.js'; s=open(p,encoding='utf-8').read()
rep("w: u.w || 0, d: !!u.d, lv: [] });","w: u.w || 0, d: !!u.d, gl: u.g || 1, lv: [] });")
rep("d: G.r.d, i: 0, was: 0, k: G.r.k });","d: G.r.d, gl: G.r.gl, i: 0, was: 0, k: G.r.k });")
rep("cutTo(q, cutPick(q, K, CUT55.px, E)); }\n    /* the soft focus's","cutTo(q, cutPick(q, K, CUT55.px / q.gl, E)); }   // (gl: a shining thing, stricter by so many times: what it mirrors shows a turn of its surface no outline does)\n    /* the soft focus's")
open(p,'w',encoding='utf-8').write(s); print('gloss in')
