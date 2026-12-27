"""Offline integrity checks for the public pages and editable documents."""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import parse_qs, urlsplit
from xml.etree import ElementTree
from zipfile import ZipFile
import json
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "docs"
VIEWS = json.loads((SITE / "ai/manifest.json").read_text())["views"]


class Page(HTMLParser):
    """Index IDs, attributes and visible manuscript text without a browser."""

    def __init__(self, path):
        super().__init__()
        self.tags = []
        self.manuscripts = []
        self.in_manuscript = False
        self.feed(path.read_text())
        self.ids = Counter(attrs["id"] for _, attrs in self.tags if "id" in attrs)

    def handle_starttag(self, tag, pairs):
        attrs = dict(pairs)
        self.tags.append((tag, attrs))
        if tag == "article" and "manuscript" in attrs.get("class", "").split():
            self.in_manuscript = True
            self.manuscripts.append([])

    def handle_endtag(self, tag):
        if tag == "article":
            self.in_manuscript = False

    def handle_data(self, data):
        if self.in_manuscript:
            self.manuscripts[-1].append(data)


PAGES = {path.name: Page(path) for path in SITE.glob("*.html")}


class Showcase(unittest.TestCase):
    def test_identifiers_and_labels(self):
        for name, page in PAGES.items():
            with self.subTest(page=name):
                self.assertEqual([key for key, n in page.ids.items() if n > 1], [])
                for tag, attrs in page.tags:
                    for key in ("for", "list", "aria-controls", "aria-describedby", "aria-labelledby"):
                        for target in attrs.get(key, "").split():
                            self.assertIn(target, page.ids, (tag, key, target))
                    if tag == "img":
                        self.assertIn("alt", attrs)
                    self.assertNotIn("style", attrs, "Keep layout in shared stylesheets")
                    self.assertFalse(any(k.startswith("on") for k in attrs), attrs)

    def test_local_references(self):
        for name, page in PAGES.items():
            for tag, attrs in page.tags:
                raw = attrs.get("href", attrs.get("src", ""))
                url = urlsplit(raw)
                if not raw or url.scheme or url.netloc:
                    continue
                with self.subTest(page=name, link=raw):
                    target = url.path or name
                    if target.endswith("/"):
                        target = target.removeprefix("./") + "index.html"
                    self.assertTrue((SITE / target).is_file(), target)
                    if url.fragment and target in PAGES:
                        self.assertIn(url.fragment, PAGES[target].ids)
                    view = parse_qs(url.query).get("view", [None])[0]
                    if view:
                        self.assertIn(view, VIEWS)
                    if "data-go" in attrs:
                        self.assertEqual(tag, "a")
                        self.assertEqual(attrs["data-go"], view)

    def test_manuscripts(self):
        papers = PAGES["library.html"].manuscripts
        self.assertEqual(len(papers), 2)
        for title, paper in zip(("working-paper", "proposal"), papers):
            with self.subTest(document=title), ZipFile(SITE / "assets" / (title + ".docx")) as doc:
                contents = ElementTree.fromstring(doc.read("word/document.xml"))
                words = "".join(node.text or "" for node in contents.findall(".//{*}t"))
                self.assertEqual("".join(words.split()), "".join("".join(paper).split()))
                styles = [next(iter(el.attrib.values())) for el in contents.findall(".//{*}pStyle")]
                for level in ("Heading1", "Heading2"):
                    self.assertIn(level, styles)

    def test_design_tokens(self):
        css = "\n".join(p.read_text() for p in [*SITE.glob("*.css"), *SITE.glob("assets/*.css")])
        definitions = set(re.findall(r"(--[a-z0-9-]+)\s*:", css))
        references = set(re.findall(r"var\((--[a-z0-9-]+)\)", css))
        self.assertEqual(references - definitions, set())


if __name__ == "__main__":
    unittest.main()
