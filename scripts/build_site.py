#!/usr/bin/env python3
"""Khoozo — scripts/build_site.py

Writes every page of the static site from one shared head, header and
footer, so they never drift apart. Output is plain HTML in the repo root
(GitHub Pages serves it as is; there is no build step on deploy).

    python3 scripts/build_site.py

Edit page content in the PAGES section below, then run the script and
commit the generated .html files. Card data (shop items, projects,
courses, app screens) lives in js/site-data.js.
"""
import html
import os
import re
import subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://platform.khoozo.com"
SHOP = "https://shop.khoozo.com"
# Set to True once shop.khoozo.com is online (also KHOOZO_SHOP_LIVE in js/site-data.js).
# While False, shop buttons stay on this site and products are ordered on WhatsApp.
SHOP_LIVE = False
SHOP_A = f'href="{SHOP}" target="_blank" rel="noopener"' if SHOP_LIVE else 'href="shop.html"'
SHOP_ICON = "fa-arrow-up-right-from-square" if SHOP_LIVE else "fa-arrow-right"
PHONE = "+8801818120900"
PHONE_SHOW = "+88 01818-120900"
WA = "8801818120900"
EMAIL = "support@khoozo.com"
PLAY = "https://play.google.com/store/apps/details?id=com.khoozo.app"
SOCIAL = [
    ("Facebook", "fa-facebook-f", "https://www.facebook.com/khoozo"),
    ("Instagram", "fa-instagram", "https://www.instagram.com/KhoozoDotCom"),
    ("TikTok", "fa-tiktok", "https://www.tiktok.com/@KhoozoDotCom"),
    ("Telegram", "fa-telegram", "https://t.me/KhoozoDotCom"),
    ("LinkedIn", "fa-linkedin-in", "https://www.linkedin.com/company/KhoozoDotCom"),
    ("WhatsApp", "fa-whatsapp", f"https://wa.me/{WA}"),
]

# (page, icon, title, short text) — the "Our Solutions" mega menu and footer
DIVISIONS = [
    ("app.html", "fa-magnifying-glass-location", "Khoozo App", "Post a task, get offers from people nearby"),
    ("shop.html", "fa-bag-shopping", "Khoozo Shop", "Digital products, software and courses"),
    ("it.html", "fa-laptop-code", "IT & Software", "Websites, apps and custom software"),
    ("travel.html", "fa-plane-departure", "Travel & Visa", "Tickets, visas and holiday packages"),
    ("realestate.html", "fa-building", "Real Estate", "Land share and property consultancy"),
    ("training.html", "fa-graduation-cap", "Training & Education", "Career courses with a certificate"),
]
SOLUTION_PAGES = {"solutions.html", "it.html", "travel.html", "realestate.html", "training.html"}


def esc(s):
    return html.escape(s, quote=True)


# ------------------------------------------------------------------ layout
def head(page, title, desc, og_image="assets/logo.png", extra=""):
    url = SITE + "/" + ("" if page == "index.html" else page)
    full_title = title if page == "index.html" else f"{title} | Khoozo"
    return f"""<!DOCTYPE html>
<html lang="en" class="no-js">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(full_title)}</title>
<meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{url}">
<meta name="theme-color" content="#2563EB">
<meta name="google-adsense-account" content="ca-pub-8779372289272533">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Khoozo">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{esc(full_title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:image" content="{SITE}/{og_image}">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{esc(full_title)}">
<meta name="twitter:description" content="{esc(desc)}">
<meta name="twitter:image" content="{SITE}/{og_image}">
<link rel="icon" href="favicon.ico?v=2" sizes="any">
<link rel="icon" type="image/png" sizes="192x192" href="assets/khoozo-icon-192.png?v=2">
<link rel="apple-touch-icon" href="apple-touch-icon.png?v=2">
<link rel="manifest" href="manifest.json">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
<link rel="stylesheet" href="css/site.css?v=3">
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8779372289272533" crossorigin="anonymous"></script>
{extra}</head>
"""


# Khoozo's other sites, linked from the menu, the footer and the matching service pages.
PORTALS = [
    ("https://www.khoozo.com/", "fa-bag-shopping", "Shop"),
    ("https://academy.khoozo.com/", "fa-graduation-cap", "Training"),
    ("https://ota.khoozo.com/", "fa-plane-departure", "Travel"),
    ("https://topnews.khoozo.com/", "fa-newspaper", "News"),
    ("https://blog.khoozo.com/", "fa-pen-nib", "Blog"),
]


def portal_links(icons=True):
    return "".join(
        f'<a href="{u}" target="_blank" rel="noopener">' + (f'<i class="fa-solid {i}" aria-hidden="true"></i> ' if icons else "") + f"{n}</a>"
        for u, i, n in PORTALS
    )


def header(page, solid):
    def link(href, label):
        cur = ' aria-current="page"' if href == page else ""
        return f'<a href="{href}"{cur}>{label}</a>'

    mega = "".join(
        f'<a href="{h}"><span class="mi"><i class="fa-solid {i}" aria-hidden="true"></i></span><span><b>{esc(t)}</b><small>{esc(d)}</small></span></a>'
        for h, i, t, d in DIVISIONS
    )
    sol_cur = " is-current" if page in SOLUTION_PAGES else ""
    return f"""<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header{' is-solid' if solid else ''}">
  <div class="container header-inner">
    <a class="brand" href="index.html"><img src="assets/khoozo-logo-wide.png?v=2" alt="Khoozo (খুঁজো) home" width="149" height="54"></a>
    <nav class="nav" id="mainNav" aria-label="Main">
      {link("index.html", "Home")}
      <div class="nav-drop{sol_cur}">
        <button type="button" aria-expanded="false" aria-controls="megaMenu">Our Solutions <i class="fa-solid fa-chevron-down" aria-hidden="true"></i></button>
        <div class="mega" id="megaMenu">
          {mega}
          <div class="mega-ext">{portal_links()}</div>
          <div class="mega-foot"><span>Not sure which fits? We'll point you the right way.</span><a class="link-arrow" href="solutions.html">All solutions <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a></div>
        </div>
      </div>
      {link("app.html", "Khoozo App")}
      {link("shop.html", "Shop")}
      {link("projects.html", "Projects")}
      {link("about.html", "About Us")}
      {link("contact.html", "Contact")}
      <div class="nav-mobile-foot">
        <a class="btn btn-primary" {SHOP_A}>Visit Khoozo Shop <i class="fa-solid {SHOP_ICON}" aria-hidden="true"></i></a>
        <a class="btn btn-ghost" href="https://wa.me/{WA}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> WhatsApp us</a>
      </div>
    </nav>
    <div class="header-cta">
      <a class="btn btn-primary btn-sm" {SHOP_A}>Visit Shop <i class="fa-solid {SHOP_ICON}" aria-hidden="true"></i></a>
    </div>
    <button class="burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mainNav"><span></span><span></span><span></span></button>
  </div>
</header>
<div class="nav-scrim" aria-hidden="true"></div>
"""


