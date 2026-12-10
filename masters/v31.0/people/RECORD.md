# v31.0 · Episode 5 chapter 3 · THE PEOPLE (Desmond, Pim, Auntie Lily): every job, take, measure and fault

Made up: no real person's face or name went to a picture service. Each body is the whole Meshy flow, his way (CLAUDE.md
v26.0, v29.0 R35 to R55; docs/V31.0-E5C3-BUILD.md §2): a GPT Image reference in his A pose, measured by
tools/probes/apose.py, LOOKED AT full size by me, then Meshy image-to-3D with no pose setting, rigged with no finger
bones, Meshy's own takes.

## 1 · The reference pictures (10 Dec 2026)

ElevenLabs flow UIMZpJ1klio3fptOV4xx ("e5c3 people references (A pose)"), gpt-image-2.6-sunburst, quality max, 2K, 2:3,
background opaque, 4 variations each, priced first (16,256 credits for the twelve; 1,355 a picture). The prompts word
for word: masters/v31.0/people/PROMPTS.txt (Darren's of chapter 2 with only the person changed).
- Desmond, node XPGH6mByJTMyxSmuTrDH: generations ZfsP4zIsWpeXVGlSAn1P, wnq0deuGeE2TaKe4qutJ, HjOYJ1y13hNo07fe3QLm,
  HqrgIdVY70avw6QWzkRN
- Pim, node lIpe8C4eQlDUCbZ9SJp5: g5r51Vr7keyvnVBCcYul, eBAPJbm1BNWecHVYHy9z, n7cDyJ0DO4xCLquIUinJ, CRH4pLkzXO8kjDvaxlZF
- Auntie Lily, node trEr5UVmyUFksPDNKIwh: I3TC0a4RIcXDuevlOq3Z, dzgaKiujJ8DnUCyLAA0P, WgZfkfHz8XfhQ89rFleY,
  eAqThGHB6FNYESQIr1eG
(One outfit for Lily, the plan's §4 made one body: a loose lavender T-shirt and long grey cotton trousers, her clothes
both for the night in ending B and for breakfast in ending D.)

MEASURED (tools/probes/apose.py; right / left; the bar: wrist within 5, width/length <= 0.25, kink <= 10, hand 0.105 to
0.12 of the height; MediaPipe's models fetched into the scratch folder, the picture only read here):
  desmond-a1  wrist  0.8 / -1.8   w/l 0.13 / 0.23   kinks <= 5 / <= 7    hand 0.112 / 0.108   PASS
  desmond-a2  wrist -6.0 / -6.6   w/l 0.11 / 0.14   kinks <= 9 / <= 4    hand 0.113 / 0.107   FAIL (wrists)
  desmond-a3  wrist -2.1 / -1.3   w/l 0.10 / 0.17   kinks <= 9 / <= 4    hand 0.112 / 0.107   PASS
  desmond-a4  wrist -6.1 / -4.8   w/l 0.04 / 0.21   kinks <= 11 / <= 10  hand 0.107 / 0.105   FAIL (right wrist, a kink)
  pim-a1      wrist -2.0 / -4.5   w/l 0.10 / 0.03   kinks <= 5 / <= 1    hand 0.107 / 0.108   PASS
  pim-a2      wrist -7.6 / -9.6                                          hand 0.110 / 0.100   FAIL
  pim-a3      wrist -7.5 / -8.6                                          hand 0.103 / 0.104   FAIL
  pim-a4      wrist -4.7 / -2.1   w/l 0.11 / 0.13   kinks <= 5 / <= 5    hand 0.107 / 0.107   PASS
  lily-a1     wrist -3.9 /  1.8   w/l 0.04 / 0.21   kinks <= 8 / <= 5    hand 0.114 / 0.110   PASS
  lily-a2     wrist -7.9 / -8.6                                          hand 0.107 / 0.111   FAIL
  lily-a3     wrist -4.8 / -5.5                                          hand 0.107 / 0.113   FAIL (left wrist)
  lily-a4     wrist -8.8 / -8.3   w/l 0.20 / 0.30                        hand 0.107 / 0.104   FAIL
LOOKED AT full size by me (whole, then both hands at three times): desmond-a1 (glasses, worried face, the navy T-shirt,
grey shorts, white hotel slippers; each hand edge-on, the thumb along its upper edge, the fingers straight and together,
the wrists in line), pim-a1 (bun, pale blue blouse with a blank white badge, navy skirt, black shoes; the hands the
same), lily-a1 (grey curls, lavender T-shirt, grey trousers, dark blue rubber slippers; the hands the same). Untouched
by code (no wrist turned). Chosen: desmond-a1, pim-a1, lily-a1.

## 2 · Meshy image-to-3D (10 Dec 2026), at its highest, no pose setting, ONCE each (masters/v31.0/people/meshy.py model
masters/v31.0/people/jobs-c1.json; Meshy read 537 before)
- desmond 01a25ea5-6147-75f4-8b59-16c71bcb09f4 · pim 01a25ea5-6afb-7583-8efe-0bc2b3c4d801 · lily 01a25ea5-757b-72c2-8e6c-cc0b6e19ad0a
f5c2da4917889011f0deb9dd0468d9aabcd8c49ebfcddb71a771a97793d1c446  desmond-a1.png
851cdf2ba06c17e4452abd51c9d43ac0090c6a536c1371a6d11d501b76ec10cd  pim-a1.png
c27388c3625901d6cfd2f98d118c0cb9ee9fc0369b4899647254bc6a267f4367  lily-a1.png

## 3 · Rigged and given Meshy's own takes (10 Dec 2026; the ledger masters/v31.0/src/jobs.json holds every id)

- Each rigged at Meshy from its own image-to-3D task, NO finger bones (meshy.py FINGERS=0; skeleton `meshyrig`), at its
  height: Desmond 1.70 m (rig 01a25eaa-b37f-73ad-8c86-dde4e78e9b0b), Pim 1.58 m (01a25eaa-b310-70af-8d44-ba9a6168222f),
  Auntie Lily 1.53 m (01a25eaa-b312-7309-abd5-22c2ded33711); 5 credits each.
- Their takes, Meshy's own library actions laid on each one's own rig by Meshy (takes.sh lib; 3 credits a take):
  Desmond 243, 47, 56, 313, 33 (task 01a25eac-c8a4-74c8-a6a7-149e2cd5854c); Auntie Lily 243, 56, 314, 307, 33
  (01a25eac-c752-7594-a3f8-a7f90b349df7); Pim 243, 56, 314 (01a25eac-c8b6-70e0-a6cf-e9e675597d83). No finger, thumb,
  wrist or hand bone bent by code (there are none to bend).
- The near body each wears in play: Meshy's own remesh of the same task to 40,000 triangles (Desmond
  01a25eb2-2c0e-7665-be3b-d569e4e9c1ee, Pim 01a25eb3-f61f-7559-884c-5829fa1aa12c, Lily 01a25eb8-b1c2-762a-bc09-0750c79fa0b6)
  laid on the rig; the full body (300,000 triangles, every one the generator made) drawn within 2.2 m and in close shots,
  bound at run time to the near body's bones by name (CLAUDE.md v26.5). Keys: masters/v31.0/people/keys.json (p53desmond,
  p53desmondh, p53pim, p53pimh, p53lily, p53lilyh). Credits: 40 a model, 5 a rig, 9 to 15 for the takes (Meshy read 348
  after all three).
