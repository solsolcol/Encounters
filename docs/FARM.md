# The harnesses, build by build

Written by `python3 -I tools/farm/farm.py builds` (docs/WORKFLOW.md, "The farm"): every push with a new BUILD number runs them on GitHub's machines by itself. A gap: nothing that test reads had changed since the build before, or its run for that one was still at work. A number: green, in so many seconds, drawn in software. `step`, `cine` and `leak` are not here: they need the rented card.

**Red as they stand:** 
- `walk e5c5` (build 199): RED: exit 1 · page.waitForFunction: Timeout 180000ms exceeded.

| | 195 | 197 | 199 | 200 |
|---|---|---|---|---|
| walk ch3 |  | 154 s | 96 s | 85 s |
| walk e2c1 |  | 154 s | 113 s | 130 s |
| walk e2c2 |  | 154 s | 280 s | 163 s |
| walk e2c3 |  | 137 s | 127 s | 113 s |
| walk e2c4 |  | 137 s | 134 s |  |
| walk e2c5 |  | 137 s | 107 s |  |
| walk e3c1 |  | 146 s | 162 s |  |
| walk e3c2 |  | 146 s | 109 s |  |
| walk e3c3 |  | 146 s | 131 s |  |
| walk e3c4 |  | 105 s | 125 s |  |
| walk e3c5 |  | 105 s | 80 s |  |
| walk e4c1 |  | 105 s | 106 s |  |
| walk e4c2 |  |  | 82 s |  |
| walk e4c3 |  |  | 175 s |  |
| walk e4c4 |  |  | 125 s |  |
| walk e4c5 |  | 147 s | 110 s |  |
| walk e5c1 |  | 147 s | 136 s |  |
| walk e5c2 |  | 147 s | 105 s |  |
| walk e5c3 |  |  | 76 s |  |
| walk e5c4 |  |  | 279 s |  |
| walk e5c5 |  |  | **RED** |  |
| resume | 455 s |  | 344 s |  |
| final | 321 s | 295 s | 217 s |  |
| restart | 297 s | 296 s | 260 s |  |
| inv | 251 s | 267 s | 286 s |  |
| menu | 171 s | 190 s | 193 s |  |
| sound | 167 s | 243 s | 204 s |  |
| tick | 165 s | 158 s | 198 s |  |
| perf | 149 s | 119 s | 128 s |  |
| sanity | 146 s | 128 s | 129 s |  |
| pile | 133 s | 191 s | 168 s |  |
| state | 109 s | 146 s |  |  |
| census | 55 s | 43 s | 58 s |  |
| chapter | 2 s | 1 s |  |  |
| csp | 28 s | 28 s |  |  |
| ghost | 72 s | 55 s |  |  |
| hosted | 67 s | 64 s |  |  |
| motion | 69 s | 44 s |  |  |
| text | 27 s | 29 s |  |  |
| title | 83 s | 142 s |  |  |