def footer(scripts=("js/site.js",)):
    divs = "".join(f'<a href="{h}">{esc(t)}</a>' for h, _, t, _ in DIVISIONS)
    socials = "".join(
        f'<a href="{u}" target="_blank" rel="noopener" aria-label="{n}"><i class="fa-brands {i}" aria-hidden="true"></i></a>'
        for n, i, u in SOCIAL
    )
    tags = "\n".join(f'<script src="{s}" defer></script>' for s in scripts)
    return f"""<footer class="footer">
  <div class="container footer-grid">
    <div>
      <a class="brand" href="index.html"><img src="assets/khoozo-logo.png?v=2" alt="Khoozo (খুঁজো)" width="94" height="120" loading="lazy"></a>
      <p>One brand, multiple solutions: technology, digital products and business services that make everyday life simpler and help businesses grow.</p>
      <div class="socials">{socials}</div>
    </div>
    <div class="footer-col">
      <h4>Solutions</h4>
      {divs}
    </div>
    <div class="footer-col">
      <h4>Company</h4>
      <a href="about.html">About Us</a>
      <a href="projects.html">Projects</a>
      <a href="contact.html">Contact</a>
      {portal_links(icons=False)}
    </div>
    <div class="footer-col">
      <h4>Get in touch</h4>
      <a href="tel:{PHONE}"><i class="fa-solid fa-phone" aria-hidden="true"></i>&nbsp; {PHONE_SHOW}</a>
      <a href="https://wa.me/{WA}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i>&nbsp; WhatsApp</a>
      <a href="mailto:{EMAIL}"><i class="fa-solid fa-envelope" aria-hidden="true"></i>&nbsp; {EMAIL}</a>
      <span><i class="fa-solid fa-location-dot" aria-hidden="true"></i>&nbsp; Dhaka, Bangladesh</span>
    </div>
  </div>
  <div class="container footer-bottom">
    <span>© <span data-year>2026</span> Khoozo. All rights reserved.</span>
    <span><a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms &amp; Conditions</a></span>
  </div>
</footer>
<a class="fab" href="https://wa.me/{WA}" target="_blank" rel="noopener" aria-label="Chat with Khoozo on WhatsApp"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i></a>
{tags}
</body>
</html>
"""


def page_hero(crumb, eyebrow, title, lede, actions=""):
    return f"""<section class="page-hero">
  <div class="container">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><i class="fa-solid fa-chevron-right" aria-hidden="true"></i><span>{crumb}</span></nav>
    <p class="eyebrow">{eyebrow}</p>
    <h1>{title}</h1>
    <p class="lede">{lede}</p>
    {f'<div class="hero-actions">{actions}</div>' if actions else ''}
  </div>
</section>
"""


def cta(title="Let's Build Something Better Together.", text="Tell us what you need. A real person from our team will reply, usually within one business day.",
        a1=("contact.html", "Contact Us"), a2=("solutions.html", "Explore Our Services")):
    return f"""<section class="section">
  <div class="container">
    <div class="cta-band reveal">
      <div><h2>{title}</h2><p>{text}</p></div>
      <div class="hero-actions"><a class="btn btn-light" href="{a1[0]}">{a1[1]} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a><a class="btn btn-outline-light" href="{a2[0]}">{a2[1]}</a></div>
    </div>
  </div>
</section>
"""


def checks(items):
    return '<ul class="check-list">' + "".join(f'<li><i class="fa-solid fa-check" aria-hidden="true"></i><span>{x}</span></li>' for x in items) + "</ul>"


def fcard(icon, title, text, points=(), href=None, more="Learn more", status=None, feature=False, delay=0, enquire=None):
    st = f'<span class="status {status[0]}">{status[1]}</span>' if status else ""
    pts = ("<ul>" + "".join(f'<li><i class="fa-solid fa-circle" aria-hidden="true"></i><span>{p}</span></li>' for p in points) + "</ul>") if points else ""
    link = f'<a class="link-arrow" href="{href}">{more} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>' if href else ""
    if enquire:
        link = f'<div class="f-links">{link}<a class="f-enquire" href="contact.html?topic={enquire}">Enquire</a></div>'

    return f"""<article class="f-card reveal{' is-feature' if feature else ''}" style="--d:{delay}s">{st}
  <span class="ic"><i class="fa-solid {icon}" aria-hidden="true"></i></span>
  <h3>{title}</h3><p>{text}</p>{pts}{link}
</article>"""


def why(icon, title, text, delay=0):
    return f'<div class="why reveal" style="--d:{delay}s"><span class="ic"><i class="fa-solid {icon}" aria-hidden="true"></i></span><div><h3>{title}</h3><p>{text}</p></div></div>'


def write(name, body):
    with open(os.path.join(ROOT, name), "w", encoding="utf-8") as f:
        f.write(body)


def build(page, title, desc, main, solid=True, scripts=("js/site.js",), og_image="assets/logo.png", extra=""):
    write(page, head(page, title, desc, og_image, extra) + header(page, solid) + f'<main id="main">\n{main}\n</main>\n' + footer(scripts))


WITH_DATA = ("js/site-data.js", "js/site.js")

# ------------------------------------------------------------------ PAGES
ORG_LD = f"""<script type="application/ld+json">
{{"@context":"https://schema.org","@type":"Organization","name":"Khoozo","alternateName":"খুঁজো","url":"{SITE}/","logo":"{SITE}/assets/logo.png",
"description":"Khoozo is a multi-service technology and digital business brand in Dhaka, Bangladesh: the Khoozo App, the Khoozo Shop, IT and software development, travel and visa services, real estate and training.",
"telephone":"+880-1818-120900","email":"{EMAIL}","address":{{"@type":"PostalAddress","addressLocality":"Dhaka","addressCountry":"BD"}},
"areaServed":"Bangladesh","sameAs":[{",".join('"' + u + '"' for _, _, u in SOCIAL[:5])}]}}
</script>
<script type="application/ld+json">
{{"@context":"https://schema.org","@type":"WebSite","name":"Khoozo","url":"{SITE}/"}}
</script>
"""

