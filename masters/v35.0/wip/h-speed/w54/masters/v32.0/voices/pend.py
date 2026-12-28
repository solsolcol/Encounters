#!/usr/bin/env python3
"""v32.0 · voices/pend.py: THE RUNS STARTED AT THE GENERATOR AND NOT YET FETCHED, KEPT ON DISK.

A restart of the machine loses the session ids of a run from the session (15 Dec 2026: four restarts in
one turn). Each run's ids are written here the moment it starts and taken out once fetchp has its takes.

  pend.py add <batch> <id> <id> ...     keep a run's session ids
  pend.py done <batch>                  the run's takes are on disk: forget it
  pend.py state <words...>              a line saying where the passes stand
  pend.py                               print what is kept (20 ids a line, as a status poll takes them)
"""
import json, os, sys
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pending.json')

def load():
    try:
        return json.load(open(P))
    except Exception:
        return {'about': 'session ids of runs started at the generator and not yet fetched', 'batches': {}}

def main(a):
    D = load()
    if a and a[0] == 'add':
        D['batches'][a[1]] = a[2:]
    elif a and a[0] == 'done':
        for b in a[1:]:
            D['batches'].pop(b, None)
    elif a and a[0] == 'state':
        D['state'] = ' '.join(a[1:])
    else:
        print('state:', D.get('state'))
        for b, ids in D['batches'].items():
            for i in range(0, len(ids), 20):
                print(b, json.dumps(ids[i:i + 20]))
        return 0
    open(P, 'w').write(json.dumps(D, indent=1) + '\n')
    print('kept:', {b: len(v) for b, v in D['batches'].items()}, '|', D.get('state'))
    return 0

if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
