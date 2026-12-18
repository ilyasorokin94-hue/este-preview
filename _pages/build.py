# Сборка внутренних страниц ÉSTÉ Glow из _pages/data.py. Запуск из корня репозитория: python3 _pages/build.py
# Главная (index.html) правится отдельно и этим скриптом не пересобирается.
import html
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from data import (ADDR, DOC_ORDER, DOCTORS, GROUPS, HOURS, INN, LIC, LIC_DATE, MAPS, METRO, OGRN, ORG,  # noqa: E402
                  PRICES, SERVICES, SVC, TEL, TEL_H, TG, WA)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
E = html.escape

I_TEL = '<path d="M5.2 3.5h3c.5 0 .9.3 1 .8l.9 3.3c.1.4 0 .8-.3 1.1L8.3 10.2a11 11 0 0 0 5.5 5.5l1.5-1.5c.3-.3.7-.4 1.1-.3l3.3.9c.5.1.8.5.8 1v3c0 .9-.8 1.7-1.7 1.7C10.6 20.5 3.5 13.4 3.5 5.2c0-.9.8-1.7 1.7-1.7Z"/>'
I_TG = '<path fill-rule="evenodd" d="M21.6 4.2 2.9 11.4c-1 .4-1 1.1-.1 1.4l4.7 1.5 1.8 5.5c.2.7.7.8 1.2.3l2.6-2.4 4.6 3.4c.8.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.3-1.5ZM9 14.1l8.4-5.3c.4-.2.7 0 .4.3l-6.9 6.3-.3 3-1.6-4.3Z"/>'
I_WA = ('<path fill-rule="evenodd" d="M12 2.6a9.4 9.4 0 0 0-8.1 14.1L2.6 21.4l4.8-1.3A9.4 9.4 0 1 0 12 2.6Z'
        'M12 4.3a7.7 7.7 0 1 1-3.9 14.3l-.3-.2-2.8.8.8-2.7-.2-.3A7.7 7.7 0 0 1 12 4.3Z'
        'M9.2 7.4c-.2 0-.5 0-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 2.4.9 2.9.8 3.4.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4l-.5-.3-1.9-.9c-.3-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.6.1-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.5-1.4-1.8-.2-.3 0-.4.1-.5l.4-.5.3-.5v-.5l-.9-2.1c-.2-.5-.4-.5-.6-.5h-.3Z"/>')
I_CAL = '<path d="M7 3v3M17 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" stroke-width="1.6"/>'
I_PIN = '<path fill-rule="evenodd" d="M12 2.5a7 7 0 0 0-7 7c0 4.6 5 10 6.3 11.4.4.4 1 .4 1.4 0C14 19.5 19 14.1 19 9.5a7 7 0 0 0-7-7Zm0 9.6a2.6 2.6 0 1 1 0-5.2 2.6 2.6 0 0 1 0 5.2Z"/>'
X_SVG = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11"/></svg>'

ALT = {
    'r-mosesova-snimok.jpg': 'Врач-стоматолог-хирург Галина Мосесова показывает снимок',
    'r-int-kabinet.jpg': 'Кабинет ÉSTÉ',
    'r-tiunova-portret.jpg': 'Врач-ортодонт Валерия Тиунова',
    'r-tiunova-elajner.jpg': 'Врач-ортодонт Валерия Тиунова держит элайнер',
    'r-tiunova-stol.jpg': 'Врач-ортодонт Валерия Тиунова в кабинете',
    'r-mikroskop.jpg': 'Врач-стоматолог-терапевт Алия Саитгареева работает под микроскопом',
    'r-int-kt.jpg': 'Кабинет диагностики ÉSTÉ: томограф и 3D-сканер',
    'r-model-3d.jpg': 'Напечатанная 3D-модель челюсти',
}


import json as _json, os as _os
IMG = _json.load(open(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), 'img_map.json'), encoding='utf-8'))