DIV_CARDS = [
    ("fa-magnifying-glass-location", "Khoozo App", "A task marketplace for Bangladesh: post what you need and get offers from people nearby.",
     ["Post tasks and service requests", "Nearby people send offers", "Earn by helping others"], "app.html", ("live", "Available")),
    ("fa-bag-shopping", "Khoozo Shop", "Our online store for practical digital products, ready-made software and learning resources.",
     ["Digital products and guides", "Business software", "Courses and learning packs"], "shop.html", ("soon", "New store")),
    ("fa-laptop-code", "IT & Software Solutions", "Websites, mobile apps and custom business software, built by the team behind Khoozo's own products.",
     ["Website development", "Custom software", "Business applications"], "it.html", ("live", "Available")),
    ("fa-plane-departure", "Travel & Visa Services", "Air tickets, student visas and holiday packages, handled end to end by one contact.",
     ["Flight booking", "Visa assistance", "Holiday packages"], "travel.html", ("live", "Available")),
    ("fa-building", "Real Estate", "Land share opportunities and property consultancy, with legal checks and clear documentation.",
     ["Land share project", "Apartment consultancy", "Builders consultancy"], "realestate.html", ("live", "Available")),
    ("fa-graduation-cap", "Training & Education", "Instructor-led career courses in app and web development, visa processing and air ticketing.",
     ["Live and recorded classes", "Project-based learning", "Certificate on completion"], "training.html", ("live", "Available")),
]


BIZ_CARDS = [c for c in DIV_CARDS if c[4] in ("it.html", "travel.html", "realestate.html", "training.html")]
TOPICS = {"it.html": "Custom%20software", "travel.html": "Travel%20%26%20visa", "realestate.html": "Real%20estate", "training.html": "Training%20%26%20courses"}


def business_grid():
    return "".join(fcard(i, t, d, p, h, "Learn more", s, delay=(n % 4) * 0.08, enquire=TOPICS[h]) for n, (i, t, d, p, h, s) in enumerate(BIZ_CARDS))


def division_grid():
    return "".join(fcard(i, t, d, p, h, "Learn more", s, feature=(n == 0), delay=(n % 3) * 0.08) for n, (i, t, d, p, h, s) in enumerate(DIV_CARDS))


