"""Build and check the portable Artless System kit. Python 3.9+, standard library."""
import argparse
from base64 import b64encode
from hashlib import sha256
import io
import json
from pathlib import Path
import re
from zipfile import ZipFile, ZipInfo, ZIP_STORED

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://artlesshand.github.io/design-system/"
SITE = ROOT / "docs"
ASSETS = SITE / "assets"
SKILLS = ROOT / ".agents/skills"
AI = SITE / "ai"
outputs = {}


def emit(path, data):
    outputs[path] = data.encode() if isinstance(data, str) else data


def as_yaml(data, depth=0):
    # The front matter uses mappings and scalar values only.
    for key, value in data.items():
        name = "  " * depth + key + ":"
        if isinstance(value, dict):
            yield name
            yield from as_yaml(value, depth + 1)
        else:
            yield name + " " + json.dumps(value, ensure_ascii=False)


def archive(files):
    # Stable paths and timestamps. Stored entries keep the output deterministic.
    data = io.BytesIO()
    with ZipFile(data, "w", ZIP_STORED) as z:
        for name, content in sorted(files.items()):
            info = ZipInfo(name)
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            z.writestr(info, content)
    return data.getvalue()


def read_css():
    css = (ASSETS / "tokens.css").read_text()
    normal, reduce = css.split("@media (prefers-reduced-motion: reduce)")
    light, overrides = {}, {}
    for selector, body in re.findall(r"(:root[^{]*)\{([^{}]+)\}", normal):
        dest = overrides if "dark" in selector else light
        dest.update(re.findall(r"--([\w-]+):\s*([^;]+);", body))
    reduced = dict(re.findall(r"--([\w-]+):\s*([^;]+);", reduce))
    for name in ("fast", "change", "enter", "comic", "reveal"):
        if reduced["motion-" + name] != "0ms":
            raise ValueError("Missing reduced motion for " + name)

    def resolve(values):
        def value(key, trail=()):
            if key in trail:
                raise ValueError("CSS alias cycle at " + key)
            return re.sub(r"var\(--([\w-]+)\)", lambda m: value(m[1], trail + (key,)), values[key])
        return {key: value(key) for key in values}

    return resolve(light), resolve({**light, **overrides})