def pic(P, f, alt, sizes, eager=False, style=''):
    """<img> в WebP с srcset по ширинам из img_map.json; width/height против прыжков вёрстки."""
    b = f.rsplit('.', 1)[0]
    m = IMG.get(b)
    st = f' style="{style}"' if style else ''
    if not m:
        return f'<img src="{P}assets/{f}" alt="{alt}"{st}' + ('' if eager else ' loading="lazy"') + ' decoding="async">'
    ws = m['ws']
    srcset = ', '.join(f'{P}assets/w/{b}-{w}.webp {w}w' for w in ws)
    mid = min(ws, key=lambda w: abs(w - 800))
    lazy = ' fetchpriority="high"' if eager else ' loading="lazy"'
    return (f'<img src="{P}assets/w/{b}-{mid}.webp" srcset="{srcset}" sizes="{sizes}" width="{m["w"]}" height="{m["h"]}" '
            f'alt="{alt}"{st}{lazy} decoding="async">')


def svg(path, cls=''):
    c = f' class="{cls}"' if cls else ''
    return f'<svg{c} viewBox="0 0 24 24" aria-hidden="true">{path}</svg>'


def logo(P):
    return f'<svg viewBox="13 -192 1047 197" aria-hidden="true"><use href="{P}assets/este-logo.svg#este-word"/><text class="glow-t" x="712" y="0">GLOW</text></svg>'


def btn(label, href, icon, cls='btn', extra=''):
    return f'<a class="{cls}" href="{href}"{extra}><span>{label}</span><i>{svg(icon)}</i></a>'


def zp_buttons():
    ext = ' target="_blank" rel="noopener"'
    return ('<div class="zp-b">'
            f'<a href="tel:{TEL}"><span>Позвонить</span><i>{svg(I_TEL)}</i></a>'
            f'<a class="dk" href="{TG}"{ext}><span>Написать в Telegram</span><i>{svg(I_TG)}</i></a>'
            f'<a class="dk" href="{WA}"{ext}><span>Написать в WhatsApp</span><i>{svg(I_WA)}</i></a>'
            '</div>')


