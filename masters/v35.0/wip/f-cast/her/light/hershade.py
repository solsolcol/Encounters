# hershade.py <tree> · HER MOUTH'S CORNERS AND HER NOSTRILS IN THE TRACED SHADE (25 Dec 2026): the chapter's light says the spots (light.json shade.spots), shade.sh lays them after the last step of a body's shade, and the packed file is given them now, nobody's body being new
import sys, os, json, shutil; R = sys.argv[1].rstrip('/') + '/'; H = os.path.dirname(os.path.abspath(__file__)) + '/'
def wr(f, s): open(R + f + '.new', 'w', encoding='utf-8').write(s); os.replace(R + f + '.new', R + f)
def ed(f, pairs):
    s = open(R + f, encoding='utf-8').read()
    for a, b in pairs: assert s.count(a) == 1, (f, s.count(a), a[:80]); s = s.replace(a, b)
    if f.endswith('.sh'): m = os.stat(R + f).st_mode
    wr(f, s)
    if f.endswith('.sh'): os.chmod(R + f, m)
shutil.copy(H + 'skyspot.mjs', R + 'masters/v34.0/light/skyspot.mjs.new'); os.replace(R + 'masters/v34.0/light/skyspot.mjs.new', R + 'masters/v34.0/light/skyspot.mjs')
SP = [["the lips, left", 0.3366, 0.4764, 0.7409, 0.0266, 0.88], ["the lips, right", 0.6838, 0.4764, 0.7345, 0.0266, 0.88], ["a nostril, left", 0.4391, 0.5878, 0.8629, 0.0377, 0.34], ["a nostril, right", 0.5586, 0.5914, 0.8629, 0.0377, 0.34]]
ed('masters/v33.0/light/light.json', [('"file": "p55sky",\n', '"file": "p55sky",\n  "spots": {\n   "p55cherylh": [\n' + ',\n'.join('    ' + json.dumps(q) for q in SP) + '\n   ]\n  },\n')]); json.load(open(R + 'masters/v33.0/light/light.json'))
ed('tools/light/table.py', [("'eyes': 'around', 'bodies': 'shade'}", "'eyes': 'around', 'bodies': 'shade', 'spots': 'shade'}"), ("'bodies': lambda: '\\n'.join(' '.join(b) for b in P['bodies']),", "'bodies': lambda: '\\n'.join(' '.join(b) for b in P['bodies']), 'spots': lambda: json.dumps(P.get('spots', {}).get(sys.argv[3], []), separators=(',', ':')),"),
 ("#         shade -> the file    bodies -> a line a body", "#         spots <body> -> its spots of shade held up, as skyspot.mjs reads them ([]: none)\n#         shade -> the file    bodies -> a line a body")])
ed('tools/light/shade.sh', [('  node $L/skymend.mjs assets/$b.glb "$o" "$o.u" $M < /dev/null; done < "$W/bodies.txt"', '  node $L/skymend.mjs assets/$b.glb "$o" "$o.u" $M < /dev/null; Q=$($T spots $b); [ "$Q" = "[]" ] || node $L/skyspot.mjs assets/$b.glb "$o" "$Q" < /dev/null; done < "$W/bodies.txt"')])
print('laid')
