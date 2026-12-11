#!/usr/bin/env python3
"""Cut the book PDF into one PDF per section of the notes.

Usage:  scripts/split_section_pdfs.py BOOK_PDF WEB_DIR

scripts/build-site.sh runs this after both builds, so that every section
page of the web book can offer its own PDF next to the whole-book one (the
button is added by assets/custom.js).  It writes

    WEB_DIR/section-pdfs/<section id>.pdf   one file per posted section
    WEB_DIR/section-pdfs/sections.json      page name -> its section's PDF

PreTeXt cannot build a PDF of a single section, so the files are cut from
the book PDF instead, at the page where each section starts.  That only
gives clean files because the print target starts every section on a new
page (the latex.preamble.late string parameter in project.ptx); the first
section of a chapter keeps the chapter's title page, so its file opens with
the chapter heading.  Numbering and page numbers stay those of the book.

The PDF's bookmarks say where each section starts but carry no ids, and the
web book's table of contents carries the ids but no page numbers.  Both
list the chapters and, under each, its sections and worksheets in book
order, so the two are matched chapter by chapter: chapters by title, their
children by position.  A chapter whose children do not line up is skipped
with a warning rather than guessed at.

Only the sections of the notes (ids beginning sec-skel-) get a file.  The
script never fails the build: if anything goes wrong it says so and leaves
the sections it could not cut without a PDF, and custom.js then shows no
button on their pages.
"""

import json
import os
import re
import shutil
import sys
from html.parser import HTMLParser

try:
    import pymupdf
except ImportError:  # the module was called fitz before pymupdf 1.24.3
    import fitz as pymupdf

OUT_DIR = "section-pdfs"
MAP_NAME = "sections.json"
SECTION_PREFIX = "sec-skel-"


class TocParser(HTMLParser):
    """Read the nested table of contents that every page of the web book carries.

    Produces a tree of nodes {kind, href, number, title, children}, where kind
    is the PreTeXt class without its toc- prefix (chapter, section, worksheet,
    subsection, ...).
    """

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = {"kind": "root", "children": []}
        self.stack = [self.root]
        self.in_toc = False
        self.toc_depth = 0
        self.capture = None  # "number" or "title" while inside those spans
        self.span_depth = 0
        self.done = False

    def handle_starttag(self, tag, attrs):
        if self.done:
            return
        attrs = dict(attrs)
        classes = (attrs.get("class") or "").split()
        if not self.in_toc:
            if tag == "nav" and attrs.get("id") == "ptx-toc":
                self.in_toc = True
                self.toc_depth = 1
            return
        if tag == "nav":
            self.toc_depth += 1
        if tag == "li" and "toc-item" in classes:
            kind = next((c[4:] for c in classes if c.startswith("toc-") and c != "toc-item"), "")
            node = {"kind": kind, "href": None, "number": "", "title": "", "children": []}
            self.stack[-1]["children"].append(node)
            self.stack.append(node)
        elif tag == "a" and len(self.stack) > 1 and self.stack[-1]["href"] is None:
            self.stack[-1]["href"] = attrs.get("href")
        elif tag == "span" and len(self.stack) > 1:
            if self.capture:
                self.span_depth += 1
            elif "codenumber" in classes and not self.stack[-1]["number"]:
                self.capture, self.span_depth = "number", 1
            elif "title" in classes and not self.stack[-1]["title"]:
                self.capture, self.span_depth = "title", 1

    def handle_endtag(self, tag):
        if self.done or not self.in_toc:
            return
        if tag == "span" and self.capture:
            self.span_depth -= 1
            if self.span_depth == 0:
                self.capture = None
        elif tag == "li" and len(self.stack) > 1:
            self.stack.pop()
        elif tag == "nav":
            self.toc_depth -= 1
            if self.toc_depth == 0:
                self.done = True

    def handle_data(self, data):
        if self.capture and len(self.stack) > 1:
            self.stack[-1][self.capture] += data


def find_toc(web_dir):
    """Return the table-of-contents tree, read from the first page that has one."""
    names = sorted(n for n in os.listdir(web_dir) if n.endswith(".html"))
    names.sort(key=lambda n: not n.startswith(SECTION_PREFIX))
    for name in names:
        with open(os.path.join(web_dir, name), encoding="utf8") as f:
            html = f.read()
        if 'id="ptx-toc"' not in html:
            continue
        parser = TocParser()
        parser.feed(html)
        if parser.root["children"]:
            return parser.root
    return None


def chapters_of(node):
    """All chapter nodes of the tree, in book order."""
    found = []
    for child in node["children"]:
        if child["kind"] == "chapter":
            found.append(child)
        else:
            found.extend(chapters_of(child))
    return found


def pages_of(node):
    """The page names of a node and of everything chunked below it."""
    names = [node["href"].split("#")[0]] if node["href"] else []
    for child in node["children"]:
        names.extend(pages_of(child))
    return names