def page(path, title, desc, body, crumbs, on=''):
    depth = path.strip('/').count('/') + 1 if path.strip('/') else 0
    P = '../' * depth
    navs = [('uslugi', 'Услуги', ''), ('vrachi', 'Врачи', ''), ('ceny', 'Цены', ''), ('otzyvy', 'Отзывы', 'x'), ('o-klinike', 'О клинике', 'x')]
    def cl(*names):
        c = ' '.join(x for x in names if x)
        return f' class="{c}"' if c else ''
    nav = ''.join(f'<a href="{P}{k}/"{cl("on" if on == k else "", c)}>{n}</a>' for k, n, c in navs)
    bc = f'<a href="{P}">Главная</a>' + ''.join(
        f'<span aria-hidden="true">›</span>' + (f'<a href="{P}{h}">{E(n)}</a>' if h else f'<span>{E(n)}</span>') for n, h in crumbs)
    sv = ''.join(f'<a href="{P}{s["slug"]}/">{E(s["title"])}</a>' for s in SERVICES)
    tabs = [('uslugi', 'Услуги', '<path d="M4 6h16M4 12h16M4 18h10"/>'), ('vrachi', 'Врачи', '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>'),
            ('ceny', 'Цены', '<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/>'), ('kontakty', 'Контакты', '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>')]
    mtb = ''.join(f'<a href="{P}{k}/"{cl("on" if on == k else "")}><svg viewBox="0 0 24 24" aria-hidden="true">{ic}</svg>{n}</a>' for k, n, ic in tabs)
    return f'''<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<meta name="robots" content="noindex, nofollow">
<link rel="preload" href="{P}assets/fonts/jost-n200-500-cyrillic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="{P}assets/fonts/cormorant-n400-500-cyrillic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{P}assets/fonts/fonts.css">
<link rel="icon" href="{P}favicon.ico" sizes="any">
<link rel="icon" href="{P}favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="{P}apple-touch-icon.png">
<link rel="stylesheet" href="{P}assets/inner.css">
</head>
<body>
<header class="ih"><div class="wrap">
<a class="ih-brand" href="{P}" aria-label="ÉSTÉ Glow, на главную">{logo(P)}</a>
<nav class="ih-nav" aria-label="Разделы сайта">{nav}</nav>
<a class="ih-kont{' on' if on == 'kontakty' else ''}" href="{P}kontakty/">Контакты</a>
<a class="ih-tel" href="tel:{TEL}">+7 906 075 89 38</a>
<a class="ih-cta js-zapis" href="{P}kontakty/">Записаться</a>
<a class="ih-call" href="tel:{TEL}" aria-label="Позвонить в клинику">{svg(I_TEL)}</a>
<button class="ih-menu js-menu" type="button" aria-haspopup="dialog" aria-controls="menu">Меню</button>
</div></header>
<main>
<div class="wrap"><nav class="bc" aria-label="Навигационная цепочка">{bc}</nav></div>
{body}
</main>
<footer class="if"><div class="wrap">
<div class="if-l"><a href="{P}" aria-label="ÉSTÉ Glow, на главную">{logo(P)}</a>
<nav aria-label="Страницы сайта"><a href="{P}uslugi/">Услуги</a><a href="{P}vrachi/">Врачи</a><a href="{P}ceny/">Цены</a><a href="{P}#kejsy">Наши работы</a><a href="{P}otzyvy/">Отзывы</a><a href="{P}o-klinike/">О клинике</a><a href="{P}kontakty/">Контакты</a></nav></div>
<div class="if-r"><a class="t" href="tel:{TEL}">{TEL_H}</a><p>{E(ADDR)}<br>{E(METRO)} · {E(HOURS)}</p></div>
<div class="if-lg"><span>ÉSTÉ Glow · стоматология эстетики</span><span>© 2026, {E(ORG)} · ИНН {INN} · ОГРН {OGRN}</span><a href="{P}dokumenty/">Лицензия № {LIC}</a><a href="{P}politika/">Политика обработки персональных данных</a><span class="warn">Имеются противопоказания, необходима консультация специалиста</span></div>
</div></footer>
<nav class="mtb" aria-label="Разделы и запись">{mtb}<a class="z js-zapis" href="{P}kontakty/"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>Запись</a></nav>
<div class="sc" aria-hidden="true"><i></i></div>
<div class="im" id="menu" role="dialog" aria-modal="true" aria-label="Меню" hidden><div class="im-p">
<div class="im-h"><a href="{P}" aria-label="На главную">{logo(P)}</a><button class="im-x" type="button" data-x aria-label="Закрыть меню">{X_SVG}</button></div>
<nav aria-label="Меню"><a href="{P}">Главная</a><a href="{P}uslugi/">Услуги</a><div class="sv">{sv}</div><a href="{P}vrachi/">Врачи</a><a href="{P}ceny/">Цены</a><a href="{P}#kejsy">Наши работы</a><a href="{P}otzyvy/">Отзывы</a><a href="{P}o-klinike/">О клинике</a><a href="{P}kontakty/">Контакты</a><a href="{P}dokumenty/">Документы</a></nav>
<div class="im-f"><a class="tel" href="tel:{TEL}">{TEL_H}</a><p>{E(ADDR)}<br>{E(METRO)} · {E(HOURS)}</p>{btn('Записаться на консультацию', P + 'kontakty/', I_CAL, 'btn js-zapis')}</div>
</div></div>
<div class="zp" id="zapis" role="dialog" aria-modal="true" aria-labelledby="zp-h" hidden><div class="zp-c">
<button class="zp-x" type="button" data-x aria-label="Закрыть">{X_SVG}</button>
<h2 id="zp-h">Запись на консультацию</h2>
<p>Первая консультация с планом лечения бесплатная. Позвоните или напишите, администратор подберёт удобное время.</p>
{zp_buttons()}
<p class="zp-f">{E(ADDR)}<br>{E(METRO)} · 9:00–21:00</p>
</div></div>
<script src="{P}assets/inner.js"></script>
</body>
</html>
'''


def write(path, content):
    f = os.path.join(ROOT, path, 'index.html')
    os.makedirs(os.path.dirname(f), exist_ok=True)
    open(f, 'w', encoding='utf-8').write(content)
    return path


def cta(P, title='Запись на консультацию', text='Первая консультация с планом лечения бесплатная. Позвоните или напишите, администратор подберёт удобное время.'):
    return f'<section class="cta"><div class="wrap"><div class="cta-c"><div><h2>{title}</h2><p>{text}</p></div>{zp_buttons()}</div></div></section>'


def sec(title, inner, sub=''):
    s = f'<p>{sub}</p>' if sub else ''
    return f'<section class="sec"><div class="wrap"><div><h2>{title}</h2>{s}</div><div>{inner}</div></div></section>'


