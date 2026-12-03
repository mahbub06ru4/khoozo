# Khoozo — Website

The corporate website for **Khoozo**: *One Brand. Multiple Solutions.* It covers the Khoozo App, the Khoozo Shop, IT & software, travel & visa, real estate, and training & education.

Plain HTML, CSS and JavaScript with no framework and no backend, served by GitHub Pages at **https://platform.khoozo.com** (`CNAME`).

Buying, carts, accounts and checkout live in the separate store at **https://shop.khoozo.com**. This site only links to it.

## Branches

| Branch | What it is |
|---|---|
| `main` | The live site. GitHub Pages publishes it; every push goes live. |
| `master` | The previous design (shop, cart, login and checkout inside this site), kept as a backup. |

## Pages

| Page | Content |
|---|---|
| `index.html` | Hero, solutions, featured products, why Khoozo, featured projects, about, call to action |
| `solutions.html` | All six divisions and how we work |
| `app.html` | Khoozo App: for requesters and helpers, how it works, real app screens |
| `shop.html` | Shop showcase (digital products, software, courses); every card opens shop.khoozo.com |
| `projects.html`, `project.html?id=…` | Portfolio and project details with screenshots |
| `it.html`, `travel.html`, `realestate.html`, `training.html` | Division pages |
| `about.html`, `contact.html` | Company story, mission, values, business info; contact form |
| `privacy.html`, `terms.html`, `404.html` | Legal pages and not-found page |

Old shop and account URLs (`cart`, `favorites`, `login`, `pay`, `pay-result`, `pay-gateway`, `product`, `course`, `ecommerce`, `admin`) redirect to shop.khoozo.com. `team.html` redirects to About and `property.html` to Real Estate.

## Project structure

```
css/site.css          the whole design system (colours, type, layout, components, motion)
js/site.js            header, mobile menu, mega menu, scroll reveal, contact form, cards
js/site-data.js       shop items, courses, projects and app screens (edit content here)
scripts/build_site.py writes every .html page from one shared head, header and footer
assets/               logo, app screens, project screenshots, shop covers, photos
sitemap.xml, robots.txt   written by the build script
```

## Editing content

1. **Cards** (shop items, courses, projects, app screens): edit `js/site-data.js`. No build is needed.
   - Shop cards link to `https://shop.khoozo.com/product/<id>`. Change `KHOOZO_SHOP_URL`, or the `shopUrl` helper in `js/site.js`, if the store uses another URL pattern.
2. **Page text, header, footer or menu**: edit `scripts/build_site.py`, then run:

   ```bash
   python3 scripts/build_site.py
   ```

   This rewrites the `.html` files, `sitemap.xml` and `robots.txt`. Commit them together with the script.

   - Contact details (phone, WhatsApp, email, social links) are at the top of the script.
   - Privacy and Terms are copied from the `master` branch's pages on each build.

## Deploying

GitHub Pages serves the `main` branch from the repository root. The repository has no build step and no GitHub Actions workflow.

1. Preview locally: `npx http-server . -p 8090`, then open http://localhost:8090.
2. Push to `main`. The site updates within a minute or two.

Settings to keep:
- GitHub → Settings → Pages: source **Deploy from a branch**, branch `main`, folder `/ (root)`, custom domain `platform.khoozo.com`, **Enforce HTTPS** on.
- DNS: `www` CNAME → `mahbub06ru4.github.io`. No change is needed for the redesign.
- `shop.khoozo.com` is a separate site with its own DNS record and hosting.

## Design

| Token | Value |
|---|---|
| Primary blue | `#2563EB` |
| Gradient | cyan `#22D3EE` → blue `#2563EB` → indigo `#6366F1` |
| Navy (footer, page heroes) | `#0B1B3F` |
| Background tint | `#F6F9FF` |
| Fonts | Plus Jakarta Sans (headings), Inter (text) |

Animations are CSS only (reveal on scroll, floating shapes, gradient shift) and switch off for visitors who prefer reduced motion.

## Notes

- **Contact form:** the site has no server, so the form opens WhatsApp or the visitor's email app with the message filled in. Nothing is stored.
- **Language:** the redesign is English only. The old Bangla toggle is on the `master` branch.
- **Ads:** the Google AdSense tag is kept on every page.
- **Photos:** `assets/training/*.jpg` are Wikimedia Commons photos and are credited on the pages that use them.
