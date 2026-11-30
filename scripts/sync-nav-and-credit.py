import re, sys

GH = '/tmp/g1189364d.ts'
DRAFT = 'src/content/dra-pages.ts'
gh = open(GH, encoding='utf8').read()
draft = open(DRAFT, encoding='utf8').read()

# ---- Task 1: replace credit-resources entry with the fixed GitHub version ----
gi = gh.find('"credit-resources"')
gj = gh.find('"tax-mentorship"', gi)
gh_entry = gh[gi:gj].rstrip()
assert gh_entry.endswith('},')
di = draft.find('"credit-resources"')
dj = draft.find('"tax-mentorship"', di)
assert di > 0 and dj > di
draft2 = draft[:di] + gh_entry + '\n  ' + draft[dj:]

# ---- Task 2: copy Home page nav to every other page ----
hi = draft2.find('index:')
hj = draft2.find('contact:', hi)
home_chunk = draft2[hi:hj]
m = re.search(r'<header class="dra-header"><div class="dra-header-inner">.*?</header>', home_chunk)
assert m, 'home header not found'
HOME_HEADER = m.group(0)

def ts_escape(new):
    # escape for embedding in a TS string (single or backtick quoted):
    return new.replace('\\', '\\\\').replace("'", "\\'").replace('\n', '\\n')

entries = []
for mm in re.finditer(r'\n  "?([a-z-]+)"?:\s*\{', draft2):
    entries.append((mm.start(), mm.group(1)))
entries.append((len(draft2), 'END'))

changed = []
chunks = []
for k in range(len(entries) - 1):
    start, name = entries[k]
    end = entries[k + 1][0]
    chunk = draft2[start:end]
    if name == 'index':
        chunks.append(chunk)
        continue
    m3 = re.search(r'<header class="dra-header(?: dra-unified-nav)?"><div class="dra-header-inner">.*?</header>', chunk)
    if not m3:
        chunks.append(chunk)
        continue
    old = m3.group(0)
    new = HOME_HEADER
    if name == 'tax-services':
        new = new.replace('<a href="/tax-services.html">', '<a href="/tax-services.html" aria-current="page">')
    elif name == 'credit-resources':
        new = new.replace('<a href="/credit-resources.html">', '<a href="/credit-resources.html" aria-current="page">')
    elif name == 'tax-mentorship':
        new = new.replace('<a href="/tax-mentorship.html">', '<a href="/tax-mentorship.html" aria-current="page">')
    elif name == 'about':
        new = new.replace('<a href="/about.html">', '<a href="/about.html" aria-current="page">')
    newc = chunk.replace(old, ts_escape(new), 1)
    chunks.append(newc)
    changed.append((name, len(old), len(newc) - len(chunk)))

result = ''.join(chunks)
open(DRAFT, 'w', encoding='utf8').write(result)
print('nav replaced on:', [c[0] for c in changed])
print('total len:', len(result))