def design():
    css, dark = read_css()

    def colors(theme):
        return {k[6:]: v.upper() for k, v in theme.items() if k.startswith("color-")}

    def font(role, size, weight, line):
        family = css["font-" + role].split(",")[0].strip('"') if role != "fls" else "Raleway"
        return dict(fontFamily=family, fontSize=size, fontWeight=weight, lineHeight=line)

    def motion(name, ease="motion-ease"):
        return dict(duration=css["motion-" + name], timingFunction=css[ease])

    def part(mode, bg, fg, role, height):
        return dict(backgroundColor="{colors." + mode + "." + bg + "}",
                    textColor="{colors." + mode + "." + fg + "}",
                    typography="{typography." + role + "}", rounded="{rounded.control}",
                    height=css["height-" + height])

    parts = {}
    for mode in ("light", "dark"):
        for name, bg, fg, role, height in [
            ("button-primary", "ink", "paper", "label", "button"),
            ("button-secondary", "paper", "ink", "label", "button"),
            ("button-disabled", "soft", "muted", "label", "button"),
            ("field", "paper", "ink", "body", "field"),
            ("field-focus", "paper", "ink", "body", "field"),
            ("field-error", "paper", "ink", "body", "field"),
        ]:
            parts[name + ("-dark" if mode == "dark" else "")] = part(mode, bg, fg, role, height)
        suffix = "-dark" if mode == "dark" else ""
        color = "{colors." + mode + "."
        hover = part(mode, "signature", "paper", "label", "button")
        hover["textColor"] = "{colors.light.paper}"
        parts["button-primary-hover" + suffix] = hover
        parts["inline-link" + suffix] = dict(textColor=color+"link}", typography="{typography.body}")
        parts["field-rule" + suffix] = dict(backgroundColor=color+"control}", height="1px")
        parts["field-focus-rule" + suffix] = dict(backgroundColor=color+"link}", height="2px")
        parts["field-error-rule" + suffix] = dict(backgroundColor=color+"error}", height="1px")
        parts["table-rule" + suffix] = dict(backgroundColor=color+"border}", height="1px")
        parts["accent-mark" + suffix] = dict(backgroundColor=color+"accent}")
        parts["message-review" + suffix] = dict(
            backgroundColor=color+"surface}", textColor=color+"ink}", typography="{typography.body}",
            padding="{spacing.space-6}")
        for kind, ink in (("success","success"),("warm","ink"),("info","ink"),("error","error")):
            parts["feedback-" + kind + suffix] = dict(
                backgroundColor=color+kind+"-surface}", textColor=color+ink+"}",
                typography="{typography.body}", padding="{spacing.space-4}")
    parts["studio-emphasis"] = dict(textColor="{colors.fls.primary}", backgroundColor="{colors.light.paper}",
                                    typography="{typography.studio-heading}")
    parts["studio-accent-mark"] = dict(backgroundColor="{colors.fls.accent}")
    for variant in ("primary", "outline", "white", "closing", "nav", "submit"):
        white = variant in ("white", "closing", "outline")
        parts["fls-button-" + variant] = dict(
            backgroundColor="{colors.light.paper}" if white else "{colors.light.ink}",
            textColor="{colors.light.ink}" if white else "{colors.light.paper}",
            typography="{typography.studio-nav}" if variant == "nav" else "{typography.studio-action}")
    parts["fls-button-hover"] = dict(backgroundColor="{colors.fls.primary}", textColor="{colors.light.paper}")
    parts["fls-button-closing-hover"] = dict(backgroundColor="{colors.light.ink}", textColor="{colors.light.paper}")
    return {
        "version": "alpha",
        "name": "Artless System",
        "description": "Editorial design for print and screen with a Fractured Light Studios variation.",
        "colors": {"primary": colors(css)["signature"], "light": colors(css), "dark": colors(dark),
                   "fls": {"primary": css["fls-blue"].upper(), "accent": css["fls-orange"].upper()}},
        "typography": {
            "display": font("display", "96px", 500, 0.98),
            "heading": font("display", "32px", 500, 1.3),
            "body": font("body", "16px", 400, 1.6),
            "field-label": font("display", "17px", 550, 1.4),
            "label": font("body", "14px", 600, 1.4),
            "document-title": font("display", "35px", 500, 1.3),
            "document-heading": font("display", "23px", 500, 1.3),
            "studio-heading": font("fls", "48px", 600, 1.06),
            "studio-action": font("fls", "20px", 700, 1.3),
            "studio-nav": font("fls", "15px", 700, 1.3),
        },
        "rounded": {"control": "0px" if css["radius-control"] == "0" else css["radius-control"]},
        "spacing": {k: v for k, v in css.items() if k.startswith("space-")} | {"target-min": css["target-min"]},
        "motion": {"press": motion("fast"), "change": motion("change"), "enter": motion("enter"),
                   "fls-face": motion("face", "ease-studio"), "fls-edge": motion("edge", "ease-studio"),
                   "fls-entrance": motion("reveal", "ease-reveal"), "fls-panel": motion("comic", "ease-comic")},
        "components": parts,
    }


