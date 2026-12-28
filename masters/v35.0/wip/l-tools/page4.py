import json,os
D='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/tree/'
def edit(path,pairs):
    s=open(D+path,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(path,s.count(a),a[:100]); s=s.replace(a,b)
    open(D+path,'w',encoding='utf-8').write(s)
edit('tools/filmcheck/page.js',[
 ("  const SEATED = C.seated || /Sit|Doze|Cry_Seated|Chair|Lying|Fall|Stand_Up/i, NAMED","  /* (`seated`: who is in a seat, on the ground or falling, and so rightly IN a thing: by the takes' names, or `posture`: the hips lower than 0.74 m over the ground they are on, whatever the take is called) */\n  const HV = V(), HIPY = (P) => { const w = who.find(w => CAST[w] === P), b = w && B[w].hips; return b ? b.getWorldPosition(HV).y - P.group.position.y : 9; };\n  const SEATED = C.seated === 'posture' ? { test: (n, P) => HIPY(P) < 0.74 } : C.seated || /Sit|Doze|Cry_Seated|Chair|Lying|Fall|Stand_Up/i, NAMED"),
 ("!SEATED.test(P.cur || '')","!SEATED.test(P.cur || '', P)"),
 ("X.begin(A0[0], A0[1]);","X.begin(A0[0], C.view ? C.view(NAME, A0[1]) : A0[1]);      // (`view`: the view of play a film is handed, where it begins from it)\n "),
])
for k in ('e5c1','e5c2','e5c3','e5c4'):
    edit('tools/filmcheck/films/%s.js'%k,[("    seen: true, crowd: 0.4,","    seen: true, crowd: 0.4, seated: 'posture',")])
edit('tools/filmcheck/films/e5c1.js',[("    played: (n) =>","    view: (n, s) => /^end/.test(n) ? Object.assign({}, s, { yawPos: null }) : s,      // (an ending begins from where the question left him: with no view of play, its own place at his table)\n    played: (n) =>")])
edit('tools/filmcheck/filmcheck.mjs',[
 ("LISTS = lists(CH);","LISTS = lists(CH), PHONE = process.env.FRAME === 'phone', SUF = PHONE ? '-phone' : '';"),
 ("   CHFILE=<an assembled chapter> reads one","   FRAME=phone steps them as an upright phone frames them (every shot has a lens and often a place of its own there): the same measures, its lists baseline-phone.json, pass-phone.json and last-phone.json beside the others; allow.json is both's.\n   CHFILE=<an assembled chapter> reads one"),
 ("BASED = J('baseline.json', { faults: [] })","BASED = J('baseline' + SUF + '.json', { faults: [] })"),
 ("await BS[i % BROWSERS].newContext({ viewport: { width: 960, height: 540 }, deviceScaleFactor: 1 })","await BS[i % BROWSERS].newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true } : { viewport: { width: 960, height: 540 }, deviceScaleFactor: 1 })"),
 ("LAST = J('last.json', { films: {} }).films","LAST = J('last' + SUF + '.json', { films: {} }).films"),
 ("keep('baseline.json', {","keep('baseline' + SUF + '.json', {"),
 ("if (!LENS) keep('last.json', out);","if (!LENS) keep('last' + SUF + '.json', out);"),
 ("if (ok) keep('pass.json', {","if (ok) keep('pass' + SUF + '.json', {"),
 ("no new fault (' + known + ' known, ' + meant + ' meant); pass.json written for '","no new fault (' + known + ' known, ' + meant + ' meant); pass' + SUF + '.json written for '"),
 ("films = [], LONGP = null; const out = { chapter: CH, asset,","films = [], LONGP = null; const out = { chapter: CH, ...(PHONE ? { frame: 'phone' } : {}), asset,"),
])
os.makedirs(D+'tools/filmcheck/e5c2',exist_ok=True)
W=lambda why,**k: dict(k,why=why)
sh="Chad, 5 Dec 2026 (R34 of docs/V30.0-E5C2-PLAN.md): \"When darren starts to flip his eyes, his body should have some shaking\": from the moment his eyes roll up to the film's end he shakes, by the chapter's own hand"
run="Chad (R116 of docs/V30.0-E5C2-PLAN.md): \"when player runs back to the shop, it should have a more natural camera shake and bob that looks like running\": his eyes as he runs"
A=[]
for part in ('head','hips','handL','handR'):
    A.append(W(sh,film='turn',kind='buzz',who='darren',note=part,t0=26.4,t1=42.3,worst=22))
for part,w in (('head',31),('hips',31)):
    A.append(W(sh,film='turn',kind='snap',who='darren',note=part,t0=26.6,t1=42.2,worst=w))
A.append(W(run,film='endD',kind='lens',who='the camera',note='its way, m/s changed in a frame',t0=32.9,t1=36.4,worst=0.7))
A.append(W(run,film='endD',kind='lens',who='the camera',note='its look, degrees/s changed in a frame',t0=32.9,t1=36.3,worst=40))
open(D+'tools/filmcheck/e5c2/allow.json','w',encoding='utf-8').write(json.dumps(A,ensure_ascii=False,indent=1)+'\n')