def ul(items, cls='chk'):
    return f'<ul class="{cls}">' + ''.join(f'<li>{E(i)}</li>' for i in items) + '</ul>'


def prices_ul(rows):
    return '<ul class="pr">' + ''.join(f'<li><span>{E(n)}</span><span>{E(p)}</span></li>' for n, p in rows) + '</ul>'


def faq(items):
    return '<div class="faq">' + ''.join(f'<details><summary>{E(q)}<i aria-hidden="true"></i></summary><p>{E(a)}</p></details>' for q, a in items) + '</div>'


def doc_card(P, k):
    d = DOCTORS[k]
    return (f'<a class="dc" href="{P}vrachi/{k}/">{pic(P, d["av"], "", "96px")}'
            f'<div><b>{E(d["name"])}</b><small>{E(d["short"])}, с {d["since"]} года</small><em>О враче</em></div></a>')


def hero(P, h1, lead, img, pos, alt, price=None, sub='', acts=None, price_label='Стоимость'):
    pr = f'<p class="price">{price_label} <b>{E(price)}</b></p>' if price else ''
    sb = f'<p class="sub">{E(sub)}</p>' if sub else ''
    a = acts if acts is not None else (btn('Записаться', P + 'kontakty/', I_CAL, 'btn js-zapis') + btn('Позвонить', 'tel:' + TEL, I_TEL, 'btn o'))
    return (f'<section class="wrap ph"><div><h1>{E(h1)}</h1>{sb}<p class="lead">{E(lead)}</p>{pr}<div class="acts">{a}</div></div>'
            f'<figure class="ph-img">{pic(P, img, E(alt), "(max-width: 900px) 100vw, 46vw", eager=True, style="object-position:" + pos)}</figure></section>')


def service_page(s):
    P = '../'
    body = hero(P, s['h1'], s['lead'], s['img'], s['pos'], ALT.get(s['img'], s['title']), s['price'])
    body += sec('Кому подходит', ul(s['who']))
    body += sec('Как проходит лечение', '<ol class="steps">' + ''.join(f'<li><b>{E(t)}</b><p>{E(x)}</p></li>' for t, x in s['steps']) + '</ol>')
    body += sec('Цены', prices_ul(s['prices']) + f'<p class="pr-note"><a href="{P}ceny/" class="u">Все цены клиники</a> · консультация с планом лечения бесплатная</p>',
                'Точную стоимость врач называет в плане лечения, до начала работы')
    if s['doctors']:
        body += sec('Врач' if len(s['doctors']) == 1 else 'Врачи', ''.join(doc_card(P, k) for k in s['doctors']))
    body += sec('Вопросы', faq(s['faq']))
    body += cta(P)
    body += sec('Смотрите также', '<div class="rel">' + ''.join(f'<a href="{P}{r}/">{E(SVC[r]["title"])}</a>' for r in s['related']) + '</div>')
    title = f'{s["title"]} в Москве — ÉSTÉ Glow, стоматология эстетики'
    desc = f'{s["title"]} в ÉSTÉ Glow на Хорошёвском шоссе, м. Полежаевская. {s["lead"].split(". ")[0]}. Цена {s["price"]}.'
    return write(s['slug'], page(s['slug'] + '/', title, desc, body, [('Услуги', 'uslugi/'), (s['title'], '')], 'uslugi'))


