"""Development-only palette and HTML source checks; no third-party packages."""
import json
import re
from html.parser import HTMLParser
from pathlib import Path


def luminance(color):
    values = [int(color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    linear = [v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4 for v in values]
    return sum(v * weight for v, weight in zip(linear, [.2126, .7152, .0722]))


class SourceCheck(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.images, self.headings, self.references = [], [], [], []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            self.ids.append(attrs['id'])
        if re.fullmatch('h[1-6]', tag):
            self.headings.append(int(tag[1]))
        if tag == 'img':
            self.images.append(attrs)
        if tag in ['link', 'script', 'img']:
            self.references.append(attrs.get('href', attrs.get('src', '')))


colors = dict(re.findall(r'--([\w-]+):\s*(#[0-9a-fA-F]{6})', Path('styles.css').read_text()))
pairs = [('ink', 'paper', 4.5), ('muted', 'paper', 4.5), ('accent', 'paper', 4.5),
         ('muted', 'surface', 4.5), ('accent', 'surface', 4.5), ('white', 'accent', 4.5),
         ('paper', 'accent', 4.5), ('line', 'paper', 3), ('line', 'surface', 3)]
contrast = []
for foreground, background, threshold in pairs:
    low, high = sorted([luminance(colors[foreground]), luminance(colors[background])])
    ratio = (high + .05) / (low + .05)
    contrast.append(dict(foreground=foreground, background=background, ratio=round(ratio, 2),
                         minimum=threshold, passed=ratio >= threshold))
pages = []
for filename in ['index.html', 'accessibility.html', 'resume.html']:
    parser = SourceCheck()
    parser.feed(Path(filename).read_text())
    pages.append(dict(file=filename, uniqueIds=len(parser.ids) == len(set(parser.ids)),
                      headingLevels=parser.headings, oneH1=parser.headings.count(1) == 1,
                      allImagesNamed=all(i.get('alt', '').strip() for i in parser.images),
                      missingReferencedAssets=[p for p in parser.references if p and not p.startswith('http') and not Path(p).exists()]))
report = dict(evaluationDate='2026-12-09',
              method='Python sRGB token contrast calculation and HTMLParser source checks; not browser or manual testing',
              contrast=contrast, source=pages)
Path('qa/source-checks.json').write_text(json.dumps(report, indent=2) + '\n')
assert all(r['passed'] for r in contrast), 'Palette contrast failure'
assert all(r['uniqueIds'] and r['oneH1'] and r['allImagesNamed'] and not r['missingReferencedAssets'] for r in pages), 'HTML source check failure'
print('Palette contrast and HTML source checks passed for all three HTML pages.')
