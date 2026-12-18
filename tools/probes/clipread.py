"""tools/probes/clipread.py (v33.0, R12 of docs/V33.0-E5C5-PLAN.md) · READ A CLIP MEASURE: the pairs tools/probes/e5c5clips.mjs
(clipscan ANALYSE over a phase or a film, every few seconds) wrote as JSON lines, one row a pair of things passing into each
other, merged over time: from when to when, how many hits, the two things (a built piece is named by its colour: name it with
tools/probes/e5c5at.mjs), where and how big the overlap is; and every arm seen going into skin (ARM SEEN, armclip.js). A pair
is a LEAD, never a fault: each is photographed and read as a joint or a clip before anything moves (CLAUDE.md, v26.2).
    python3 -I tools/probes/clipread.py <dir of .jsonl> [file.jsonl ...]        (no file: every one in the folder)"""
import json, sys, glob, os
S=sys.argv[1]; files=sys.argv[2:] or sorted(glob.glob(S+'/*.jsonl'))
for f in files:
    f = f if f.startswith('/') else S+'/'+f
    seen={}
    rows=[json.loads(l) for l in open(f)]
    for r in rows:
        if 'pairs' not in r: continue
        for q in r['pairs']:
            a=q['a']['label']; b=q['b']['label']
            if 'person' not in a+b and ('output_unwrapped' in a and 'output_unwrapped' in b and a.split(' #')[0]==b.split(' #')[0]): continue
            key=(a[:44],b[:44])
            at=q['at']; ext=[round(abs(at[1][i]-at[0][i]),2) for i in range(3)]
            if key not in seen: seen[key]=[r['t'], r['t'], q['hits'], ext, [round(v,2) for v in at[0]]]
            else: seen[key][1]=r['t']; seen[key][2]=max(seen[key][2], q['hits'])
        for x in (r['arms'] if isinstance(r['arms'],list) else []):
            if x.get('seen'): print(os.path.basename(f)[:28], 't', r['t'], r['shot'], 'ARM SEEN', x['who'], x['arm'], 'into', x['into'], 'n', x['n'], 'seen', x['seen'], 'depth', x['depth'])
        for x in (r['limbs'] if isinstance(r['limbs'],list) else []):
            print(os.path.basename(f)[:28], 't', r['t'], 'LIMB', json.dumps(x)[:180])
    print('==', os.path.basename(f), len(seen), 'pairs')
    for (a,b),(t0,t1,h,ext,at) in sorted(seen.items(), key=lambda kv:-kv[1][2]):
        print('   t %5.1f-%5.1f hits %5d | %-44s | %-44s | at %s ext %s' % (t0,t1,h,a,b,at,ext))