def doctor_page(k):
    d = DOCTORS[k]
    P = '../../'
    acts = btn('Записаться к врачу', P + 'kontakty/', I_CAL, 'btn js-zapis') + btn('Позвонить', 'tel:' + TEL, I_TEL, 'btn o')
    body = hero(P, d['name'], d['lead'], d['photo'], d['pos'], f'{d["short"].capitalize()} {d["name"]}', f'с {d["since"]} года', d['role'], acts, 'Стаж')
    body += sec('Чем занимается', ul(d['does']))
    body += sec('Образование', ul(d['edu']))
    if d['courses']:
        body += sec('Курсы и обучение', ul(d['courses']))
    body += sec('Услуги', '<div class="rel">' + ''.join(f'<a href="{P}{r}/">{E(SVC[r]["title"])}</a>' for r in d['services']) + '</div>')
    if d['prodoctorov']:
        body += sec('Отзывы', f'<ul class="pr"><li><span>ПроДокторов</span><span>{E(d["rating"])}</span></li></ul><p class="pr-note"><a href="{d["prodoctorov"]}" target="_blank" rel="noopener">Читать отзывы о враче на ПроДокторов</a></p>')
    elif d['rating']:
        body += sec('Отзывы', f'<p class="pr-note">{E(d["rating"])}</p>')
    if d.get('wide_title'):  # вертикальный портрет: отдельный блок 4:5, лицо и плечи целиком
        body += sec(E(d['wide_title']), f'<figure class="ph-img dp">{pic(P, d["wide"], E(d["wide_alt"]), "(max-width: 900px) 100vw, 520px", style="object-position:50% 0%")}</figure>')
    else:
        body += f'<section class="sec"><div class="wrap"><figure class="full ph-img" style="aspect-ratio:16/9">{pic(P, d["wide"], E(d["name"]) + " за работой", "(max-width: 900px) 100vw, 1200px", style="object-position:50% 35%")}</figure></div></section>'
    body += cta(P, f'Запись к врачу', f'Позвоните или напишите, администратор подберёт время приёма. Первая консультация с планом лечения бесплатная.')
    title = f'{d["full"]}, {d["short"]} — ÉSTÉ Glow'
    desc = f'{d["full"]}, {d["short"]} в ÉSTÉ Glow, Москва, м. Полежаевская. Стаж с {d["since"]} года.'
    return write(f'vrachi/{k}', page(f'vrachi/{k}/', title, desc, body, [('Врачи', 'vrachi/'), (d['name'], '')], 'vrachi'))


def doctors_index():
    P = '../'
    cards = ''.join(f'<a href="{P}vrachi/{k}/"><figure>{pic(P, DOCTORS[k]["photo"], E(DOCTORS[k]["name"]), "(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 25vw", style="object-position:" + DOCTORS[k]["pos"])}</figure>'
                    f'<div><b>{E(DOCTORS[k]["name"])}</b><small>{E(DOCTORS[k]["short"])}</small><span>с {DOCTORS[k]["since"]} года</span></div></a>' for k in DOC_ORDER)
    body = (f'<section class="wrap ph" style="grid-template-columns:1fr"><div><h1>Врачи ÉSTÉ</h1><p class="lead">Четыре врача ведут пациента по одному плану: ортопед, ортодонт, терапевт и хирург-имплантолог. '
            f'Главный врач Ольга Куря участвует в плане лечения каждого пациента.</p></div></section>'
            f'<section class="sec"><div class="wrap"><div class="full dg">{cards}</div></div></section>' + cta(P))
    return write('vrachi', page('vrachi/', 'Врачи — ÉSTÉ Glow, стоматология эстетики в Москве', 'Врачи ÉSTÉ Glow: врач-стоматолог-ортопед, врач-ортодонт, врач-стоматолог-терапевт и врач-стоматолог-хирург, имплантолог.', body, [('Врачи', '')], 'vrachi'))


def services_index():
    P = '../'
    out = ''
    for g in GROUPS:
        items = [s for s in SERVICES if s['group'] == g]
        if not items:
            continue
        out += sec(g, '<div class="sg">' + ''.join(f'<a href="{P}{s["slug"]}/"><span>{E(s["title"])}</span><span>{E(s["price"])}</span></a>' for s in items) + '</div>')
    body = (f'<section class="wrap ph" style="grid-template-columns:1fr"><div><h1>Услуги клиники</h1><p class="lead">Эстетика, протезирование, имплантация, ортодонтия, лечение и гигиена. Первая консультация с планом лечения бесплатная. '
            f'У каждой услуги своя страница: как проходит лечение, кто из врачей ведёт и сколько стоит.</p></div></section>' + out + cta(P))
    return write('uslugi', page('uslugi/', 'Услуги — ÉSTÉ Glow, стоматология эстетики в Москве', 'Услуги ÉSTÉ Glow: виниры, коронки, имплантация, All-on-4, хирургия, брекеты, элайнеры, лечение каналов под микроскопом, гигиена, отбеливание, детская стоматология.', body, [('Услуги', '')], 'uslugi'))


