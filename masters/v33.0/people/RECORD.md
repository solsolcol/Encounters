# v33.0 · The finale's people: the record (every job id, every measure, every picture's checksum)

## 1 · Cheryl (p55cheryl), the one new person

**Reference** (PROMPTS.txt; 17 Dec 2026; flow TzoL7x8Ukc7cxn5Ik0Yn, two takes, 1,355 ElevenLabs credits each):
cheryl-a1.png sha256 3f5684aaca657c0c…, cheryl-a2.png 5a1b0293187d9043… (masters/v33.0/src/people/refs/, ignored by git). Both opened full
size: his A pose, a neutral face (no smile: e5c4's lesson), hair tucked behind the ears, no glasses, the striped linen
shirt, beige linen trousers, tan sandals. The sandals have an H-shaped strap, a common shape with no mark on it.

**Measured** (tools/probes/apose.py --jitter 5, medians of 50 readings a hand; bars: wrist within 5 degrees, the hand
edge-on, no finger kink over 10, the hand 0.105 to 0.12 of the height):

| take | right wrist | left wrist | worst kink R / L | hand R / L | verdict |
|---|---|---|---|---|---|
| a1 | -12.1 | -10.8 | 7.3 / 7.7 | 0.102 / 0.096 | REFUSED (both wrists, both hands small) |
| a2 | -6.4 | -4.9 | 5.1 / 4.2 | 0.105 / 0.108 | fails on her right wrist |
| a2, right wrist straightened (a2R) | -0.8 | -5.4 (at the bar: -6.7 to -3.6) | 7.6 / 4.2 | 0.104 / 0.107 | at the bar on her left |
| **a2, both wrists straightened (a2w)** | **-0.8** | **-0.1** | **7.3 / 5.0** | **0.107 / 0.107** | **PASS** |

**The mend** (e5c4's Ryan's recipe, masters/v30.0/people/wristfix.py): each hand turned about its wrist by its own
measured bend (right 5.7 degrees, left 4.2), eased over the wrist; 19,525 pixels changed, all inside the two hands'
regions, none in the body's box. Looked at three times its size beside the generated hands: no seam, no warp, the thumb
along the edge, the fingers together. cheryl-a2w.png sha256 8f64e88a340ea74f… is the picture sent to Meshy.

**The model** (masters/v33.0/people/meshy.py, jobs-cheryl.json; image-to-3D at its highest settings, no pose setting):
task 01a285ec-20d0-740f-bc91-3dfc4cf4f9b7, started 17 Dec 2026 (Meshy held 13,133 credits). In the ledger,
masters/v33.0/src/jobs.json. NEXT: the face gate (tools/probes/facegate.mjs), then the rig (FINGERS=0), then her takes.
