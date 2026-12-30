# -*- coding: utf-8 -*-
"""Сборка печатного сценария «Корпоратив БарБарОсс» в DOCX."""
from docx import Document
from docx.shared import Pt, RGBColor, Cm, Mm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

ACCENT = "8C1D18"        # глубокий бордовый (заголовки)
SAY_FILL = "FDF3D7"      # светло-янтарный (текст для чтения вслух)
SAY_BORDER = "B8860B"    # тёмно-янтарная рамка
SAY_LABEL = "8A6D00"     # цвет подписи «ГОВОРИТЬ»
NOTE_FILL = "FBEAEA"     # светло-розовый (пометки)
NOTE_BORDER = "C0392B"   # красная рамка
HEADER_FILL = "8C1D18"   # заливка шапок таблиц
GRAY = "595959"

# ----------------------------------------------------------------------------
# Вспомогательные функции
# ----------------------------------------------------------------------------

def set_font(run, size=11, bold=False, italic=False, color=None, name="Calibri"):
    run.font.name = name
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.italic = italic
    if color:
        run.font.color.rgb = RGBColor.from_string(color)
    # кириллица корректно наследуется от name
    rpr = run._element.get_or_add_rPr()
    rfonts = rpr.find(qn('w:rFonts'))
    if rfonts is None:
        rfonts = OxmlElement('w:rFonts')
        rpr.append(rfonts)
    rfonts.set(qn('w:ascii'), name)
    rfonts.set(qn('w:hAnsi'), name)
    rfonts.set(qn('w:cs'), name)


def shade_paragraph(p, fill):
    pPr = p._p.get_or_add_pPr()
    shd = OxmlElement('w:shd')
    shd.set(qn('w:val'), 'clear')
    shd.set(qn('w:color'), 'auto')
    shd.set(qn('w:fill'), fill)
    pPr.append(shd)


def para_left_border(p, color, sz='18'):
    pPr = p._p.get_or_add_pPr()
    pBdr = OxmlElement('w:pBdr')
    left = OxmlElement('w:left')
    left.set(qn('w:val'), 'single')
    left.set(qn('w:sz'), sz)
    left.set(qn('w:space'), '8')
    left.set(qn('w:color'), color)
    pBdr.append(left)
    pPr.append(pBdr)


def para_bottom_border(p, color, sz='8'):
    pPr = p._p.get_or_add_pPr()
    pBdr = OxmlElement('w:pBdr')
    bottom = OxmlElement('w:bottom')
    bottom.set(qn('w:val'), 'single')
    bottom.set(qn('w:sz'), sz)
    bottom.set(qn('w:space'), '2')
    bottom.set(qn('w:color'), color)
    pBdr.append(bottom)
    pPr.append(pBdr)


def set_cell_bg(cell, color):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement('w:shd')
    shd.set(qn('w:val'), 'clear')
    shd.set(qn('w:color'), 'auto')
    shd.set(qn('w:fill'), color)
    tcPr.append(shd)


def add_page_number(paragraph):
    paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = paragraph.add_run()
    set_font(run, size=9, color=GRAY)
    run.add_text("— ")
    fld1 = OxmlElement('w:fldChar'); fld1.set(qn('w:fldCharType'), 'begin')
    instr = OxmlElement('w:instrText'); instr.set(qn('xml:space'), 'preserve'); instr.text = 'PAGE'
    fld2 = OxmlElement('w:fldChar'); fld2.set(qn('w:fldCharType'), 'end')
    run._r.append(fld1); run._r.append(instr); run._r.append(fld2)
    run2 = paragraph.add_run(" —")
    set_font(run2, size=9, color=GRAY)


# ----------------------------------------------------------------------------
# Данные сценария
# ----------------------------------------------------------------------------

