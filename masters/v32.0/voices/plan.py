#!/usr/bin/env python3
"""v32.0 · voices/plan.py: WHICH NODE SAYS WHICH LINE, IN WHICH PASS (plan.json), and each pass's payload for the generator.

The generator's flow has 84 nodes for the lines, each kept to ONE speaker (so a node's voice, model and settings are set
once, in the first pass, and a later pass changes its words only): Master Zavier 45, the others 4 to 6 each. The 246
lines go through them in three passes; a take is matched to its line by its PROMPT (unique a line), so nothing here needs
a node's history.
    python3 -I masters/v32.0/voices/plan.py              writes plan.json (once: an existing plan is kept)
    python3 -I masters/v32.0/voices/plan.py <pass> <a> <b>   prints that pass's update entries a..b (0-based, b excluded) as JSON
    python3 -I masters/v32.0/voices/plan.py nodes <pass> <a> <b>   prints that pass's node ids a..b"""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
P = json.load(open(os.path.join(HERE, 'prompts.json'), encoding='utf-8'))
N = json.load(open(os.path.join(HERE, 'nodes.json'), encoding='utf-8'))
PLAN = os.path.join(HERE, 'plan.json')
SHARE = {'zv': 45, 'bn': 6, 'rs': 6, 'ly': 6, 'ry': 4, 'js': 6, 'ml': 6, 'ds': 5}
EXTRA = ['8nFu7Ed1Qfkv4f7dQArg', 'MNRyplb1NoGUbs9pMmct']      # (the two nodes of the candidate whose voice its owner disabled: free to reuse)


def make():
    nodes = N['free'] + EXTRA
    assert len(nodes) == sum(SHARE.values()) == 84, len(nodes)
    own, i = {}, 0
    for who, n in SHARE.items(): own[who] = nodes[i:i + n]; i += n
    keys = {w: [k for k, v in P.items() if v['who'] == w] for w in SHARE}
    passes = []
    for ps in range(3):
        rows = []
        for who in SHARE:
            ks = keys[who][ps * SHARE[who]:(ps + 1) * SHARE[who]]
            rows += [{'node': own[who][j], 'key': k} for j, k in enumerate(ks)]
        passes.append(rows)
    assert sum(len(p) for p in passes) == len(P), (sum(len(p) for p in passes), len(P))
    json.dump({'own': own, 'passes': passes}, open(PLAN, 'w'), indent=1)
    print('plan written:', [len(p) for p in passes], 'lines a pass')


def entries(ps, a, b):
    Q = json.load(open(PLAN))['passes'][ps][a:b]; out = []
    for q in Q:
        v = P[q['key']]; e = {'node_id': q['node']}
        if ps == 0:
            e['model_id'] = v['model']; e['voice_id'] = v['voice']; e['label'] = 'line ' + v['who']
            if v.get('settings'): e['model_parameters'] = {'voice_settings': v['settings']}
        e['prompt'] = v['prompt']; out.append(e)
    return out


if __name__ == '__main__':
    a = sys.argv[1:]
    if not a:
        if os.path.exists(PLAN): print('plan.json is there: kept', [len(p) for p in json.load(open(PLAN))['passes']])
        else: make()
    elif a[0] == 'nodes':
        Q = json.load(open(PLAN))['passes'][int(a[1])][int(a[2]):int(a[3])]; print(json.dumps([q['node'] for q in Q]))
    else: print(json.dumps(entries(int(a[0]), int(a[1]), int(a[2])), ensure_ascii=False))
