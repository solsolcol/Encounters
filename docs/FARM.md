# The harnesses, build by build

Written by `python3 -I tools/farm/farm.py builds` (docs/WORKFLOW.md, "The farm"): every push with a new BUILD number runs them on GitHub's machines by itself. A gap: nothing that test reads had changed since the build before, or its run for that one was still at work. A number: green, in so many seconds, drawn in software. `step`, `cine` and `leak` are not here: they need the rented card.

**Red as they stand:** 
- `hud` (build 199): RED: exit 1 · a phone is a phone whatever it says (951 s): phonetest: 11 check(s) FAILED
- `walk e5c5` (build 202): RED: exit 1 · page.waitForFunction: Timeout 180000ms exceeded.

| | 199 | 200 | 202 | 203 |
|---|---|---|---|---|
| hud | **RED** |  |  |  |
| walk ch3 | 96 s | 85 s |  |  |
| walk e2c1 | 113 s | 130 s |  |  |
| walk e2c2 | 280 s | 163 s |  |  |
| walk e2c3 | 127 s | 113 s |  |  |
| walk e2c4 | 134 s | 146 s |  |  |
| walk e2c5 | 107 s | 105 s |  |  |
| walk e3c1 | 162 s | 141 s |  |  |
| walk e3c2 | 109 s | 87 s |  |  |
| walk e3c3 | 131 s | 122 s |  |  |
| walk e3c4 | 125 s | 103 s |  |  |
| walk e3c5 | 80 s | 111 s |  |  |
| walk e4c1 | 106 s |  |  |  |
| walk e4c2 | 82 s |  |  |  |
| walk e4c3 | 175 s |  |  |  |
| walk e4c4 | 125 s |  |  |  |
| walk e4c5 | 110 s |  |  |  |
| walk e5c1 | 136 s |  |  |  |
| walk e5c2 | 105 s |  |  |  |
| walk e5c3 | 76 s |  |  |  |
| walk e5c4 | 279 s |  |  |  |
| walk e5c5 | **RED** |  | **RED** |  |
| resume | 344 s |  | 501 s | 358 s |
| final | 217 s |  |  | 203 s |
| restart | 260 s |  |  | 203 s |
| inv | 286 s |  |  | 308 s |
| menu | 193 s |  |  | 191 s |
| sound | 204 s |  |  | 160 s |
| tick | 198 s |  |  |  |
| perf | 128 s |  |  |  |
| sanity | 129 s |  |  |  |
| pile | 168 s |  |  |  |
| state | 115 s |  |  |  |
| census | 58 s |  |  |  |
| chapter | 1 s |  |  |  |
| csp | 27 s |  |  |  |
| ghost | 46 s |  |  |  |
| hosted | 69 s |  |  |  |
| motion | 67 s |  |  |  |
| text | 26 s |  |  |  |
| title | 147 s |  |  |  |