SCHEDULE = [
    ("18:00–18:20", "Все садятся, накладывают еду", "20 мин"),
    ("18:20–18:30", "Открытие + Тост №1", "10 мин"),
    ("18:30–18:40", "Слово руководству", "10 мин"),
    ("18:40–18:55", "Конкурс №1 «Прищепки»", "15 мин"),
    ("18:55–19:15", "Тайный Санта + подарки бухгалтеру и боссу", "20 мин"),
    ("19:15–19:25", "Тост №2", "10 мин"),
    ("19:25–19:35", "Общее фото (пока все на месте!)", "10 мин"),
    ("19:35–19:40", "Мини-дискотека / разминка", "5–10 мин"),
    ("19:40–19:55", "Конкурс №3 «Бантики»", "15 мин"),
    ("19:55–20:10", "Посиделки / еда / общение", "15 мин"),
    ("20:10–20:25", "Конкурс №4 «Шарики под стаканами»", "15 мин"),
    ("20:25–20:40", "Конкурс №5 «Леденец в бутылку»", "15 мин"),
    ("20:40–20:55", "Конкурс №6 «Эстафета с цифрами»", "15 мин"),
    ("20:55–21:10", "Конкурс №7 «Найди стакан ногой»", "15 мин"),
    ("21:10–21:25", "Посиделки / еда / общение", "15 мин"),
    ("21:25–21:40", "Мини-дискотека", "15 мин"),
    ("21:40–22:00", "«Литрбол» (Beer Pong)", "20 мин"),
    ("22:00–22:20", "Конкурс №9 «Поставь стакан как можно дальше»", "20 мин"),
    ("22:20–22:35", "Посиделки / еда / общение", "15 мин"),
    ("22:35–22:45", "Тост №3 (благодарственный)", "10 мин"),
    ("22:45–22:50", "Тост №4 (финальный)", "5 мин"),
    ("22:50–22:55", "Подсчёт подарков + мастер-приз", "5 мин"),
    ("22:55–00:00+", "Финальная дискотека, танцы, караоке", "до конца"),
]

