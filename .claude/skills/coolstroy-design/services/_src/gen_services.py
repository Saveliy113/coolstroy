#!/usr/bin/env python3
"""Generate draft service pages for the Coolstroy design system preview."""
import json, os, re, sys, html

ROOT = sys.argv[1]  # .claude/skills/coolstroy-design
OUT = os.path.join(ROOT, "services")
os.makedirs(OUT, exist_ok=True)
landing = open(os.path.join(ROOT, "landing-v2.html"), encoding="utf-8").read()

def block(start, end_line_start):
    a = landing.index(start)
    b = landing.index(end_line_start, a)
    b = landing.index("\n", b) + 1
    return landing[a:b]

root_css = block(":root {", ".link {")
topbar_css = block(".topbar {", ".menu-btn:hover")
footer_css = block(".footer {", ".level.is-level .lvl-cta")
laser_css = block(".laser {", "@keyframes laser-sweep")
dim_css = block(".dim {", ".dim-y > span b")
price_css = block(".price-row {", ".unit {")

page_css = r"""
/* ── SERVICE PAGE ─────────────────────────────── */
.page-top .topbar { margin: var(--space-md) 0 0; background: var(--surface1); }
.laser::after { content: attr(data-label); }
section { padding: var(--space-3xl) 0; }
.crumbs { display: flex; flex-wrap: wrap; gap: 8px; margin: var(--space-xl) 0 var(--space-lg); font-size: 13px; color: var(--text3); }
.crumbs a { color: var(--text2); text-decoration: none; }
.crumbs a:hover { color: var(--text1); text-decoration: underline; text-decoration-color: var(--accent); text-decoration-thickness: 2px; text-underline-offset: 3px; }
.svc-hero { display: grid; grid-template-columns: 1.05fr 1fr; gap: var(--space-2xl); align-items: center; padding: 0 0 var(--space-3xl); }
.svc-hero h1 { font: 700 clamp(40px, 5.4vw, 72px)/0.95 var(--font-display); text-transform: uppercase; margin-bottom: var(--space-lg); }
.svc-hero .lead { font-size: 18px; }
.price-big { display: flex; align-items: baseline; flex-wrap: wrap; gap: 10px; margin: var(--space-xl) 0; padding: var(--space-md) 0; border-top: 1.5px solid var(--text1); border-bottom: 1px solid var(--border-visible); }
.price-big .p-from { font-size: 15px; color: var(--text2); }
.price-big b { font: 800 clamp(44px, 5vw, 60px)/1 var(--font-display); font-variant-numeric: tabular-nums; }
.price-big .p-unit { font: 600 18px/1 var(--font-display); text-transform: uppercase; }
.price-big .p-note { margin-left: auto; font-size: 13px; color: var(--text2); max-width: 24ch; text-align: right; }
.hero-actions { display: flex; gap: var(--space-md); flex-wrap: wrap; }
.svc-visual { position: relative; padding: 36px 0 0 36px; isolation: isolate; }
.svc-visual .dim-y { bottom: 0; }
.svc-photo { position: relative; aspect-ratio: 4 / 4.6; border-radius: var(--radius-component); background: var(--surface2); box-shadow: 0 0 0 8px var(--text1); }
.svc-photo img { width: 100%; height: 100%; object-fit: cover; border-radius: var(--radius-component); }
.spec { position: absolute; left: 8px; bottom: 28px; z-index: 4; padding: 14px 18px; border-radius: var(--radius-component); background: var(--text1); color: var(--inverse-text); box-shadow: var(--shadow-2); }
.spec b { display: block; font: 800 34px/1 var(--font-display); color: var(--accent); text-transform: uppercase; }
.spec span { font-size: 13px; color: var(--text4); }
.facts { display: grid; grid-template-columns: repeat(3, 1fr); border: 1.5px solid var(--text1); border-radius: var(--radius-component); overflow: hidden; }
.fact { padding: var(--space-lg); display: flex; flex-direction: column; gap: 6px; }
.fact + .fact { border-left: 1px solid var(--border-visible); }
.fact b { font: 700 28px/1 var(--font-display); text-transform: uppercase; }
.fact span { font-size: 14px; color: var(--text2); }
.sec-head { display: flex; justify-content: space-between; align-items: flex-end; gap: var(--space-lg); margin-bottom: var(--space-2xl); }
.prose { display: grid; grid-template-columns: 1fr 1.4fr; gap: var(--space-2xl); }
.prose p { font-size: 17px; color: var(--text2); }
.prose p + p { margin-top: var(--space-md); }
.prose p b { color: var(--text1); font-weight: 600; }
.steps { display: grid; grid-template-columns: repeat(var(--n, 5), 1fr); border-top: 2px solid var(--text1); }
.step { position: relative; padding: var(--space-lg) var(--space-lg) 0 0; }
.step::before { content: ""; position: absolute; left: 0; top: -7px; width: 12px; height: 12px; background: var(--accent); box-shadow: 0 0 0 3px var(--background); }
.step .n { font: 800 48px/1 var(--font-display); color: transparent; -webkit-text-stroke: 1.5px var(--text3); font-variant-numeric: tabular-nums; }
.step h3 { font: 600 18px/1.15 var(--font-display); text-transform: uppercase; margin: var(--space-md) 0 var(--space-sm); }
.step p { font-size: 14px; color: var(--text2); }
.gallery { display: grid; grid-template-columns: 2fr 1fr 1fr; grid-auto-rows: 240px; gap: var(--space-md); }
.gallery figure { position: relative; margin: 0; overflow: hidden; border-radius: var(--radius-component); background: var(--surface2); }
.gallery figure:first-child { grid-row: span 2; }
.gallery figure:nth-child(4) { grid-column: span 2; }
.gallery img { width: 100%; height: 100%; object-fit: cover; transition: transform 600ms var(--ease); }
.gallery figure:hover img { transform: scale(1.04); }
.gallery figcaption { position: absolute; left: 8px; bottom: 8px; padding: 6px 8px; border-radius: var(--radius-control); background: var(--background); font: 600 12px/1 var(--font-display); letter-spacing: 0.06em; text-transform: uppercase; }
.price-wrap { display: grid; grid-template-columns: 1fr 1.4fr; gap: var(--space-2xl); align-items: start; }
.price-list { border-top: 1.5px solid var(--text1); }
.price-list .price-row { padding: 14px 0; font-size: 16px; }
.price-list .price-row:last-child { border-bottom: 1px solid var(--border); }
.price-wrap .note { margin-top: var(--space-md); font-size: 13px; color: var(--text3); }
.faq details { border-top: 1px solid var(--border-visible); }
.faq details:last-child { border-bottom: 1px solid var(--border-visible); }
.faq summary { list-style: none; display: flex; justify-content: space-between; align-items: center; gap: var(--space-lg); padding: 20px 0; cursor: pointer; font: 600 19px/1.2 var(--font-display); text-transform: uppercase; }
.faq summary::-webkit-details-marker { display: none; }
.faq summary::after { content: "+"; flex: none; width: 32px; height: 32px; display: grid; place-items: center; border-radius: 50%; background: var(--surface1); font: 500 22px/1 var(--font-body); transition: transform var(--duration-base) var(--ease), background var(--duration-base) var(--ease); }
.faq details[open] summary::after { transform: rotate(45deg); background: var(--accent); }
.faq details p { padding: 0 0 22px; max-width: 72ch; color: var(--text2); }
.related { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-md); }
.rel { display: flex; flex-direction: column; gap: var(--space-md); padding: var(--space-lg); border: 1px solid var(--border-visible); border-radius: var(--radius-component); text-decoration: none; color: var(--text1); transition: background var(--duration-base) var(--ease), color var(--duration-base) var(--ease); }
.rel h3 { font: 600 20px/1.15 var(--font-display); text-transform: uppercase; }
.rel .r-foot { display: flex; justify-content: space-between; align-items: baseline; margin-top: auto; padding-top: var(--space-md); border-top: 1px solid var(--border); font-size: 14px; color: var(--text2); }
.rel .r-foot b { font: 600 20px/1 var(--font-display); color: var(--text1); }
.rel:hover { background: var(--inverse-bg); color: var(--inverse-text); }
.rel:hover .r-foot { border-top-color: var(--inverse-line); color: var(--text4); }
.rel:hover .r-foot b { color: var(--inverse-text); }
.cta-band { margin: var(--space-xl) 0 0; border-radius: var(--radius-panel); background: var(--inverse-bg); color: var(--inverse-text); padding: var(--space-3xl); display: grid; grid-template-columns: 1.2fr 1fr; gap: var(--space-2xl); align-items: center; }
.cta-band .h2 { margin-bottom: var(--space-md); }
.cta-band p { color: var(--text4); }
.cta-band .hero-actions { justify-content: flex-end; }
.draft { position: fixed; left: 16px; bottom: 16px; z-index: 100; display: flex; align-items: center; gap: 8px; padding: 8px 12px; border-radius: var(--radius-pill); background: var(--text1); color: var(--inverse-text); font: 500 12px/1 var(--font-body); box-shadow: var(--shadow-2); }
.draft i { color: var(--accent); }
@media (prefers-reduced-motion: reduce) { .laser { animation: none; top: 46%; } .gallery figure:hover img { transform: none; } }
@media (max-width: 1240px) { .tb-icon { display: none; } .nav { gap: var(--space-md); } }
@media (max-width: 1000px) {
  .nav { display: none; } .topbar-right { margin-left: auto; }
  .svc-hero, .prose, .price-wrap, .cta-band { grid-template-columns: 1fr; }
  .svc-visual { max-width: 520px; }
  .steps { grid-template-columns: 1fr 1fr; row-gap: var(--space-xl); border-top: 0; }
  .step { border-top: 2px solid var(--text1); }
  .related { grid-template-columns: 1fr 1fr; }
  .cta-band .hero-actions { justify-content: flex-start; }
  .foot-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 639px) {
  .shell { padding: 0 8px; } .container { padding: 0 var(--space-md); }
  .topbar { height: 56px; padding: 0 5px 0 var(--space-md); }
  .topbar .btn, .tb-divider, .socials { display: none; }
  .menu-btn { width: 46px; height: 46px; font-size: 18px; }
  section { padding: var(--space-2xl) 0; }
  .svc-visual { padding: 28px 0 0 0; } .svc-visual .dim-y { display: none; } .svc-visual .dim-x { left: 0; }
  .price-big .p-note { margin-left: 0; text-align: left; }
  .facts, .steps, .related { grid-template-columns: 1fr; }
  .fact + .fact { border-left: 0; border-top: 1px solid var(--border-visible); }
  .gallery { grid-template-columns: 1fr 1fr; grid-auto-rows: 180px; }
  .gallery figure:first-child { grid-column: span 2; grid-row: span 1; }
  .gallery figure:nth-child(4) { grid-column: span 2; }
  .sec-head { flex-direction: column; align-items: flex-start; }
  .cta-band { padding: var(--space-2xl) var(--space-lg); }
  .hero-actions .btn { width: 100%; justify-content: space-between; }
  .tape-label { right: 8px; padding: 5px 8px; font-size: 11px; }
  .foot-grid > div:first-child { grid-column: 1 / -1; }
  .level { margin: var(--space-xl) var(--space-sm) var(--space-sm); padding: 0 var(--space-md); height: 56px; }
  .lvl-brand { display: none; }
  .vial { position: relative; left: auto; top: auto; transform: none; width: auto; flex: 1; max-width: 140px; }
}
"""