def build_index():
    main = f"""<section class="hero" id="home">
  <div class="hero-blob" aria-hidden="true"></div>
  <span class="hero-dot d1" aria-hidden="true"></span><span class="hero-dot d2" aria-hidden="true"></span><span class="hero-dot d3" aria-hidden="true"></span><span class="hero-dot d4" aria-hidden="true"></span>
  <div class="container hero-grid">
    <div class="reveal">
      <p class="eyebrow">Khoozo · Dhaka, Bangladesh</p>
      <h1>One Brand.<br><span class="grad-text">Multiple Solutions.</span></h1>
      <p class="lede">Discover smarter technology, digital products and business solutions with Khoozo, designed to simplify your everyday life and help businesses grow.</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="solutions.html">Explore Our Solutions <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
        <a class="btn btn-ghost" href="shop.html"><i class="fa-solid fa-bag-shopping" aria-hidden="true"></i> Discover Khoozo Shop</a>
      </div>
      <a class="hero-play" href="{PLAY}" target="_blank" rel="noopener"><i class="fa-brands fa-google-play" aria-hidden="true"></i><span>Get the Khoozo App on <b>Google Play</b></span><i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
      <div class="hero-chips"><span><i class="fa-solid fa-mobile-screen" aria-hidden="true"></i> Khoozo App</span><span><i class="fa-solid fa-bag-shopping" aria-hidden="true"></i> Shop</span><span><i class="fa-solid fa-laptop-code" aria-hidden="true"></i> Software</span><span><i class="fa-solid fa-plane" aria-hidden="true"></i> Travel</span><span><i class="fa-solid fa-building" aria-hidden="true"></i> Real Estate</span><span><i class="fa-solid fa-graduation-cap" aria-hidden="true"></i> Training</span></div>
    </div>
    <div class="phones reveal" style="--d:.15s" aria-hidden="true">
      <div class="phone p2"><img src="assets/app/showcase/13-explore.jpg" alt="" width="390" height="845"></div>
      <div class="phone p3"><img src="assets/app/showcase/08-compare-offers.jpg" alt="" width="390" height="845" loading="lazy"></div>
      <div class="phone p1"><img src="assets/app/showcase/01-home.jpg" alt="" width="390" height="845"></div>
      <div class="float-card f1"><i class="fa-solid fa-hand-holding-heart"></i><span>Get help nearby<small>Post a task, compare offers</small></span></div>
      <a class="shop-peek" href="shop.html" tabindex="-1">
        <img src="assets/shop/school-management/cover.jpg" alt="" width="1200" height="630">
        <span><small>Khoozo Shop</small><b>School Management Software</b><em>৳3,000 <s>৳10,000</s></em></span>
      </a>
    </div>
  </div>
</section>

<section class="section tint app-show" id="app">
  <div class="container split">
    <div class="phones reveal" aria-hidden="true">
      <div class="phone p2"><img src="assets/app/showcase/04-create-post.jpg" alt="" loading="lazy" width="390" height="845"></div>
      <div class="phone p3"><img src="assets/app/showcase/18-offer-to-help.jpg" alt="" loading="lazy" width="390" height="845"></div>
      <div class="phone p1"><img src="assets/app/showcase/08-compare-offers.jpg" alt="" loading="lazy" width="390" height="845"></div>
    </div>
    <div class="reveal" style="--d:.1s">
      <p class="eyebrow">Khoozo App</p>
      <h2>Get help nearby, or earn by helping</h2>
      <p>A task marketplace for Bangladesh, in Bangla and English. Every post is reviewed, and phone numbers stay private until you accept an offer.</p>
      <ol class="feature-steps">
        <li><span class="fs-ic"><i class="fa-solid fa-pen-to-square" aria-hidden="true"></i></span><div><b>Post a task</b><p>Describe what you need, set a budget and choose how long people can send offers.</p></div></li>
        <li><span class="fs-ic"><i class="fa-solid fa-hand-holding-dollar" aria-hidden="true"></i></span><div><b>Compare offers</b><p>People nearby send offers. Check their profiles and reviews, then accept the one you trust.</p></div></li>
        <li><span class="fs-ic"><i class="fa-solid fa-coins" aria-hidden="true"></i></span><div><b>Earn by helping</b><p>Browse tasks around you and send offers for the jobs you can do well.</p></div></li>
      </ol>
      <div class="hero-actions">
        <a class="store-badge" href="{PLAY}" target="_blank" rel="noopener" aria-label="Get Khoozo on Google Play"><i class="fa-brands fa-google-play" aria-hidden="true"></i><span><small>Get it on</small><b>Google Play</b></span></a>
        <a class="btn btn-ghost" href="app.html">See how it works <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
      </div>
    </div>
  </div>
</section>

<section class="section" id="products">
  <div class="container">
    <div class="section-head reveal"><p class="eyebrow">From the Khoozo Shop</p><h2>Featured products &amp; software</h2><p>Practical guides, apps and ready-made software for jobs, study and business, available in our online store.</p></div>
    <div class="grid grid-3" id="featuredProducts" data-ids="school-management-software,english-booster,cnf-backoffice-system,kids-brain-booster,ats-cv-vault,fcommerce-business-toolkit"></div>
    <div class="center" style="margin-top:40px"><a class="btn btn-primary" {SHOP_A}>Visit Khoozo Shop <i class="fa-solid {SHOP_ICON}" aria-hidden="true"></i></a></div>
  </div>
</section>

<section class="section tint" id="solutions">
  <div class="container">
    <div class="section-head reveal"><p class="eyebrow">Business solutions</p><h2>Services from the Khoozo team</h2><p>Beyond the app and the shop, our team works directly with you on software, travel, property and learning.</p></div>
    <div class="grid grid-4">{business_grid()}</div>
    <div class="center" style="margin-top:40px"><a class="btn btn-ghost" href="solutions.html">All solutions <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a></div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head reveal"><p class="eyebrow">Why choose Khoozo?</p><h2>Practical technology, real support</h2></div>
    <div class="grid grid-3">
      {why("fa-layer-group", "Multiple solutions, one brand", "Software, travel, real estate, training and digital products from one team you already know.", 0)}
      {why("fa-microchip", "Practical technology", "We build tools people use every day, like a POS for shops, a task app for neighbourhoods and software for schools.", .08)}
      {why("fa-heart", "Customer-focused", "Every project starts with your goal. You get a clear scope and honest pricing before any work begins.", .16)}
      {why("fa-rotate", "Always improving", "Our apps, products and courses are updated regularly based on what customers tell us.", 0)}
      {why("fa-headset", "Dedicated support", "Talk to a real person on WhatsApp, phone or email, before and after you buy.", .08)}
      {why("fa-language", "Bangla & English", "Our apps and products work in both languages, built for people and businesses in Bangladesh.", .16)}
    </div>
  </div>
</section>

<section class="section tint">
  <div class="container">
    <div class="section-head reveal"><p class="eyebrow">Featured projects</p><h2>Software we have built</h2><p>From a retail POS to a full travel agency platform, here is some of our recent work.</p></div>
    <div class="grid grid-3" id="projectGrid" data-limit="6"></div>
    <div class="center" style="margin-top:40px"><a class="btn btn-ghost" href="projects.html">See all projects <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a></div>
  </div>
</section>

<section class="section" id="reviews" hidden>
  <div class="container">
    <div class="section-head reveal"><p class="eyebrow">Customer voices</p><h2>What our customers say</h2></div>
    <div class="grid grid-3" id="reviewGrid"></div>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal">
      <p class="eyebrow">About Khoozo</p>
      <h2>A software team that grew into a multi-service brand</h2>
      <p>Khoozo started as a software team and grew into IT and software, real estate, travel, training and digital products, because we kept seeing the same problem: people deserve the same clear plan for a property or a visa as for a software project.</p>
      {checks(["<b>Mission:</b> honest, technology-enabled solutions that replace guesswork with clear guidance.", "<b>Vision:</b> to be Bangladesh's trusted one-stop brand for technology, digital products and everyday services.", "<b>Values:</b> transparency, reliability, respect for your time and continuous improvement."])}
      <a class="btn btn-primary" href="about.html">More about us <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
    </div>
    <div class="media-frame reveal" style="--d:.1s"><img src="assets/promo/1-en-wide.jpg" alt="Khoozo App: post a task and get offers nearby" loading="lazy" width="1600" height="560"></div>
  </div>
</section>

{cta()}"""
    build("index.html", "Khoozo — One Brand. Multiple Solutions.",
          "Khoozo brings together the Khoozo App, the Khoozo Shop, IT and software development, travel and visa services, real estate and training, all under one brand in Bangladesh.",
          main, solid=False, scripts=WITH_DATA, extra=ORG_LD)


def build_solutions():
    main = page_hero("Our Solutions", "Our Solutions", "One brand, multiple solutions",
                     "Pick the division you need. Every one of them works the same way: a clear scope, honest pricing and one accountable contact.") + f"""
<section class="section tint"><div class="container"><div class="grid grid-3">{division_grid()}</div></div></section>
<section class="section"><div class="container">
  <div class="section-head reveal"><p class="eyebrow">How we work</p><h2>The same process, whatever you need</h2></div>
  <div class="steps">
    <div class="step reveal"><h3>Talk to us</h3><p>Message us on WhatsApp, call, or use the contact form. Tell us what you want to achieve.</p></div>
    <div class="step reveal" style="--d:.08s"><h3>Get a clear plan</h3><p>We agree on the scope, timeline and price in writing before anything starts.</p></div>
    <div class="step reveal" style="--d:.16s"><h3>We deliver</h3><p>One contact keeps you updated at every step, from first meeting to delivery.</p></div>
    <div class="step reveal" style="--d:.24s"><h3>Ongoing support</h3><p>We stay available after delivery for questions, updates and improvements.</p></div>
  </div>
</div></section>
{cta()}"""
    build("solutions.html", "Our Solutions", "Khoozo's divisions: the Khoozo App, Khoozo Shop, IT & software, travel & visa services, real estate and training & education.", main)