BLOCKS = [
    {
        "title": "БЛОК 1. СТАРТ И ОТКРЫТИЕ (18:00–18:40)",
        "items": [
            {"time": "18:00–18:20", "title": "Все садятся, накладывают еду", "duration": "20 мин",
             "content": [("do", "Рассаживаем гостей, накладываем еду. Фоном играет музыка.")]},
            {"time": "18:20–18:30", "title": "Открытие (первый выход)", "duration": "10 мин",
             "content": [
                 ("say", "Дорогие коллеги! Мы весь год бегали, готовили, обслуживали, улыбались гостям — и вот настал вечер, когда мы можем выдохнуть и побыть гостями сами. Спасибо, что вы здесь. Давайте начнём!"),
                 ("toast", "Тост №1 (открывающий): «Первым делом — за нашу команду! За тех, кто знает, что такое утренняя смена после тяжёлой ночи, и всё равно улыбается. За тех, кто выдержал этот год. За нас!»"),
                 ("do", "Выпили."),
             ]},
            {"time": "18:30–18:40", "title": "Слово руководству", "duration": "10 мин",
             "content": [
                 ("say", "А теперь — слово человеку, без которого этого вечера бы не было. (Дмитрию Александровичу) — вам слово!"),
             ]},
        ],
    },
    {
        "title": "БЛОК 2. РАЗОГРЕВ (18:40–19:40)",
        "items": [
            {"time": "18:40–18:55", "title": "Конкурс №1 «Прищепки»", "duration": "15 мин",
             "content": [
                 ("say", "Ну что, подкрепились? Тогда начинаем разминаться! Мне нужно 6 смельчаков!"),
                 ("say", "Один из вас станет самым прищеплённым человеком вечера. Ему завяжем глаза и дадим две поролоновые трубки — он обороняется. Задача остальных пятерых — снять как можно больше прищепок за 60 секунд. Кто соберёт больше — победил!"),
                 ("do", "Прищепки крепим только на одежду! Таймер 60 секунд, считаешь вслух."),
                 ("do", "Финал: считаете прищепки, объявляешь победителя, вручаешь приз. «Аплодисменты!»"),
             ]},
            {"time": "18:55–19:15", "title": "Тайный Санта + отдельные подарки бухгалтеру и боссу", "duration": "20 мин",
             "content": [
                 ("say", "Тайный Санта: «А теперь — самый добрый момент вечера! Мы только начали играть, а уже время подарков. Тайный Санта, начинаем!»"),
                 ("do", "Раздаёшь подарки по списку — под музыку, с шутками."),
                 ("say", "Отдельные подарки: «И ещё — особые подарки. Ирина Анатольевна — спасибо за то, что наши цифры всегда сходятся. И Дмитрий Александрович — спасибо, что ведёте нас вперёд. Эти подарки — вам!»"),
                 ("do", "Вручаешь подарки. Аплодисменты."),
             ]},
            {"time": "19:15–19:25", "title": "Тост №2", "duration": "10 мин",
             "content": [
                 ("say", "Друзья, а сейчас — тост за тех, кто выжил в смену! За кухню и зал, за бар и мойку, за тех, кто знает, что такое «столик на 12 без брони» и «гости перед закрытием». За нас!"),
                 ("do", "Выпили."),
             ]},
            {"time": "19:25–19:35", "title": "Общее фото (пока все на месте!)", "duration": "10 мин",
             "content": [
                 ("say", "А теперь — все сюда! Пока никто не ушёл и все ещё красивые, сделаем общее фото на память!"),
                 ("do", "Собираешь всех, фотографируетесь. Диджей — под весёлую музыку."),
                 ("note", "Не откладывай фото на конец — иначе кто-то уйдёт."),
             ]},
            {"time": "19:35–19:40", "title": "Мини-дискотека / разминка", "duration": "5–10 мин",
             "content": [
                 ("say", "А теперь — немного подвигаемся! Диджей, давай музыку!"),
                 ("do", "2–3 быстрых трека. Народ танцует, ты отдыхаешь."),
             ]},
        ],
    },
    {
        "title": "БЛОК 3. АКТИВ (19:40–21:10)",
        "items": [
            {"time": "19:40–19:55", "title": "Конкурс №3 «Бантики»", "duration": "15 мин",
             "content": [
                 ("say", "Следующий конкурс — для быстрых и ловких! Нужно 3 человека!"),
                 ("say", "На каждом по 3 бантика на спине. Задача — сорвать бантики друг с друга. Побеждает тот, на ком останется хотя бы один. 30–40 секунд!"),
                 ("do", "2–3 раунда с разными участниками."),
                 ("do", "Финал: победитель раунда/финала, приз. «Аплодисменты!»"),
             ]},
            {"time": "19:55–20:10", "title": "Посиделки / еда / общение", "duration": "15 мин",
             "content": [
                 ("do", "Ты отдыхаешь, ешь, пьёшь. Народ общается, подходит к столу."),
             ]},
            {"time": "20:10–20:25", "title": "Конкурс №4 «Шарики под стаканами»", "duration": "15 мин",
             "content": [
                 ("say", "А теперь — на память и командный дух! Две команды по 3 человека!"),
                 ("say", "На столе 40 стаканов, под 15 — шарики. Отворачиваетесь, я раскладываю, вы запоминаете, снова отворачиваетесь — я прячу под стаканы. Потом по очереди переворачиваете стакан: пусто — ход сопернику, есть шарик — команда продолжает. Кто найдёт больше — победил!"),
                 ("do", "Считаешь вслух: «Команда А — 3, Команда Б — 2». Пустые стаканы убираешь."),
                 ("do", "Финал: победитель, приз команде. «Аплодисменты!»"),
             ]},
            {"time": "20:25–20:40", "title": "Конкурс №5 «Леденец в бутылку»", "duration": "15 мин",
             "content": [
                 ("say", "А теперь — на координацию! Три команды по два человека!"),
                 ("say", "У каждой команды леденец на верёвке и бутылка. Натягиваете верёвку и должны попасть леденцом в бутылку, не трогая леденец руками — только верёвку. Кто первый — победил!"),
                 ("do", "2–3 раунда. Бутылки приклей скотчем к столу."),
                 ("do", "Финал: победитель, приз. «Аплодисменты!»"),
             ]},
            {"time": "20:40–20:55", "title": "Конкурс №6 «Эстафета с цифрами»", "duration": "15 мин",
             "content": [
                 ("say", "А сейчас — эстафета на внимательность! Две команды по 8–10 человек!"),
                 ("say", "На столе лист с 50 цифрами вразнобой. Команды отходят на 10 метров и по очереди подбегают, ищут цифры по порядку от 1 до 50 и отмечают. Кто первый найдёт все — победил! Судьи — [имена, выберем по ходу]."),
                 ("do", "Судьи проверяют, ты объявляешь счёт."),
                 ("do", "Финал: победитель, приз. «Аплодисменты!»"),
             ]},
            {"time": "20:55–21:10", "title": "Конкурс №7 «Найди стакан ногой»", "duration": "15 мин",
             "content": [
                 ("say", "А теперь — самый весёлый конкурс вечера! Нужно 6 смельчаков!"),
                 ("say", "Завязываем глаза, ставим на пол бумажные стаканы. Задача — одной ногой найти стакан и прихлопнуть. Кто первый — победил! Не толкаться, искать ногой!"),
                 ("do", "3–4 стакана в разных местах. Музыка громко."),
                 ("do", "Финал: победитель, приз. «Аплодисменты!»"),
                 ("note", "Следи за безопасностью — стой рядом с участниками."),
             ]},
        ],
    },
    {
        "title": "БЛОК 4. ТАНЦЫ + РАЗВЛЕЧЕНИЕ (21:10–22:20)",
        "items": [
            {"time": "21:10–21:25", "title": "Посиделки / еда / общение", "duration": "15 мин",
             "content": [
                 ("do", "Ты отдыхаешь. Народ ест, пьёт, общается."),
             ]},
            {"time": "21:25–21:40", "title": "Мини-дискотека", "duration": "15 мин",
             "content": [
                 ("say", "А теперь — танцы! Диджей, жги!"),
                 ("do", "3–4 трека. Народ танцует, ты отдыхаешь."),
             ]},
            {"time": "21:40–22:00", "title": "«Литрбол» (Beer Pong)", "duration": "20 мин",
             "content": [
                 ("say", "А теперь — не конкурс, а развлечение! Кто хочет поиграть в литрбол? Две команды по 3 человека!"),
                 ("say", "На столе треугольник из стаканов — часть с алкоголем, часть с безалкогольным. Кидаете теннисный шарик так, чтобы он отскочил от стола и попал в стакан соперника. Попал — соперник выпивает. Не попал — ход переходит. Кто выбьет все стаканы — победил!"),
                 ("do", "Ты можешь играть сам — это развлекательная часть!"),
                 ("do", "Финал: победитель, приз. «Аплодисменты!»"),
                 ("note", "Следи, чтобы не перепились — часть стаканов безалкогольные."),
             ]},
            {"time": "22:00–22:20", "title": "Конкурс №9 «Поставь стакан как можно дальше»", "duration": "20 мин",
             "content": [
                 ("say", "И последний конкурс — на командную работу и растяжку! Три команды по 3 человека!"),
                 ("say", "Двое держат третьего, он держит стакан и, не переступая черту, тянется поставить его как можно дальше. Потом меняетесь ролями — все трое. Побеждает команда, чей стакан дальше всех!"),
                 ("do", "Черта — лента/скотч. Замер — рулетка/мел."),
                 ("do", "Финал: замер, победитель, приз. «Аплодисменты!»"),
             ]},
        ],
    },
    {
        "title": "БЛОК 5. ТОСТЫ И МАСТЕР-ПРИЗ (22:20–22:55)",
        "items": [
            {"time": "22:20–22:35", "title": "Посиделки / еда / общение", "duration": "15 мин",
             "content": [
                 ("do", "Ты отдыхаешь. Народ ест, пьёт, общается."),
             ]},
            {"time": "22:35–22:45", "title": "Тост №3 (благодарственный)", "duration": "10 мин",
             "content": [
                 ("say", "Друзья, мы сегодня много играли и смеялись. Но хочется сказать спасибо всем, кто был с нами этот год. За нашу команду — за кухню, зал, бар и мойку. За тех, кто выдержал смены и всё равно улыбается. За нас!"),
                 ("do", "Выпили."),
             ]},
            {"time": "22:45–22:50", "title": "Тост №4 (финальный)", "duration": "5 мин",
             "content": [
                 ("say", "Этот вечер подходит к концу, но год продолжается. Пусть в новом году у нас будет больше благодарных гостей, меньше жалоб, и чтобы каждая смена заканчивалась вовремя. За нас!"),
                 ("do", "Выпили."),
             ]},
            {"time": "22:50–22:55", "title": "Подсчёт подарков и вручение мастер-приза", "duration": "5 мин",
             "content": [
                 ("say", "А теперь — самый главный момент вечера! Мы считали, кто сколько выиграл призов. И главный приз — настольный увлажнитель воздуха — получает [имя]! Поздравляем!"),
                 ("do", "Вручаешь увлажнитель. Аплодисменты."),
                 ("note", "Заранее подсчитай, кто сколько выиграл — попроси помощника вести учёт призов."),
             ]},
        ],
    },
    {
        "title": "БЛОК 6. ФИНАЛЬНАЯ ДИСКОТЕКА (22:55–00:00+)",
        "items": [
            {"time": "22:55–00:00+", "title": "Дискотека, танцы, свободное общение", "duration": "до конца",
             "content": [
                 ("do", "Ты отдыхаешь! Ешь, пьёшь, общаешься. Не лезь с конкурсами — вечер закончился."),
                 ("note", "Если кто-то хочет караоке — включай, но не организуй сам. Диджей — ваш коллега, он в теме."),
                 ("note", "Основное время до 12:00, но если народ гуляет — можно и дольше."),
             ]},
        ],
    },
]