css = ("* { box-sizing: border-box; margin: 0; padding: 0; }\n"
       "body { background: var(--background); color: var(--text1); font: 400 16px/1.55 var(--font-body); -webkit-font-smoothing: antialiased; overflow-x: hidden; }\n"
       "img { display: block; max-width: 100%; }\n"
       ".shell { max-width: 1360px; margin: 0 auto; padding: 0 var(--space-md); }\n"
       ".container { width: 100%; max-width: 1120px; margin: 0 auto; padding: 0 var(--space-xl); }\n")
shared_type = block(".eyebrow {", ".link {")
full_css = "/* Generated from landing-v2.html + service page styles. Draft preview. */\n" + root_css.split(".eyebrow {")[0] + css + shared_type + topbar_css + laser_css + dim_css + price_css + footer_css + page_css
# root_css block starts at :root and runs to .link; keep only :root{...}
root_only = landing[landing.index(":root {"):landing.index("}\n", landing.index(":root {")) + 2]
full_css = "/* Generated from landing-v2.html + service page styles. Draft preview. */\n" + root_only + css + shared_type + topbar_css + laser_css + dim_css + price_css + footer_css + page_css
open(os.path.join(OUT, "service.css"), "w", encoding="utf-8").write(full_css)

PHONE = "+7 771 981 00 51"
PHONE_HTML = "+7&nbsp;771&nbsp;981&nbsp;00&nbsp;51"
WA = "https://wa.me/77719810051"

