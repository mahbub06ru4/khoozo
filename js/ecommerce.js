/* ================================================================
   Khoozo — js/ecommerce.js
   The E-commerce store (ecommerce.html), a static port of the
   Marketplace 360 storefront: brand band with search, category tabs,
   banner and category cards; deal shelves; a filterable product grid;
   a product sheet with a sticky buy bar; and a cart that sends the
   order to Khoozo on WhatsApp.
   Store items come from khoozo_laravel (type STORE_PRODUCT, cached by
   js/catalog.js) or the built-in js/store-data.js. Khoozo's own digital
   products and courses (js/products.js, js/training.js) are listed too.
   ================================================================ */
"use strict";

(function () {
  const WA = "8801818120900";
  const CART_KEY = "khoozo-store-cart";
  const root = document.getElementById("ecRoot");
  if (!root) return;

  const TEXT = {
    en: {
      searchHint: "Search products, brands and categories", all: "For you", deals: "Flash Deals", dealsSub: "Biggest discounts today",
      justForYou: "Just For You", fromKhoozo: "From Khoozo Shop", fromKhoozoSub: "Digital products and training courses",
      viewAll: "View all", sold: "sold", sort: "Sort", sortPopular: "Best selling", sortRating: "Top rated", sortLow: "Price: low to high",
      sortHigh: "Price: high to low", sortDiscount: "Biggest discount", results: "items", none: "Nothing matches your search.",
      trustDelivery: "Nationwide delivery", trustDeliveryHint: "Tracked to your door", trustCod: "Cash on delivery", trustCodHint: "Pay when it arrives",
      trustReturns: "Easy returns", trustReturnsHint: "7 days to return", trustSellers: "Trusted sellers", trustSellersHint: "Every seller is reviewed",
      delivery: "Delivery ৳60 inside Dhaka · ৳120 outside", safe: "Safe shopping · 7-day returns · Cash on delivery",
      qty: "Quantity", inStock: "In stock", soldBy: "Sold by", visit: "Visit", description: "Description", similar: "You may also like",
      store: "Store", wish: "Wishlist", addToCart: "Add to cart", buyNow: "Buy Now", added: "Added to cart",
      cart: "Your Cart", cartEmpty: "Your cart is empty.", subtotal: "Subtotal", orderWa: "Order on WhatsApp", remove: "Remove",
      orderIntro: "Hello Khoozo, I want to order:", orderTotal: "Total", digital: "Digital", course: "Course",
      banner1: "Everything you need, from trusted sellers", banner1Sub: "Electronics, fashion, home and more with cash on delivery",
      banner2: "Up to 25% off this week", banner2Sub: "Flash deals refresh every day",
      banner3: "Learn and earn with Khoozo", banner3Sub: "Digital guides, software and live training courses", shopNow: "Shop now",
    },
    bn: {
      searchHint: "পণ্য, ব্র্যান্ড ও ক্যাটাগরি খুঁজুন", all: "আপনার জন্য", deals: "ফ্ল্যাশ ডিল", dealsSub: "আজকের সবচেয়ে বড় ছাড়",
      justForYou: "শুধু আপনার জন্য", fromKhoozo: "খুঁজো শপ থেকে", fromKhoozoSub: "ডিজিটাল পণ্য ও ট্রেনিং কোর্স",
      viewAll: "সব দেখুন", sold: "বিক্রি", sort: "সাজান", sortPopular: "বেশি বিক্রিত", sortRating: "সেরা রেটিং", sortLow: "দাম: কম থেকে বেশি",
      sortHigh: "দাম: বেশি থেকে কম", sortDiscount: "সবচেয়ে বেশি ছাড়", results: "টি পণ্য", none: "কোনো পণ্য পাওয়া যায়নি।",
      trustDelivery: "সারা দেশে ডেলিভারি", trustDeliveryHint: "দরজা পর্যন্ত ট্র্যাকিং", trustCod: "ক্যাশ অন ডেলিভারি", trustCodHint: "পণ্য পেয়ে টাকা দিন",
      trustReturns: "সহজ রিটার্ন", trustReturnsHint: "৭ দিনের মধ্যে ফেরত", trustSellers: "বিশ্বস্ত বিক্রেতা", trustSellersHint: "প্রতিটি বিক্রেতা যাচাই করা",
      delivery: "ঢাকার ভেতরে ডেলিভারি ৳৬০ · বাইরে ৳১২০", safe: "নিরাপদ কেনাকাটা · ৭ দিনের রিটার্ন · ক্যাশ অন ডেলিভারি",
      qty: "পরিমাণ", inStock: "স্টকে আছে", soldBy: "বিক্রেতা", visit: "দেখুন", description: "বিবরণ", similar: "আপনার পছন্দ হতে পারে",
      store: "দোকান", wish: "পছন্দ", addToCart: "কার্টে যোগ করুন", buyNow: "এখনই কিনুন", added: "কার্টে যোগ হয়েছে",
      cart: "আপনার কার্ট", cartEmpty: "আপনার কার্ট খালি।", subtotal: "সাবটোটাল", orderWa: "হোয়াটসঅ্যাপে অর্ডার করুন", remove: "বাদ দিন",
      orderIntro: "হ্যালো খুঁজো, আমি অর্ডার করতে চাই:", orderTotal: "মোট", digital: "ডিজিটাল", course: "কোর্স",
      banner1: "বিশ্বস্ত বিক্রেতাদের সব পণ্য এক জায়গায়", banner1Sub: "ইলেকট্রনিক্স, ফ্যাশন, হোম ও আরও অনেক কিছু, ক্যাশ অন ডেলিভারিতে",
      banner2: "এই সপ্তাহে ২৫% পর্যন্ত ছাড়", banner2Sub: "ফ্ল্যাশ ডিল প্রতিদিন নতুন",
      banner3: "খুঁজোর সাথে শিখুন ও আয় করুন", banner3Sub: "ডিজিটাল গাইড, সফটওয়্যার ও লাইভ ট্রেনিং কোর্স", shopNow: "এখনই কিনুন",
    },
  };

  const BN = "০১২৩৪৫৬৭৮৯";
  const lang = () => (document.documentElement.getAttribute("lang") === "bn" ? "bn" : "en");
  const t = (k) => TEXT[lang()][k] ?? TEXT.en[k];
  const digits = (s) => (lang() === "bn" ? String(s).replace(/\d/g, (d) => BN[d]) : String(s));
  const taka = (n) => "৳" + digits(Number(n).toLocaleString("en-IN"));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const pick = (en, bn) => (lang() === "bn" && bn) || en;

  const state = { category: "all", q: "", sort: "popular", open: null, qty: 1, cartOpen: false, banner: 0 };

  /* ---------------- data ---------------- */
  function storeRows() {
    let rows = null;
    try { rows = JSON.parse(localStorage.getItem("khoozo_catalog") || "null"); } catch (e) { rows = null; }
    const fromApi = Array.isArray(rows) ? rows.filter((r) => r.type === "STORE_PRODUCT") : [];
    return fromApi.length ? fromApi : (typeof KHOOZO_STORE_ITEMS !== "undefined" ? KHOOZO_STORE_ITEMS : []);
  }

  function items() {
    return storeRows().map((r) => {
      const d = r.details || {};
      return {
        key: "s:" + r.slug, slug: r.slug, title: pick(r.titleEn, r.titleBn), summary: pick(r.summaryEn, r.summaryBn),
        desc: pick(r.descriptionEn, r.descriptionBn), price: r.price, was: r.originalPrice > r.price ? r.originalPrice : null,
        icon: r.icon || d.categoryIcon || "fa-solid fa-box-open", image: (r.images && r.images[0] && r.images[0].url) || null,
        images: (r.images || []).map((i) => i.url), colors: d.colors || ["#7A1515", "#C8372D"], brand: d.brand || "Khoozo",
        rating: d.rating || null, sold: d.sold || 0, stock: d.stock ?? 10, category: d.category || "other",
        categoryTitle: pick(d.categoryEn || "Other", d.categoryBn), categoryIcon: d.categoryIcon || "fa-solid fa-tag",
      };
    });
  }

  /* Khoozo's own items keep their existing pages and checkout. */
  function khoozoItems() {
    const out = [];
    if (typeof KHOOZO_PRODUCTS !== "undefined") {
      KHOOZO_PRODUCTS.forEach((p) => {
        const c = p[lang()] || p.en || {};
        if (!p.pack) return;
        out.push({ href: "product.html?id=" + encodeURIComponent(p.id), title: c.title || p.id, price: p.pack.price,
          was: p.pack.originalPrice > p.pack.price ? p.pack.originalPrice : null, image: p.image, icon: p.icon || "fa-solid fa-box-open",
          colors: p.colors || ["#7A1515", "#C8372D"], tag: t("digital") });
      });
    }
    if (typeof KHOOZO_COURSES !== "undefined") {
      KHOOZO_COURSES.forEach((c) => {
        const x = c[lang()] || c.en || {};
        out.push({ href: "course.html?id=" + encodeURIComponent(c.id), title: x.title || c.id, price: c.price,
          was: c.originalPrice > c.price ? c.originalPrice : null, image: c.image && c.image !== "assets/logo.png" ? c.image : null,
          icon: "fa-solid fa-graduation-cap", colors: ["#1E293B", "#475569"], tag: t("course") });
      });
    }
    return out;
  }

  function categories(list) {
    const seen = new Map();
    list.forEach((p) => { if (!seen.has(p.category)) seen.set(p.category, { slug: p.category, title: p.categoryTitle, icon: p.categoryIcon, colors: p.colors }); });
    return [...seen.values()];
  }

  const off = (p) => (p.was ? Math.round(((p.was - p.price) * 100) / p.was) : 0);

  /* ---------------- cart ---------------- */
  function readCart() { try { return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); } catch (e) { return []; } }
  function saveCart(c) { try { localStorage.setItem(CART_KEY, JSON.stringify(c)); } catch (e) { /* storage blocked */ } }
  function addToCart(slug, qty) {
    const c = readCart();
    const row = c.find((x) => x.slug === slug);
    if (row) row.qty = Math.min(10, row.qty + qty); else c.push({ slug, qty });
    saveCart(c);
  }

  /* ---------------- pieces ---------------- */
  function tile(p, big) {
    const bg = `background:linear-gradient(135deg,${esc(p.colors[0])},${esc(p.colors[1])})`;
    return p.image
      ? `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy">`
      : `<div class="ec-tile" style="${bg}"><i class="${esc(p.icon)}${big ? " ec-tile-big" : ""}" aria-hidden="true"></i></div>`;
  }

  function stars(r) {
    return r ? `<span class="ec-rating"><i class="fa-solid fa-star" aria-hidden="true"></i> ${digits(r.toFixed(1))}</span>` : "";
  }

  function card(p) {
    return `<button type="button" class="ec-card" data-open="${esc(p.slug)}">
      <div class="ec-card-media">${tile(p)}${off(p) ? `<span class="ec-off">-${digits(off(p))}%</span>` : ""}</div>
      <div class="ec-card-body">
        <p class="ec-card-title">${esc(p.title)}</p>
        <div class="ec-price"><b>${taka(p.price)}</b>${p.was ? `<s>${taka(p.was)}</s>` : ""}</div>
        <div class="ec-meta">${stars(p.rating)}${p.sold ? `<span>${digits(p.sold.toLocaleString("en-IN"))} ${t("sold")}</span>` : ""}</div>
        <p class="ec-brand">${esc(p.brand)}</p>
      </div>
    </button>`;
  }

  function khoozoCard(k) {
    return `<a class="ec-card" href="${esc(k.href)}">
      <div class="ec-card-media">${tile(k)}<span class="ec-off ec-tag">${esc(k.tag)}</span></div>
      <div class="ec-card-body">
        <p class="ec-card-title">${esc(k.title)}</p>
        <div class="ec-price"><b>${taka(k.price)}</b>${k.was ? `<s>${taka(k.was)}</s>` : ""}</div>
        <p class="ec-brand">Khoozo</p>
      </div>
    </a>`;
  }

  function shelf(title, sub, html, flash) {
    return `<section class="ec-shelf${flash ? " is-flash" : ""}">
      <div class="ec-shelf-head"><h2>${flash ? '<i class="fa-solid fa-bolt" aria-hidden="true"></i> ' : ""}${esc(title)}</h2>${sub ? `<p>${esc(sub)}</p>` : ""}</div>
      <div class="ec-row">${html}</div>
    </section>`;
  }

  const BANNERS = [
    { k: "banner1", bg: "linear-gradient(120deg,#7A1515,#C8372D 60%,#F87171)", icon: "fa-solid fa-bag-shopping", go: "all" },
    { k: "banner2", bg: "linear-gradient(120deg,#0F172A,#1E293B 55%,#9E1B1B)", icon: "fa-solid fa-bolt", go: "deals" },
    { k: "banner3", bg: "linear-gradient(120deg,#1E293B,#334155 55%,#475569)", icon: "fa-solid fa-graduation-cap", go: "khoozo" },
  ];

  /* ---------------- page ---------------- */
  function render() {
    const all = items();
    const cats = categories(all);
    const q = state.q.trim().toLowerCase();
    let list = all.filter((p) => (state.category === "all" || p.category === state.category)
      && (!q || (p.title + " " + p.brand + " " + p.categoryTitle).toLowerCase().includes(q)));
    const sorters = {
      popular: (a, b) => b.sold - a.sold, rating: (a, b) => (b.rating || 0) - (a.rating || 0),
      low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, discount: (a, b) => off(b) - off(a),
    };
    list = list.slice().sort(sorters[state.sort]);
    const deals = all.slice().sort(sorters.discount).slice(0, 10);
    const kh = khoozoItems();
    const b = BANNERS[state.banner];
    const cartCount = readCart().reduce((n, x) => n + x.qty, 0);

    root.innerHTML = `
      <div class="ec-band">
        <div class="container">
          <form class="ec-search" role="search" data-search>
            <input type="search" value="${esc(state.q)}" placeholder="${esc(t("searchHint"))}" aria-label="${esc(t("searchHint"))}">
            <button type="submit" aria-label="Search"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i></button>
          </form>
          <nav class="ec-tabs" aria-label="Categories">
            <button type="button" data-cat="all" class="${state.category === "all" ? "is-on" : ""}">${esc(t("all"))}</button>
            ${cats.map((c) => `<button type="button" data-cat="${esc(c.slug)}" class="${state.category === c.slug ? "is-on" : ""}">${esc(c.title)}</button>`).join("")}
          </nav>
          <div class="ec-banner" style="background:${b.bg}">
            <div class="ec-banner-text">
              <h1>${esc(t(b.k))}</h1><p>${esc(t(b.k + "Sub"))}</p>
              <button type="button" class="ec-banner-btn" data-go="${b.go}">${esc(t("shopNow"))} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button>
            </div>
            <i class="${b.icon} ec-banner-icon" aria-hidden="true"></i>
            <div class="ec-dots">${BANNERS.map((_, i) => `<button type="button" data-banner="${i}" class="${i === state.banner ? "is-on" : ""}" aria-label="Banner ${i + 1}"></button>`).join("")}</div>
          </div>
          <div class="ec-cats">
            ${cats.map((c) => `<button type="button" class="ec-cat" data-cat="${esc(c.slug)}"><span style="color:${esc(c.colors[0])}"><i class="${esc(c.icon)}" aria-hidden="true"></i></span>${esc(c.title)}</button>`).join("")}
          </div>
        </div>
      </div>

      <div class="container ec-body">
        <section class="ec-trust">
          ${[["fa-truck-fast", "trustDelivery"], ["fa-money-bill-wave", "trustCod"], ["fa-rotate-left", "trustReturns"], ["fa-shield-halved", "trustSellers"]]
            .map(([i, k]) => `<div><span><i class="fa-solid ${i}" aria-hidden="true"></i></span><p><b>${esc(t(k))}</b><small>${esc(t(k + "Hint"))}</small></p></div>`).join("")}
        </section>

        ${state.category === "all" && !q ? shelf(t("deals"), t("dealsSub"), deals.map(card).join(""), true) : ""}
        ${state.category === "all" && !q && kh.length ? `<div id="ecKhoozo">${shelf(t("fromKhoozo"), t("fromKhoozoSub"), kh.map(khoozoCard).join(""))}</div>` : ""}

        <section class="ec-grid-wrap" id="ecGrid">
          <div class="ec-grid-head">
            <h2>${esc(state.category === "all" ? t("justForYou") : (cats.find((c) => c.slug === state.category) || {}).title || "")}
              <small>${digits(list.length)} ${esc(t("results"))}</small></h2>
            <label class="ec-sort">${esc(t("sort"))}
              <select data-sort>
                ${["popular", "rating", "discount", "low", "high"].map((s) => `<option value="${s}"${state.sort === s ? " selected" : ""}>${esc(t("sort" + s[0].toUpperCase() + s.slice(1)))}</option>`).join("")}
              </select>
            </label>
          </div>
          ${list.length ? `<div class="ec-grid">${list.map(card).join("")}</div>` : `<p class="ec-none">${esc(t("none"))}</p>`}
        </section>
      </div>

      <button type="button" class="ec-cart-fab" data-cart aria-label="${esc(t("cart"))}">
        <i class="fa-solid fa-cart-shopping" aria-hidden="true"></i>${cartCount ? `<span>${digits(cartCount)}</span>` : ""}
      </button>
      ${state.open ? sheet(all) : ""}
      ${state.cartOpen ? cartDrawer(all) : ""}`;
    document.body.classList.toggle("ec-locked", !!(state.open || state.cartOpen));
  }

  function sheet(all) {
    const p = all.find((x) => x.slug === state.open);
    if (!p) return "";
    const similar = all.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 6);
    return `<div class="ec-sheet" role="dialog" aria-modal="true" aria-label="${esc(p.title)}">
      <div class="ec-sheet-scroll">
        <div class="ec-gallery">
          ${tile(p, true)}
          <button type="button" class="ec-overlay ec-overlay-l" data-close aria-label="Back"><i class="fa-solid fa-chevron-left" aria-hidden="true"></i></button>
          <button type="button" class="ec-overlay ec-overlay-r" data-cart aria-label="${esc(t("cart"))}"><i class="fa-solid fa-cart-shopping" aria-hidden="true"></i></button>
        </div>
        <div class="ec-sheet-body">
          <div class="ec-big-price"><b>${taka(p.price)}</b>${p.was ? `<s>${taka(p.was)}</s><span class="ec-off-pill">-${digits(off(p))}%</span>` : ""}</div>
          <h2 class="ec-sheet-title">${esc(p.title)}</h2>
          <p class="ec-sheet-meta">${stars(p.rating)}<span>${digits(p.sold.toLocaleString("en-IN"))} ${esc(t("sold"))}</span><span>${esc(p.categoryTitle)}</span></p>
          <p class="ec-strip ec-strip-y"><i class="fa-solid fa-truck" aria-hidden="true"></i> ${esc(t("delivery"))}</p>
          <p class="ec-strip ec-strip-p"><i class="fa-solid fa-shield-halved" aria-hidden="true"></i> ${esc(t("safe"))}</p>
        </div>
        <div class="ec-gap"></div>
        <div class="ec-sheet-body ec-qty-row">
          <b>${esc(t("qty"))}</b>
          <span class="ec-in-stock">${esc(t("inStock"))}</span>
          <div class="ec-stepper"><button type="button" data-qty="-1" aria-label="-">−</button><span>${digits(state.qty)}</span><button type="button" data-qty="1" aria-label="+">+</button></div>
        </div>
        <div class="ec-gap"></div>
        <div class="ec-sheet-body ec-seller">
          <span class="ec-seller-icon"><i class="fa-solid fa-store" aria-hidden="true"></i></span>
          <p><b>${esc(p.brand)}</b><small>${esc(t("soldBy"))}</small></p>
          <button type="button" class="ec-pill" data-brand="${esc(p.brand)}">${esc(t("visit"))}</button>
        </div>
        <div class="ec-gap"></div>
        <div class="ec-sheet-body"><h3>${esc(t("description"))}</h3><p class="ec-desc">${esc(p.desc)}</p></div>
        ${similar.length ? `<div class="ec-gap"></div><div class="ec-sheet-body"><h3>${esc(t("similar"))}</h3><div class="ec-row">${similar.map(card).join("")}</div></div>` : ""}
      </div>
      <div class="ec-buybar">
        <button type="button" class="ec-bar-act" data-brand="${esc(p.brand)}"><i class="fa-solid fa-store" aria-hidden="true"></i>${esc(t("store"))}</button>
        <button type="button" class="ec-bar-act" data-wish="${esc(p.slug)}"><i class="fa-regular fa-star" aria-hidden="true"></i>${esc(t("wish"))}</button>
        <button type="button" class="ec-bar-cart" data-add="${esc(p.slug)}" aria-label="${esc(t("addToCart"))}"><i class="fa-solid fa-cart-plus" aria-hidden="true"></i></button>
        <button type="button" class="ec-bar-buy" data-buy="${esc(p.slug)}"><b>${taka(p.price * state.qty)}</b><small>${esc(t("buyNow"))}</small></button>
      </div>
    </div>`;
  }

  function cartDrawer(all) {
    const rows = readCart().map((c) => ({ ...c, p: all.find((x) => x.slug === c.slug) })).filter((r) => r.p);
    const total = rows.reduce((n, r) => n + r.p.price * r.qty, 0);
    return `<div class="ec-drawer-bg" data-cart-close></div>
    <aside class="ec-drawer" role="dialog" aria-modal="true" aria-label="${esc(t("cart"))}">
      <header><h2>${esc(t("cart"))}</h2><button type="button" data-cart-close aria-label="Close"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></header>
      ${rows.length ? `<ul class="ec-lines">${rows.map((r) => `<li>
          <span class="ec-line-tile">${tile(r.p)}</span>
          <div><p>${esc(r.p.title)}</p><b>${taka(r.p.price)}</b>
            <div class="ec-stepper ec-stepper-sm"><button type="button" data-line="${esc(r.slug)}" data-d="-1">−</button><span>${digits(r.qty)}</span><button type="button" data-line="${esc(r.slug)}" data-d="1">+</button></div>
          </div>
          <button type="button" class="ec-line-x" data-line="${esc(r.slug)}" data-d="-99" aria-label="${esc(t("remove"))}"><i class="fa-solid fa-trash" aria-hidden="true"></i></button>
        </li>`).join("")}</ul>
        <footer><p>${esc(t("subtotal"))} <b>${taka(total)}</b></p>
          <a class="ec-wa" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent(
            t("orderIntro") + "\n" + rows.map((r) => `• ${r.p.title} × ${r.qty} = ৳${(r.p.price * r.qty).toLocaleString("en-IN")}`).join("\n") + `\n${t("orderTotal")}: ৳${total.toLocaleString("en-IN")}`)}">
            <i class="fa-brands fa-whatsapp" aria-hidden="true"></i> ${esc(t("orderWa"))}</a></footer>`
      : `<p class="ec-none">${esc(t("cartEmpty"))}</p>`}
    </aside>`;
  }

  function toast(msg) {
    let el = document.querySelector(".ec-toast");
    if (!el) { el = document.createElement("div"); el.className = "ec-toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = msg;
    el.classList.add("is-on");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => el.classList.remove("is-on"), 2200);
  }

  const scrollTo = (id) => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); };

  /* ---------------- events ---------------- */
  root.addEventListener("click", (e) => {
    const el = e.target.closest("button, a");
    if (!el) return;
    const d = el.dataset;
    if (d.open) { state.open = d.open; state.qty = 1; render(); return; }
    if (d.close !== undefined) { state.open = null; render(); return; }
    if (d.cat) { state.category = d.cat; state.q = ""; render(); scrollTo("ecGrid"); return; }
    if (d.banner) { state.banner = Number(d.banner); render(); return; }
    if (d.go) {
      if (d.go === "deals") state.sort = "discount";
      state.category = "all"; render(); scrollTo(d.go === "khoozo" ? "ecKhoozo" : "ecGrid"); return;
    }
    if (d.qty) { state.qty = Math.max(1, Math.min(10, state.qty + Number(d.qty))); render(); return; }
    if (d.brand) { state.open = null; state.q = d.brand; state.category = "all"; render(); scrollTo("ecGrid"); return; }
    if (d.wish) { toast("★ " + t("wish")); return; }
    if (d.add) { addToCart(d.add, state.qty); render(); toast(t("added")); return; }
    if (d.buy) { addToCart(d.buy, state.qty); state.open = null; state.cartOpen = true; render(); return; }
    if (d.cart !== undefined) { state.open = null; state.cartOpen = true; render(); return; }
    if (d.cartClose !== undefined) { state.cartOpen = false; render(); return; }
    if (d.line) {
      const c = readCart();
      const row = c.find((x) => x.slug === d.line);
      if (row) row.qty = Math.min(10, row.qty + Number(d.d));
      saveCart(c.filter((x) => x.qty > 0));
      render();
    }
  });

  root.addEventListener("submit", (e) => {
    if (!e.target.matches("[data-search]")) return;
    e.preventDefault();
    state.q = e.target.querySelector("input").value;
    state.category = "all";
    render();
    scrollTo("ecGrid");
  });

  root.addEventListener("change", (e) => {
    if (e.target.matches("[data-sort]")) { state.sort = e.target.value; render(); }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && (state.open || state.cartOpen)) { state.open = null; state.cartOpen = false; render(); }
  });

  setInterval(() => {
    // Never redraw under an open sheet or while the shopper is typing or choosing.
    if (state.open || state.cartOpen || document.hidden || document.activeElement?.matches(".ec input, .ec select")) return;
    state.banner = (state.banner + 1) % BANNERS.length;
    render();
  }, 6000);

  /* js/catalog.js redraws through this hook after loading fresh items or switching language. */
  const prevHook = window.khoozoOnLangChange;
  window.khoozoOnLangChange = function () {
    if (prevHook) prevHook();
    render();
  };

  document.addEventListener("DOMContentLoaded", render);
})();