PROPS = [
    ("Прищепки", "Конкурс №1 «Прищепки»"),
    ("Поролоновые трубки (2 шт.)", "Конкурс №1 — оборона"),
    ("Повязки на глаза", "Конкурсы №1 и №7"),
    ("Подарки Тайного Санты", "18:55 — Тайный Санта"),
    ("Подарки бухгалтеру и боссу", "18:55 — Ирина Анатольевна, Дмитрий Александрович"),
    ("Бантики (по 3 на участника)", "Конкурс №3 «Бантики»"),
    ("Бумажные стаканы (40 шт. + запас)", "Конкурсы №4, №7, №9"),
    ("Шарики (15 шт.)", "Конкурс №4 «Шарики под стаканами»"),
    ("Леденцы на верёвках", "Конкурс №5 «Леденец в бутылку»"),
    ("Верёвки", "Конкурс №5"),
    ("Бутылки + скотч", "Конкурс №5"),
    ("Лист с 50 цифрами + маркеры", "Конкурс №6 «Эстафета с цифрами»"),
    ("Лента/скотч (черта) + рулетка/мел", "Конкурс №9 «Поставь стакан дальше»"),
    ("Теннисный шарик", "21:40 — «Литрбол»"),
    ("Стаканы для литрбола (алкоголь/безалкоголь)", "21:40 — «Литрбол»"),
    ("Призы за конкурсы (с запасом)", "Все конкурсы"),
    ("Мастер-приз — настольный увлажнитель воздуха", "22:50 — финал"),
    ("Таймер / секундомер", "Конкурсы №1, №3"),
    ("Музыка / диджей", "Весь вечер"),
]