def nb(n):  # 1500 -> 1&#8239;500
    s = f"{n:,}".replace(",", "&#8239;")
    return s

PAGES = json.load(open(os.path.join(os.path.dirname(__file__), "services_data.json"), encoding="utf-8"))
by_slug = {p["slug"]: p for p in PAGES}

def esc(t): return html.escape(t, quote=True)

def topbar():
    return f'''  <div class="page-top">
    <header class="topbar">
      <a class="logo" href="../landing-v2.html"><img src="../assets/logo-avatar.jpg" alt=""><span>COOLSTROY</span></a>
      <span class="tb-divider"></span>
      <div class="socials">
        <a href="{WA}" aria-label="WhatsApp"><i class="icon icon-message-circle"></i></a>
        <a href="https://www.instagram.com/coolstroy_ala_kz/" aria-label="Instagram"><i class="icon icon-instagram"></i></a>
      </div>
      <nav class="nav"><a href="index.html">Услуги<i class="icon icon-chevron-down"></i></a><a href="../landing-v2.html#works">Работы</a><a href="../landing-v2.html#prices">Прайс</a><a href="../landing-v2.html#about">О нас</a><a href="#contact">Контакты</a></nav>
      <div class="topbar-right">
        <a class="tb-icon" href="tel:+77719810051" aria-label="Позвонить: {PHONE}" title="{PHONE}"><i class="icon icon-phone"></i></a>
        <a class="btn btn-primary btn-pill" href="#contact">Вызвать на замер<span class="chip"><i class="icon icon-arrow-up-right"></i></span></a>
        <button class="menu-btn" aria-label="Меню"><i class="icon icon-grip"></i></button>
      </div>
    </header>
  </div>'''

