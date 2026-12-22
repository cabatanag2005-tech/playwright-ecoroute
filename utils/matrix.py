import re, subprocess, pathlib
out = subprocess.run(['npx','playwright','test','--list','--reporter=json'],capture_output=True,text=True,check=True).stdout
import json
rows=[]
def walk(s):
    for spec in s.get('specs',[]):
        m=re.match(r'(TC-\d+) (.*)',spec['title'])
        if m:
            f=spec['file']
            area={'auth':'Authentication & Session','routes':'Route Planning','booking-or-trips':'Dashboard & Collection Records','profile-or-settings':'Settings, Errors, Responsive'}[f.split('/')[-2]]
            rows.append((m[1],m[2],area,spec['tags'][0].lstrip('@').title(),'tests/'+f))
    for c in s.get('suites',[]): walk(c)
for s in json.loads(out)['suites']: walk(s)
rows.sort()
md='# Test Case Matrix\n\n| ID | Title | Module | Priority | Spec file |\n|---|---|---|---|---|\n'+''.join(f'| {a} | {b} | {c} | {d} | `{e}` |\n' for a,b,c,d,e in rows)
pathlib.Path('docs/test-case-matrix.md').write_text(md)
print(len(rows),'cases')
