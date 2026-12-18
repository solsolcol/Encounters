#!/usr/bin/env python3
"""v33.0 · sound/sess.py: a run's session ids into sessions.json, by name (the run's own order: each node's takes in turn).
    python3 -I masters/v33.0/sound/sess.py <names comma-separated, in the run's node order> <takes per node> <session ids ...>
A name already holding sessions gets the new ones after its own (its takes' letters run on: c, d ...)."""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); P = os.path.join(HERE, 'sessions.json')
names, k, ids = sys.argv[1].split(','), int(sys.argv[2]), sys.argv[3:]
assert len(ids) == k * len(names), (len(ids), k, len(names))
D = json.load(open(P)) if os.path.exists(P) else {'sessions': {}}
for i, n in enumerate(names): D['sessions'].setdefault(n, []).extend(ids[k * i:k * i + k])
json.dump(D, open(P, 'w'), indent=1); print(len(D['sessions']), 'sounds,', sum(len(v) for v in D['sessions'].values()), 'takes on record')
