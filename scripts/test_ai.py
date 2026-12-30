"""Offline checks for the exported kit. Run with python3 scripts/test_ai.py."""
from hashlib import sha256
import json
from pathlib import Path, PurePosixPath
import re
import subprocess
import sys
import unittest
from urllib.parse import urlsplit
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
AI = DOCS / "ai"


def luminance(color):
    channels = (int(color[i:i+2], 16) / 255 for i in (1, 3, 5))
    linear = (c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4 for c in channels)
    return sum(l * weight for l, weight in zip(linear, (.2126, .7152, .0722)))


class AgentResources(unittest.TestCase):
    def test_current(self):
        subprocess.run([sys.executable, str(ROOT / "scripts/build_ai.py"), "--check"], check=True)

    def test_recipe_references_and_readability(self):
        tokens = json.loads((AI / "tokens.json").read_text())

        def resolve(value):
            if not value.startswith("{"):
                return value
            data = tokens
            for key in value.strip("{}").split("."):
                data = data[key]
            return data

        for name, recipe in tokens["components"].items():
            fields = {key: resolve(value) for key, value in recipe.items()}
            if "textColor" in fields:
                paper = tokens["colors"]["dark" if name.endswith("-dark") else "light"]["paper"]
                lo, hi = sorted(map(luminance, (fields["textColor"], fields.get("backgroundColor", paper))))
                self.assertGreaterEqual((hi + .05) / (lo + .05), 4.5, name)

    def test_field_fills(self):
        tokens = json.loads((AI / "tokens.json").read_text())
        components = tokens["components"]
        for mode, suffix in (("light", ""), ("dark", "-dark")):
            for name, fill in (("field", "field"), ("field-focus", "info-surface"),
                               ("field-error", "error-surface")):
                self.assertEqual(components[name + suffix]["backgroundColor"],
                                 "{colors." + mode + "." + fill + "}")
                self.assertNotEqual(tokens["colors"][mode][fill], tokens["colors"][mode]["paper"])
            self.assertEqual(components["keyboard-focus" + suffix]["height"], "2px")
            for name in ("field-rule", "field-error-rule", "table-rule"):
                self.assertNotIn(name + suffix, components)

    def test_empty_choices_are_distinct(self):
        tokens = json.loads((AI / "tokens.json").read_text())
        styles = (DOCS / "assets/choices.css").read_text()
        for suffix in ("", "-dark"):
            for kind, radius in (("checkbox", "5px"), ("radio", "10px")):
                recipe = tokens["components"][kind + suffix]
                self.assertEqual(recipe["height"], "20px")
                self.assertEqual(recipe["rounded"], "{rounded." + kind + "}")
                self.assertEqual(tokens["rounded"][kind], radius)
                self.assertRegex(styles, rf'input\[type="{kind}"\](?::not\(\.ah-switch\))?\s*\{{\s*border-radius: var\(--radius-{kind}\)')
        demo = (DOCS / "guide.html").read_text().split('data-demo-stage="choices"', 1)[1].split("</div>", 1)[0]
        self.assertEqual(demo.count('type="checkbox"'), 2)
        self.assertEqual(demo.count('type="radio"'), 2)
        self.assertNotIn("checked", demo)

    def test_brand(self):
        index = json.loads((AI / "manifest.json").read_text())
        self.assertEqual(index["name"], "Artless System")
        self.assertEqual(json.loads((AI / "tokens.json").read_text())["name"], index["name"])
        self.assertEqual(index["logo"], index["signature"])
        self.assertTrue(index["signature"].endswith("/assets/farzan-balkani.svg"))
        signature = "assets/" + Path(index["signature"]).name
        for filename in ("index.html", "guide.html", "components.html", "library.html"):
            source = (DOCS / filename).read_text()
            self.assertIn("Artless System</title>", source)
            self.assertIn('rel="icon" type="image/svg+xml" href="' + signature + '"', source)
            self.assertNotRegex(source, r'hand-mark|assets/(?:hand\.svg|artlesshand\.png)')
            self.assertEqual(source.count('class="ah-identity"'), source.count('src="' + signature + '"'))
            self.assertIn('src="' + signature + '"', source)
        with ZipFile(AI / "artlesshand.zip") as bundle:
            self.assertFalse(any(Path(path).name in {"hand.svg", "artlesshand.png"} for path in bundle.namelist()))
            for path in (signature, "assets/identity.css"):
                self.assertEqual(bundle.read("artlesshand/" + path), (DOCS / path).read_bytes())

    def test_identity_motion_and_headings(self):
        manifest = json.loads((AI / "manifest.json").read_text())
        self.assertIn('data-paper="dark"] .signature', (DOCS / "assets/identity.css").read_text())
        self.assertTrue(manifest["motionJS"].endswith("/assets/motion.js"))
        for name in ("index", "guide", "components", "library"):
            html = (DOCS / (name + ".html")).read_text()
            self.assertIn('src="assets/motion.js?', html)
            self.assertIn('href="assets/motion.css?', html)
            if name in ("guide", "library"):
                self.assertIn('href="assets/choices.css?', html)
            self.assertNotRegex(html, r">\s*0[1-9]\s*/\s*[A-Za-z]")
        with ZipFile(AI / "artlesshand.zip") as bundle:
            for file in ("motion.js", "motion.css", "choices.css"):
                self.assertEqual(bundle.read("artlesshand/assets/" + file), (DOCS / "assets" / file).read_bytes())

    def test_landing_navigation(self):
        page = (DOCS / "index.html").read_text()
        catalogue = (DOCS / "components.html").read_text()
        self.assertIn('href="components.html"', page)
        self.assertIn('href="guide.html"', page)
        for selector in ('<iframe', 'id="catalogue"', 'id="search"', 'src="components.js'):
            self.assertNotIn(selector, page)
            self.assertIn(selector, catalogue)
        self.assertIn('id="library"', catalogue)
        for path in DOCS.glob("*.html"):
            html = path.read_text()
            ids = re.findall(r'\bid="([^"]+)"', html)
            self.assertEqual(len(ids), len(set(ids)), path)
            for href in re.findall(r'(?:href|src)="([^"]+)"', html):
                ref = urlsplit(href)
                if ref.scheme or ref.netloc:
                    continue
                target = DOCS / ref.path if ref.path else path
                if target.is_dir():
                    target = target / "index.html"
                self.assertTrue(target.is_file(), (path, href))
                if ref.fragment:
                    self.assertIn('id="' + ref.fragment + '"', target.read_text(), href)

    def test_guide_navigation(self):
        page = (DOCS / "guide.html").read_text()
        index = json.loads((AI / "manifest.json").read_text())
        ids = re.findall(r'\bid="([^"]+)"', page)
        nav = page.split('<nav id="nav"', 1)[1].split('</nav>', 1)[0]
        chapters = re.findall(r'href="#([^"]+)"', nav)
        self.assertTrue(chapters)
        self.assertEqual(chapters, [key for key in ids if key in chapters])
        redirects = (DOCS / "routes.js").read_text()
        self.assertTrue(index["sections"]["library"].endswith("/components.html"))
        for key, url in index["sections"].items():
            self.assertIn('"' + key + '"', redirects)
            if key != "library":
                self.assertIn(urlsplit(url).fragment, ids)
                self.assertTrue(urlsplit(url).path.endswith("/guide.html"))
        library = (DOCS / "library.html").read_text()
        catalogue = (DOCS / "catalogue.js").read_text().split('const entries =', 1)[1].split('];', 1)[0]
        labels = dict(re.findall(r'\[\s*"([a-z]+)",\s*"([^"]+)"', catalogue))
        self.assertEqual(labels, {key: info["title"] for key, info in index["views"].items()})
        picker = library.split('id="preview-select"', 1)[1].split('</select>', 1)[0]
        self.assertEqual(list(labels), re.findall(r'<option value="([a-z]+)"', picker))
        for key in labels:
            self.assertIn('id="ah-' + key + '"', library)
        for view in re.findall(r'(?:library|components).html\?view=([a-z]+)', page):
            self.assertIn(view, labels)

    def test_icon_controls(self):
        for path in DOCS.glob("*.html"):
            html = path.read_text()
            self.assertIn("assets/icons.js?", html)
            self.assertIn("assets/icons.css?", html)
            self.assertNotIn("Open preview", html)
            if path.stem in ("components", "guide"):
                self.assertIn("data-expand", html)
                self.assertIn('aria-label="Expand preview"', html)
        for path in DOCS.glob("*.css"):
            self.assertNotRegex(path.read_text(), r'\bcontent:\s*"[^"]+"')
        with ZipFile(AI / "artlesshand.zip") as bundle:
            for name in ("icons.js", "icons.css", "icons-LICENSE.txt"):
                self.assertEqual(bundle.read("artlesshand/assets/" + name), (DOCS / "assets" / name).read_bytes())

    def test_preview_behavior(self):
        # Selection changes must reuse the original document and preserve edits.
        catalogue = (DOCS / "components.js").read_text()
        library = (DOCS / "library.js").read_text()
        self.assertEqual(catalogue.count("frame.src ="), 1)
        self.assertIn('!frame.hasAttribute("src")', catalogue)
        self.assertIn('addEventListener("popstate"', catalogue)
        self.assertIn('get(".devices").hidden = compact', catalogue)
        self.assertNotIn("setInterval(", library)
        self.assertNotIn("location.search =", library)
        self.assertNotIn("scroll-note", (DOCS / "components.html").read_text())
        for image in re.findall(r'<img[^>]+class="work-art"[^>]*>', (DOCS / "library.html").read_text()):
            self.assertIn('loading="lazy"', image)

    def test_preview_destinations(self):
        library = (DOCS / "library.html").read_text()
        ids = re.findall(r'\bid="([^"]+)"', library)
        self.assertEqual(len(ids), len(set(ids)))
        views = set(json.loads((AI / "manifest.json").read_text())["views"])
        self.assertFalse(set(re.findall(r'data-go="([^"]+)"', library)) - views)
        index = (DOCS / "guide.html").read_text()
        illustration = index.split('id="illustrations"', 1)[1].split('</section>', 1)[0]
        self.assertIn('id="drawings"', illustration)
        self.assertIn('assets/illustrations/96-magical.webp', illustration)
        self.assertNotIn("download", illustration.lower())
        self.assertNotIn("All six drawings", index)
        self.assertNotIn("Example saved.", library)

    def test_discovery(self):
        index = json.loads((AI / "manifest.json").read_text())
        page = (DOCS / "guide.html").read_text()
        for section in ("motion", "illustrations", "fls", "ai"):
            self.assertIn('id="' + urlsplit(index["sections"][section]).fragment + '"', page)
        for href in re.findall(r'\]\((https://artlesshand.github.io/design-system/[^)]+)\)', (DOCS / "llms.txt").read_text()):
            path = DOCS / urlsplit(href).path.removeprefix("/design-system/")
            self.assertTrue(path.is_file(), path)
        choices = re.findall(r'<option value="([a-z-]+)"', page.split('id="task"', 1)[1].split("</select>")[0])
        self.assertEqual({"artlesshand-" + key for key in choices}, set(index["skills"]))

    def test_studio_and_illustrations(self):
        index = json.loads((AI / "manifest.json").read_text())
        self.assertIn("fls", index["views"])
        catalogue = json.loads((ROOT / "illustrations.json").read_text())
        ids = [f"{i:02}" for i in range(1, 178) if i != 77]
        ids.insert(ids.index("86") + 1, "86B")
        at = ids.index("121")
        ids[at:at + 1] = ["121A", "121B"]
        ids.extend(["F1", "F2", "F3"])
        self.assertEqual(len(ids), 181)
        self.assertEqual([item["id"] for item in catalogue], ids)
        self.assertEqual(index["illustrationCatalogue"], catalogue)
        self.assertEqual(list(index["illustrations"]), ids)
        self.assertEqual(len(set(row["sha256"] for row in catalogue)), len(ids))
        self.assertEqual(index["studioClosing"]["artwork"], index["illustrations"]["F2"]["light"])
        assets = DOCS / "assets/illustrations"
        expected = {row["file"] for row in catalogue}
        self.assertEqual(len(expected), len(ids))
        for row in catalogue:
            x, y, w, h = row["bounds"]
            self.assertTrue(0 <= x < x + w <= 1536 and 0 <= y < y + h <= 1024, row["id"])
            self.assertTrue(row["alt"].strip(), row["id"])
        self.assertEqual({p for p in DOCS.rglob("*.webp")}, {assets / name for name in expected})
        source = ROOT / ".agents/skills/artlesshand-illustration/references"
        self.assertEqual(set(source.rglob("*.webp")), {source / "illustrations" / name for name in expected})
        for refs, prefix in [(source, "illustrations"), (AI / "artlesshand-illustration/references", "../../../assets/illustrations")]:
            links = re.findall(r"\]\(([^)]+\.webp)\)", (refs / "illustrations.md").read_text())
            self.assertEqual(links, [prefix + "/" + row["file"] for row in catalogue])
            self.assertTrue(all((refs / file).is_file() for file in links))
        for zip_name, prefix in (("artlesshand", "artlesshand/skills/"), ("artlesshand-illustration", "")):
            with ZipFile(AI / (zip_name + ".zip")) as bundle:
                folder = prefix + "artlesshand-illustration/references/illustrations/"
                self.assertCountEqual([f for f in bundle.namelist() if f.endswith(".webp")],
                                      [folder + file for file in expected])
                for row in catalogue:
                    file = row["file"]
                    data = bundle.read(folder + file)
                    self.assertEqual(data[8:12], b"WEBP")
                    self.assertEqual(data, (assets / file).read_bytes())
                    self.assertEqual(sha256(data).hexdigest(), row["sha256"])
                    self.assertEqual(index["illustrations"][row["id"]],
                                     {"light": "https://artlesshand.github.io/design-system/assets/illustrations/" + file})
        with ZipFile(AI / "artlesshand.zip") as bundle:
            for resource in ("artDirection", "studioButtons"):
                path = "assets/" + Path(index[resource]).name
                self.assertEqual(bundle.read("artlesshand/" + path), (DOCS / path).read_bytes())

    def test_editable_documents(self):
        index = json.loads((AI / "manifest.json").read_text())
        with ZipFile(AI / "artlesshand.zip") as bundle:
            for view in ("document", "proposal"):
                self.assertIn(view, index["views"])
                file = DOCS / "assets" / Path(index["documents"][view]).name
                self.assertEqual(bundle.read("artlesshand/assets/" + file.name), file.read_bytes())
                with ZipFile(file) as word:
                    self.assertIsNone(word.testzip())
                    self.assertIn(b"Roboto Serif", word.read("word/styles.xml"))
                    self.assertIn(b"0000FF", word.read("word/styles.xml"))
                    self.assertIn(b"<w:tbl>" if view == "proposal" else b"ListBullet", word.read("word/document.xml"))
                    self.assertNotIn(b'TargetMode="External"', word.read("word/_rels/document.xml.rels"))

    def test_downloads(self):
        index = json.loads((AI / "manifest.json").read_text())
        with ZipFile(AI / "artlesshand.zip") as bundle:
            self.assertIsNone(bundle.testzip())
            self.assertEqual(bundle.read("artlesshand/DESIGN.md"), (ROOT / "DESIGN.md").read_bytes())
            fonts = bundle.read("artlesshand/assets/fonts.css").decode()
            for path in re.findall(r'url\(["\x27]?([^)"\x27]+)', fonts):
                self.assertTrue(bundle.read("artlesshand/assets/" + path).startswith(b"wOF2"))
            for name, skill in index["skills"].items():
                with ZipFile(AI / Path(skill["download"]).name) as archive:
                    self.assertIsNone(archive.testzip())
                    spec = archive.read(name + "/SKILL.md").decode()
                    self.assertIn(name + "/agents/openai.yaml", archive.namelist())
                    for target in re.findall(r'\]\(([^)#]+)', spec):
                        if not target.startswith("https://"):
                            self.assertIn(name + "/" + target, archive.namelist())
                    for path in archive.namelist():
                        self.assertFalse(PurePosixPath(path).is_absolute())
                        self.assertNotIn("..", PurePosixPath(path).parts)
                        self.assertEqual(bundle.read("artlesshand/skills/" + path), archive.read(path))


if __name__ == "__main__":
    unittest.main()