def footer():
    nums = "".join(f"<span>{i}</span>" for i in range(1, 61))
    links = "".join(f'<a href="{p["slug"]}.html">{p["short"]}</a>' for p in PAGES)
    return f'''  <footer class="footer" id="contact">
    <div class="tape-measure" aria-hidden="true"><div class="tape-scale">{nums}</div></div>
    <a class="tape-label" href="#contact">Вызвать на замер<i class="icon icon-arrow-right"></i></a>
    <div class="foot-main">
      <div class="container">
        <div class="foot-grid">
          <div><a class="logo" href="../landing-v2.html"><img src="../assets/logo-avatar.jpg" alt=""><span>COOLSTROY</span></a><p>Строительная компания. Ремонт квартир, домов и коммерческих помещений в Алматы.</p></div>
          <div class="foot-col"><h4>Услуги</h4>{links}</div>
          <div class="foot-col"><h4>Компания</h4><a href="../landing-v2.html#works">Готовые работы</a><a href="../landing-v2.html#prices">Прайс</a><a href="#">Блог</a><a href="../landing-v2.html#about">О нас</a></div>
          <div class="foot-col"><h4>Связь</h4><a href="{WA}"><i class="icon icon-message-circle"></i>WhatsApp</a><a href="https://www.instagram.com/coolstroy_ala_kz/"><i class="icon icon-instagram"></i>Instagram</a><a href="tel:+77719810051"><i class="icon icon-phone"></i>{PHONE}</a><a href="#"><i class="icon icon-map-pin"></i>Алматы</a></div>
        </div>
        <div class="legal"><span>© 2026 Coolstroy, ИП · Алматы, Казахстан</span><a class="to-top" href="#">Наверх<i class="icon icon-arrow-up"></i></a></div>
      </div>
      <div class="level is-level">
        <span class="lvl-brand" aria-hidden="true">Coolstroy · Алматы</span>
        <span class="vial" aria-hidden="true"><span class="bubble"></span></span>
        <a class="lvl-cta" href="{WA}"><i class="icon icon-message-circle"></i>Написать в WhatsApp</a>
      </div>
    </div>
  </footer>'''