OK_BLOCK = ('<div class="ok-g full">'
            '<div><b>Консультация бесплатно</b><span>Осмотр, разбор снимков и план лечения с ценами по этапам</span></div>'
            '<div><b>Гарантия 1 год</b><span>На лечение, при профессиональной гигиене раз в 4 месяца</span></div>'
            '<div><b>Оплата частями</b><span>Можно платить по этапам или оформить рассрочку банка</span></div>'
            '<div><b>Налоговый вычет</b><span>Выдаём документы, чтобы вернуть часть налога за лечение</span></div></div>')


def prices_page():
    P = '../'
    groups = ''.join(f'<div><h3>{E(g)}</h3>{prices_ul(rows)}</div>' for g, rows in PRICES)
    body = (f'<section class="wrap ph" style="grid-template-columns:1fr"><div><h1>Цены</h1><p class="lead">Цены по прайсу клиники. Точную стоимость врач называет в плане лечения, по этапам, до начала работы. '
            f'Первая консультация с планом лечения бесплатная.</p></div></section>'
            f'<section class="sec"><div class="wrap"><div class="full pr-g">{groups}</div></div></section>'
            f'<section class="sec"><div class="wrap"><div><h2>Оплата и гарантии</h2></div><div></div>{OK_BLOCK}</div></section>' + cta(P))
    return write('ceny', page('ceny/', 'Цены — ÉSTÉ Glow, стоматология эстетики в Москве', 'Цены ÉSTÉ Glow: имплантация от 50 000 ₽, виниры E.max от 72 000 ₽, брекеты 70 000 ₽ за челюсть, гигиена от 15 000 ₽. Консультация с планом лечения бесплатная.', body, [('Цены', '')], 'ceny'))


def about_page():
    P = '../'
    eq = ['Микроскоп Zumax для лечения каналов', 'Компьютерный томограф, ортопантомограф и прицельные снимки', 'Интраоральный 3D-сканер Panda: цифровой слепок без слепочной массы',
          'Сканер лица Ray Face для цифрового планирования улыбки', 'Система отбеливания Philips Zoom 4']
    gal = ''.join(f'<figure>{pic(P, f, E(a), "(max-width: 900px) 50vw, 33vw")}</figure>' for f, a in [
        ('r-int-resepshen.jpg', 'Ресепшен ÉSTÉ'), ('r-int-kabinet.jpg', 'Кабинет ÉSTÉ'), ('r-int-lestnica.jpg', 'Лестница на второй этаж, знак ÉSTÉ'),
        ('r-int-stol.jpg', 'Кабинет: рабочее место врача'), ('r-int-kt.jpg', 'Кабинет диагностики'), ('r-int-holl.jpg', 'Холл ÉSTÉ')])
    body = hero(P, 'О клинике ÉSTÉ Glow', 'Оттенок и форму зубов врач подбирает под ваше лицо. Сначала лечим зубы и дёсны, потом меняем эстетику.',
                'r-komanda.jpg', '50% 30%', 'Врачи ÉSTÉ у знака клиники', sub='Там, где медицина становится искусством')
    body += sec('Как мы работаем', '<div class="tx"><p>Сначала план, потом лечение. Пациент видит будущую улыбку на цифровой модели до начала работ, а врачи ведут его по одному плану: ортопед, ортодонт, терапевт и хирург-имплантолог.</p>'
                '<p>Главный врач Ольга Куря участвует в плане лечения каждого пациента, чтобы в нём сходились эстетика, прикус и здоровье зубов.</p></div>')
    body += sec('Оборудование', ul(eq))
    body += f'<section class="sec"><div class="wrap"><div><h2>Клиника</h2><p>{E(ADDR)}, {E(METRO)}</p></div><div></div><div class="full gal">{gal}</div></div></section>'
    body += sec('Врачи', ''.join(doc_card(P, k) for k in DOC_ORDER))
    body += cta(P)
    return write('o-klinike', page('o-klinike/', 'О клинике — ÉSTÉ Glow, стоматология эстетики в Москве', 'ÉSTÉ Glow — стоматология эстетики на Хорошёвском шоссе, м. Полежаевская. Цифровое планирование улыбки, микроскоп, КТ и 3D-сканер в клинике.', body, [('О клинике', '')], 'o-klinike'))


