---
paths:
  - "tools/farm/**"
  - "tools/gpu/**"
  - "tools/ship.py"
  - "tools/build.mjs"
  - "runtests.mjs"
  - "*test.mjs"
  - "docs/WORKFLOW.md"
---
# Checking, machines, sending out (whole: docs/rules/checking.md, testing.md, sending.md, working.md; the steps: docs/WORKFLOW.md)

- A slow step runs behind, and in the same message the next piece is built. Short jobs, never one long one. Machines never idle: twenty free ones (tools/farm), one rented card (tools/gpu, its list: feedput.sh), two browsers at most here. Look before giving the card more than about eight pages at once.
- A failed gate is mended and run again; never left out, hidden, or passed by widening its list. What was not checked is said.
- Order: commit, gates on the farm for every touched chapter, engine tests one to a job, the whole diff read, tools/mergegate.py (nothing lost since the last live build), marked as read in a step of its own, tools/ship.py. Then HISTORY, NOW.md, the asks' states, the checklist page.
- A checked build goes live by itself, whole. Small things ride together.
- One rented machine at the most; its cost logged in docs/V34.0-GPU-LOG.md and told. Off when there is nothing for it.
- Saved with tools/gitsave.sh only; never a bare pull or fetch; never a photograph of a real person or place, a key, or a signed link.
- CircleCI is not used.
