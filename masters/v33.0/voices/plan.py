#!/usr/bin/env python3
"""v33.0 · voices/plan.py: WHICH NODE SAYS WHICH LINE, IN WHICH PASS (plan.json), and each pass's payload for the generator.

Flow UOi3jhTImG2eP7FKHn0q ("e5c5 voices: the finale's 94 lines") holds 20 nodes, each kept to ONE speaker, its voice, model and
settings set when it was made (18 Dec 2026): Master Zavier 8, Cheryl 9, the clerk 2, the driver 1. The 94 lines go through
them in six passes, a pass changing only each node's words; a take is matched to its line by its PROMPT (unique a line).
    python3 -I masters/v33.0/voices/plan.py                   writes plan.json (once: an existing plan is kept)
    python3 -I masters/v33.0/voices/plan.py <pass>            prints that pass's update entries as JSON (prompts only)
    python3 -I masters/v33.0/voices/plan.py nodes <pass>      prints that pass's node ids
    python3 -I masters/v33.0/voices/plan.py keys <pass>       prints that pass's line keys (the sessions' names)"""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
P = json.load(open(os.path.join(HERE, 'prompts.json'), encoding='utf-8'))
PLAN = os.path.join(HERE, 'plan.json')
FLOW = 'UOi3jhTImG2eP7FKHn0q'
OWN = {'zv': ['fWShq6G2P8D63R4BJuK8', 'ozwYn8rzuvrLoc5q2u9d', '8wnUPGz9y1JNiyjFlXzH', 'BAnfHqDPUGWUghI4SId3', 'GebXWeVUbhiR5829XCYr',
              'nGYtQmczeUSmg0SxidtX', 'M4Pz9hjnH13cMZ4QtW2i', 'munlrX0cxZv4itDVASeT'],
       'ch': ['2whd6W0PNVIGO7dCZ0JG', 'xxDZtNkiskiWxTkjjZhn', 'aX4My9a6g9SyxW10YKgx', '8I2UzQpZPmIjjiJI1LAZ', '3efeUSPuZx49FMWtj3nI',
              '8fZUxXm3NhVcxu68cRAq', 'N22Gh4YIhFfStYrFMwAK', '8btTt6AtEve9nxTSr1QC', 'GFk0tM9tbWpBYMxAjaBC'],
       'ck': ['P1bHi0DmQDNhRA0j8nMV', 'EXpO1VP2VUOjCW14tGnO'], 'dr': ['syqewLb0hN8wXkaNJamz']}


def make():
    keys = {w: [k for k, v in P.items() if v['who'] == w] for w in OWN}
    passes = []
    while any(keys.values()):
        rows = []
        for w, nodes in OWN.items():
            ks, keys[w] = keys[w][:len(nodes)], keys[w][len(nodes):]
            rows += [{'node': nodes[j], 'key': k} for j, k in enumerate(ks)]
        passes.append(rows)
    assert sum(len(p) for p in passes) == len(P)
    json.dump({'flow': FLOW, 'own': OWN, 'passes': passes}, open(PLAN, 'w'), indent=1)
    print('plan written:', [len(p) for p in passes], 'lines a pass')


if __name__ == '__main__':
    a = sys.argv[1:]
    if not a:
        if os.path.exists(PLAN): print('plan.json is there: kept', [len(p) for p in json.load(open(PLAN))['passes']])
        else: make()
    elif a[0] in ('nodes', 'keys'):
        Q = json.load(open(PLAN))['passes'][int(a[1])]; print(json.dumps([q['node' if a[0] == 'nodes' else 'key'] for q in Q]))
    else:
        Q = json.load(open(PLAN))['passes'][int(a[0])]
        print(json.dumps([{'node_id': q['node'], 'prompt': P[q['key']]['prompt']} for q in Q], ensure_ascii=False))
