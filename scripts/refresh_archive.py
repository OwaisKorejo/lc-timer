"""Refresh the public ExamFinder LC index without downloading or rehosting SEC PDFs."""
import json
import re
from pathlib import Path
from urllib.request import urlopen
from urllib.parse import urljoin

site = 'https://examfinder.ie/'
html = urlopen(site, timeout=30).read().decode()
for src in re.findall(r'<script[^>]* src="(/_next/static/[^"]+\.js)"', html):
    script = urlopen(urljoin(site, src), timeout=30).read().decode()
    marker = "JSON.parse('" + '{"lc":'
    if marker not in script:
        continue
    data = script[script.index(marker) + len("JSON.parse('"):]
    subjects = json.JSONDecoder().raw_decode(data.replace("\\'", "'"))[0]["lc"]
    break
else:
    raise ValueError('ExamFinder catalogue not found; inspect the current page structure.')

paths = {'Exam Paper':'exampapers','Marking Scheme':'markingschemes',
         'Deferred Exam Paper':'deferredexams','Deferred Marking Scheme':'deferredmarkingschemes'}
archive = {}
seen = set()
for name, years in sorted(subjects.items()):
    files = []
    for year, rows in sorted(years.items(), reverse=True):
        for row in rows:
            filename = row['url']
            if not filename.lower().endswith('.pdf'):
                continue
            if not re.fullmatch(r'[a-zA-Z0-9_. -]+',filename) or not re.fullmatch(r'\d{4}',year):
                raise ValueError(row)
            path = f"{paths[row['type']]}/{year}/{filename}"
            if path in seen:
                raise ValueError(path)
            seen.add(path)
            details = row['details']
            # Correct inconsistent index labels against the original covers.
            if path in {
                'markingschemes/2007/LC003GPO00EV.pdf',
                'markingschemes/2009/LC023GP000EV.pdf',
            }:
                details = 'Ordinary Level (EV)'
            elif path in {
                'markingschemes/2008/LC017AP000EV.pdf',
                'markingschemes/2008/LC554LCP000EV.pdf',
                'exampapers/2017/LC038AP000EV.pdf',
            }:
                details = 'Higher Level (EV)'
            elif path in {
                'markingschemes/2009/LC462ALP000EV.pdf',
                'markingschemes/2010/LC462CCLP000EV.pdf',
            }:
                details = 'Common Level (EV)'
            elif path == 'markingschemes/2009/LC462ALP000IV.pdf':
                details = 'Common Level (IV)'
            elif path in {
                'exampapers/2007/LC029CLP029EV.pdf',
                'exampapers/2008/LC029CLP029EV.pdf',
                'exampapers/2010/LC029CLP029EV.pdf',
            }:
                details = 'Practical Test / Common Level (EV)'
            files.append([path, details])
    if files:
        archive[name] = files
# The indexed Latin filename is an Irish-language Higher Music listening paper.
misfiled = 'deferredexams/2023/LC0067GLP008EV.pdf'
for entry in archive.get('Latin', []):
    if entry[0] == misfiled:
        archive['Latin'].remove(entry)
        music = archive['Music']
        index = next(i for i, row in enumerate(music) if row[0].startswith('deferredexams/2023/'))
        music.insert(index, [misfiled, 'Listening (alternate file) / Higher Level (IV)'])
        break
if len(seen) < 9649:
    raise ValueError('Unexpected archive shrinkage; check source before publishing.')
(Path(__file__).resolve().parents[1] / 'app/questions/archive.json').write_text(
    json.dumps(archive,ensure_ascii=False,indent=None,separators=(',',':')).replace('],[' ,'],\n[') + '\n')
print(len(archive), 'subjects;',len(seen),'unique PDF links')