NOTES = [
    "Ведите учёт призов по ходу вечера (попроси помощника) — это нужно для мастер-приза в 22:50.",
    "Общее фото делаем в 19:25, пока все на месте и «ещё красивые».",
    "В конкурсе №1 прищепки крепим только на одежду; таймер считаем вслух.",
    "В конкурсе №7 стой рядом с участниками — следи за безопасностью.",
    "В литрболе часть стаканов безалкогольные — следи, чтобы не перепились.",
    "Бутылки в конкурсе №5 приклей скотчем к столу.",
    "После 22:55 конкурсы заканчиваются: только дискотека и караоке по желанию.",
]

# ----------------------------------------------------------------------------
# Сборка документа
# ----------------------------------------------------------------------------

doc = Document()

# Настройка страницы A4
for section in doc.sections:
    section.page_width = Mm(210)
    section.page_height = Mm(297)
    section.top_margin = Cm(1.4)
    section.bottom_margin = Cm(1.4)
    section.left_margin = Cm(1.5)
    section.right_margin = Cm(1.5)

# Базовый стиль
normal = doc.styles['Normal']
normal.font.name = 'Calibri'
normal.font.size = Pt(11)

# Номер страницы в нижнем колонтитуле
footer = doc.sections[0].footer
footer_para = footer.paragraphs[0]
add_page_number(footer_para)

