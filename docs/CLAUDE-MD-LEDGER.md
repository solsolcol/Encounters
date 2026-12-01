# CLAUDE.md, shortened (R39/R40, 30 Nov 2026): the ledger

Chad, 30 Nov 2026 (docs/V29.0-E5C1-PLAN.md R39, R40): "You need to heavily optimize claude.md  to be more direct,
straightforward, concise , succinct without losing any points, any meaning, dropping or removing anything, important
context and rules. Be very tactical about this, how do you shorten it without impacting it at all." and "Not a single
thing can be missing, only shortened for conciseness".

## How it was done

1. Nothing is moved out and nothing is dropped: every section keeps its place and its heading; every rule keeps its place
   in its list; every quote of his stays word for word (they are the authority, and only 8 % of the file: 3,079 of 37,419
   words). Everything else is written again shorter: the same point in fewer words, an example kept as a short clause.
2. Two notations, said once where they start (Chad's standing rules; Architecture): eNcM = episode N chapter M (episode
   1's keys are ch1–ch5), and a seam's number as "Nth seam". The many "The words in quotes are his; the rule's wording is
   mine, drawn from them." became one line at the top of the standing rules.
3. The one section rewritten in shape, not only in words: **Current state and roadmap**, whose 5,738-word paragraph on
   episode 4 (and the Pho model, and episode 5) became a list by episode and chapter, the Pho model version by version.
4. Two proofs, both run old against new and both clean before the file was replaced:
   - `python3 -I tools/claudemd_check.py <old> <new>`: every fact-carrying token of the old file is in the new one: every
     quote (224, word for word), version (260), R-number (83), path (223) and file name (187), code name (509 in backticks,
     209 dotted, 156 camelCase, 21 CONSTANTS), number with its unit (70), size (3), hex id (28: deploys, commits), address
     (3). 1,976 in all, 0 missing.
   - `python3 -I tools/claudemd_align.py <old> <new>`: the file cut into its pieces (each rule, table row, paragraph), every
     old piece matched to the new piece sharing most of its words; every piece keeping under 60 % was read by eye (4: three
     reshaped, one shortened), and every content word that left the file entirely was read in its old sentence (113, nearly
     all the seams' ordinal numbers and changed word forms); the six meanings found shortened away were put back ("Multi-
     chapter", "reconsidered" at v3.5, the bundle as "a third copy of what two durable places held", clearing "with his
     yes" at v24.54, "and correctly" of what stays the engine's, the Pho model "PREPARED, not yet cast, and still being
     improved").
5. The old file is in git: `git show <the commit before the replacement>:CLAUDE.md`.

## Old section → new

| old section (words) | new | change |
|---|---|---|
| title and intro | same | shorter sentences |
| EFFICIENCY COMES FIRST (333) | same | his quotes kept; the five rules shorter |
| Who you are working with (471) | same | each bullet shorter |
| The rules that never bend (627) | same | rule 3's bundle paragraph shorter |
| Chad's standing rules (267) | same | + the conventions line (quotes, eNcM, Rn) |
| Chad's own (6,326) | same, same order | each rule shorter; "Quotes his; wording mine" once at the top |
| How the work is done and checked (3,813) | same, same order | shorter |
| Models and assets (1,693) | same, same order | shorter |
| Sound (1,231) | same, same order | shorter |
| Camera, scenes and staging (1,411) | same, same order | shorter |
| Engine and code (1,650) | same, same order | shorter |
| Architecture (8,186) | same; the table row by row in the same order | rows shorter; "the Nth seam" as "Nth seam" |
| Testing (288) | same | a stray repeated word ("loaders.") left out |
| Live targets (354) | same | shorter |
| Audio pipeline (967) | same | shorter |
| Changing the words (325) | same | shorter |
| Content ground truth (497) | same | shorter |
| Current state and roadmap (8,637) | same section, in five parts: Episode 1 (the baseline, the scaling foundation, chapters 2 to 5 and their axis), Episode 2, Episode 3, Episode 4 (each chapter a bullet; e4c3's releases as sub-bullets; e4c5's asks R94 to R189 as one list), Grandmaster Pho's model (v24.40 to v24.56, a bullet each), Episode 5, Docs every session uses (the sheet, LEARNINGS, OPEN-ITEMS, the AUDIT, posed bones) | reshaped; the sound download's "done" note moved beside the ghost mesh's compression, which it speaks of |
| The history (138) | same | shorter |

## 1 Dec 2026: the release diary moved out (R41)

Chad, 1 Dec 2026 (R41): "Move the release history", his pick of the option put to him after R39/R40. CLAUDE.md's
current state had grown back a release diary, against the file's own rule ("Nothing that belongs in the history is written
here again"): its sections on episodes 2, 3 and 4 and on Grandmaster Pho's model, 6,385 words. They moved, word for word,
to the end of docs/HISTORY.md, "The current state's diary". In their place CLAUDE.md has one section, "Episodes 2 to 4:
what is built, and what still waits on him": each chapter's key, title, version and the doc to read first, the generated
chapters' recipes, everything still on his word (stand-ins, picks waiting on his ear, the defaults of e4c3, the Pho
model's open choice), the closed ask (the taxi uncle), the pinned model (Ajahn Krukai), and every rule and lesson that
stood inside the diary (Pho's look D; the review's cost; the Blender and cloth lessons; `fireLight: null`).

CLAUDE.md: 34,718 words -> 29,407 (79 % of the 37,419 it had before R39). Proved the same two ways: every fact-carrying
token of the file before R39 (CLAUDE.md at 83e190f, 1,976) and of the file before R41 (1,981) is in the new CLAUDE.md or
the moved section, 0 missing; every piece of the file before R41 matched in the two, none under 60 %.

