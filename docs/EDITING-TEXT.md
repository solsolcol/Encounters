# Changing the words — the one-sheet workflow

Chad edits every word in the game from a single Google Sheet, on his phone,
without prompting for each change. This is how it works and how to run it.

## The sheet

**Hand Chad the link every time** (his rule, v5.23: "always give me the
latest sheet link"). Whenever a new sheet is published — and whenever the
text comes up at all — the reply carries the full URL, not the version
number alone. He reads these on his phone; a number he has to go hunting
for in Drive is not a link.

**THE CURRENT SHEET (1 Jan 2027): Master Z's Encounters — GAME TEXT v200 (edit here)**, id
`1-qAnglqtrdGJ3x6IpRnwA4BeghtHU7zF38rnxhO00Y8`
(<https://docs.google.com/spreadsheets/d/1-qAnglqtrdGJ3x6IpRnwA4BeghtHU7zF38rnxhO00Y8/edit>; v199 with build 310's voice lines, the Golden Mile's opening as a played scene (R437): VOICE LINES 5 added
(`voice.z3bus1`, `voice.ow3ring1`, `voice.z3call1`, `voice.ow3ring2`, `voice.z3call2`), 2 gone (`voice.z3pro6`, `voice.z3pro0`); nothing changed; v199 held no edit of his). The one before it, v199, id
`1U1Q7f5qpOllPZVLRlVrofpX0qcaAfTRP5iq_b0nxTjo`
(<https://docs.google.com/spreadsheets/d/1U1Q7f5qpOllPZVLRlVrofpX0qcaAfTRP5iq_b0nxTjo/edit>; v197 with builds 252 and 253's three credit rows, UI TEXT 3 added (`credits.cmu`, `credits.cmuWho`, `credits.cmuLink`: the recorded people Zavier and Cheryl walk by); nothing changed or gone; v197 held no edit of his). The one before it, v197, id
`1egwxLaGP91EblakqzxzekFfW2kCvctxW6rl26IIkQxI`
(<https://docs.google.com/spreadsheets/d/1egwxLaGP91EblakqzxzekFfW2kCvctxW6rl26IIkQxI/edit>; v196 with three voice rows changed, nothing added or gone: `voice.c1ten`'s
length, `voice.ch55b7`'s and `voice.ch55c4`'s words as they are heard; every changed row and each tab's end read back). The one before it, v196, id
`1wPQIr_io5bYPnoOuM_yz4d_jvwrK8aipsWWLsrsEvEQ`
(<https://docs.google.com/spreadsheets/d/1wPQIr_io5bYPnoOuM_yz4d_jvwrK8aipsWWLsrsEvEQ/edit>; v195 with build 173's six credit lines, UI TEXT 6 added; nothing changed or gone). The one before it, v195, id
`1u21LX-eNgYXqlL2PcxrR_qknsT7Ztq-qqnxnCX5v6aQ`
(<https://docs.google.com/spreadsheets/d/1u21LX-eNgYXqlL2PcxrR_qknsT7Ztq-qqnxnCX5v6aQ/edit>; v194 with build 172's four rows, the bridge into Season 2: EPISODE 5 2 added
(`e5c5.words.s2season`, `e5c5.words.s2name`), VOICE LINES 2 added (`voice.zv55s1`, `voice.zv55s2`); nothing changed or gone). The one before it, v194, id
`1Bf8Ig_-6EyZ64B3wcEQ5rqiuFW0XGFq8vtqPTHQvtLo`
(<https://docs.google.com/spreadsheets/d/1Bf8Ig_-6EyZ64B3wcEQ5rqiuFW0XGFq8vtqPTHQvtLo/edit>; v193 with build 170's words, R125's debug: EPISODE 5 3 added, 9 gone, 3 changed
(`e5c5.C.text`, `words.mapDoor`, `words.mapHelloNote`), VOICE LINES 7 changed (`voice.ch55h2` said again, the rest their
notes); every changed row and each tab's end read back). The one before it, v193, id
`19iQ29GbP2MLEC_0yl4mVCAdEzQIGmTV3LpTd_agz2pc`
(<https://docs.google.com/spreadsheets/d/19iQ29GbP2MLEC_0yl4mVCAdEzQIGmTV3LpTd_agz2pc/edit>; v192 with build 168's two
cells: `e5c5.words.titleSeries` "Encounters", `voice.ch55o6`'s take). Two before it, v191: Master Z's Encounters — GAME TEXT v191, id
`1cXurUJJI181-Ll4QVNxQhOXh7oLMziCTf4vNSNyNgAU`
(<https://docs.google.com/spreadsheets/d/1cXurUJJI181-Ll4QVNxQhOXh7oLMziCTf4vNSNyNgAU/edit>; v190 with build 155's
words, the opening's talk (R108, R110, R114): "Sure, see you tomorrow" with no goodnight, each of the two with their
own booking, "it's so quiet up here" taken out (VOICE LINES 2 added: `voice.ch55o14`, `voice.ck55o3`; 3 gone:
`voice.ch55o9`, `voice.zv55o11`, `voice.ch55o13`; 5 changed: `voice.ch55o8`, `voice.zv55o12`, `voice.ck55o1`,
`voice.zv55o9`, `voice.zv55c0`; nothing else); 17,759 cells read back by `tools/sheetgrid.py` and
`tools/sheetcmp.py`, mismatched 0). The one before it, v190, id `1KjVrSNILte28Cjhoe35uz3fK1WBXcqW6aa68f9DXxus`
(<https://docs.google.com/spreadsheets/d/1KjVrSNILte28Cjhoe35uz3fK1WBXcqW6aa68f9DXxus/edit>; the finale's words
written again as talk (R95 to R98) and the quick moments' and the rhythm game's new words; 17,765 cells read back,
mismatched 0). v189 has a workbook (`masters/v33.0/masterz-text-v189.xlsx`) but no record here of a published link.
Before it, v188, id `1he8aGJWL_1nr7kB1hhVbQo0bcuWSNwdW6Ozz6G33aPk`
(<https://docs.google.com/spreadsheets/d/1he8aGJWL_1nr7kB1hhVbQo0bcuWSNwdW6Ozz6G33aPk/edit>; v187 with build 138's
words, the 26 new lines of the night itself (R55 to R57: VOICE LINES 26 added, 3 changed); 17,645 cells read back,
mismatched 0). The one before it, v187, id `1QXGHMPAXLcFfBBkXfSx1wmdRZWbGAcpQd9OYAro6zT4`
(<https://docs.google.com/spreadsheets/d/1QXGHMPAXLcFfBBkXfSx1wmdRZWbGAcpQd9OYAro6zT4/edit>; v186 with build 136's
words, her window text formal (R39): `voice.ch55t1` and `voice.zv55t1` changed; 17,489 cells read back,
mismatched 0). The one before it, v186, id `1RmxzHBdbkMrQGrp-OfIe8loF7UwNvrQ562s2MUq2L98`
(<https://docs.google.com/spreadsheets/d/1RmxzHBdbkMrQGrp-OfIe8loF7UwNvrQ562s2MUq2L98/edit>; v185 with build 135's words, the finale kept strictly platonic (R37): "grab her arm" for "catch her" (EPISODE 5 3 changed) and her three lines said again (VOICE LINES 3 changed); nothing added or gone; 17,489 cells read back by `tools/sheetgrid.py` and `tools/sheetcmp.py`, mismatched 0). The one before it, v185, id `1mNUzAPZ70onxjNH1OXFeCPBKF-cHho8LN3D5q2wnvkE`
(<https://docs.google.com/spreadsheets/d/1mNUzAPZ70onxjNH1OXFeCPBKF-cHho8LN3D5q2wnvkE/edit>; v184 with build 132's words, the finale's sound and story wave (R33): the opening titles, her first text and the season's credits (EPISODE 5 14 added), four new voice lines (VOICE LINES 4 added); nothing changed or gone; 17,489 cells read back by `tools/sheetgrid.py` and `tools/sheetcmp.py`, mismatched 0). The one before it, v184, id `1xiyKBXIP_9owjlh_QlzZGL7LYqtFGsAvdYoD-orxZPM`
(<https://docs.google.com/spreadsheets/d/1xiyKBXIP_9owjlh_QlzZGL7LYqtFGsAvdYoD-orxZPM/edit>; v183 with builds 129 to 131's words, the finale's upgrade (R33): the night's map, the glimpse's flash back, DON'T MOVE by the phone's stillness, the quick moments' words (EPISODE 5 22 added, 3 changed, 2 gone; nothing else); 17,423 cells read back, mismatched 0). The one before it, v183, id `197tPSyJH-77IJJ2Lr77bjuNlUe7g3CLNH6QH7qx7rVE`
(<https://docs.google.com/spreadsheets/d/197tPSyJH-77IJJ2Lr77bjuNlUe7g3CLNH6QH7qx7rVE/edit>; v182 with build 125's words: her five lines saying "Zavier" and ANSWER IT's (UI TEXT 3 added; EPISODE 5 4 added, 7 gone, 2 changed; VOICE LINES 5 changed); 17,363 cells read back, mismatched 0). The one before it, v182, id `1zRCW82cM_Dg8UVvBkxH9qq1ZvFhUxGV1vwXxd-W8Ojg`
(<https://docs.google.com/spreadsheets/d/1zRCW82cM_Dg8UVvBkxH9qq1ZvFhUxGV1vwXxd-W8Ojg/edit>; v181 less the finale's seven voice lines his R14 took out and the clerk's line without "side by side" (VOICE LINES 7 gone, 1 changed; nothing else), made from the tree of build 122; 17,363 cells read back, mismatched 0). The one before it, v181, id `1y3YIisExTKkjVahtVzVnmu1HPA_Jsq8QUNckQfNiL8o`
(<https://docs.google.com/spreadsheets/d/1y3YIisExTKkjVahtVzVnmu1HPA_Jsq8QUNckQfNiL8o/edit>; v180 with the season finale's words, episode 5 chapter 5 (UI TEXT 3 added, EPISODE 5 78 added, VOICE LINES 105 added; nothing changed or gone), made from the tree of build 121; 17,405 cells read back, 0 mismatched). Before it, v180, id `1BV1CMVM0o6aS39o_z2MVkpeO9CI0t9Ihdmp9YUbMgrA`
(<https://docs.google.com/spreadsheets/d/1BV1CMVM0o6aS39o_z2MVkpeO9CI0t9Ihdmp9YUbMgrA/edit>; v179 with build 110's words (R98 to R103: EPISODE 5 8 added, 6 gone, 1 changed; VOICE LINES 9 added), made from the tree of build 110; 16,533 cells read back, mismatched 0). The one before it, v179, id `1jpNebD46QJGEgk4pqdzqZmrdSu1oO5GzzS4WvW-RLOQ`
(<https://docs.google.com/spreadsheets/d/1jpNebD46QJGEgk4pqdzqZmrdSu1oO5GzzS4WvW-RLOQ/edit>; v178 with episode 5 chapter 4's nineteen new EPISODE 5 rows of build 109 (R97, the way back's misses, hold, streak and results card), made from the tree of build 109; 16,473 cells read back, mismatched 0). The one before it, v178, id `1lTkRFzZkftEIvZWrR3vCqQDzL8ksO6fkKgh2sOFMqb8`
(<https://docs.google.com/spreadsheets/d/1lTkRFzZkftEIvZWrR3vCqQDzL8ksO6fkKgh2sOFMqb8/edit>; v177 with build 101's two rows, the game's shorter instructions and one voice line's length; 16,416 cells read back, mismatched 0). The one before it, v177, id `1gDEO5VTV_hQPkjHCJCmSGhL9vZb_t-cyMEEEeliWZBs`
(<https://docs.google.com/spreadsheets/d/1gDEO5VTV_hQPkjHCJCmSGhL9vZb_t-cyMEEEeliWZBs/edit>; v173 with episode 5 chapter 4's 77 EPISODE 5 rows and 351 voice lines and episode 5 chapter 3's later builds (EPISODE 5: 9 added, 5 changed; VOICE LINES: 33 added, 21 changed, 5 gone), made from the tree of e5c4's build 99; v174 to v176 were never published; 16,416 cells read back, mismatched 0). The one before it, v173, id `1EOjDRMTJrVqH9hxUzKLeOTRlUXfcuv3461twZ5iaOAI`
(<https://docs.google.com/spreadsheets/d/1EOjDRMTJrVqH9hxUzKLeOTRlUXfcuv3461twZ5iaOAI/edit>; v172 with episode 5 chapter 3's 40 EPISODE 5 rows and 56 voice lines, made from the tree of its build 9; 13,885 cells read back, mismatched 0). The one before it, v172, id `1seLmUe2y5eraB9iMx2_jnv4JbB_x4rBppO1x5CTyDnY`
(<https://docs.google.com/spreadsheets/d/1seLmUe2y5eraB9iMx2_jnv4JbB_x4rBppO1x5CTyDnY/edit>; v171 with VOICE LINES' eight new rows of builds 43 and 44 (R115, R117: ending C's lines and ending D's "Darren? Darren!"), made from the tree of build 44; 13,430 cells read back, mismatched 0). The one before it, v171, id `1PiJJjSCB2kmHb77in30Pe7TFlVLGmYRYAcAR4ysDD3s`
(<https://docs.google.com/spreadsheets/d/1PiJJjSCB2kmHb77in30Pe7TFlVLGmYRYAcAR4ysDD3s/edit>; v170 with one UI TEXT row added, `choose.read` ("Pick one to read about it.": R95, the short cards of the choice of one), made from the tree of build 32 (commit a7e5767d); 13,382 cells read back in one call, mismatched 0). The one before it, v170, id `13KkF2f312ataanReH-nwHeOYasH149agGBZqHjjmgRM`
(<https://docs.google.com/spreadsheets/d/13KkF2f312ataanReH-nwHeOYasH149agGBZqHjjmgRM/edit>; v169 with eight older lesson cards, his taps of 7 Dec (R91): `e2c4.core`, `e3c3.core`, `e3c5.core`, `e4c1.core`, `e4c2.core`, `e4c3.core`, `e4c5.core`, `e5c1.core`, made from the tree of build 27 (commit 4ef77367; docs/HISTORY.md, "The sheet, version by version"); 13,379 cells read back in one call, mismatched 0). The one before it, v169, id `18DWipTqNHDqzLz-50a1QOKJoIQef3u0IC9S2uqAPWMk`
(<https://docs.google.com/spreadsheets/d/18DWipTqNHDqzLz-50a1QOKJoIQef3u0IC9S2uqAPWMk/edit>; v168 with episode 5 chapter 2's builds 21 and 24: EPISODE 5's seven rows (the lesson card his pick, Iṇa; the lines under the four answers; the fourth answer his own challenge, R75 and R77) and VOICE LINES' five (ending D's lines said again, `voice.zv52ed0` new), made from the tree of build 25 (commit 45a15b62; docs/HISTORY.md, "The sheet, version by version"); 13,379 cells read back in one call (`tools/sheetgrid.py`, then `tools/sheetcmp.py`), mismatched 0). The one before it, v168, id `1TXWTaCBzgGOe8k959CB-F8chCTWq2C3BzlrZDprtIgA`
(<https://docs.google.com/spreadsheets/d/1TXWTaCBzgGOe8k959CB-F8chCTWq2C3BzlrZDprtIgA/edit>; v167 less EPISODE 5's `e5c2.words.phiMeaning` (R55), made from the tree of build 18; 13,373 cells read back, mismatched 0). The one before it, v167, id `1MMa4YJq19_CqVJxIn9Xuq3DoDVflD8idFPR8X1w5IsI`
(<https://docs.google.com/spreadsheets/d/1MMa4YJq19_CqVJxIn9Xuq3DoDVflD8idFPR8X1w5IsI/edit>; v166 with UI TEXT's three
credit rows for the map round Aljunied station (`credits.osm`, `osmWho`, `osmLink`: R54, episode 5 chapter 2's build 17),
made from the tree of build 17 (commit c97ffe70; docs/HISTORY.md, "The sheet, version by version"); 13,376 cells read
back by `tools/sheetcmp.py`, mismatched 0; v166 checked first: created 19:49:04.8, modified 19:49:06.1, the conversion
itself). The one before it, v166, id `1yF23Af_3iUHlBlQCUx7AY6h36t8aeq0qGN-u1U5glF8`
(<https://docs.google.com/spreadsheets/d/1yF23Af_3iUHlBlQCUx7AY6h36t8aeq0qGN-u1U5glF8/edit>; v165 with episode 5 chapter 2's build 13 (R30 to R48): EPISODE 5's eleven new rows (the closing-up phase's five orders and four marks, `objLookHim`, `phiMeaning`), VOICE LINES' forty new rows (38 of Master Zavier's and Darren's lines, Grandmaster Pho's `ph52t5` and `ph52t6`), `voice.ph52t1` rewritten (he spoke the Phi's own language) and `voice.zv52c3` retired, made from the tree of build 13's debug (commit e5ca4f8; docs/HISTORY.md, "The sheet, version by version"); 13,367 cells read back by `tools/sheetcmp.py`, mismatched 0; v166 checked first: created 19:49:04.8, modified 19:49:04.5, the conversion itself). The one before it, v165, id `1pqHP4Sh8EqVeR1VsXWECoSuokEMFkGcLn0x-mpwz0so`
(<https://docs.google.com/spreadsheets/d/1pqHP4Sh8EqVeR1VsXWECoSuokEMFkGcLn0x-mpwz0so/edit>; v164 with Darren's nine voice lines' lengths as he is now voiced (R28: Kai in place of Adam Faris, every line said again), VOICE LINES' nine `secs` cells and nothing else, made from the tree of episode 5 chapter 2's build 11 (commit 3910367; docs/HISTORY.md, "The sheet, version by version"); 13,100 cells read back by `tools/sheetcmp.py`, mismatched 0; v164 checked first: created 21:44:36.8, modified 21:44:37.8, the conversion itself). The one before it, v164, id `1-whds4TwDj-wBXGDa-1RwUv3EqkJRX3zC3oK-3hRVdA`
(<https://docs.google.com/spreadsheets/d/1-whds4TwDj-wBXGDa-1RwUv3EqkJRX3zC3oK-3hRVdA/edit>; v163 with the rhythm game's words as it is now drawn (R25, R26): UI TEXT's `event.rhythm`, `event.rhythmWhere` and `event.rhythmWhereKey` changed and its eight grade and loss words (`event.rhythmPerfect` to `event.rhythmSoon`) retired, EPISODE 5's `e5c2.words.evTugBrief`, `evTugTouch` and `evTugKey` changed, made from the tree of episode 5 chapter 2's build 10 (commit b69aac1; docs/HISTORY.md, "The sheet, version by version"); 13,100 cells read back by `tools/sheetcmp.py`, mismatched 0; v163 checked first: created 20:04:47.8, modified 20:04:48.8, the conversion itself). The one before it, v163, id `1FScCAA03InX0XyT-phtuLY7qmNSIRDzfSaDecocS1W8`
(<https://docs.google.com/spreadsheets/d/1FScCAA03InX0XyT-phtuLY7qmNSIRDzfSaDecocS1W8/edit>; v162 with the rhythm game's twelve screen words (`event.rhythm` to `event.rhythmDone`) and the tug of war's three brief lines as a rhythm game (R23, R24), made from the tree of episode 5 chapter 2's build 9 (commit 0e805bc; docs/HISTORY.md, "The sheet, version by version"); 13,124 cells read back by `tools/sheetcmp.py`, mismatched 0; v162 checked first: created 18:56:32.8, modified 18:56:33.8, the conversion itself). The one before it, v162, id `1O7indF9yN4HgQOC6a-UmGLf_hxWIR7NjJpUj2lclhxQ`
(<https://docs.google.com/spreadsheets/d/1O7indF9yN4HgQOC6a-UmGLf_hxWIR7NjJpUj2lclhxQ/edit>; v161 with episode 5 chapter 2's words, its forty voice lines and the tug of war's eight screen words, made from the tree of episode 5 chapter 2's build 7 (commit eab9657; docs/HISTORY.md, "The sheet, version by version"); 13,088 cells read back by `tools/sheetcmp.py`, mismatched 0; v161 checked first: created 14:46:34.8, modified 14:46:35.9, the conversion itself). The one before it, v161, id `1aFLziwid9MlZWM0Riqnt5JnmS9dQ6XjjyW8-LLAUubY`
(<https://docs.google.com/spreadsheets/d/1aFLziwid9MlZWM0Riqnt5JnmS9dQ6XjjyW8-LLAUubY/edit>; v160 with v29.1's words and episode 5 chapter 1 as it stands (its own EPISODE 5 tab, 89 voice lines), made from the tree v29.1's build 2 was built from (commit 2b26f26; docs/HISTORY.md, "The sheet, version by version"); 12,684 cells read back by `tools/sheetcmp.py`, mismatched 0, the six word tabs read in ONE call (the Sheets connector's `get_spreadsheet` with `includeGridData`, the six ranges and `fields` `sheets.properties.title,sheets.data.rowData.values.formattedValue`, saved by the harness to a file and split into one values file a tab) and VOICE LINES by `get_values` (`'VOICE LINES'!A1:Z1300`), so no tab came into the session's context; v160 checked first: created 19:24:59.3, modified 19:25:00.5, the conversion itself). The one before it, v160, id `1U0JNqfSo6liE5JyDeUNZONln14T_dy4TJmc7YtBv9dA`
(<https://docs.google.com/spreadsheets/d/1U0JNqfSo6liE5JyDeUNZONln14T_dy4TJmc7YtBv9dA/edit>; v159 with two VOICE LINES cells changed, `voice.ph5c2`'s words and length (R151: "The Naga protects us. It always has.", 3.29 s), made from the tree build 105 was built from (commit bb9eee6; docs/HISTORY.md, "The sheet, version by version"); 11,971 cells read back, mismatched 0; v159 checked first: created 09:43:26.9, modified 09:43:27.9, the conversion itself). The one before it, v159, id `1NJDM3deNefaROcr7lJAVsvmZaq2V7WusVIkSkYPFkAs`
(<https://docs.google.com/spreadsheets/d/1NJDM3deNefaROcr7lJAVsvmZaq2V7WusVIkSkYPFkAs/edit>; v158 with one EPISODE 4 row taken out, `e4c5.words.popCaught` (R127: no CAUGHT word over a caught Prai), made from the tree build 95 was built from (commit 889805c; docs/HISTORY.md, "The sheet, version by version"); 11,971 cells read back, mismatched 0; v158 checked first: created 05:10:17.4, modified 05:10:18.4, the conversion itself). The one before it, v158, id `1DHJtVrKLijVa13J6lec-kq-GPPbGUOrVh8Q4xcmQpNk`
(<https://docs.google.com/spreadsheets/d/1DHJtVrKLijVa13J6lec-kq-GPPbGUOrVh8Q4xcmQpNk/edit>; v157 with four EPISODE 4 rows added, R122's words (`e4c5.words.cutTogether`, `popBound`, `popCaught`, `popCount`), made from the tree build 89 was built from (commit 694af73; docs/HISTORY.md, "The sheet, version by version"); 11,974 cells read back, mismatched 0; v157 checked first: created 18:23:14.8, modified 18:23:15.8, the conversion itself). The one before it, v157, id `1XO08mCH6U8AJtWoiwY_XxQD4ECeylQkBCWb-D2rUJhM`
(<https://docs.google.com/spreadsheets/d/1XO08mCH6U8AJtWoiwY_XxQD4ECeylQkBCWb-D2rUJhM/edit>; v156 with 33 EPISODE 4 rows (30 changed, 3 new) and 13 VOICE LINES rows (9 changed, 4 new): R110 to R112's plain words, SHIELD for LEND, and the four new lines, made from the live tree (deploy `6b05d597e0c519a1561c2495`, build 85; build 86's tree exports the same workbook byte for byte; docs/HISTORY.md, "The sheet, version by version"); 11,962 cells read back, mismatched 0; v156 checked first: created 16:05:15.8, modified 16:05:16.9, the conversion itself). The one before it, v156, id `1i6neXd0JJa0sNssB7Ge3R4vkePOzTzJhU3iCCV-GOPY`
(<https://docs.google.com/spreadsheets/d/1i6neXd0JJa0sNssB7Ge3R4vkePOzTzJhU3iCCV-GOPY/edit>; v155 with 40 cells changed, R105's `q5o2` and R106's shockwave and bind lines, made from the live tree (deploy `6b05b5318d084771882f9d44`; docs/HISTORY.md, "The sheet, version by version"); 11,929 cells read back, mismatched 0; v155 checked first: created 01:18:03.3, modified 01:18:04.4, the conversion itself). The one before it, v155, id `1mRmmwYvCL7_fAht5PLF7pWm8SU6A-UK61ioqMZ6vfGM`
(<https://docs.google.com/spreadsheets/d/1mRmmwYvCL7_fAht5PLF7pWm8SU6A-UK61ioqMZ6vfGM/edit>; v154 with chapter 5's fight words
as they now stand, `co5C1` re-said and ten retired voice lines, made from the live tree (deploy `6b04e4fabbaf266dcdea1b82`;
docs/HISTORY.md, "The sheet, version by version"); 11,929 cells read back, mismatched 0; created 01:18:03.3, modified
01:18:03.1, the conversion itself). The one before it, v154, id `1OW1wFBQdOSTspvLOFgn-lnoeR7cH4NisF2TmDpLGQc0`
(<https://docs.google.com/spreadsheets/d/1OW1wFBQdOSTspvLOFgn-lnoeR7cH4NisF2TmDpLGQc0/edit>; v153 with chapter 4's R139 to
R142 rows and episode 4 chapter 5's words and voice lines, made from the LIVE chapters, deploy 25 (docs/HISTORY.md, "The
sheet, version by version"); 11,983 cells read back, mismatched 0; v153 checked first: created 14:27:22.9, modified
14:27:24.3, the conversion itself). The one before it, v153, id `14vJ-7N4DCO_J-_9YDw8T9KEkXweJkRvgQdMPJ17M1m8`
(<https://docs.google.com/spreadsheets/d/14vJ-7N4DCO_J-_9YDw8T9KEkXweJkRvgQdMPJ17M1m8/edit>; v152 with seven rows changed
(build 54, R133 to R136): `e4c4.words.objHold` in Chad's words (R135), `guardBrief` and `guardBriefKey` saying how each
device reloads, two rows added, `waterEmpty` and `waterEmptyTouch` (the dry flick's words, before only in the code), and
two retired, `dipHere` and `noAltar`; 10,574 cells read back, mismatched 0; v152 checked first: created 08:20:16.9,
modified 08:20:17.9, the conversion itself). The one before it, v152, id `1phoBe7d28pGmsx6g_akjMtlisFfIQxjX2GBq7QkHE9E`
(<https://docs.google.com/spreadsheets/d/1phoBe7d28pGmsx6g_akjMtlisFfIQxjX2GBq7QkHE9E/edit>; v151 and three rows,
`e4c4.words.visionLocked` (the climax's lock, R131), `voice.ph4b8` and `voice.ph4b9` (Grandmaster Pho on the strain, R128
and R129: build 53); 10,574 cells read back, mismatched 0; v151 checked first: created 21:49:02.2, modified 21:49:03.2,
the conversion itself). The one before it, v151, id `1_EFB8Vn7ugoSqcHi3FSAI7MHYNrnXkRw3Mnuqvj7Rwk`
(<https://docs.google.com/spreadsheets/d/1_EFB8Vn7ugoSqcHi3FSAI7MHYNrnXkRw3Mnuqvj7Rwk/edit>; v150 and two cells, `voice.ph4B0`'s words and length, "Go away,
now!" (build 49, R112); 10,559 cells read back, mismatched 0; v150 checked first: created 15:48:32.4, modified 15:48:33.5,
the conversion itself). The one before it, v150, id `1XNsCQrtmxmeJPLFp3KEH6scVC4gaGeBjKgoTnN7-O6w`
(<https://docs.google.com/spreadsheets/d/1XNsCQrtmxmeJPLFp3KEH6scVC4gaGeBjKgoTnN7-O6w/edit>; v149 and one row,
`voice.ph4h2`, his teacher's word to a peek in the history; 10,559 cells read back, mismatched 0; v149 checked first:
created 14:14:14.7, modified 14:14:15.9, the conversion itself). The one before it, v149, id
`1RN4kwYBFNYuFQd6nOcmK4JIYFCUIvPeXmoG1MvWjkWA`
(<https://docs.google.com/spreadsheets/d/1RN4kwYBFNYuFQd6nOcmK4JIYFCUIvPeXmoG1MvWjkWA/edit>; v148 and five cells: the fight's
brief in its two forms (its sentence on the strain), `voice.ph4s1` re-said, `voice.ph4b6` and `voice.ph4b7` added; 10,553
cells read back, mismatched 0; v148 checked first: created 20:44:49.6, modified 20:44:50.8, the conversion itself). The
one before it, v148, id `1dNizsZjTkxgwJH5ztKSkuWh3GhN1sWeEkeCH5WN1NBA`
(<https://docs.google.com/spreadsheets/d/1dNizsZjTkxgwJH5ztKSkuWh3GhN1sWeEkeCH5WN1NBA/edit>; v147 and seven cells: the
photograph's Close, her rise's three voice lines, ending D's retired line, D's answer, "Puu"; 10,541 cells read back,
mismatched 0). The one before it, v147, id `1qccVM5K9i4_vIg4tNRlTnaWJWer2kXgMcDz02tJqVfE`
(<https://docs.google.com/spreadsheets/d/1qccVM5K9i4_vIg4tNRlTnaWJWer2kXgMcDz02tJqVfE/edit>; v146 and episode 4 chapter 4's
words and voice lines; 10,526 cells read back, mismatched 0). The one before it, v146, id
`1IzpLiHvIhtmfliCL51kBBE3EFH_iw4-v-1Jx8iSBH_Q`, six tabs: UI TEXT (449 rows with its header), EPISODE 1 (115), EPISODE 2
(202), EPISODE 3 (401), EPISODE 4 (238), VOICE LINES (914).
<https://docs.google.com/spreadsheets/d/1IzpLiHvIhtmfliCL51kBBE3EFH_iw4-v-1Jx8iSBH_Q/edit>
It is v146 exactly (`masters/v26.18/masterz-text-v146.xlsx`, sha256 fca70d90...0f30a5): v145 and three rows more, the
hall move's (`e4c3.words.objHall`, `voice.tn3h1`, `voice.tn3h2`; docs/HISTORY.md, "The sheet, version by version").
Read back tab by tab and compared cell by cell by `tools/sheetcmp.py`: 9,879 cells, mismatched cells: 0. v145
(`1yDHBCpg_ediTpfK1bCFsSxZTev-dNKlet4_S0mE_Fvw`) was checked first: created 14 Nov 07:42:44.4, modified 07:42:45.5 (the
conversion itself), so it held no edit of his to carry over. THE CEILING BELOW IS GONE: the Drive
connector's `create_file` now takes a FILE REFERENCE
in place of typed base64 (`base64Content` set to `sha256:<64 hex>:<absolute path>`; the app fills in the file once Chad
approves the call), so the workbook goes up whole, at any size, with nothing retyped. Read back tab by tab with the
Google Sheets connector's `get_values` (`'<tab>'!A1:Z1000`; a large tab is saved by the harness to a file, a small one
is taken from the session's own record, never retyped) and compared cell by cell with the workbook by
`tools/sheetcmp.py` (the same parse as verifytabs; `--transcript` takes the small tabs from the session record). The v42 sheet below was
checked first (created 22:20:36.4, modified 22:20:37.4: the conversion itself), so it held no edit of his.
v146 supersedes v145, which superseded everything from v42 to v144, none of which was ever published.

**Master Z's Encounters — GAME TEXT v42 (edit here)** in his Drive
(id `1bqnbQJPr1O6YslOlcsbVDFlZCohQtyKbPzm9EuY1IpM` — the **v42** sheet,
made at v7.1, tabbed: **UI TEXT** (234 rows, the engine's words),
**EPISODE 1** (110 rows, chapters 1–5's words), **EPISODE 2** (51 rows —
The Worst Bed, the first tab a second episode has had) and **VOICE LINES**
(142).
<https://docs.google.com/spreadsheets/d/1bqnbQJPr1O6YslOlcsbVDFlZCohQtyKbPzm9EuY1IpM/edit>

What changed from v41: **ninety-one rows ADDED on a fourth tab and two old ones, not one v41 cell changed.**
Episode 2's first chapter (v7.1, docs/V7.1-E2C1-PLAN.md): a new EPISODE 2
tab with The Worst Bed's title, choices, outcomes, teachings and its
thirty-three `words` — the five that name the pile, the presence banner,
and the kit's objectives, hotspot prompts, event titles, conduct notes and
the standby bed's eight items (`e2c1.words.*`, every key the chapter's
`words` block carries — see "Every word a chapter carries reaches the
sheet" below); thirty-seven VOICE LINES rows for the four new speakers
(the boy's teenage voice, the sergeant, the buddy, the bunkmate); three
UI TEXT credit rows for the rifle model. EPISODE 1 is identical to v41.
Provenance: published from the fresh `.xlsx` export as one unbroken
base64 string (no padding — the export's string was already a multiple
of four), read back from the connector's own saved output, every cell
diffed against the workbook by `tools/verifytabs.py` — 541 rows, zero
differences. v41 (id `1ziT5WDQXJ_YMQFnUOzm9rTzkEmem9UXvOX616Wu970k`) is
superseded; its metadata was checked before v42 went to him (created
15:41:59, modified 15:42:00 — the conversion itself), so it holds no edit
of his to import.

**v41** (made at v7.0) — what changed from v40: **sixteen rows ADDED, not one cell changed, no
spoken word.** The play kit's own words (v7.0, docs/V7.0-PLAY-KIT.md):
the objective label and the torch button, the banner for an unseen
presence (`hud.presenceAlarm`), the eight event prompts and their GOOD /
MISSED / NOW words (`event.*`), the conduct line's label (`card.conduct`)
and the decision clock's (`decide.clock`). None of them is on screen in
episode 1; they exist so episode 2's chapters have them in Chad's words.
EPISODE 1 and VOICE LINES are identical to v40. Provenance: published from
the fresh `.xlsx` export as one unbroken base64 string (its own `==`
padding kept — the string was a multiple of four WITH it), read back from
the connector's own saved output, every cell diffed against the workbook
by `tools/verifytabs.py` — 449 rows, zero differences. v40 (id
`1XTL_XJ64YwVZaTi5eGcWBqs9AB7JAhuFx8IcL-AH-eU`) is superseded.

**v40** (made at v6.15) — what changed from v39: **nine rows ADDED, not one cell changed, no spoken
word.** Chad's three tree models replace every generated tree in the game
(v6.15, docs/V6.15-TREES.md) and each gets a credits row — `credits.tree1`,
`credits.tree2`, `credits.tree3` with their `Who` and `Link` cells, nine
`UI TEXT` rows in all, sitting after the prologue's leaf. EPISODE 1 and
VOICE LINES are byte-identical to v39, and so is every other UI TEXT cell:
the v40 workbook was diffed row by row against a v39 export rebuilt from
commit `274c6aa` — 9 added, 0 removed, 0 changed. v39 (id
`1wBOZTfb5LjwPq2Ru-ZjMZlBHpegihOM_5sZo7ewxRCE`) is superseded; its metadata
was checked before v40 went to him (created 05:16:58, modified 05:16:59 —
the conversion itself), so it holds no edit of his to import. Provenance:
published from the fresh `.xlsx` export (the base64 written to a file and
`cmp`'d against the export first — the v38 rule), read back from the
connector's own saved output rather than retyped, every cell diffed against
the workbook by `tools/verifytabs.py` — 433 rows, zero differences.

What changed from v38: **three cells changed, no row added, no spoken
word.** The boy's three pick-up reactions were re-voiced as whispers
(v6.9, docs/V6.9-THE-NECK.md) and their measured lengths moved on VOICE
LINES — `vpick1` 2.35 → 1.96 s, `vpick2` 1.72 → 1.80 s, `vpick3`
2.27 → 1.65 s. The words are the same words. Every other v38 cell is
byte-identical. v38 (id `1ky0BOBiGWaMrD4I92LmSDNbkMd7FhBdG4zqBS2jj95Q`)
is superseded; its metadata was checked before v39 went to him (created
21:01:26, modified 21:01:27 — the conversion itself), so it holds no edit
of his to import. Provenance: v39 was published from the fresh `.xlsx`
export (the base64 written to a file and `cmp`'d against the export
first — the v38 rule), and the read-back was taken from the connector's
own saved output rather than retyped, then every cell diffed against the
workbook by `tools/verifytabs.py` — 424 rows, zero differences.

What changed from v37: **three rows ADDED, none changed; three new spoken
takes.** The prologue built out (v6.6, docs/V6.6-PLAN.md) brings the boy's
three pick-up reactions to VOICE LINES — `vpick1` ("Ooh! Nice."), `vpick2`
("Oh! Hello there.") and `vpick3` ("Wah! Five dollars!") — each with its
speaker, its moment in the film and its measured length. No UI or chapter
text moved. Every v37 cell is byte-identical. v37 (id
`1vEh5qeVWCk_NbCiL3FhNLfylCkPs5hb9JAsh0RYfdqE`) is superseded; its
metadata was checked before v38 went to him (created 17:16:56, modified
17:16:57 — the conversion itself), so it holds no edit of his to import.
Provenance: v38 was published from the fresh `.xlsx` export, read back as
three tables, and every cell diffed against the uploaded workbook by
`tools/verifytabs.py` — 424 rows, zero differences. (The upload itself
took three attempts: a 31 KB base64 string is at the edge of what a
session can re-emit faithfully, so the string is now WRITTEN TO A FILE and
`cmp`'d against the export before it goes to Drive — LEARNINGS.)

What changed from v36 (v37, at v6.5): **one cell changed, two rows ADDED, no spoken
word.** The selector polish (v6.5, docs/V6.5-SELECTOR-POLISH.md):
`chapters.progress` now reads "{n} of {m} chapters completed" (was
"sealed" — Chad's call; the cards and stamps keep Sealed), and two rows
join UI TEXT — `chapters.completed` ("Completed", a finished chapter's
word on the selector) and `chapters.play` ("Play ▸", the pill on every
chapter you can pick). Every other v36 cell is byte-identical. v36 (id
`1zWSm0M5A8i8T1YdPlKsOneQ3bS2eFd1GNaGY_RbUK3E`) is superseded; its
metadata was checked before v37 went to him (created 03:29:05, modified
03:29:07 — the conversion itself), so it holds no edit of his to import.
Provenance: v37 was published from the fresh `.xlsx` export, read back
as three tables, and every cell diffed against the uploaded workbook by
`tools/verifytabs.py` — 418 rows, zero differences.

What changed from v35 (v36, at v6.4): **eleven rows ADDED, none changed; five new spoken
lines.** The prologue (v6.4, docs/V6.4-PROLOGUE.md) brings two credit
rows to UI TEXT — `credits.teddy` / `credits.teddyWho` /
`credits.teddyLink` ("The toy in the prologue" · "Teddybear toy ·
Sketchfab" · "sketchfab.com · teddybear-toy") and `credits.leaf` /
`credits.leafWho` / `credits.leafLink` ("The leaf in the prologue" ·
"Birch leaf · popovs · Sketchfab (CC BY 4.0)" · "sketchfab.com ·
birch-leaf") — and five rows to VOICE LINES, the boy's `vpro1`–`vpro5`
("Ever since I was young, I loved picking things up from the ground." …
"This time however... this time was different."), each with its speaker,
its moment in the film and its measured length. Chapter 1's own words are
untouched: the film has no card text of its own. Every v35 cell is
byte-identical. v35 (id `1VyBwICzc7TF8ANyj8U_OrOz_aH2RhNJVLPQMe7nMOpQ`)
is superseded; its metadata was checked before v36 went to him (created
01:14:58, modified 01:14:59 — the conversion itself), so it holds no edit
of his to import. Provenance: v36 was published from the fresh `.xlsx`
export, read back as three tables, and every cell diffed against the
uploaded workbook by `tools/verifytabs.py` — 416 rows, zero differences.

What changed from v34 (v35, at v6.3): **eleven rows ADDED, none changed, no spoken word.**
The episode-complete card (v6.3, docs/V6.3-EPISODE-CARD.md) says eleven
new things, all in a new "The episode-complete card (v6.3)" section of UI
TEXT: `episode.label` ("Episode complete"), `episode.stamp` ("Case
closed" — the stamp), `episode.scoreLabel` ("Episode score"),
`episode.tallyLabel` ("Five chapters, tallied"), `episode.mapLabel` ("The
ten cases"), `episode.unlocked` ("Unlocked" — the flag on the next case),
`episode.next` ("Next · {episode}"), `episode.nextUnwritten` ("{episode}
is unlocked. It is not yet written — come back for it."),
`episode.allDone` ("Every case is closed."), `episode.continue`
("Continue") and `episode.toTitle` ("Back to the title screen"). Every v34
cell is byte-identical. v34 (id
`124sqKs4CPH7gaiG_d6wE0KDidzHv0lEFl9xrYA6PZz0`) is superseded; its metadata
was checked before v35 went to him (created 23:33:47, modified 23:33:48 —
the conversion itself), so it holds no edit of his to import. Provenance:
v35 was published from the fresh `.xlsx` export, read back as three tables,
and every cell diffed against the uploaded workbook by
`tools/verifytabs.py` — 405 rows, zero differences.

What changed from v33 (v34, at v6.2): **three rows ADDED, none changed, no spoken word.**
The redesigned selector (v6.2, docs/V6.2-SELECTOR.md) says three new
things: `chapters.inProgress` ("In progress" — beside a chapter you have
reached but not finished), `chapters.here` ("You are here" — beside the
chapter you are in) and `chapters.progress` ("{n} of {m} chapters sealed"
— the line under the case's name; {n} and {m} are filled in for you), all
in "The chapter selector" section of UI TEXT. The word on a sealed chapter
is `complete.sealed`, the stamp's own word, reused rather than duplicated.
Every v33 cell is byte-identical. v33 (id
`1qMSPsGghb0AdBk_drLd7yzvsG53dK-mbxhWYf4FjnIQ`) is superseded; its metadata
was checked before v34 went to him (created 22:37:08, modified 22:37:09 —
the conversion itself), so it holds no edit of his to import. Provenance:
v34 was published from the fresh `.xlsx` export, read back as three
tables, and every cell diffed against the uploaded workbook by
`tools/verifytabs.py` — 394 rows, zero differences.

What changed from v32 (v33, at v6.1): **four UI cells, and the shape of the sheet.** The
button on the title screen, the row in the pause menu and the selector's
heading now say EPISODES (Chad: "use the word episodes in title screen
button"): `title.chapters` "Chapters" → "Episodes", `menu.chapters` "Select
a chapter" → "Episodes and chapters", `chapters.heading` "Chapters" →
"Episodes", and `chapters.hint` "A chapter you have completed can be played
again from its opening." → "Pick an episode, then a chapter you have
reached, to play it again from its opening." No chapter text, no spoken
word and no length moved. And the sheet is TABBED (Chad: "the sheet must be
tabbed, google sheets wont be sustainable in the long run unless you can
figure out a way to write tabbed google sheets"): the 294 GAME TEXT rows
split into UI TEXT and EPISODE 1, and the voice lines left the block under
the text for a tab of their own — the layout the .xlsx has carried since
v19, now on the Google Sheet itself (how, below). v32 (id
`1zWVqB9TTJb9u-qPXAYd4uL_CNuOtugZWh0-BKOelnts`) is superseded; its
metadata was checked before v33 went to him (created 19:48:33, modified
19:48:34 — the conversion itself), so it holds no edit of his to import.
Provenance: v33 was published from the fresh `.xlsx` export through the
Drive connector, read back as three tables, and every cell of all three
diffed against the uploaded workbook by `tools/verifytabs.py` — 393 rows,
zero differences.

What changed from v31: **twenty-three rows ADDED, none changed, no spoken
word.** The ten-episode architecture (v6.0, docs/EPISODES-PLAN.md) puts the
episodes' words in the sheet: `ep1.label`..`ep10.label` ("Episode 1" …
"Episode 10" — the line above "Chapter N" on the chapter card and the
heading under the selector's tabs) and `ep1.title`..`ep10.title` (the ten
case names Chad gave, "may be subject to change" — so they are here to
change), under a new "The episodes" section between the selector and the
equipment panel; and three selector strings: `chapters.unwritten` ("Not yet
written", the row of a chapter that has no file yet), `chapters.episode`
("Episode {n}", the tab's screen-reader name) and `chapters.chapter`
("Chapter {n}", the label of an unwritten row). Every v31 cell is
byte-identical. v31 (id `194fHX9UUAfkVbQYAKWRES4sNx7dDA1dm3379fhe8Kl4`) is
superseded. Provenance: v32 was published from the fresh export and read
back, and all 393 rows diffed cell by cell against it across all four
columns — zero differences.

What changed from v30: **fourteen cells, in the VOICE LINES block only —
one spoken line's text, its "where", and thirteen lengths.** No UI string
and no chapter text moved. `voice.v4sit` is now *"Start from the
beginning..."* (Chad: "it should have '...' at the back to sound more
brooding"), and its "Where it appears" says it plays on INTERACTING with
the dining chair, no longer on walking near it. The thirteen takes Chad
heard as too fast — chapter 3's film and scene lines (`v3wake1 v3wake2
v3wake3 v3chair v3out1 v3out2 v3seen v3grip v3ask v3left v3C`), `v4sit`
and `v4thinkA3` ("should sound more afraid") — were re-said slower and
with feeling, so their length cells changed (e.g. `v3wake1` 2.77 s →
5.33 s); their words did not, except v4sit's ellipsis. Every other cell
is byte-identical to v30. v30 (id
`1VH8votcILO8KkULToZhOEbUJ5PCWcaBd6otCQmQ5MTA`) is superseded.
Provenance: v31 was published from the fresh export and read back, and all
370 rows diffed cell by cell against it across all four columns — zero
differences.

What changed from v29: **two things, and no spoken word.** The credits
panel's `credits.burner*` rows (kana at the burner) became `credits.meshy*`
— one row covering all four of Chad's Meshy models, "attributed to meshy.ai
with cc0 license" as he asked. And `voice.v3aunt5` — *"Boy, come out of
there now."* — changed SPEAKER and LENGTH, not text: it moved from the
auntie at the paper table to the granny at the brazier, who is where the
line is actually delivered, and her take is 3.16 s against the old 3.32 s.
Every other TEXT cell is byte-identical to v29. v29 (id
`1mIuLsXsM6QfgvaD7d_LPSr2Si1a6MGNknVsz2LTLPtY`) is superseded.
Provenance: v30 was published from the fresh export and read back, and all
370 rows diffed cell by cell against it across all four columns — zero
differences.

What changed at v29, for the record: **not one TEXT cell.** v5.28 re-voiced the boy
(River -> Aaron) without moving a single word, so all 271 GAME TEXT cells
and all 97 VOICE LINES texts are byte-identical to v28. What moved is the
**length** column: 73 of his 79 takes are a different length in Aaron's
voice, and the sheet is where Chad reviews them. v28 (id
`1h_ktagugD0nazoE2hRLWlA0LuyuEdfAanaVmBKDkWlU`) is superseded.
Provenance: v28 was read back FIRST and diffed cell by cell against the
committed tree — 271 rows, not one difference, so Chad had made no edits
and there was nothing to import. v29 was then published from the fresh
export and read back, and its TEXT column diffed against that verified v28
read-back: identical throughout; its length column matches the export.

What changed from v27: **one cell, and it is not one Chad edits** —
`voice.t5note`'s "Where it appears" moved from "the note held up" to
"the note set down on the table", because at v5.25 chapter 5's opening
film stopped showing the tang-ki holding the note up and started setting
it down on the table. **Every TEXT cell is byte-identical to v27**: no
spoken word and no UI string changed anywhere in the game. The sheet was
re-made anyway because the "where" column is what tells him which moment
a take belongs to, and the one row it was wrong about is the row for the
shot this release rebuilt.

What changed at v27: **three credit rows added and nothing else** —
`credits.sofa`, `credits.sofaWho` and `credits.sofaLink`, for the
Sketchfab sofa that replaced the primitive one in the living room of
chapters 4 and 5.

What changed at v26: `credits.aunt` and `credits.auntWho` (the granny at
the paper table) were REMOVED — she is Chad's own model ("granny was done
by me so no credits needed"), and the credits panel lists creative works
by OTHER people, so she has no row at all rather than a row with no link.

What changed at v25, for the record: `credits.auntWho` named the granny,
the `credits.seated*` and `credits.backrow*` rows (gracy and the fearful
woman, deleted at v5.22) went, and `credits.burner*` (kana at the burner)
arrived. There was no v24 on Drive: it was exported at v5.20 and never
published, so it never existed for editing. v25 (id
`18XgpC6E3Il7GU8FyfOxiXMprJevZO-gyOKxci9LA2Ak`), v27 (id
`1yBNm3qg6JHM0haHA4s9sILRR6UNDbVm9qhMKcJ7SdY0`), v23 (id
`1-WolRRObawI_pqzODGcn0rqnnfHtZzoNrqK8wBfC-ks`) and everything before
them are superseded and should not be edited.
Provenance: v25 was published and read back at v5.22 and fed through
`textsync import` on the committed tree — 367 rows, not one cell changed.
v26 was made the same session as v5.23's two-row edit, published from the
exported CSV through the Drive connector, read back, and checked by
importing the v25 read-back MINUS exactly those two rows: 365 rows, no
change to any string or voice line. v27 was checked the same way — the
verified v26 read-back PLUS exactly the three sofa rows, imported against
the committed tree: 368 rows, not one cell different.

v28 was checked HARDER, and the method is worth keeping. v27 was read
back first and diffed against the verified v27 expectation: identical, so
Chad had made no edits and there was nothing to import. Then v28 was
published from the fresh export and read back, and BOTH columns of the
read-back were transcribed independently and diffed against the same two
columns generated straight out of the committed tree — 271 GAME TEXT
cells and 97 VOICE LINES, every one identical. That is stronger than the
import round trip, because it compares what DRIVE actually holds against
what the GAME actually holds, cell by cell, rather than only proving the
import applied nothing.

**The check is worth naming, because it is cheap and it is the one that
matters.** Every re-emitted sheet is verified by rebuilding what it OUGHT
to say from the last verified read-back, applying only the rows this
release changed, and running that through `textsync import`. An empty
diff proves the sheet, the export and the game all agree. A difference
would be a transcription slip of the session's, never an edit of Chad's —
and it would be caught before he ever opened the link. (That round trip is the transcription check every re-emitted sheet
gets; a difference there is a typo of the session's, never an edit.)
Whenever a sheet has been in his hands for real time, read it back and
import FIRST — that is what the rule is for.

**Every sheet from v19 on carries the VOICE LINES** — Chad's rule, set
when he asked for it: "moving forward, every new version of the sheet
should include these voicelines too." Every export carries them, so there
is no way to make a sheet without them.

**The Google Sheet is TABBED since v33 (v6.1), and this is how it gets
that way.** `textsync export <file>.xlsx` writes a real workbook — UI
TEXT, one EPISODE N tab for every episode that has a chapter file, VOICE
LINES — as the smallest valid package (inline strings, no styles; three
tabs are 22 KB). The Drive connector's `create_file` takes that file as
`base64Content` with `contentMimeType`
`application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`, and
Drive CONVERTS it into a native Google Sheet
(`application/vnd.google-apps.spreadsheet`) with one tab per worksheet.
v5.14 wrote down that this could not be done — "even a 20 KB workbook is
27 KB of base64, past what a session can read back and re-emit without
risking a corrupt byte" — and it had never been tried: the 30 KB went
through intact, first on a two-tab test workbook and then on the real
one, and the cell-by-cell read-back check below proves it on every
publish rather than hoping. A chapter of episode 2 makes an EPISODE 2 tab
the day its file exists; `toXLSX` groups chapter rows by the chapter's
own `episode`. `import` finds every table on every tab by its header row,
so the CSV, the workbook and the connector's read-back all import alike.

**Publishing a sheet, start to finish** (every release that changes a word):

1. `get_file_metadata` on the CURRENT sheet: a `modifiedTime` more than a
   few seconds after its `createdTime` (the conversion itself takes about
   one) means Chad edited it — `read_file_content`, save the output whole,
   `textsync import` it, and review that diff FIRST.
2. `node textsync.mjs export gametext-vNN.xlsx` in the scratchpad, then
   `base64 -w0 gametext-vNN.xlsx > gametext-vNN.b64`. That string has to
   be READ to go into the tool call, and a 31 KB single line is cut off
   near 22,000 characters by the reader — `fold -w 120` it into lines
   first, read those, write the copy to a file and `tr -d '\n' | cmp` it
   against the .b64 (the last folded line has no newline, so `wc -l`
   undercounts it by one — LEARNINGS, v6.9).
**THE CEILING, FOUND AT v7.9.** This step has a hard limit and the
workbook has now crossed it. The base64 of a v43-size export is 39,364
characters; re-emitted into the tool call it comes back "The file content
is not a valid base64 string" — twice at v7.8 and again at v7.9 — and the
error means a WRONG LENGTH (a dropped or doubled character), not a Drive
fault. A leaner workbook was built to test the boundary — one shared
string table instead of inline strings, no `r=""` on rows or cells (safe
only if every sparse cell is filled with `<c/>` first: stripping the refs
while leaving gaps SHIFTS a row's values one column left, which silently
blanked twelve cells on the first try) — 29,521 bytes down to 22,702,
30,272 characters of base64. That failed the same way. The floor is not
reachable by compression: the sheet's own text gzips to 15.2 KB, so no
encoding of all four tabs gets near what a single message can carry.
Below about 20,000 characters is the working range; 1.8 KB uploads fine.

So when the export no longer fits, do NOT push it through anyway, and do
NOT fall back to the CSV route for the whole sheet either: a CSV is 63,628
characters of the game's own words, and where a mangled base64 fails
LOUDLY, a mistyped word in a CSV lands in his sheet silently and can be
imported back into the game. The honest fallback is to hand Chad the
current sheet's link, name the lines that changed in the reply, and send
him the `.xlsx` itself as a file — Drive opens it as a tabbed sheet from
his phone. The real fix, when it is worth doing, is for `textsync export`
to write a SPLIT workbook (UI + episodes in one, VOICE LINES in the
other), each half comfortably inside the range, published as two sheets.

3. `create_file` with `title` "Master Z's Encounters — GAME TEXT vNN (edit
   here)", `contentMimeType` as above and `base64Content` from the .b64.
   The result's `id` is the new sheet; its `mimeType` must come back as
   the Google spreadsheet type, or Drive did not convert it.
   **Emit the base64 as ONE unbroken string, exactly as the file holds
   it** (v6.15, two failed uploads): a space slipped in where two folded
   lines were joined gives "The file content is not a valid base64
   string", and — the one that wastes a whole attempt — ADDING `==` at
   the end because base64 usually has padding gives "Invalid conversion
   requested", which reads like a Drive fault and is not one. The
   export's base64 is a multiple of four characters with NO padding;
   `tail -c 20` the .b64 and copy its real ending. Reading the .b64 in
   two ~16,000-character single-line halves (`cut -c1-16000`,
   `cut -c16001-`) is easier to copy faithfully than 266 folded lines,
   because there are no line joins to fumble — one boundary, not 265.
4. `read_file_content` on that id returns one markdown table per tab with
   a blank line between tables. Save it WHOLE to a file and run
   `python3 tools/verifytabs.py gametext-vNN.xlsx readback.md` — the last
   line must be `mismatched cells: 0` (v33: three tabs, 393 rows, zero;
   v39: 424 rows, zero). A read-back this size (50 KB) is saved whole by
   the harness to a `tool-results/<id>.txt` JSON file and only previewed
   in the conversation — pull its `fileContent` out with three lines of
   Python rather than retyping it; a retyped read-back can only add slips
   of the session's own.
5. Put the full `https://docs.google.com/spreadsheets/d/<id>/edit` link in
   the reply, and record the new id, its counts and what changed at the
   top of this file.

Two sheets in one session is the cost of the connector's one real
limitation, and it is worth restating why: it can READ a sheet and it can
CREATE one, but it cannot write cells into an existing one. So any change to
a string — even one word — means a new sheet and a new link. Read the old
one and import it FIRST, every time, or an edit Chad made and did not
mention is lost.

The Drive connector can read a sheet and can create one, but it cannot
write cells into an existing one. So a release that adds strings makes a
NEW sheet from `textsync export` and Chad switches to that link. Two rules
keep that safe: read the old sheet and import it FIRST, so any edit he has
made but not asked for is already in the game before the new sheet is
generated from it; and keep the Notes column in `textsync.mjs` (the NOTES
map), not only in the sheet, or every regeneration loses it.

Four columns: `ID (do not edit)` · `Where it appears` · **`TEXT — edit this
column`** · `Notes`. He only ever touches the TEXT column.

The VOICE LINES tab has seven: `ID (do not edit)` · `Who`
· `Chapter` · `When it plays` · **`TEXT — edit this column`** · `Length
(s)` · `Notes`. (Before v33 the Google Sheet was one tab made from the
CSV, and the same rows used the four text columns — `Where it appears`
holding chapter — speaker: when it plays, `Notes` the length and any note;
`import` still reads that shape.) Again only TEXT is his. The ID is `voice.` plus the take's sample name
(`voice.v2wake1`), so a voice row can never be mistaken for a UI string. A
line under an outcome card names the choice it follows, read from the
chapter at export time. The TEXT of a take is what the take SAYS — every
one was transcribed at v5.14 — with ElevenLabs direction tags in square
brackets (`[beat]`, `[whispering]`) where the take was made with them.

**Changing a voice line does not change the game by itself.** The words
live in `src/voicelines.js`; the sound is a take in `assets/audio/`.
`import` writes the new words into the registry and prints the ids that
changed, and those takes are then regenerated (ElevenLabs, the speaker's
voice id from the registry's `SPEAKERS` table), encoded to the contract,
level-matched, and installed — with the cutscene timings re-checked
against the new lengths. An empty voice cell is refused with a warning: a
take cannot be deleted from the sheet.

**An empty TEXT cell removes that piece of text from the game** — the engine
hides the element rather than leaving a blank gap. That is the documented
way to delete a line without touching code.

The IDs are the contract: a row whose ID is not known to the game is skipped
with a warning on stderr, never silently applied and never able to corrupt a
file.

## Where the words live

| File | Holds |
|---|---|
| `src/strings.js` | every UI word the ENGINE says (184) |
| `src/chapters/ch1.js` | chapter 1's own words (18): brief, prompt, choices, teachings |
| `src/chapters/ch2.js` | chapter 2's own words (23): the same, plus its `words` block |
| `src/chapters/ch3.js` | chapter 3's own words (23) |
| `src/chapters/ch4.js` | chapter 4's own words (23) |
| `src/chapters/ch5.js` | chapter 5's own words (23) |
| `src/voicelines.js` | every spoken take (97): speaker, chapter, moment, words, length — not shipped |

Chapters are DISCOVERED, not named: `textsync.mjs` globs `src/chapters/*.js`,
skips fixtures (id 90+), and sorts by id. Chapter 3 joined the sheet by
existing: not one line of `textsync.mjs` changed for it, which is what that
generalisation was for.

All of them are hand-written and stay readable — the sync tool edits values
in place and never regenerates a file, so comments and structure survive.

`src/strings.js` reaches the screen two ways: elements in `shell.html`
carrying `data-t="key"` are filled at boot by `applyText()`, and code calls
`T('key')` for the device-dependent hints. A key missing from the file
leaves the markup's own text alone, so a half-finished strings file can
never blank the game.

## Every word a chapter carries reaches the sheet (v7.1)

Until v7.1 a chapter's `words` block reached the sheet through a fixed
list of five keys — the words that name the pile. A chapter built on the
play kit puts MORE of its own words on the screen: the objective line, a
hotspot's prompt, an event's title, a conduct note, the standby bed's
eight items. `textsync` now exports and imports **every string key a
chapter's `words` carries** (the five first, in their old order, the
chapter's own after), so The Worst Bed's thirty-three words are Chad's to
edit like any other row (`e2c1.words.objArrive`, `e2c1.words.hotBuddy`,
`e2c1.words.item1` …). Two rules for a chapter author: keep one key per
line inside `words: { … }` (import writes them back by line), and reach
them as `DATA.words.x` at the moment of use, not captured at build.

## The loop

```
node textsync.mjs export text.csv     # game  -> sheet, both kinds of row in one CSV
node textsync.mjs export text.xlsx    # game  -> the tabbed workbook the Google Sheet is made from
node textsync.mjs import <file>       # sheet -> game (.csv, .xlsx, or the connector's markdown)
```

`import` accepts BOTH the CSV format and the markdown table the Google Drive
connector returns when it reads a sheet, so the connector's own output can
be saved to a file and applied directly. It unescapes the connector's
backslashes, so `\<b\>` and `\&amp;` come back as real markup.
It finds the TEXT column from each header row rather than assuming it is
the third — the two tabs put it in different places — and reads every
tab of an .xlsx. At the end it names every voice line whose text changed.

**Applying his edits, start to finish:**

1. Read the sheet with the Drive connector (`read_file_content` on the id
   above).
2. Save that output WHOLE to a file (one table per tab since v33), e.g.
   the scratchpad's `sheet.md`.
3. `node textsync.mjs import <that file>`
4. `npm run build`, run `title step sound` (more if the text touches more),
   review the diff, commit, tag, deploy, refresh the bundle.
5. If the import named voice lines, regenerate those takes before the
   release — the words on the sheet and the words in the player's ears
   must not drift apart.
   Since v35.0 the same words stand ON THE SCREEN as the line is said (the
   120th seam, docs/SEAMS.md `captions`): the build takes them from the
   registry by itself. A long line is broken in pieces on its own take's
   pauses, so when its words or its take change the build stops and names
   the command to run: `node tools/said.mjs --cuts <id>`.

**After changing text in code by hand**, re-export so the sheet does not go
stale, and hand him the refreshed sheet or update it.

## The guard

`node runtests.mjs text` (harness `texttest.mjs`) fails if ANY visible text
on any screen is not editable from the sheet, or if a key in the sheet no
longer reaches anything. Run it after touching copy or markup — it is what
keeps the promise "everything is in the sheet" true over time.

## Guarantees worth keeping

- Round-trip is lossless: export → import leaves both source files
  byte-identical (verified; keep it that way).
- Apostrophes, quotes, commas, em-dashes, HTML tags and `&amp;` all survive
  in both directions.
- Unknown IDs and missing chapter fields warn on stderr, they never corrupt
  a file.
- The voice tab round-trips the same way (export → import leaves
  `src/voicelines.js` byte-identical; verified at v5.14 for both the CSV
  and the .xlsx), and `chaptertest` fails if a take has no row or a row
  has no take.

## The upload wall, measured (v9.5)

v7.9 found that the tabbed workbook had grown past what the Drive connector
accepts as one base64 string ("not a valid base64 string", every time), and
guessed the working range at "under ~20 K characters". The v9.5 export is
**31,103 bytes → 41,472 base64 characters**, so it is well past it, and the
file cannot be made materially smaller: it is already a deflated ZIP at about
7:1 (221,770 bytes of XML → 30,139 compressed), so there is no packing win
left to take.

The split is therefore forced, and the natural seam is the one the tabs
already draw:

| workbook | tabs | compressed |
|---|---|---|
| the WORDS | UI TEXT, EPISODE 1, EPISODE 2 | ~18 KB (~25 K chars) |
| the VOICE LINES | VOICE LINES | ~12 KB (~16 K chars) |

That is two Google Sheets rather than one, which is a change to how Chad
works and therefore **his call, not the tool's** — it costs him a second
link in exchange for a sheet that can be republished from a session again.
`textsync export` would need a flag to write each half; `import` already
reads every tab of whatever it is given, so the reading side needs nothing.

Until he picks, a release whose words have moved says so in the handover and
hands him the CURRENT sheet's link anyway (his v5.23 rule), naming what the
sheet is missing.