def contacts_page():
    P = '../'
    ext = ' target="_blank" rel="noopener"'
    kv = (f'<dl class="kv"><dt>Адрес</dt><dd>{E(ADDR)}</dd><dt>Метро</dt><dd>Полежаевская</dd><dt>Часы работы</dt><dd>{E(HOURS)}</dd>'
          f'<dt>Телефон</dt><dd><a href="tel:{TEL}">{TEL_H}</a></dd><dt>Telegram и WhatsApp</dt><dd>на этот же номер</dd></dl>')
    acts = (btn('Позвонить', 'tel:' + TEL, I_TEL) + btn('Написать в Telegram', TG, I_TG, 'btn o', ext) + btn('Написать в WhatsApp', WA, I_WA, 'btn o', ext)
            + btn('Маршрут в Яндекс Картах', MAPS, I_PIN, 'btn o', ext))
    body = hero(P, 'Контакты', 'Клиника на втором этаже жилого комплекса на Хорошёвском шоссе, рядом с метро Полежаевская. Приём по записи.', 'r-zdanie.jpg', '50% 70%', 'Здание клиники на Хорошёвском шоссе', acts=acts)
    body += sec('Как нас найти', kv)
    gal = ''.join(f'<figure>{pic(P, f, E(a), "(max-width: 900px) 50vw, 33vw", style="object-position:" + p)}</figure>' for f, a, p in [
        ('r-zdanie.jpg', 'Здание на Хорошёвском шоссе', '50% 70%'), ('r-int-vhod.jpg', 'Второй этаж, вход в ÉSTÉ', '50% 40%'), ('r-int-resepshen.jpg', 'Ресепшен ÉSTÉ', '50% 50%')])
    body += f'<section class="sec"><div class="wrap"><div><h2>Вход</h2><p>Поднимитесь на второй этаж: на реечной стене знак ÉSTÉ.</p></div><div></div><div class="full gal">{gal}</div></div></section>'
    body += cta(P)
    return write('kontakty', page('kontakty/', 'Контакты — ÉSTÉ Glow, Хорошёвское шоссе, м. Полежаевская', f'ÉSTÉ Glow: {ADDR}, {METRO}. Телефон {TEL_H}, Telegram и WhatsApp. Часы работы 9:00–21:00.', body, [('Контакты', '')], 'kontakty'))


def reviews_page():
    P = '../'
    ext = ' target="_blank" rel="noopener"'
    rows = ''
    for k in DOC_ORDER:
        d = DOCTORS[k]
        if d['prodoctorov']:
            rows += f'<li><span><a href="{d["prodoctorov"]}"{ext}>{E(d["name"])}</a>, {E(d["short"])}</span><span>{E(d["rating"])}</span></li>'
        elif d['rating']:
            rows += f'<li><span>{E(d["name"])}, {E(d["short"])}</span><span>{E(d["rating"])}</span></li>'
    body = (f'<section class="wrap ph" style="grid-template-columns:1fr"><div><h1>Отзывы пациентов</h1><p class="lead">Отзывы о врачах ÉSTÉ пациенты оставляют на независимых площадках. '
            f'Читайте их там, где их написали.</p><div class="acts">{btn("Клиника в Яндекс Картах", MAPS, I_PIN, "btn", ext)}</div></div></section>')
    body += sec('Отзывы о врачах', f'<ul class="pr">{rows}</ul>')
    body += sec('Врачи', ''.join(doc_card(P, k) for k in DOC_ORDER))
    body += cta(P)
    return write('otzyvy', page('otzyvy/', 'Отзывы пациентов — ÉSTÉ Glow', 'Отзывы о врачах ÉSTÉ Glow на ПроДокторов и в Яндекс Картах.', body, [('Отзывы', '')], 'otzyvy'))


