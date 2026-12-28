# tools/filmcheck/pagefn.py · chapter.mjs's pageFn for the Python tools: the measures (page.js) with one chapter's table (films/<key>.js) laid in, the one function a page evaluates inside the chapter's closure
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); MARK = '/*@@TABLE*/0'


def pagefn(ch='e5c5'):
    s = open(os.path.join(HERE, 'page.js'), encoding='utf-8').read(); s = s[s.index('(NAME'):]; f = os.path.join(HERE, 'films', ch + '.js')
    if s.count(MARK) != 1: sys.exit('page.js holds the mark of the table %d times, not once' % s.count(MARK))
    if not os.path.isfile(f): sys.exit('%s has no table of its films (tools/filmcheck/films/%s.js)' % (ch, ch))
    t = open(f, encoding='utf-8').read(); return s.replace(MARK, t[t.index('\n(K) => {') + 1:].strip())