def build_app():
    main = page_hero("Khoozo App", "Khoozo App", "Get everyday tasks done by people near you",
                     "Post what you need, receive offers from nearby helpers and hire the one you trust, or send offers and earn by helping others.",
                     f'<a class="store-badge" href="{PLAY}" target="_blank" rel="noopener" aria-label="Get Khoozo on Google Play"><i class="fa-brands fa-google-play" aria-hidden="true"></i><span><small>Get it on</small><b>Google Play</b></span></a><a class="btn btn-outline-light" href="#how">How it works</a>') + f"""
<section class="section"><div class="container split">
  <div class="reveal">
    <p class="eyebrow">For people who need help</p>
    <h2>Post a task, compare offers, hire with confidence</h2>
    <p>Need a plumber, a tutor, a delivery or help moving house? Describe the task, set your budget and choose how long people can send offers.</p>
    {checks(["Post in Bangla or English, with photos and your location", "Compare offers, profiles and reviews side by side", "Every post is reviewed, and phone numbers stay private until you accept", "Rate your helper when the job is done"])}
  </div>
  <div class="phones reveal" style="height:520px" aria-hidden="true">
    <div class="phone p2"><img src="assets/app/showcase/04-create-post.jpg" alt="" loading="lazy"></div>
    <div class="phone p3"><img src="assets/app/showcase/09-offer-accepted.jpg" alt="" loading="lazy"></div>
    <div class="phone p1"><img src="assets/app/showcase/08-compare-offers.jpg" alt="" loading="lazy"></div>
  </div>
</div></section>
<section class="section tint"><div class="container split rev">
  <div class="reveal">
    <p class="eyebrow">For people who want to earn</p>
    <h2>Help people nearby and get paid</h2>
    <p>Browse tasks around you, filter by category, area and budget, and send an offer for the jobs you can do well.</p>
    {checks(["Find tasks by category, area and budget", "Send offers and track them in My Offers", "Build your reputation with reviews", "Get notified when a new task matches you"])}
    <a class="store-badge" href="{PLAY}" target="_blank" rel="noopener"><i class="fa-brands fa-google-play" aria-hidden="true"></i><span><small>Get it on</small><b>Google Play</b></span></a>
  </div>
  <div class="phones reveal" style="height:520px" aria-hidden="true">
    <div class="phone p2"><img src="assets/app/showcase/16-filters.jpg" alt="" loading="lazy"></div>
    <div class="phone p3"><img src="assets/app/showcase/20-provider-reviews.jpg" alt="" loading="lazy"></div>
    <div class="phone p1"><img src="assets/app/showcase/13-explore.jpg" alt="" loading="lazy"></div>
  </div>
</div></section>
<section class="section" id="how"><div class="container">
  <div class="section-head reveal"><p class="eyebrow">How it works</p><h2>Four simple steps</h2></div>
  <div class="steps">
    <div class="step reveal"><h3>Post your need</h3><p>Pick a category, describe the task and set your budget.</p></div>
    <div class="step reveal" style="--d:.08s"><h3>Get offers</h3><p>People nearby send offers within the time you choose.</p></div>
    <div class="step reveal" style="--d:.16s"><h3>Choose safely</h3><p>Compare offers and reviews, then accept the one you trust.</p></div>
    <div class="step reveal" style="--d:.24s"><h3>Get it done</h3><p>Contact details are shared once you accept. Rate each other afterwards.</p></div>
  </div>
</div></section>
<section class="section tint"><div class="container">
  <div class="section-head reveal"><p class="eyebrow">Inside the app</p><h2>Take a look around</h2><p>Swipe through the real screens of the Khoozo App.</p></div>
  <div class="shots" id="appShots" tabindex="0" aria-label="Khoozo App screens"></div>
</div></section>
{cta("Ready to get started?", "Download the Khoozo App from Google Play, or talk to us about using it for your business.", ("contact.html?topic=Khoozo%20App", "Contact Us"), (PLAY, "Get the App"))}"""
    build("app.html", "Khoozo App: Get Tasks Done Nearby", "The Khoozo App: post a task in Bangla or English, get offers from people nearby and hire with confidence, or earn by helping others.",
          main, scripts=WITH_DATA, og_image="assets/app/showcase/01-home.jpg")


def build_shop():
    main = page_hero("Shop", "Khoozo Shop", "Digital products, software &amp; courses",
                     "Practical guides, apps, ready-made business software and career courses. " + ("Browse here, then buy securely in our online store." if SHOP_LIVE else "Pick what you need and order it on WhatsApp. Pay with bKash."),
                     (f'<a class="btn btn-light" href="{SHOP}" target="_blank" rel="noopener">Visit shop.khoozo.com <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>' if SHOP_LIVE
                      else f'<a class="btn btn-light" href="https://wa.me/{WA}?text=Hi%20Khoozo%2C%20I%20want%20to%20buy%20a%20product." target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> Order on WhatsApp</a>')) + f"""
<section class="section tint"><div class="container">
  <div class="center reveal"><div class="tabs" id="shopTabs" role="tablist" aria-label="Filter products">
    <button class="tab is-active" type="button" role="tab" aria-selected="true" data-kind="all">All</button>
    <button class="tab" type="button" role="tab" aria-selected="false" data-kind="digital">Digital products</button>
    <button class="tab" type="button" role="tab" aria-selected="false" data-kind="software">Software</button>
  </div></div>
  <div class="grid grid-3" id="shopGrid"></div>
</div></section>
<section class="section"><div class="container">
  <div class="section-head reveal"><p class="eyebrow">Courses</p><h2>Career courses</h2><p>Instructor-led training with real projects, mentor support and a certificate.</p></div>
  <div class="grid grid-4" id="courseGrid"></div>
</div></section>
<section class="section tint"><div class="container grid grid-3">
  {why("fa-bolt", "Fast delivery", "Digital products are sent on WhatsApp and email soon after your payment is confirmed.")}
  {why("fa-mobile-screen-button", "Pay with bKash", "Simple, familiar payment, with support on WhatsApp if you need help.", .08)}
  {why("fa-wand-magic-sparkles", "Need it customised?", "We can adapt any of our software to fit your business. Just ask.", .16)}
</div></section>
{cta("Need custom software?", "We build any software, or customise our ready-made products to fit your business.", ("contact.html?topic=Custom%20software", "Get a free quote"), (SHOP if SHOP_LIVE else f"https://wa.me/{WA}", "Visit the Shop" if SHOP_LIVE else "WhatsApp us"))}"""
    build("shop.html", "Shop: Digital Products, Software & Courses", "Browse Khoozo's digital products, business software and career courses, and order them on WhatsApp or at shop.khoozo.com.", main, scripts=WITH_DATA)


