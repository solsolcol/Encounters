# sheetgrid — a published sheet read back in ONE call, turned into what sheetcmp reads (v30.0, 7 Dec 2026, R87: kept in
# the repository this time; twice it was rewritten in a session's scratch folder and lost with it).
#
#   python3 -I tools/sheetgrid.py <get_spreadsheet answer.json> <out dir>
#   python3 -I tools/sheetcmp.py <workbook.xlsx> $(cat <out dir>/args.txt)
#
# The answer is the Sheets connector's get_spreadsheet with includeGridData true, fields
# ["sheets.properties.title", "sheets.data.rowData.values.formattedValue"] and one range a tab, as the harness saves a
# large one to a file ({content: {sheets: [...]}} or the bare {sheets: [...]}). One <TAB>.json a tab is written
# ({range, values}, get_values' own shape: trailing empty cells and rows left out), and args.txt, the "TAB=file" list.
import json, os, sys
src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
d = json.load(open(src, encoding='utf-8'))
if isinstance(d, dict) and 'content' in d: d = d['content']
if isinstance(d, list): d = json.loads(''.join(x.get('text', '') for x in d if isinstance(x, dict)))
if isinstance(d, str): d = json.loads(d)
args = []
for sh in d['sheets']:
    title = sh['properties']['title']; rows = []
    for blk in sh.get('data') or []:
        for r in blk.get('rowData') or []:
            vals = [(c.get('formattedValue') or '') for c in (r.get('values') or [])]
            while vals and vals[-1] == '': vals.pop()
            rows.append(vals)
    while rows and not rows[-1]: rows.pop()
    path = os.path.join(out, title.replace(' ', '_') + '.json')
    json.dump({'range': f"'{title}'!A1:Z{len(rows)}", 'values': rows}, open(path, 'w', encoding='utf-8'), ensure_ascii=False)
    args.append(f'{title}={path}')
    print(f'{title}: {len(rows)} rows')
open(os.path.join(out, 'args.txt'), 'w').write('\n'.join(args) + '\n')
