# -*- coding: utf-8 -*-
"""Лист для конкурса №6 «Эстафета с цифрами»: сетка 10×5 с числами 1–50 вразнобой."""
import random
from docx import Document
from docx.shared import Pt, RGBColor, Cm, Mm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.section import WD_ORIENT
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

ACCENT = "8C1D18"
GRAY = "595959"
DARK = "1F1F1F"

ROWS, COLS = 5, 10


def set_font(run, size=11, bold=False, italic=False, color=None, name="Calibri"):
    run.font.name = name
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.italic = italic
    if color:
        run.font.color.rgb = RGBColor.from_string(color)
    rpr = run._element.get_or_add_rPr()
    rfonts = rpr.find(qn('w:rFonts'))
    if rfonts is None:
        rfonts = OxmlElement('w:rFonts')
        rpr.append(rfonts)
    rfonts.set(qn('w:ascii'), name)
    rfonts.set(qn('w:hAnsi'), name)
    rfonts.set(qn('w:cs'), name)


def has_adjacent(nums, rows, cols):
    for r in range(rows):
        for c in range(cols):
            v = nums[r * cols + c]
            if c + 1 < cols and abs(v - nums[r * cols + c + 1]) == 1:
                return True
            if r + 1 < rows and abs(v - nums[(r + 1) * cols + c]) == 1:
                return True
    return False


def make_grid(seed):
    rng = random.Random(seed)
    nums = list(range(1, 51))
    for _ in range(5000):
        rng.shuffle(nums)
        if not has_adjacent(nums, ROWS, COLS):
            break
    return nums


def set_row_height(row, cm):
    trPr = row._tr.get_or_add_trPr()
    trHeight = OxmlElement('w:trHeight')
    trHeight.set(qn('w:val'), str(int(cm * 567)))  # 1 cm = 567 twips
    trHeight.set(qn('w:hRule'), 'atLeast')
    trPr.append(trHeight)


def add_sheet(doc, label, nums, first=False):
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(2)
    if not first:
        p.paragraph_format.page_break_before = True
    r = p.add_run("КОНКУРС №6  ·  «ЭСТАФЕТА С ЦИФРАМИ»")
    set_font(r, size=20, bold=True, color=ACCENT)

    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_after = Pt(2)
    r = p.add_run(label)
    set_font(r, size=14, bold=True, color=DARK)

    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_after = Pt(6)
    r = p.add_run("Задача: находить и отмечать числа по порядку — от 1 до 50.")
    set_font(r, size=11, italic=True, color=GRAY)

    table = doc.add_table(rows=ROWS, cols=COLS)
    table.style = 'Table Grid'
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False

    col_w = Cm(2.62)
    for r_i in range(ROWS):
        set_row_height(table.rows[r_i], 3.15)
        for c_i in range(COLS):
            cell = table.rows[r_i].cells[c_i]
            cell.width = col_w
            cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
            cp = cell.paragraphs[0]
            cp.alignment = WD_ALIGN_PARAGRAPH.CENTER
            num = nums[r_i * COLS + c_i]
            run = cp.add_run(str(num))
            set_font(run, size=30, bold=True, color=DARK)

    for r_i in range(ROWS):
        for c_i in range(COLS):
            table.rows[r_i].cells[c_i].width = col_w


doc = Document()

section = doc.sections[0]
section.orientation = WD_ORIENT.LANDSCAPE
section.page_width = Mm(297)
section.page_height = Mm(210)
section.top_margin = Cm(1.1)
section.bottom_margin = Cm(1.1)
section.left_margin = Cm(1.5)
section.right_margin = Cm(1.5)

normal = doc.styles['Normal']
normal.font.name = 'Calibri'
normal.font.size = Pt(11)

labels = ["ЛИСТ КОМАНДЫ А", "ЛИСТ КОМАНДЫ Б", "ЛИСТ КОМАНДЫ В",
          "ЛИСТ КОМАНДЫ Г", "ЛИСТ КОМАНДЫ Д"]
seeds = [101, 202, 303, 404, 505]

grids = []
seen = set()
for s in seeds:
    while True:
        g = make_grid(s)
        key = tuple(g)
        if key not in seen:
            seen.add(key)
            grids.append(g)
            break
        s += 1  # на случай совпадения — берём другой seed

for i, (label, g) in enumerate(zip(labels, grids)):
    add_sheet(doc, label, g, first=(i == 0))

doc.core_properties.title = "Конкурс №6 — Эстафета с цифрами"

OUT = "Конкурс_6_эстафета_цифры.docx"
doc.save(OUT)
print("Saved:", OUT)