def build_projects():
    main = page_hero("Projects", "Our work", "Projects we have built",
                     "Business software, mobile apps and platforms, designed and developed by the Khoozo team.") + f"""
<section class="section tint"><div class="container"><div class="grid grid-3" id="projectGrid"></div></div></section>
{cta("Have a project in mind?", "From a simple website to a full platform, tell us what you need and we'll plan it with you.", ("contact.html?topic=Custom%20software", "Start a project"), ("it.html", "Our IT services"))}"""
    build("projects.html", "Projects", "Software, mobile apps and platforms built by Khoozo: DokanBondhu 360 POS, Khoozo Travel, the Khoozo App and more.", main, scripts=WITH_DATA)


def build_project():
    main = f"""<section class="page-hero">
  <div class="container">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><i class="fa-solid fa-chevron-right" aria-hidden="true"></i><a href="projects.html">Projects</a><i class="fa-solid fa-chevron-right" aria-hidden="true"></i><span id="projectCrumb">Project</span></nav>
    <p class="eyebrow">Project</p>
    <h1 id="projectTitle">Khoozo project</h1>
    <p class="lede" id="projectLede"></p>
  </div>
</section>
<section class="section tint"><div class="container" id="projectDetail"></div></section>
{cta("Want something like this?", "We build custom software, or adapt our existing products to your business.", ("contact.html?topic=Custom%20software", "Talk to us"), ("projects.html", "More projects"))}"""
    build("project.html", "Project", "A software project built by Khoozo.", main, scripts=WITH_DATA)


def build_about():
    main = page_hero("About Us", "About Khoozo", "One brand. Multiple solutions.",
                     "Technology, digital products and business services designed to simplify your everyday life and help businesses grow.") + f"""
<section class="section"><div class="container split">
  <div class="reveal">
    <p class="eyebrow">Who we are</p>
    <h2>A software team that grew into a multi-service brand</h2>
    <p>Khoozo started as a software team. Over time we grew into IT and software, real estate, travel, training and digital products, because the same question kept coming up: why does a software project get a clearer plan than a property investment or a visa application?</p>
    <p>So every division works the same way: a documented scope, an honest timeline and one accountable contact from the first conversation to delivery.</p>
  </div>
  <div class="media-frame reveal" style="--d:.1s"><img src="assets/promo/4-en-wide.jpg" alt="Khoozo: travel, real estate and more in one app" loading="lazy" width="1600" height="560"></div>
</div></section>
<section class="section tint"><div class="container">
  <div class="grid grid-3">
    {fcard("fa-bullseye", "Our Mission", "To deliver honest, technology-enabled solutions across software, travel, real estate and learning, replacing guesswork with clear guidance at every step.", feature=True)}
    {fcard("fa-eye", "Our Vision", "To be Bangladesh's trusted one-stop brand for technology, digital products and everyday services, for people and for businesses.", delay=.08)}
    {fcard("fa-handshake", "Our Commitment", "Transparent pricing, documented timelines and a direct line to a real specialist, never a call centre.", delay=.16)}
  </div>
</div></section>
<section class="section"><div class="container">
  <div class="section-head reveal"><p class="eyebrow">Core values</p><h2>What guides our work</h2></div>
  <div class="grid grid-4">
    {why("fa-scale-balanced", "Transparency", "Clear scope, clear price and no hidden surprises.")}
    {why("fa-clock", "Reliability", "We agree on timelines in writing and keep you updated.", .08)}
    {why("fa-user-group", "People first", "We build around real needs, in Bangla and English.", .16)}
    {why("fa-seedling", "Keep improving", "We listen to feedback and improve our products all the time.", .24)}
  </div>
</div></section>
<section class="section tint"><div class="container split">
  <div class="reveal">
    <p class="eyebrow">Our approach</p>
    <h2>How we do business</h2>
    {checks(["Understand your goal before proposing anything", "Agree on scope, timeline and price in writing", "One accountable contact for the whole journey", "Support continues after delivery"])}
  </div>
  <div class="panel reveal" style="--d:.1s">
    <h3>Business information</h3>
    <dl class="biz">
      <div><dt>Business name</dt><dd>Khoozo</dd></div>
      <div><dt>Based in</dt><dd>Dhaka, Bangladesh</dd></div>
      <div><dt>Phone / WhatsApp</dt><dd><a href="tel:{PHONE}">{PHONE_SHOW}</a></dd></div>
      <div><dt>Email</dt><dd><a href="mailto:{EMAIL}">{EMAIL}</a></dd></div>
      <div><dt>Website</dt><dd><a href="{SITE}/">platform.khoozo.com</a></dd></div>
    </dl>
  </div>
</div></section>
{cta()}"""
    build("about.html", "About Us", "About Khoozo: our story, mission, vision and values as a multi-service technology and digital business brand in Bangladesh.", main)


def build_contact():
    opts = "".join(f"<option>{t}</option>" for t in ["Khoozo App", "Khoozo Shop / a product", "Custom software", "Travel & visa", "Real estate", "Training & courses", "Something else"])
    main = page_hero("Contact", "Get in touch", "Let's talk about what you need",
                     "Message us on WhatsApp, call, or send the form below. A real person from our team will reply, usually within one business day.") + f"""
<section class="section tint"><div class="container contact-grid">
  <div class="reveal">
    <a class="c-card c-wa" href="https://wa.me/{WA}?text=Hi%20Khoozo" target="_blank" rel="noopener"><span class="ic"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i></span><span><small>Fastest reply · WhatsApp</small><b>Chat with us now</b></span><i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
    <a class="c-card" href="tel:{PHONE}"><span class="ic"><i class="fa-solid fa-phone" aria-hidden="true"></i></span><span><small>Phone</small><b>{PHONE_SHOW}</b></span></a>
    <a class="c-card" href="mailto:{EMAIL}"><span class="ic"><i class="fa-solid fa-envelope" aria-hidden="true"></i></span><span><small>Email</small><b>{EMAIL}</b></span></a>
    <div class="c-card"><span class="ic"><i class="fa-solid fa-location-dot" aria-hidden="true"></i></span><span><small>Office</small><b>Dhaka, Bangladesh</b></span></div>
  </div>
  <form class="panel form reveal" id="contactForm" novalidate style="--d:.1s">
    <h2 style="font-size:1.5rem;margin:0">Send us a message</h2>
    <div class="row">
      <label>Your name<input name="name" autocomplete="name" required><span class="err" data-err="name"></span></label>
      <label>Phone / WhatsApp<input name="phone" type="tel" autocomplete="tel" placeholder="01XXXXXXXXX"><span class="err" data-err="phone"></span></label>
    </div>
    <div class="row">
      <label>Email (optional)<input name="email" type="email" autocomplete="email"><span class="err" data-err="email"></span></label>
      <label>I'm interested in<select name="service">{opts}</select></label>
    </div>
    <label>Your message<textarea name="message" rows="5" required></textarea><span class="err" data-err="message"></span></label>
    <div class="hero-actions">
      <button class="btn btn-primary" type="submit" value="whatsapp"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> Send on WhatsApp</button>
      <button class="btn btn-ghost" type="submit" value="email"><i class="fa-solid fa-envelope" aria-hidden="true"></i> Send by email</button>
    </div>
    <p class="form-note" id="formStatus" role="status" aria-live="polite">Your message opens in WhatsApp or your email app, ready to send. We don't store it on this website.</p>
  </form>
</div></section>"""
    build("contact.html", "Contact", f"Contact Khoozo on WhatsApp or by phone at {PHONE_SHOW}, or email {EMAIL}. Dhaka, Bangladesh.", main)


