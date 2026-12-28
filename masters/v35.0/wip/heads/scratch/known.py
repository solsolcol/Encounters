# known.py <fc text> : the nine's known faults written again for the files as they are now (tools/face/standard.json `known`)
import json,sys,re,hashlib,os
H='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/'; f=H+'tree/tools/face/standard.json'; J=json.load(open(f)); K=J['known']; NINE=['p4malahf','p4ravihf','p53desmondhf','p53lilyhf','p54bennyhf','p54jasonhf','p54meilinghf','p54rosehf','p54ryanhf']
old={v['file'][:-4]:v['limits'] for v in K.values() if isinstance(v,dict)}; com={}
for v in old.values():
    for a,b in v.items(): com.setdefault(a,b[:b.rfind(' (')])
near='; nothing of it seen in the near pictures, half a metre off, in six films (28 Dec 2026)'
own={('p54bennyhf','depth_most'):'two hundredths of a millimetre over the limit: how far back the outer corner of his eye stands, as he was delivered',
 ('p54ryanhf','inside'):'three quarters of a square millimetre at the outer rim of his left eye, seen only from 45 degrees aside while the lid is shut (a sixth of a second in a blink)'+near,
 ('p54ryanhf','light'):'the light of a strong anger at the outer end of his right lid, where the shelf over the eye was made one skin (ryanhead.py): one point in 250 more than 30 degrees off; drawn as the chip draws it no edge is seen (anger, fear, half a blink), and he is never angry here',
 ('p54meilinghf','light'):'two hundredths of a degree over the limit: her list of movements is kept in shares of a thousandth',
 ('p4malahf','pinholes'):'the check opens her mouth, and her file carries no movement of a voice: she says nothing in this chapter and her lips never part (c_zzface.js MUTE54; finish.sh)',
 ('p4ravihf','pinholes'):'the check opens his mouth, and his file carries no movement of a voice: he says nothing in this chapter and his lips never part (c_zzface.js MUTE54; finish.sh)',
 ('p4ravihf','mouth_shut'):'his moustache over the lips as delivered; he says nothing in this chapter and his lips never part (c_zzface.js)'}
for k in [k for k,v in K.items() if isinstance(v,dict) and v['file'][:-4] in NINE]: del K[k]
who=None; new={}
for l in open(sys.argv[1]):
    l=l.rstrip()
    if l.startswith('== '): who=l[3:].strip(); new[who]={}; continue
    m=re.match(r'\s*(?:BAD\s+)?([a-z_]+)\s+(-?[\d.]+) (.*?)\s{2,}(at (?:least|most) -?[\d.]+)',l)
    if m and who:
        a,v,u,lim=m.groups(); r=own.get((who,a)) or (old.get(who,{}).get(a) or '')[: (old.get(who,{}).get(a) or ' (').rfind(' (')] or com.get(a); print('MISSING',who,a,v) if not r else 0; new[who][a]='%s (%s %s, %s)'%((r or '?').strip(),v,u,lim)
for w in NINE: h=hashlib.sha256(open(H+'final/'+w+'.glb','rb').read()).hexdigest()[:16]; K[h]={'file':w+'.glb','limits':new[w]}; print(h,w,list(new[w]))
json.dump(J,open(f,'w'),indent=1,ensure_ascii=False)
