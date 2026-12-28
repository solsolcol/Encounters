import sys,re
R=sys.argv[1].rstrip('/')+'/'
p=R+'src/faces/mix.mjs'; s=open(p,encoding='utf-8').read()
a="without = null, low = 1 } = {})"; assert s.count(a)==1; s=s.replace(a,"without = null, low = 1, fresh = 0 } = {})")
i=s.index('export function person({'); m=re.search(r'\blow(: [^,}]+)? \}?;?',s[i:i+2600]); k=s.index('return { seed,',i); e=s.index('}; }',k); print(s[k:e+4][-260:])
r=s[k:e]; assert re.search(r', low\b',r),'no low in what it gives back'; r2=re.sub(r', low\b',', fresh, low',r,count=1); s=s[:k]+r2+s[e:]
a="`low`, 0 to 1: how far down their eyes may go"; assert s.count(a)==1; s=s.replace(a,"`fresh`, seconds: no blink of theirs in the first of a new picture of a film (0: one that would fall on the cut comes three to seven tenths after it): a face one has only just come to is looked at first, and with its eyes shut then it is nobody's; `low`, 0 to 1: how far down their eyes may go")
open(p,'w',encoding='utf-8').write(s); print('ok mix')
p=R+'src/people/himself.mjs'; s=open(p,encoding='utf-8').read(); a="shut: 0, low: 0.30 };"; assert s.count(a)==1; s=s.replace(a,"shut: 0, low: 0.30, fresh: 0.95 };"); open(p,'w',encoding='utf-8').write(s); print('ok self')
p=R+'masters/v32.0/parts/c_zzahim.js'; s=open(p,encoding='utf-8').read()
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:160]); s=s.replace(a,b)
one("const first = [[T.morning, { x: name === 'B' ? HX - 3.85 : HX - 3.8, z: name === 'B' ? 0.05 : -0.45, ry: Math.PI, at: () => HIM54.spot('lily') }], [T.morning + 1.62, null]];","const first = name === 'B' ? [[T.morning, { x: HX - 3.85, z: 0.05, ry: Math.PI, at: () => HIM54.spot('lily') }]] : [[T.morning, { x: HX - 3.8, z: -0.45, ry: Math.PI, at: () => HIM54.spot('lily') }], [T.morning + 1.62, null]];")
i=s.index(", inAt = T.zv54B6 != null"); j=s.index("altar = [[T.altar,",i); print(s[i:j][:330]); s=s[:i]+", "+s[j:]
one("[...first, ...door, ...altar,","[...first, ...altar,"); one("T.balcony == null ? [...first, ...door] :","T.balcony == null ? first :")
one("[T.later + 4.6, HX - 0.75, -0.55]] }], [T.later + 5.02, null]]","[T.later + 4.6, HX - 0.75, -0.55]] }], [T.black, null]]")
one("""    /* the turn's picture from above is not his. In the mornings""","""    /* the turn's picture from above is not his. In the mornings""")
one("(In B the lens backs away before those who come in, over the corner of his altar's cabinet: he stays where he opened the door)","(In B the lens backs away before those who come in, over the corner of his altar's cabinet: he stays where he opened the door, half a metre before Auntie Rose at the nearest)")
open(p,'w',encoding='utf-8').write(s); print('ok zzahim')
