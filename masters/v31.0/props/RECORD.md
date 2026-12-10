# v31.0 · Episode 5 chapter 3 · THE HOTEL'S THINGS made at Meshy: every job, pick and measure

Each made his way (CLAUDE.md v25.2, v26.0; the plan's §14 and the tracker's M4): a reference picture on white (GPT Image
through ElevenLabs, priced first, max quality), LOOKED AT full size by me, then Meshy's image-to-3D at its highest ONCE,
its own remesh to the triangle count the place needs (nothing thinned here: v25.5), prepared to metres on its base
(tools/prepmeshy.mjs), photographed alone and in its place. The spirit house, a thing a believer recognises, began a step
earlier: real spirit houses' photographs found and studied (docs/research/V31.0-SPIRITHOUSE.md), two of them fed in as
its picture's references.

## 1 · The reference pictures (10 Dec 2026)

ElevenLabs flow 1rLsG3CwLkF4yvPKdslz ("e5c3 hotel things references"), gpt-image-2.6-sunburst, quality max, 2K, background
opaque; the prompts word for word: masters/v31.0/props/PROMPTS.txt. Sessions: props/refsessions.json; the pictures fetched
by props/fetchref.py into masters/v31.0/src/props/refs (ignored by git), a 1024-pixel copy of each pick in props/refs.

| thing | node | variations | credits each | picked | why |
|---|---|---|---|---|---|
| spirit house (2:3; the two hotel photographs wired in as references) | 4Vbd9Pl1HJtboQbslhfv | 4 | 1,504 | a3 | all four match the photographs (cream and gold, one square pillar on a two-step tiled base, a tiered spire, marigold and jasmine garlands, elephants and a horse, red soda with a straw, a three-coloured sash, a praying deva relief on the pillar); a3's small figure inside sits with one hand raised like the guardian deity a spirit house holds, where a1, a2 and a4 drew a figure that reads as a seated Buddha, which belongs on the household altar, not in a spirit house |
| housekeeping trolley (4:3) | YYYG6J8W5fh4PUURdyGw | 2 | 1,635 | a2 | the plainer of two near twins: no bright cleaner colours, the caddy's handle clear, all four castors seen |
| lobby plant (2:3) | jFB7ytWXgAlWtySDEEtB | 2 | 1,355 | a1 | a dracaena of three canes in a blue-green glazed pot; a1's crowns overlap less, a cleaner shape for a generator |
| travel bag (4:3) | bJy0S64clALVjlnCpC1b | 2 | 1,635 | a2 | a navy duffel, its zip half open on a grey T-shirt and a toiletry pouch; a2's handles stand up and its strap lies close |

sha256 of the picks: spirit-a3 c9ec2db555ba7d85…, trolley-a2 8d625b18284c0ad7…, plant-a1 88e4d17c5c0950e0…, bag-a2
e6405f450e5ea0b6….

## 2 · Meshy image-to-3D (10 Dec 2026), ONCE each (props/meshy.py model props/jobs-c1.json; Meshy read 348 before)

The highest settings (meshy-7.1, ultra 4K geometry, meshy-7 PBR textures at 8K, its remesh to 300,000 triangles), the
plant at standard geometry with symmetry off as chapter 2's plants and e5c1's palm (the ultra setting left a tree's leaves
as bare twigs, 18 Nov), the trolley and the bag with symmetry off (neither is the same on both sides).
- spirit 01a25f14-c526-765a-a213-190e83152960 · trolley 01a25f14-d035-77d5-8548-7f28e424c0f4 ·
  plant 01a25f14-de15-716d-a5a7-d63a8506be7c · bag (its id in masters/v31.0/src/jobs.json)
