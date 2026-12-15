#!/usr/bin/env python3
"""v32.0 · EPISODE 5 CHAPTER 4'S ROWS IN THE VOICE REGISTRY (src/voicelines.js), written from masters/v32.0/script/lines.json.

The registry takes a row only once its take is on disk (chaptertest: "a row without a take is a line the game cannot play",
and a planned row, `est`, is allowed only for a preview chapter, which this chapter never is: Chad's rule of v27.0). So
this writes, between the markers `E5C4 LINES BEGIN` and `E5C4 LINES END`, one row for every line of the script whose take
is in assets/audio/<key>.mp3 AND whose row carries its measured `secs`, and nothing else; a line voiced but not yet
measured is named and left out. Run it after the voices land (SOUND, M8), then assemble:

    python3 -I masters/v32.0/script/registry.py            # says what it would write
    python3 -I masters/v32.0/script/registry.py --write    # writes src/voicelines.js between the markers

A row's `text` is what the take SAYS as generated (the registry's rule): the row's `prompt` when SOUND records the exact
prompt sent (its one tag naming an emotion, v5.28), else its `say`, else the script's words. Its `who` is the speaker's
`registry` name (lines.json `speakers`): jamesAdult (Brian), ryan54, jason54, lily53, desmond53, benny54, rose54, meiling54. The words are kept on ONE line inside
double quotes, as textsync's import needs."""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
VL = os.path.join(ROOT, 'src', 'voicelines.js')
A0 = '        /* E5C4 LINES BEGIN'
A1 = '        /* E5C4 LINES END */'


def main():
    S = json.load(open(os.path.join(HERE, 'lines.json'), encoding='utf-8'))
    rows, unmeasured = [], []
    for r in S['lines']:
        if not os.path.exists(os.path.join(ROOT, 'assets', 'audio', r['key'] + '.mp3')): continue
        if not isinstance(r.get('secs'), (int, float)): unmeasured.append(r['key']); continue
        who = S['speakers'][r['who']]['registry']
        text = r.get('prompt') or r.get('say') or r['text']
        row = '    { id: %s, who: %s, ch: "e5c4", where: %s,\n      text: %s, secs: %s' % (
            json.dumps(r['key']), json.dumps(who), json.dumps(r['where'], ensure_ascii=False),
            json.dumps(text, ensure_ascii=False), ('%.2f' % r['secs']).rstrip('0').rstrip('.'))
        if r.get('note'): row += ',\n      note: %s' % json.dumps(r['note'], ensure_ascii=False)
        rows.append(row + ' },')
    s = open(VL, encoding='utf-8').read()
    assert s.count(A0) == 1 and s.count(A1) == 1, 'src/voicelines.js: the E5C4 LINES markers are not there once'
    i = s.index('*/', s.index(A0)) + 2               # (the begin marker's comment runs over two lines: rows go after it)
    i = s.index('\n', i) + 1
    j = s.index(A1)
    s2 = s[:i] + ''.join(x + '\n' for x in rows) + s[j:]
    # THE CHAPTER'S OWN SPEAKERS (the five new people) between markers of their own, after episode 5 chapter 3's block, and
    # the chapter's row in CHAPTERS: chaptertest refuses a row whose speaker or chapter the registry does not know. Each
    # speaker's voice and model are read from the prompts the takes were made with (voices/prompts.json), never typed.
    PR = json.load(open(os.path.join(HERE, '..', 'voices', 'prompts.json'), encoding='utf-8'))
    B0, B1 = "    /* E5C4 SPEAKERS BEGIN: episode 5 chapter 4's five new people (masters/v32.0/script/registry.py; cast by measure, voices/audition.json, until Chad's ear) */", '        /* E5C4 SPEAKERS END */'
    sp = []
    for w, v in S['speakers'].items():
        if not v['registry'].endswith('54'): continue
        used = {(q['voice'], q['model']) for q in PR.values() if q['who'] == w and not q['prompt'].startswith(('[in pain]', '[in agony]', '[startled]', '[screaming]', '[shocked]', '[terrified] '))} or {(q['voice'], q['model']) for q in PR.values() if q['who'] == w}
        voices = {u[0] for u in used}; assert len(voices) == 1, (w, used)
        model = sorted({u[1] for u in used})[-1]
        sp.append('    %s: { name: %s, voice: %s, model: %s,\n              note: %s },' % (v['registry'], json.dumps(v['name'] + ' (episode 5, chapter 4)', ensure_ascii=False), json.dumps(voices.pop()), json.dumps(model), json.dumps(v['voice'], ensure_ascii=False)))
    if B0 not in s2:
        anchor = '        /* E5C3 SPEAKERS END */\n'
        assert s2.count(anchor) == 1, 'the E5C3 SPEAKERS END marker is not there once'
        s2 = s2.replace(anchor, anchor + B0 + '\n' + B1 + '\n')
    assert s2.count(B0) == 1 and s2.count(B1) == 1
    a, b = s2.index(B0) + len(B0), s2.index(B1)
    s2 = s2[:a] + '\n' + ''.join(x + '\n' for x in sp) + s2[b:]
    CH = '    e5c4: "Episode 5 · Chapter 4 · The Thing In The Tree"'
    if CH not in s2:
        anchor = '    e5c3: "Episode 5 · Chapter 3 · The Room That Didn\'t Want Us There"\n'
        assert s2.count(anchor) == 1, 'the e5c3 row of CHAPTERS is not there once'
        s2 = s2.replace(anchor, anchor.rstrip('\n') + ',\n' + CH + '\n')
    print('%d rows with a take and a length; %d voiced but not measured (left out): %s; %d speakers of this chapter' % (len(rows), len(unmeasured), ' '.join(unmeasured) or 'none', len(sp)))
    if '--write' in sys.argv:
        if s2 != s: open(VL, 'w', encoding='utf-8').write(s2)
        print('written: src/voicelines.js %s' % ('changed' if s2 != s else 'as it was'))
    else: print('(dry run: src/voicelines.js would %s)' % ('change' if s2 != s else 'stay'))


if __name__ == '__main__':
    main()