LEVEL_JS = landing[landing.index("<script>\n(() => {\n  const footer"):landing.index("</script>", landing.index("<script>\n(() => {\n  const footer")) + 9]

def price_row(r):
    name, frm, num, unit = r
    if num is None:
        return f'<div class="price-row"><span>{name}</span><span class="leader"></span><span class="unit">{unit}</span></div>'
    f = '<span class="from">от</span>' if frm else ''
    return f'<div class="price-row"><span>{name}</span><span class="leader"></span>{f}<span class="num">{nb(num)}</span><span class="unit">{unit}</span></div>'

def page(p):
    steps = "".join(f'<div class="step"><div class="n">{i+1:02d}</div><h3>{s[0]}</h3><p>{s[1]}</p></div>' for i, s in enumerate(p["steps"]))
    facts = "".join(f'<div class="fact"><b>{f[0]}</b><span>{f[1]}</span></div>' for f in p["facts"])
    gallery = "".join(f'<figure><img src="../assets/{g[0]}.jpg" alt="{esc(g[1])}" loading="lazy"><figcaption>{g[2]}</figcaption></figure>' for g in p["gallery"])
    prose = "".join(f"<p>{t}</p>" for t in p["prose"])
    prices = "".join(price_row(r) for r in p["prices"])
    faq = "".join(f"<details><summary>{q}</summary><p>{a}</p></details>" for q, a in p["faq"])
    rel = ""
    for s in p["related"]:
        r = by_slug[s]
        pr = f'от <b>{nb(r["price"])}</b> {r["unit"]}' if r["price"] else '<b>после замера</b>'
        rel += f'<a class="rel" href="{s}.html"><h3>{r["short"]}</h3><p style="color:inherit;opacity:.75;font-size:14px">{r["card"]}</p><div class="r-foot"><span>{pr}</span><i class="icon icon-arrow-up-right"></i></div></a>'
    laser = f'<span class="laser" data-label="{p["laser"]}" aria-hidden="true"></span>' if p.get("laser") else ""
    if p["price"]:
        price = f'<div class="price-big"><span class="p-from">от</span><b>{nb(p["price"])}</b><span class="p-unit">{p["unit"]}</span><span class="p-note">{p["price_note"]}</span></div>'
    else:
        price = f'<div class="price-big"><b>После замера</b><span class="p-note">{p["price_note"]}</span></div>'
    ld_service = {
        "@context": "https://schema.org", "@type": "Service", "name": p["h1_plain"], "serviceType": p["short"],
        "areaServed": {"@type": "City", "name": "Алматы"},
        "provider": {"@type": "HomeAndConstructionBusiness", "name": "Coolstroy", "telephone": "+77719810051",
                     "address": {"@type": "PostalAddress", "addressLocality": "Алматы", "addressCountry": "KZ"}},
    }
    if p["price"]:
        ld_service["offers"] = {"@type": "Offer", "priceCurrency": "KZT", "price": p["price"],
                                "description": f'от {p["price"]} {p["unit"]}, стоимость работы без материалов'}
    ld_faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
        {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": re.sub("<[^>]+>", "", a)}} for q, a in p["faq"]]}
    ld_crumbs = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Главная", "item": "https://coolstroy.kz/"},
        {"@type": "ListItem", "position": 2, "name": "Услуги", "item": "https://coolstroy.kz/uslugi"},
        {"@type": "ListItem", "position": 3, "name": p["short"], "item": f'https://coolstroy.kz/uslugi/{p["slug"]}'}]}
    ld = "\n".join(f'<script type="application/ld+json">{json.dumps(x, ensure_ascii=False)}</script>' for x in (ld_service, ld_faq, ld_crumbs))
    dims = p["dims"]
    return f'''<!DOCTYPE html>
<html lang="ru" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(p["title"])}</title>
<meta name="description" content="{esc(p["description"])}">
<link rel="canonical" href="https://coolstroy.kz/uslugi/{p["slug"]}">
<meta property="og:title" content="{esc(p["title"])}">
<meta property="og:description" content="{esc(p["description"])}">
<meta property="og:image" content="../assets/{p["hero"]}.jpg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@500;600;700;800&family=Golos+Text:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://unpkg.com/lucide-static@0.469.0/font/lucide.css">
<link rel="stylesheet" href="service.css">
{ld}
</head>
<body>
<div class="shell">
{topbar()}

  <div class="container">
    <nav class="crumbs" aria-label="Хлебные крошки"><a href="../landing-v2.html">Главная</a><span>/</span><a href="index.html">Услуги</a><span>/</span><span>{p["short"]}</span></nav>

    <!-- HERO -->
    <div class="svc-hero">
      <div>
        <div class="eyebrow">Услуга · Алматы</div>
        <h1>{p["h1"]}</h1>
        <p class="lead">{p["lead"]}</p>
        {price}
        <div class="hero-actions">
          <a class="btn btn-primary" href="#contact">Вызвать на замер<span class="chip"><i class="icon icon-arrow-up-right"></i></span></a>
          <a class="btn btn-ghost" href="{WA}">Написать в WhatsApp<span class="chip"><i class="icon icon-message-circle"></i></span></a>
        </div>
      </div>
      <div class="svc-visual">
        <div class="dim dim-x" aria-hidden="true"><span style="flex:1"><b>{dims[0]}</b></span></div>
        <div class="dim dim-y" aria-hidden="true"><span style="flex:1"><b>{dims[1]}</b></span></div>
        <div class="svc-photo"><img src="../assets/{p["hero"]}.jpg" alt="{esc(p["hero_alt"])}">{laser}</div>
        <div class="spec"><b>{p["spec"][0]}</b><span>{p["spec"][1]}</span></div>
      </div>
    </div>

    <div class="facts">{facts}</div>
  </div>

  <!-- PROSE (SEO text) -->
  <section>
    <div class="container prose">
      <div><div class="eyebrow">Подробно</div><h2 class="h2">{p["prose_h"]}</h2></div>
      <div>{prose}</div>
    </div>
  </section>

  <!-- STEPS -->
  <section>
    <div class="container">
      <div class="sec-head"><div><div class="eyebrow">Как работаем</div><h2 class="h2">Этапы работ</h2></div></div>
      <div class="steps" style="--n:{len(p["steps"])}">{steps}</div>
    </div>
  </section>

  <!-- GALLERY -->
  <section>
    <div class="container">
      <div class="sec-head"><div><div class="eyebrow">Наши объекты</div><h2 class="h2">Фото с объектов</h2></div><a class="link" href="https://www.instagram.com/coolstroy_ala_kz/">Больше в Instagram <i class="icon icon-arrow-up-right"></i></a></div>
      <div class="gallery">{gallery}</div>
    </div>
  </section>

  <!-- PRICES -->
  <section>
    <div class="container price-wrap">
      <div><div class="eyebrow">Прайс</div><h2 class="h2">Цены на работы</h2><p class="lead" style="margin-top:var(--space-md)">Цены за работу, без материалов. Точную сумму считаем после замера и фиксируем в смете.</p></div>
      <div><div class="price-list">{prices}</div><p class="note">Прайс по данным компании. Итог зависит от состояния объекта и объёма.</p></div>
    </div>
  </section>

  <!-- FAQ -->
  <section>
    <div class="container">
      <div class="sec-head"><div><div class="eyebrow">Вопросы</div><h2 class="h2">Частые вопросы</h2></div></div>
      <div class="faq">{faq}</div>
    </div>
  </section>

  <!-- RELATED -->
  <section>
    <div class="container">
      <div class="sec-head"><div><div class="eyebrow">Ещё услуги</div><h2 class="h2">Часто заказывают вместе</h2></div><a class="link" href="index.html">Все услуги <i class="icon icon-arrow-right"></i></a></div>
      <div class="related">{rel}</div>
      <div class="cta-band on-dark">
        <div><h2 class="h2">Вызвать на замер</h2><p>Приедем, замерим, составим смету по пунктам. Работаем по договору, от ИП.</p></div>
        <div class="hero-actions">
          <a class="btn btn-primary" href="tel:+77719810051">{PHONE_HTML}<span class="chip"><i class="icon icon-phone"></i></span></a>
          <a class="btn btn-ghost" href="{WA}">WhatsApp<span class="chip"><i class="icon icon-message-circle"></i></span></a>
        </div>
      </div>
    </div>
  </section>

{footer()}
</div>
<div class="draft"><i class="icon icon-pencil"></i>Черновик: проверить тексты и цены</div>
{LEVEL_JS}
</body>
</html>
'''

