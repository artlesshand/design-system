"""Generate editable examples from the web specimens. Requires python-docx and lxml."""
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
from lxml import html
from docx import Document
from docx.shared import Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

SITE = Path(__file__).resolve().parents[1] / "docs"


def prop(parent, name, **attributes):
    node = OxmlElement("w:" + name)
    for key, value in attributes.items():
        node.set(qn("w:" + key), str(value))
    parent.append(node)


def build(article, proposal):
    doc = Document()
    slug = "proposal" if proposal else "working-paper"
    meta = doc.core_properties
    meta.title = "Artless System " + slug.replace("-", " ")
    meta.author = "Artlesshand"
    meta.comments = ""
    section = doc.sections[0]
    section.page_width, section.page_height = Pt(612), Pt(792)
    section.left_margin = section.right_margin = Pt(59 if proposal else 72)
    section.top_margin = section.bottom_margin = Pt(50 if proposal else 72)
    ink = "242221" if proposal else "000000"

    def style(key, size, bold, color, above, below, line, italic=False):
        st = doc.styles[key]
        for node in st.element.xpath("./w:rPr|./w:pPr/w:pBdr"):
            node.getparent().remove(node)
        st.font.name, st.font.size = "Roboto Serif", Pt(size)
        st.font.bold, st.font.italic = bold, italic
        st.font.color.rgb = RGBColor.from_string(color)
        fmt = st.paragraph_format
        fmt.space_before, fmt.space_after = Pt(above), Pt(below)
        fmt.line_spacing = line
        fmt.keep_with_next = key not in ("Normal", "List Bullet")
        fmt.widow_control = True

    for key in ("Normal", "List Bullet"):
        style(key, 11, False, ink, 0 if proposal else 12, 6 if proposal else 12, 1.5 if proposal else 1.15)
    if proposal:
        style("Title", 28, True, "0000FF", 10, 0, 1.0)
        style("Subtitle", 18, False, "000000", 10, 26, 1.0, True)
        style("Heading 1", 15, True, "1F1C1A", 16, 7, 1.5)
        style("Heading 2", 12, True, "32302D", 10, 2, 1.5)
    else:
        style("Heading 1", 23, True, "000000", 24, 6, 1.15)
        style("Heading 2", 17, True, "0000FF", 18, 4, 1.15)
        style("Heading 3", 13, True, "000000", 14, 4, 1.15)

    def clean(el):
        return " ".join(el.text_content().split())

    for el in article:
        if el.tag == "h1" and not proposal:
            p = doc.add_paragraph(el.text.strip(), "Heading 1")
            p.add_run().add_break()
            run = p.add_run(clean(el.find("em")))
            run.italic, run.bold = True, False
        elif el.tag.startswith("h"):
            level = int(el.tag[1]) - int(proposal)
            doc.add_paragraph(clean(el), "Heading " + str(level) if level else "Title")
        elif el.tag == "p":
            paragraph = doc.add_paragraph(clean(el), "Subtitle" if el.get("class") == "subtitle" else "Normal")
            if el.getprevious().tag == "table":
                paragraph.paragraph_format.space_before = Pt(12)
        elif el.tag == "ul":
            for item in el:
                doc.add_paragraph(clean(item), "List Bullet")
        elif el.tag == "table":
            rows = el.xpath(".//tr")
            table = doc.add_table(rows=len(rows), cols=3)
            table.autofit = False
            widths = [209, 196, 89]
            for col, width in zip(table.columns, widths):
                col.width = Pt(width)
            edges = OxmlElement("w:tblBorders")
            for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
                prop(edges, edge, val="single", sz=4, color="D2CEC8")
            table._tbl.tblPr.append(edges)
            for i, row in enumerate(rows):
                tr = table.rows[i]._tr.get_or_add_trPr()
                prop(tr, "cantSplit")
                if i == 0:
                    prop(tr, "tblHeader")
                for j, value in enumerate(row):
                    cell = table.cell(i, j)
                    cell.width = Pt(widths[j])
                    if i == 0:
                        prop(cell._tc.get_or_add_tcPr(), "shd", fill="F4F2ED")
                    p = cell.paragraphs[0]
                    p.paragraph_format.space_before = p.paragraph_format.space_after = Pt(4)
                    p.paragraph_format.line_spacing = 1.15
                    p.paragraph_format.keep_with_next = i == 0
                    if j == 2:
                        p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
                    p.add_run(clean(value)).bold = i == 0

    data = BytesIO()
    doc.save(data)
    with ZipFile(data) as source, ZipFile(SITE / "assets" / (slug + ".docx"), "w") as target:
        for name in sorted(source.namelist()):
            target.writestr(ZipInfo(name), source.read(name), compress_type=ZIP_DEFLATED)


if __name__ == "__main__":
    page = html.fromstring((SITE / "library.html").read_text())
    for view in ("document", "proposal"):
        build(page.get_element_by_id("ah-" + view).find(".//article"), view == "proposal")
