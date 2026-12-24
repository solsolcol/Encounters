# The harnesses, build by build

Written by `python3 -I tools/farm/farm.py builds` (docs/WORKFLOW.md, "The farm"): every push with a new BUILD number runs them on GitHub's machines by itself. A gap: nothing that test reads had changed since the build before, or its run for that one was still at work. A number: green, in so many seconds, drawn in software. `step`, `cine` and `leak` are not here: they need the rented card.

**Red as they stand:** 
- `leak` (build 197): RED: exit 1 · ERR leak promise broken: geoFlat (2.88 pieces a cycle stay; green on 195)

| | 195 | 197 |
|---|---|---|
| walk ch3 |  | 154 s |
| walk e2c1 |  | 154 s |
| walk e2c2 |  | 154 s |
| walk e2c3 |  | 137 s |
| walk e2c4 |  | 137 s |
| walk e2c5 |  | 137 s |
| walk e3c1 |  | 146 s |
| walk e3c2 |  | 146 s |
| walk e3c3 |  | 146 s |
| walk e3c4 |  | 105 s |
| walk e3c5 |  | 105 s |
| walk e4c1 |  | 105 s |
| walk e4c5 |  | 147 s |
| walk e5c1 |  | 147 s |
| walk e5c2 |  | 147 s |
| leak | 592 s | **RED** |
| resume | 455 s |  |
| final | 321 s | 295 s |
| restart | 297 s | 296 s |
| inv | 251 s | 267 s |
| menu | 171 s | 190 s |
| sound | 167 s | 243 s |
| tick | 165 s | 158 s |
| perf | 149 s | 119 s |
| sanity | 146 s | 128 s |
| pile | 133 s | 191 s |
| state | 109 s | 146 s |
| census | 55 s | 43 s |
| chapter | 2 s | 1 s |
| csp | 28 s | 28 s |
| ghost | 72 s | 55 s |
| hosted | 67 s | 64 s |
| motion | 69 s | 44 s |
| text | 27 s | 29 s |
| title | 83 s | 142 s |