CREDIT = "Photo via Wikimedia Commons (CC BY / CC BY-SA / CC0): Slippery slope302, Dragfyre, Julian Herzog, Alejandro Escamilla &amp; Markus Spiske."


def service_page(page, crumb, eyebrow, title, lede, cards, intro_title, intro_text, intro_points, image, image_alt, topic, extra="", desc="", scripts=("js/site.js",), credit=False, portal=None):
    grid = "".join(fcard(i, t, d, delay=(n % 3) * .08, feature=(n == 0)) for n, (i, t, d) in enumerate(cards))
    cols = "grid-3" if len(cards) % 3 == 0 else "grid-2" if len(cards) == 4 else "grid-3"
    visit = f'<a class="btn btn-light" href="{portal[0]}" target="_blank" rel="noopener">{portal[1]} <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>' if portal else ""
    main = page_hero(crumb, eyebrow, title, lede, visit + f'<a class="btn btn-light" href="contact.html?topic={topic}">Get a free consultation <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a><a class="btn btn-outline-light" href="https://wa.me/{WA}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> WhatsApp</a>') + f"""
<section class="section tint"><div class="container">
  <div class="section-head reveal"><p class="eyebrow">What we offer</p><h2>Our {crumb.lower()} services</h2></div>
  <div class="grid {cols}">{grid}</div>
</div></section>
<section class="section"><div class="container split">
  <div class="reveal"><p class="eyebrow">Why Khoozo</p><h2>{intro_title}</h2><p>{intro_text}</p>{checks(intro_points)}
    <a class="btn btn-primary" href="contact.html?topic={topic}">Talk to us <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a></div>
  <div class="reveal" style="--d:.1s"><div class="media-frame"><img src="{image}" alt="{image_alt}" loading="lazy" width="1200" height="800"></div>{f'<p class="form-note" style="margin-top:10px">{CREDIT}</p>' if credit else ''}</div>
</div></section>
{extra}
{cta()}"""
    build(page, crumb, desc or lede, main, scripts=scripts)


def build_services():
    service_page("it.html", "IT & Software", "Khoozo IT", "Software, built and shipped with engineering discipline",
                 "From marketing websites to full platforms, the team behind Khoozo's own products builds software for your business.",
                 [("fa-globe", "Website Development", "Fast, modern, SEO-ready websites, from company sites to full web applications."),
                  ("fa-mobile-screen-button", "Mobile App Development", "Cross-platform Android and iOS apps built with Flutter, published to both app stores."),
                  ("fa-gears", "Custom Software", "Business systems such as inventory, POS, CRM and automation, built around your workflow."),
                  ("fa-arrows-rotate", "Digital Transformation", "Move paper and spreadsheet work into simple software your team will actually use."),
                  ("fa-sliders", "Customise Our Products", "Adapt our ready-made software, like DokanBondhu 360 POS or School Management, to your business."),
                  ("fa-life-ring", "Support & Maintenance", "Updates, fixes and improvements after launch, from the people who built it.")],
                 "We build the software we run ourselves", "Khoozo's own apps, from the Khoozo App to DokanBondhu 360 and Khoozo Travel, were designed and built in house. You get the same team and the same standards.",
                 ["Flutter apps for Android, iOS, Windows and the web", "Laravel, NestJS, MySQL and PostgreSQL back ends", "Offline-first apps that sync when the internet returns", "Bangla and English interfaces"],
                 "assets/it/dokanbondhu/01-web-money-truth-dashboard.jpg", "DokanBondhu 360 dashboard built by Khoozo", "Custom%20software",
                 extra="""<section class="section tint"><div class="container">
  <div class="section-head reveal"><p class="eyebrow">Our work</p><h2>Recent projects</h2></div>
  <div class="grid grid-3" id="projectGrid" data-limit="6"></div>
  <div class="center" style="margin-top:40px"><a class="btn btn-ghost" href="projects.html">See all projects <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a></div>
</div></section>""", scripts=WITH_DATA,
                 desc="Khoozo IT builds websites, Flutter mobile apps and custom business software in Bangladesh.")
    service_page("travel.html", "Travel & Visa", "Khoozo Travel", "Visas, tickets and holidays, handled end to end",
                 "Study-abroad visas, best-fare air tickets and custom holiday packages, with support before and during your trip.",
                 [("fa-user-graduate", "Student Visa", "Application, documentation and interview preparation for study-abroad visas."),
                  ("fa-building-columns", "University Admission", "University shortlisting, application support and scholarship guidance overseas."),
                  ("fa-file-signature", "Visa Documentation", "Document checklists, embassy forms and interview coaching, reviewed by a specialist."),
                  ("fa-plane-departure", "Air Tickets", "Domestic and international air ticketing at the best available fares."),
                  ("fa-suitcase-rolling", "Tour Packages", "Custom holiday and group tour packages, with visa, hotel and itinerary handled."),
                  ("fa-hotel", "Holiday Planning", "Hotel booking, itinerary design and on-trip support for family and group holidays.")],
                 "One contact for the whole journey", "From your first question to the day you fly, one specialist handles your file and keeps you updated.",
                 ["Clear document checklists", "Honest advice on your chances and costs", "Fares compared across airlines", "Support on WhatsApp during your trip"],
                 "assets/training/visa.jpg", "Passport and visa documents", "Travel%20%26%20visa", credit=True, portal=("https://ota.khoozo.com/", "Visit Khoozo Travel"),
                 desc="Khoozo Travel: student visas, university admission, air tickets and holiday packages from Dhaka, Bangladesh.")
    service_page("realestate.html", "Real Estate", "Khoozo Real Estate", "Property decisions, made with full transparency",
                 "Land share opportunities, apartment buying guidance and advisory for builders, with legal checks and clear documentation.",
                 [("fa-map-location-dot", "Land Share Project", "Vetted joint land-development opportunities with transparent share ownership."),
                  ("fa-house-chimney", "Apartment Consultancy", "End-to-end apartment buying guidance: legal checks, pricing and negotiation."),
                  ("fa-helmet-safety", "Builders Consultancy", "Advice for builders and developers on planning, compliance and sales.")],
                 "Now open: Premium Land Share, Uttara", "A joint land-development opportunity in Sector 17, Uttara, Dhaka, planned for modern residential use with transparent share ownership and full legal documentation. Booking is open, with flexible share sizes.",
                 ["Clear land title and legal verification", "Flexible share-based ownership", "Prime Uttara location, close to major roads", "A dedicated project consultant throughout"],
                 "assets/realestate/landshare-project.jpg", "Land share project in Sector 17, Uttara", "Real%20estate",
                 desc="Khoozo Real Estate: land share in Sector 17 Uttara, apartment buying consultancy and advice for builders in Dhaka.")
    service_page("training.html", "Training & Education", "Khoozo Training", "Learn career-ready skills, get hired",
                 "Instructor-led courses in Flutter, web development, visa processing and GDS air ticketing, with real practice, mentor support and a certificate.",
                 [("fa-video", "Live + recorded", "Join live classes and rewatch any session later."),
                  ("fa-diagram-project", "Project based", "Build real work for your portfolio as you learn."),
                  ("fa-certificate", "Certificate", "A certificate when you complete the course."),
                  ("fa-comments", "Mentor support", "Weekly reviews and Q&amp;A with your instructor.")],
                 "Courses built around real jobs", "Our instructors teach what they use at work every day, so you learn the skills employers and clients actually ask for.",
                 ["Small batches, limited seats", "Practice with real tools and real projects", "Learn in Bangla, with English materials", "Pay with bKash"],
                 "assets/training/classroom.jpg", "Students learning in a computer classroom", "Training%20%26%20courses", credit=True, portal=("https://academy.khoozo.com/", "Visit Khoozo Academy"),
                 extra="""<section class="section tint"><div class="container">
  <div class="section-head reveal"><p class="eyebrow">Courses</p><h2>Upcoming courses</h2><p>New batches start soon. Enrol in the Khoozo Shop.</p></div>
  <div class="grid grid-4" id="courseGrid"></div>
</div></section>""", scripts=WITH_DATA,
                 desc="Khoozo Training: Flutter, web development, visa processing and air ticketing courses with mentor support and a certificate.")