for p in PAGES:
    open(os.path.join(OUT, p["slug"] + ".html"), "w", encoding="utf-8").write(page(p))

# index
cards = ""
for i, p in enumerate(PAGES):
    pr = f'от <b>{nb(p["price"])}</b> {p["unit"]}' if p["price"] else '<b>после замера</b>'
    cards += f'<a class="rel" href="{p["slug"]}.html"><span style="font:500 12px/1 var(--font-display);letter-spacing:.08em;color:var(--text3)">{i+1:02d}</span><h3>{p["short"]}</h3><p style="color:inherit;opacity:.75;font-size:14px">{p["card"]}</p><div class="r-foot"><span>{pr}</span><i class="icon icon-arrow-up-right"></i></div></a>'
idx = f'''<!DOCTYPE html>
<html lang="ru" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Услуги по ремонту в Алматы: цены | Coolstroy</title>
<meta name="description" content="Ремонт под ключ, наливной пол, кварцвинил ёлочкой, поклейка обоев, фрески и декор в Алматы. Цены от компании, работа по договору.">
<link href="https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@500;600;700;800&family=Golos+Text:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://unpkg.com/lucide-static@0.469.0/font/lucide.css">
<link rel="stylesheet" href="service.css">
</head>
<body>
<div class="shell">
{topbar()}
  <div class="container">
    <nav class="crumbs" aria-label="Хлебные крошки"><a href="../landing-v2.html">Главная</a><span>/</span><span>Услуги</span></nav>
    <div class="svc-hero" style="grid-template-columns:1fr;padding-bottom:var(--space-2xl)"><div><div class="eyebrow">Услуги · Алматы</div><h1>Услуги и цены</h1><p class="lead">Отдельная страница на каждую услугу: что входит, этапы, фото с объектов, прайс и ответы на вопросы.</p></div></div>
    <div class="related">{cards}</div>
  </div>
  <section></section>
{footer()}
</div>
<div class="draft"><i class="icon icon-pencil"></i>Черновик: проверить тексты и цены</div>
{LEVEL_JS}
</body>
</html>
'''
open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write(idx)
print("ok", [p["slug"] for p in PAGES])