# --- Титульная шапка -------------------------------------------------------
title = doc.add_paragraph()
title.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = title.add_run("КОРПОРАТИВ «БАРБАРОСС»")
set_font(r, size=26, bold=True, color=ACCENT)
title.paragraph_format.space_after = Pt(2)

subtitle = doc.add_paragraph()
subtitle.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = subtitle.add_run("Сценарий и тайминг вечера для ведущего")
set_font(r, size=13, italic=True, color=GRAY)
subtitle.paragraph_format.space_after = Pt(14)
para_bottom_border(subtitle, ACCENT, sz='12')

# --- Шпаргалка (маршрутный лист) -------------------------------------------
h = doc.add_paragraph()
r = h.add_run("ШПАРГАЛКА ВЕДУЩЕГО — ТАЙМИНГ ВЕЧЕРА")
set_font(r, size=14, bold=True, color=ACCENT)
h.paragraph_format.space_before = Pt(6)
h.paragraph_format.space_after = Pt(6)
h.paragraph_format.keep_with_next = True

table = doc.add_table(rows=1, cols=3)
table.style = 'Table Grid'
table.alignment = WD_TABLE_ALIGNMENT.CENTER
hdr = table.rows[0].cells
for i, text in enumerate(["Время", "Событие", "Длительность"]):
    hdr[i].text = ""
    p = hdr[i].paragraphs[0]
    r = p.add_run(text)
    set_font(r, size=10, bold=True, color="FFFFFF")
    set_cell_bg(hdr[i], HEADER_FILL)

for t, ev, dur in SCHEDULE:
    row = table.add_row().cells
    for i, (txt, bold, color) in enumerate([(t, True, ACCENT), (ev, False, "1F1F1F"), (dur, False, GRAY)]):
        row[i].text = ""
        p = row[i].paragraphs[0]
        r = p.add_run(txt)
        set_font(r, size=9.5, bold=bold, color=color)

# Ширина колонок
widths = [Cm(3.2), Cm(11.6), Cm(2.4)]
for row in table.rows:
    for i, w in enumerate(widths):
        row.cells[i].width = w

# --- Подробный сценарий ----------------------------------------------------
h2 = doc.add_paragraph()
r = h2.add_run("ПОДРОБНЫЙ СЦЕНАРИЙ")
set_font(r, size=16, bold=True, color=ACCENT)
h2.paragraph_format.space_before = Pt(16)
h2.paragraph_format.space_after = Pt(6)
h2.paragraph_format.keep_with_next = True
para_bottom_border(h2, ACCENT, sz='8')