def legal(page, title):
    src = subprocess.check_output(["git", "show", f"master:{page}"], cwd=ROOT).decode()
    m = src[src.find("<main"):src.find("</main>")]
    m = m[m.find(">") + 1:]
    m = re.sub(r"\s(data-i18n[\w-]*|class|id|style)=\"[^\"]*\"", "", m)
    m = re.sub(r"<p>\s*Legal\s*</p>", "", m, count=1)
    m = re.sub(r"<h1>.*?</h1>", "", m, count=1, flags=re.S)
    m = re.sub(r"</?(section|div)>", "", m)
    m = re.sub(r"\n\s*\n+", "\n", m)
    upd = re.search(r"<p>\s*(Last updated:[^<]*)</p>", m)
    if upd:
        m = m.replace(upd.group(0), "", 1)
    main = page_hero(title, "Legal", title, upd.group(1) if upd else "") + f'<section class="section"><div class="container prose">{m}</div></section>'
    build(page, title, f"Khoozo {title.lower()}.", main)


def build_404():
    main = page_hero("Page not found", "404", "We couldn't find that page",
                     "It may have moved during our redesign. Try one of these instead.",
                     '<a class="btn btn-light" href="index.html">Go home</a><a class="btn btn-outline-light" href="solutions.html">Our solutions</a>')
    html_ = head("404.html", "Page not found", "This page doesn't exist.").replace('<meta name="theme-color"', '<meta name="robots" content="noindex">\n<meta name="theme-color"')
    write("404.html", html_ + header("404.html", True) + f'<main id="main">{main}</main>' + footer())


# Old shop / account pages: their URLs keep working and point to the new store.
_STORE = SHOP if SHOP_LIVE else "shop.html"
REDIRECTS = {
    "cart.html": _STORE, "favorites.html": _STORE, "login.html": _STORE, "pay.html": _STORE, "pay-result.html": _STORE,
    "pay-gateway.html": _STORE, "product.html": _STORE, "course.html": _STORE, "ecommerce.html": _STORE, "admin.html": _STORE,
    "team.html": "about.html", "property.html": "realestate.html",
}


def build_redirects():
    for page, target in REDIRECTS.items():
        write(page, f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="robots" content="noindex">
<title>Moved | Khoozo</title><link rel="canonical" href="{target if target.startswith('http') else SITE + '/' + target}">
<meta http-equiv="refresh" content="0; url={target}">
<script>location.replace({target!r} + (/^http/.test({target!r}) && location.search ? location.search : ""));</script>
</head><body><p>This page has moved. <a href="{target}">Continue</a>.</p></body></html>
""")


def build_sitemap():
    pages = ["", "solutions.html", "app.html", "shop.html", "projects.html", "about.html", "contact.html",
             "it.html", "travel.html", "realestate.html", "training.html", "privacy.html", "terms.html"]
    ids = re.findall(r'"id": "([^"]+)"', open(os.path.join(ROOT, "js/site-data.js"), encoding="utf-8").read().split("KHOOZO_APP_SHOWCASE")[0])
    urls = [SITE + "/" + p for p in pages] + [f"{SITE}/project.html?id={i}" for i in ids if i != "khoozo"]
    body = "".join(f"  <url><loc>{html.escape(u)}</loc><changefreq>monthly</changefreq><priority>{'1.0' if u.endswith('/') else '0.7'}</priority></url>\n" for u in urls)
    write("sitemap.xml", f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{body}</urlset>\n')
    write("robots.txt", f"User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n")


if __name__ == "__main__":
    build_index()
    build_solutions()
    build_app()
    build_shop()
    build_projects()
    build_project()
    build_about()
    build_contact()
    build_services()
    legal("privacy.html", "Privacy Policy")
    legal("terms.html", "Terms & Conditions")
    build_404()
    build_redirects()
    build_sitemap()
    print("Built the site.")