def docs_page():
    P = '../'
    kv = (f'<dl class="kv"><dt>Полное наименование</dt><dd>Общество с ограниченной ответственностью «ЭСТЕ-СТОМАТОЛОГИЯ ЭСТЕТИКИ»</dd>'
          f'<dt>Сокращённое наименование</dt><dd>{E(ORG)}</dd><dt>ИНН</dt><dd>{INN}</dd><dt>ОГРН</dt><dd>{OGRN}</dd>'
          f'<dt>Адрес осуществления деятельности</dt><dd>{E(ADDR)}</dd>'
          f'<dt>Лицензия на медицинскую деятельность</dt><dd>№ {LIC} от {LIC_DATE}</dd>'
          f'<dt>Режим работы</dt><dd>{E(HOURS)}</dd><dt>Телефон</dt><dd><a href="tel:{TEL}">{TEL_H}</a></dd></dl>')
    body = (f'<section class="wrap ph" style="grid-template-columns:1fr"><div><h1>Документы и лицензия</h1><p class="lead">Сведения о медицинской организации. Лицензию можно проверить в едином реестре лицензий на сайте Росздравнадзора по номеру.</p></div></section>')
    body += sec('Сведения о клинике', kv)
    body += sec('Документы', '<div class="tx"><ul>'
                f'<li><a href="{P}politika/">Политика обработки персональных данных</a></li>'
                f'<li><a href="{P}ceny/">Цены на услуги</a></li>'
                f'<li><a href="{P}vrachi/">Врачи: образование и специальность</a></li></ul></div>')
    return write('dokumenty', page('dokumenty/', 'Документы и лицензия — ÉSTÉ Glow', f'Сведения о медицинской организации {ORG}: ИНН, ОГРН, лицензия № {LIC}.', body, [('Документы и лицензия', '')]))


def policy_page():
    P = '../'
    t = f'''<div class="tx">
<p>Редакция от 18.12.2026.</p>
<h2>Общие положения</h2>
<p>Политика определяет, как {E(ORG)} (далее — клиника, оператор) обрабатывает и защищает персональные данные пациентов и посетителей сайта. Политика составлена по Федеральному закону от 27.07.2006 № 152-ФЗ «О персональных данных».</p>
<h2>Оператор</h2>
<p>{E(ORG)}, ИНН {INN}, ОГРН {OGRN}. Адрес: {E(ADDR)}. Телефон: <a href="tel:{TEL}">{TEL_H}</a>.</p>
<h2>Какие данные мы обрабатываем</h2>
<ul><li>Имя и номер телефона, которые вы сообщаете при записи по телефону или в мессенджерах.</li>
<li>Сведения, которые вы сами сообщаете в сообщении, например удобное время визита.</li>
<li>Данные медицинской документации — при оказании медицинских услуг, в рамках врачебной тайны.</li></ul>
<p>На сайте нет форм, через которые собираются персональные данные.</p>
<h2>Цели обработки</h2>
<ul><li>Запись на приём и связь с вами по вопросам записи.</li><li>Оказание медицинских услуг и ведение медицинской документации.</li><li>Исполнение требований законодательства Российской Федерации.</li></ul>
<h2>Основания обработки</h2>
<p>Ваше согласие, договор на оказание платных медицинских услуг и требования законодательства. Данные о здоровье обрабатывают медицинские работники, обязанные сохранять врачебную тайну.</p>
<h2>Хранение и защита</h2>
<p>Клиника хранит данные не дольше, чем требуют цели обработки и сроки хранения медицинской документации, и принимает правовые, организационные и технические меры для их защиты от неправомерного доступа, изменения и распространения.</p>
<p>Клиника не передаёт персональные данные третьим лицам без вашего согласия, кроме случаев, предусмотренных законом.</p>
<h2>Ваши права</h2>
<p>Вы можете узнать, какие ваши данные обрабатываются, потребовать их уточнения, блокирования или удаления, отозвать согласие на обработку. Для этого обратитесь в клинику по адресу или телефону, указанным выше.</p>
<h2>Сайт</h2>
<p>Сайт может сохранять в браузере технические настройки отображения. Они не содержат персональных данных.</p>
<h2>Изменения политики</h2>
<p>Клиника может обновлять политику. Действующая редакция всегда опубликована на этой странице.</p>
</div>'''
    body = (f'<section class="wrap ph" style="grid-template-columns:1fr"><div><h1>Политика обработки персональных данных</h1></div></section>'
            f'<section class="sec"><div class="wrap"><div></div>{t}</div></section>')
    return write('politika', page('politika/', 'Политика обработки персональных данных — ÉSTÉ Glow', f'Политика обработки персональных данных {ORG}.', body, [('Политика обработки персональных данных', '')]))


if __name__ == '__main__':
    done = [service_page(s) for s in SERVICES]
    done += [doctor_page(k) for k in DOC_ORDER]
    done += [doctors_index(), services_index(), prices_page(), about_page(), contacts_page(), reviews_page(), docs_page(), policy_page()]
    print(len(done), 'страниц:', ' '.join(done))