for block in BLOCKS:
    # Заголовок блока
    bp = doc.add_paragraph()
    r = bp.add_run(block["title"])
    set_font(r, size=13, bold=True, color=ACCENT)
    bp.paragraph_format.space_before = Pt(12)
    bp.paragraph_format.space_after = Pt(6)
    bp.paragraph_format.keep_with_next = True
    para_bottom_border(bp, "D9A400", sz='6')

    for item in block["items"]:
        # Строка-заголовок пункта
        head = item["time"] + "   ·   " + item["title"]
        if item.get("duration"):
            head += "   («" + item["duration"] + "»)"
        ip = doc.add_paragraph()
        r = ip.add_run(head)
        set_font(r, size=11.5, bold=True, color="2B2B2B")
        ip.paragraph_format.space_before = Pt(8)
        ip.paragraph_format.space_after = Pt(3)
        ip.paragraph_format.keep_with_next = True

        for kind, text in item["content"]:
            if kind == "say":
                p = doc.add_paragraph()
                p.paragraph_format.left_indent = Cm(0.25)
                p.paragraph_format.space_after = Pt(4)
                shade_paragraph(p, SAY_FILL)
                para_left_border(p, SAY_BORDER)
                r1 = p.add_run("ГОВОРИТЬ:  ")
                set_font(r1, size=9, bold=True, color=SAY_LABEL)
                r2 = p.add_run(text)
                set_font(r2, size=11, italic=True, color="1F1F1F")
            elif kind == "toast":
                p = doc.add_paragraph()
                p.paragraph_format.left_indent = Cm(0.25)
                p.paragraph_format.space_after = Pt(4)
                shade_paragraph(p, SAY_FILL)
                para_left_border(p, SAY_BORDER)
                r1 = p.add_run("ТОСТ — ГОВОРИТЬ:  ")
                set_font(r1, size=9, bold=True, color=SAY_LABEL)
                r2 = p.add_run(text)
                set_font(r2, size=11, italic=True, color="1F1F1F")
            elif kind == "note":
                p = doc.add_paragraph()
                p.paragraph_format.left_indent = Cm(0.25)
                p.paragraph_format.space_after = Pt(4)
                shade_paragraph(p, NOTE_FILL)
                para_left_border(p, NOTE_BORDER)
                r1 = p.add_run("ПОМЕТКА:  ")
                set_font(r1, size=9, bold=True, color=NOTE_BORDER)
                r2 = p.add_run(text)
                set_font(r2, size=10.5, color="2B2B2B")
            else:  # do
                p = doc.add_paragraph()
                p.paragraph_format.left_indent = Cm(0.25)
                p.paragraph_format.space_after = Pt(2)
                r = p.add_run("•  " + text)
                set_font(r, size=10.5, color="2B2B2B")

# --- Реквизит ---------------------------------------------------------------
h3 = doc.add_paragraph()
r = h3.add_run("РЕКВИЗИТ — ЧЕК-ЛИСТ")
set_font(r, size=14, bold=True, color=ACCENT)
h3.paragraph_format.space_before = Pt(16)
h3.paragraph_format.space_after = Pt(6)
h3.paragraph_format.keep_with_next = True

ptable = doc.add_table(rows=1, cols=2)
ptable.style = 'Table Grid'
ptable.alignment = WD_TABLE_ALIGNMENT.CENTER
pcells = ptable.rows[0].cells
for i, text in enumerate(["Реквизит", "Где используется"]):
    pcells[i].text = ""
    p = pcells[i].paragraphs[0]
    r = p.add_run(text)
    set_font(r, size=10, bold=True, color="FFFFFF")
    set_cell_bg(pcells[i], HEADER_FILL)

for name, where in PROPS:
    cells = ptable.add_row().cells
    cells[0].text = ""
    p = cells[0].paragraphs[0]
    r = p.add_run("☐  " + name)
    set_font(r, size=10, color="1F1F1F")
    cells[1].text = ""
    p = cells[1].paragraphs[0]
    r = p.add_run(where)
    set_font(r, size=9.5, color=GRAY)

pwidths = [Cm(8.6), Cm(8.6)]
for row in ptable.rows:
    for i, w in enumerate(pwidths):
        row.cells[i].width = w

# --- На заметку ведущему ----------------------------------------------------
h4 = doc.add_paragraph()
r = h4.add_run("НА ЗАМЕТКУ ВЕДУЩЕМУ")
set_font(r, size=14, bold=True, color=ACCENT)
h4.paragraph_format.space_before = Pt(16)
h4.paragraph_format.space_after = Pt(6)
h4.paragraph_format.keep_with_next = True

for note in NOTES:
    p = doc.add_paragraph()
    p.paragraph_format.left_indent = Cm(0.25)
    p.paragraph_format.space_after = Pt(2)
    r = p.add_run("•  " + note)
    set_font(r, size=10.5, color="2B2B2B")

# Метаданные
doc.core_properties.title = "Корпоратив «БарБарОсс» — сценарий вечера"
doc.core_properties.author = "Ведущий"

OUT = "Корпоратив_БарБарОсс_сценарий.docx"
doc.save(OUT)
print("Saved:", OUT)
