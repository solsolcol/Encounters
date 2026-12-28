t = """1. THE STORY (phone numbers unless marked; a/b/c = moments in a strip)
Night, a hawker centre closing. A boy in pale blue stares at nothing (1). A man in a grey cardigan, eating with an older couple (parents? guess), turns his head (2). An old woman (grandmother? guess) pleads; the boy ignores her (3). The man goes to them (4). The boy looks at him; he looks away (5). A big man laughs, the woman beside him disapproves, a stall shuts (6). The boy faces the dark road (7). A man in glasses (father? guess) opens his hands, helpless (8). The boy hangs his head, grandmother begs, the big man smirks (10-12). The cardigan man looks back, walks out of the light, turns on the path (13-15). The father steps forward, to come or to beg (16). The boy looks straight at me and speaks (17). Then the empty path, dimming: I am the man now (18). I am afraid of what waits under those trees, and of the boy behind me. Why he goes I never learn: somebody missing, or the thing itself?

2. THE MAN IN THE GREY CARDIGAN
A calm outsider a desperate family turns to; his white wrist cord (5, 14) suggests a healer or believer (guess). What he feels I cannot say: his face hardly moves. He changes at 13c: after looking back he faces front, harder, decided. What do I know that the table does not? Nothing sure: at 5c he looks where the boy had been looking, so perhaps he sees it too. No picture is his alone: no hand, object or flinch.

3. THE BOY
Absent, drawn to that road, answering nobody. I suspected at 3, knew at 7. In 1 everybody stands as stiffly as he does, so it tells me nothing.

4. THE THREE STRONGEST
- Desktop 8: father talking, grandmother behind, the boy's back alone against the lit road. A whole family in one frame.
- Phone 17b: the first eyes he meets are mine.
- Phone 15: the man alone under the lamp, seen between two backs, black trees behind.

5. LOST OR BORED
- 3: grandmother's outstretched hand, which makes him get up, exists only on desktop.
- 4a: he rises behind the old man's head; I missed his decision.
- 5c: he looks aside; next comes a laughing man. The road waits until 7.
- 8-12: five lone portraits. I lost who speaks to whom, and took the father for the taxi's driver. Desktop is clear.
- 9: nothing changes. 12 repeats 6.
- The couple in yellow and navy fill seven desktop pictures, doing nothing.
- The desktop sheets hold 12 pictures, not 17: I have not seen the wide ending.

6. WHAT LOOKS WRONG
- 2, under the table: his trouser leg ends in an empty cuff, no foot; a table bar runs through the pink lady's ankle.
- Shop-dummy bodies, arms out, fingers flat: 1, 6, 14, 16. The old man's hands hover over his knees: 4a.
- The big man's shirt changes from leaves to blobs: 12 to 13.
- The lead has the least detailed face: doll skin, cut-paper hair (9, 13, 14).
- The boy's hair: flat black cap (10, 17), pale gap at the temple (17b).
- White specks on skin beside the eye: 9c, 11b, 17c.
- Grandmother's neck: another colour than her face, smeared dark (11).
- "TAXI" floats above the roof; a green smudge lies on the road (8).
- Brick floor turns to wooden planks further off (13, 14).

7. ONE SENTENCE
Yes, for the boy's look and that empty path, not yet for the man: I expect to walk it alone and meet whatever the boy has been staring at."""
print(len(t.split()), sum(1 for w in t.split() if any(c.isalpha() for c in w)))
