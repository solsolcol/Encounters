# handV · THE SEAMS' TABLE MADE AGAIN, ITS TOOL MENDED, A TEST THAT KEEPS IT TRUE (H-LOAD, 24 Dec 2026)
Lays on build 205 (fdd97b62), alone or after hand2b. Touches nothing hand2b touches but src/chapters/e5/e5c5.js (another place in it).
1. WHAT WAS WRONG, LIVE SINCE BUILD 199: the finale's loading does not search its people's skins for a seam's twins, it reads what was found (a_twins.js). Cheryl's two files were made again (194, 199) and Zavier's new bag (200) never had a row, so every phone searched the three of them at every loading, silently.
   Measured at a quarter speed, the page's own processor time: 1.7 s in one breath and 0.5 in another.
2. THE TOOL THAT WRITES THE TABLE WAS BROKEN: `--write` joined a row's box into the row itself; the game would have read a box of nothing and points to mend that were never there. No such table shipped (the last was written before the box was added). Mended: a row is written as it is read.
3. THE TEST: chaptertest.mjs reads every body with bones that the finale loads: it has its row, the row is whole, and it was made from the very file that ships (the files' sha1 stand in the table's own comment, written by the tool). Proved by spoiling it three ways: all three named.
4. PROOF: node chaptertest.mjs: errors none, 21 bodies. The rows' numbers are the search's own, taken from the browser on 204; nothing to mend in the three, so no point of any body changes. The tool on the new build ("the table holds every body"): asked, its words follow.
NOT CHECKED: nothing else is touched.