def write_kit():
    # Existing visitors may have scripts and styles from a previous Pages release.
    def version(match):
        attr, file = match.groups()
        key = sha256((SITE / file).read_bytes()).hexdigest()[:12]
        return f'{attr}="{file}?v={key}"'

    for path in (SITE / "index.html", SITE / "components.html", SITE / "guide.html", SITE / "library.html"):
        html = re.sub(r'(href|src)="((?:assets/)?[\w-]+\.(?:js|css))(?:\?v=[\da-f]+)?"',
                      version, path.read_text())
        emit(path, html)
    tokens = design()
    prose = (ROOT / "DESIGN.md").read_text().split("\n---\n", 1)[-1].lstrip()
    guide = "---\n" + "\n".join(as_yaml(tokens)) + "\n---\n\n" + prose
    emit(ROOT / "DESIGN.md", guide)
    emit(SITE / "DESIGN.md", guide)
    emit(AI / "tokens.json", json.dumps(tokens, indent=2) + "\n")
    pages = (SITE / "library.html").read_text()
    options = re.findall(r'<option value="([\w-]+)">([^<]+)</option>', pages.split("</select>", 1)[0])
    views = {key: {"title": title.replace("&amp;", "&"), "url": BASE + "library.html?view=" + key}
             for key, title in options}
    if set(views) != set(re.findall('data-preview="([^"]+)"', pages)) or not views:
        raise ValueError("Library selector and rendered examples differ")
    links = dict(guide=BASE + "DESIGN.md", tokens=BASE + "ai/tokens.json", css=BASE + "assets/tokens.css",
                 kit=BASE + "ai/artlesshand.zip", source="https://github.com/artlesshand/design-system")
    sections = {"library": BASE + "components.html", "drawings": BASE + "guide.html#drawings"}
    for section in re.findall(r'<section [^>]*id="([\w-]+)"', (SITE / "guide.html").read_text()):
        sections[section] = BASE + "guide.html#" + section
    index = {"name": tokens["name"], **links, "sections": sections, "views": views, "skills": {}}
    kit = {"DESIGN.md": guide.encode(), "tokens.json": outputs[AI / "tokens.json"],
           "assets/tokens.css": (ASSETS / "tokens.css").read_bytes()}
    for name in ("fonts.css", "fonts/roboto-serif-LICENSE.txt", "fonts/open-sans-LICENSE.txt", "fonts/raleway-LICENSE.txt"):
        kit["assets/" + name] = (ASSETS / name).read_bytes()
    for family in ("roboto-serif", "open-sans", "raleway"):
        for style in ("normal", "italic"):
            name = "fonts/" + family + "-latin-wght-" + style + ".woff2"
            kit["assets/" + name] = (ASSETS / name).read_bytes()
    kit["assets/fls-buttons.css"] = (ASSETS / "fls-buttons.css").read_bytes()
    kit["assets/art-direction.md"] = (ASSETS / "art-direction.md").read_bytes()
    index["artDirection"] = BASE + "assets/art-direction.md"
    kit["assets/artlesshand.png"] = (ASSETS / "artlesshand.png").read_bytes()
    # Render only the original ink. Embed the source unchanged so downloads
    # also work offline, without a second request or a white disc on dark paper.
    source = b64encode(kit["assets/artlesshand.png"]).decode("ascii")
    hand = f"""<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 300 300">
  <filter id="ink" color-interpolation-filters="sRGB">
    <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 1  -1 0 0 0 1"/>
    <feComposite in2="SourceAlpha" operator="in"/>
    <feComponentTransfer><feFuncA type="linear" slope="1.55"/></feComponentTransfer>
  </filter>
  <image width="300" height="300" filter="url(#ink)" xlink:href="data:image/png;base64,{source}"/>
</svg>
"""
    emit(ASSETS / "hand.svg", hand)
    kit["assets/hand.svg"] = hand.encode()
    index["logo"] = BASE + "assets/hand.svg"
    for key, name in (("signature", "farzan-balkani.svg"), ("identityCSS", "identity.css"), ("motionJS", "motion.js")):
        kit["assets/" + name] = (ASSETS / name).read_bytes()
        index[key] = BASE + "assets/" + name
    index["studioButtons"] = BASE + "assets/fls-buttons.css"
    index["documents"] = {}
    for key, name in (("guide", "documents.md"), ("document", "working-paper.docx"), ("proposal", "proposal.docx")):
        kit["assets/" + name] = (ASSETS / name).read_bytes()
        index["documents"][key] = BASE + "assets/" + name
    index["illustrations"] = {}
    for scene in ("letterform", "proofs", "critique", "shoot", "frames", "camera"):
        index["illustrations"][scene] = {}
        for variant in ("", "-dark"):
            name = scene + variant + ".webp"
            kit["assets/" + name] = (ASSETS / name).read_bytes()
            index["illustrations"][scene]["dark" if variant else "light"] = BASE + "assets/" + name
    for path in sorted(SKILLS.glob("artlesshand-*/SKILL.md")):
        name = path.parent.name
        spec = path.read_text()
        if not spec.startswith("---\nname: " + name + "\ndescription: "):
            raise ValueError("Invalid skill metadata in " + name)
        files = {"SKILL.md": path.read_bytes(), "agents/openai.yaml": (path.parent / "agents/openai.yaml").read_bytes()}
        for ref in re.findall(r'\]\(((?:references|assets)/[^)#]+)', spec):
            src = ref.replace("references/", "assets/")
            content = guide.encode() if ref == "references/DESIGN.md" else kit[src]
            files[ref] = content
            emit(path.parent / ref, content)
        archive_name = name + ".zip"
        emit(AI / archive_name, archive({name + "/" + k: v for k, v in files.items()}))
        kit.update({"skills/" + name + "/" + k: v for k, v in files.items()})
        emit(AI / name / "SKILL.md", spec)
        for key, value in files.items():
            if key.startswith(("assets/", "references/")):
                emit(AI / name / key, value)
        index["skills"][name] = dict(description=spec.splitlines()[2][13:], instructions=BASE+"ai/"+name+"/SKILL.md",
                                    download=BASE+"ai/"+archive_name)
    if len(index["skills"]) != 5:
        raise ValueError("Check expected skill set")
    lines = ["# Artless System", "", "> Farzan Balkani’s design system for documents, websites and illustrations. FLS is the studio variation.", "",
             "## Start here", "", "- [DESIGN.md]("+links["guide"]+"): Design decisions, component recipes and tokens.",
             "- [Design guide]("+BASE+"guide.html): Foundations, motion, templates, illustrations and FLS.",
             "- [Component library]("+sections["library"]+"): Search examples and compare screen sizes.",
             "- [Artlesshand logo]("+index["logo"]+"): Original hand mark for Artless System.",
             "- [Handwritten name]("+index["signature"]+"): Farzan Balkani’s lettering, paired with the hand.",
             "- [Machine-readable index]("+BASE+"ai/manifest.json): Sections, previews, skills and downloads.",
             "- [Tokens]("+links["tokens"]+"): JSON equivalent of the design front matter.",
             "- [CSS]("+links["css"]+"): Runtime variables including both themes and reduced motion.",
             "- [Typesetting]("+index["documents"]["guide"]+"): Print hierarchy, page sizes and proposal tables.",
             "- [Working paper]("+index["documents"]["document"]+"): Editable DOCX.",
             "- [Proposal]("+index["documents"]["proposal"]+"): Editable DOCX.",
             "- [Illustration notes]("+index["artDirection"]+"): Gesture, colour, framing and the two background editions.",
             "- [FLS buttons]("+index["studioButtons"]+"): Studio action styles and interaction states.", "", "## Skills", ""]
    for name, item in index["skills"].items():
        lines.append("- [" + name + "](" + item["instructions"] + "): " + item["description"])
    lines.extend(["", "## Examples", ""])
    lines.extend("- [" + v["title"] + "](" + v["url"] + ")" for v in views.values())
    emit(SITE / "llms.txt", "\n".join(lines) + "\n")
    emit(AI / "manifest.json", json.dumps(index, ensure_ascii=False, indent=2) + "\n")
    kit["manifest.json"] = outputs[AI / "manifest.json"]
    kit["START.md"] = (ROOT / "scripts/kit-start.md").read_bytes()
    emit(AI / "artlesshand.zip", archive({"artlesshand/" + k: v for k,v in kit.items()}))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Report stale exports without writing")
    args = parser.parse_args()
    write_kit()
    stale = []
    for path, content in outputs.items():
        if path.is_file() and path.read_bytes() == content:
            continue
        if args.check:
            stale.append(str(path.relative_to(ROOT)))
        else:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(content)
    if stale:
        raise SystemExit("Run python3 scripts/build_ai.py to refresh " + ", ".join(stale))
    print("Checked" if args.check else "Built", len(outputs), "files for Artless System.")
