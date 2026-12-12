#!/usr/bin/env python3
"""Prepare a small GitHub Pages payload; never execute or edit research notebooks."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import unquote, urlsplit
import argparse
import re
import shutil
import zipfile

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / '_site'
PAGES = ('index.html', 'physics.html', 'art.html', 'geek.html', '404.html')


class PageLinks(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.ids = set()

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if 'id' in attrs:
            if attrs['id'] in self.ids:
                raise ValueError(f'Duplicate HTML ID: {attrs["id"]}')
            self.ids.add(attrs['id'])
        for key in ('src', 'href'):
            if attrs.get(key):
                self.links.append(attrs[key])


def validate(directory):
    """Check static local references and IDs in all packaged HTML files."""
    parsed = {}
    for page in directory.rglob('*.html'):
        parser = PageLinks()
        parser.feed(page.read_text(encoding='utf-8'))
        parsed[page.resolve()] = parser
    for page, parser in parsed.items():
        for ref in parser.links:
            url = urlsplit(ref)
            if url.scheme or url.netloc:
                continue
            target = (page.parent / unquote(url.path)).resolve() if url.path else page
            if not target.is_relative_to(directory.resolve()):
                raise ValueError(f'Link escapes the deploy folder: {page.name}: {ref}')
            if not target.is_file():
                raise ValueError(f'Missing local target: {page.name}: {ref}')
            if url.fragment and target in parsed and unquote(url.fragment) not in parsed[target].ids:
                raise ValueError(f'Missing section: {page.name}: {ref}')
    # Experiment URLs are created dynamically from the catalogue.
    paths = re.findall(r"path:'([^']+)'", (directory / 'assets/site.js').read_text())
    if not paths:
        raise ValueError('No interactive experiments found in the catalogue')
    for path in paths:
        if not (directory / 'Physics I can see' / path).is_file():
            raise ValueError(f'Missing interactive player: {path}')
    return len(paths)


def build():
    # _site is disposable generated output, never the source or research folder.
    if OUTPUT.is_symlink():
        raise ValueError('Refusing to replace a symlink at _site')
    if OUTPUT.exists():
        shutil.rmtree(OUTPUT)
    OUTPUT.mkdir()
    for filename in (*PAGES, '.nojekyll'):
        shutil.copy2(ROOT / filename, OUTPUT / filename)
    for folder in ('assets', 'content'):
        shutil.copytree(ROOT / folder, OUTPUT / folder)
    paths = re.findall(r"path:'([^']+)'", (ROOT / 'assets/site.js').read_text())
    for path in paths:
        source = ROOT / 'Physics I can see' / path
        target = OUTPUT / 'Physics I can see' / path
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(source, target)
    count = validate(OUTPUT)
    total = sum(p.stat().st_size for p in OUTPUT.rglob('*') if p.is_file())
    print(f'Ready: {OUTPUT}\n{len(PAGES)} site pages, {count} interactive players, {total / 1024:.0f} KiB. Local links verified.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--zip', action='store_true', help='also create _site.zip for manual upload')
    options = parser.parse_args()
    build()
    if options.zip:
        archive = ROOT / '_site.zip'
        with zipfile.ZipFile(archive, 'w', zipfile.ZIP_DEFLATED) as bundle:
            for file in sorted(OUTPUT.rglob('*')):
                if file.is_file():
                    bundle.write(file, file.relative_to(OUTPUT))
        print(f'Archive: {archive} (extract contents into the repository root)')