def plain(title):
    """A title as plain text: MathJax delimiters and backslashes dropped."""
    title = title.replace("\\(", "").replace("\\)", "")
    title = re.sub(r"\\([A-Za-z]+)", r"\1", title)
    return re.sub(r"\s+", " ", title).strip()


def key(title):
    """Letters and digits only, for matching a web title to a PDF bookmark."""
    return re.sub(r"[^0-9a-z]", "", plain(title).lower())


def split(book_pdf, web_dir):
    out_dir = os.path.join(web_dir, OUT_DIR)
    shutil.rmtree(out_dir, ignore_errors=True)
    os.makedirs(out_dir)
    mapping = {}

    toc = find_toc(web_dir)
    book = pymupdf.open(book_pdf)
    outline = book.get_toc(simple=True)  # [level, title, page (1-based)]

    if toc is None:
        print("split_section_pdfs: no table of contents found in", web_dir)
        chapters = []
    else:
        chapters = chapters_of(toc)

    # Positions of the PDF's chapter-level bookmarks, matched to the web
    # chapters by title, in order (the Preface and the like are skipped).
    level1 = [i for i, entry in enumerate(outline) if entry[0] == 1]
    cursor = 0
    written = 0
    for chapter in chapters:
        want = key(chapter["title"])
        pos = next((j for j in range(cursor, len(level1)) if key(outline[level1[j]][1]) == want), None)
        if pos is None:
            print(f"split_section_pdfs: WARNING no bookmark for chapter {plain(chapter['title'])!r}; skipped")
            continue
        cursor = pos + 1
        c_index = level1[pos]
        c_end = level1[pos + 1] if pos + 1 < len(level1) else len(outline)
        kids_pdf = [i for i in range(c_index + 1, c_end) if outline[i][0] == 2]
        kids_web = chapter["children"]
        if len(kids_pdf) != len(kids_web):
            print(
                f"split_section_pdfs: WARNING chapter {plain(chapter['title'])!r} has "
                f"{len(kids_web)} divisions on the web but {len(kids_pdf)} in the PDF; skipped"
            )
            continue

        for n, (i, node) in enumerate(zip(kids_pdf, kids_web)):
            href = (node["href"] or "").split("#")[0]
            if node["kind"] != "section" or not href.startswith(SECTION_PREFIX):
                continue
            if key(outline[i][1]) and key(outline[i][1])[:6] != key(node["title"])[:6]:
                # Math typesets differently in the two outlines, so only the
                # opening letters are compared; they always agree when the
                # two lists line up.
                print(
                    f"split_section_pdfs: WARNING {href} is {plain(node['title'])!r} on the web "
                    f"but {outline[i][1]!r} in the PDF; skipped"
                )
                continue

            start = outline[c_index][2] if n == 0 else outline[i][2]
            nxt = next((j for j in range(i + 1, len(outline)) if outline[j][0] <= 2), None)
            end = outline[nxt][2] - 1 if nxt is not None else book.page_count
            if start < 1 or end < start:
                print(f"split_section_pdfs: WARNING no page range for {href} ({start}-{end}); skipped")
                continue

            ident = href[: -len(".html")]
            label = f"{node['number'].strip()} {plain(node['title'])}".strip()
            part = pymupdf.open()
            part.insert_pdf(book, from_page=start - 1, to_page=end - 1)

            # Bookmarks: the section and everything below it, one level up.
            stop = nxt if nxt is not None else len(outline)
            sub = [[1, label, outline[i][2] - start + 1]]
            sub += [
                [lvl - 1, title, page - start + 1]
                for lvl, title, page in outline[i + 1 : stop]
                if lvl >= 3 and start <= page <= end
            ]
            try:
                part.set_toc(sub)
            except Exception as err:  # a malformed outline only costs the bookmarks
                print(f"split_section_pdfs: note: no bookmarks for {href}: {err}")
            meta = {k: v for k, v in (book.metadata or {}).items()
                    if k in ("author", "subject", "keywords", "creator", "producer") and v}
            meta["title"] = f"{label} (MATH 13 Skeletal Notes)"
            part.set_metadata(meta)

            name = ident + ".pdf"
            part.save(os.path.join(out_dir, name), garbage=3, deflate=True)
            part.close()
            written += 1

            entry = {"pdf": f"{OUT_DIR}/{name}", "number": node["number"].strip(),
                     "title": plain(node["title"]), "pages": end - start + 1}
            for page in pages_of(node):
                mapping.setdefault(page, entry)
            print(f"split_section_pdfs: {name}: pages {start}-{end}")

    with open(os.path.join(out_dir, MAP_NAME), "w", encoding="utf8") as f:
        json.dump(mapping, f, indent=1, sort_keys=True)
    print(f"split_section_pdfs: {written} section PDFs in {out_dir}")


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    try:
        split(sys.argv[1], sys.argv[2])
    except Exception as err:  # never take the deploy down with it
        print(f"split_section_pdfs: WARNING could not cut the section PDFs: {err!r}")


if __name__ == "__main__":
    main()
