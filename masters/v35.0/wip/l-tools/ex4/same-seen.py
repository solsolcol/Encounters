# same-seen.py <folder of answers> : is `seen` what it was before page.js learned `big`? Every row of the lists held against the same row of the new answers (run from the project's folder)
import json,glob,os,sys
n=m=d=0
for f in sorted(glob.glob(sys.argv[1]+'/*.json')):
    ch,fr=os.path.basename(f)[:-5].rsplit('-',1); J=json.load(open(f)); B=json.load(open(f"tools/filmcheck/{ch}/baseline{'-phone' if fr=='phone' else ''}.json"))['faults']
    K={(k,q['kind'],q['who'],q['t0'],q['note']):q for k,v in J['films'].items() for q in v.get('faults',[])}
    for q in B:
        a=K.get((q['film'],q['kind'],q['who'],q['t0'],q['note'])); n+=1; m+=not a; d+=bool(a) and a.get('seen')!=q.get('seen')
print(f'{n} rows of the lists: {m} not in the answers, {d} seen another number of times (both must be 0)')
