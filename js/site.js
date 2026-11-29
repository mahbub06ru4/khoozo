/* ================================================================
   Khoozo — js/site.js
   Shared behaviour for every page (no frameworks):
     header state · mobile menu · "Our Solutions" mega menu ·
     scroll reveal · contact form → WhatsApp / email ·
     cards rendered from js/site-data.js (shop items, projects,
     courses, app screens, project detail).
   ================================================================ */
"use strict";
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const taka = (n) => "৳" + Number(n).toLocaleString("en-IN");
  document.documentElement.classList.remove("no-js");

  /* ---------- Header: solid once scrolled ---------- */
  const header = $(".site-header");
  const onScroll = () => header && header.classList.toggle("is-scrolled", window.scrollY > 12);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile slide-out menu ---------- */
  const burger = $(".burger");
  const scrim = $(".nav-scrim");
  const setNav = (open) => {
    document.body.classList.toggle("nav-open", open);
    if (burger) { burger.setAttribute("aria-expanded", String(open)); burger.setAttribute("aria-label", open ? "Close menu" : "Open menu"); }
    document.body.style.overflow = open ? "hidden" : "";
  };
  burger && burger.addEventListener("click", () => setNav(!document.body.classList.contains("nav-open")));
  scrim && scrim.addEventListener("click", () => setNav(false));
  $$(".nav a").forEach((a) => a.addEventListener("click", () => setNav(false)));

  /* ---------- Mega menu (click / keyboard; hover on desktop) ---------- */
  $$(".nav-drop").forEach((drop) => {
    const btn = $("button", drop);
    const set = (open) => { drop.classList.toggle("is-open", open); btn.setAttribute("aria-expanded", String(open)); };
    btn.addEventListener("click", (e) => { e.stopPropagation(); set(!drop.classList.contains("is-open")); });
    const desktop = window.matchMedia("(hover: hover) and (min-width: 961px)");
    drop.addEventListener("mouseenter", () => desktop.matches && set(true));
    drop.addEventListener("mouseleave", () => desktop.matches && set(false));
    document.addEventListener("click", (e) => { if (!drop.contains(e.target)) set(false); });
    drop.addEventListener("keydown", (e) => { if (e.key === "Escape") { set(false); btn.focus(); } });
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setNav(false); });

  /* ---------- Scroll reveal ---------- */
  const reveal = () => {
    const els = $$(".reveal:not(.is-in)");
    if (!("IntersectionObserver" in window)) return els.forEach((el) => el.classList.add("is-in"));
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach((el) => io.observe(el));
  };

  /* ---------- Footer year ---------- */
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- Contact form: opens WhatsApp (or email) with the message ---------- */
  const form = $("#contactForm");
  if (form) {
    const topic = new URLSearchParams(location.search).get("topic");
    if (topic && form.service) form.service.value = topic;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = form.elements;
      let ok = true;
      const need = (name, test, msg) => {
        const err = $(`[data-err="${name}"]`, form);
        const bad = !test(f[name].value.trim());
        if (err) err.textContent = bad ? msg : "";
        if (bad) ok = false;
      };
      need("name", (v) => v.length > 1, "Please enter your name.");
      need("phone", (v) => /^(?:\+?880|0)?1[3-9]\d{8}$/.test(v.replace(/[\s-]/g, "")) || (v === "" && f.email.value.trim()), "Enter a Bangladeshi mobile number, or leave it empty and give an email.");
      need("email", (v) => v === "" || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v), "Please enter a valid email.");
      need("message", (v) => v.length > 4, "Please write a short message.");
      if (!ok) return;
      const text = `Hi Khoozo, I'm ${f.name.value.trim()}.\nTopic: ${f.service.value}\n${f.message.value.trim()}\n${f.phone.value.trim() ? "Phone: " + f.phone.value.trim() + "\n" : ""}${f.email.value.trim() ? "Email: " + f.email.value.trim() : ""}`;
      const via = e.submitter && e.submitter.value === "email"
        ? `mailto:support@khoozo.com?subject=${encodeURIComponent("Khoozo enquiry: " + f.service.value)}&body=${encodeURIComponent(text)}`
        : `https://wa.me/8801818120900?text=${encodeURIComponent(text)}`;
      window.open(via, "_blank", "noopener");
      const st = $("#formStatus");
      if (st) st.textContent = "Thanks! Your message is ready to send in the window that just opened.";
    });
  }

  /* ---------- Cards from js/site-data.js ---------- */
  const hasData = typeof KHOOZO_SHOP_ITEMS !== "undefined";
  const live = typeof KHOOZO_SHOP_LIVE === "undefined" || KHOOZO_SHOP_LIVE;
  const orderUrl = (item) => `https://wa.me/${KHOOZO_WHATSAPP}?text=${encodeURIComponent(`Hi Khoozo, I want to buy: ${item.title}${item.price ? " (" + taka(item.price) + ")" : ""}. How do I pay?`)}`;
  const shopUrl = (item) => (live ? `${KHOOZO_SHOP_URL}/product/${encodeURIComponent(item.id)}` : orderUrl(item));
  const shopCta = (label) => (live ? `${label} <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>` : `<i class="fa-brands fa-whatsapp" aria-hidden="true"></i> Order on WhatsApp`);

  function shopCard(p) {
    const media = p.cover
      ? `<img src="${esc(p.cover)}" alt="" loading="lazy">`
      : `<span class="p-icon" style="background:linear-gradient(135deg,${esc(p.colors[0])},${esc(p.colors[1])})"><i class="${esc(p.icon)}" aria-hidden="true"></i></span>`;
    const price = p.price ? `<span class="price"><b>${taka(p.price)}</b>${p.originalPrice > p.price ? `<s>${taka(p.originalPrice)}</s>` : ""}</span>` : "<span></span>";
    return `<a class="p-card reveal" href="${shopUrl(p)}" target="_blank" rel="noopener">
      <div class="p-media">${media}<span class="p-tag">${p.software ? "Software" : "Digital product"}</span></div>
      <div class="p-body"><h3>${esc(p.title)}</h3><p>${esc(p.tagline)}</p>
        <div class="p-foot">${price}<span class="link-arrow">${shopCta("View in Shop")}</span></div></div></a>`;
  }

  const projectImg = (p) => (p.gallery[0] && p.gallery[0].src) || "";
  const category = (p) => (p.id === "khoozo" ? "Mobile app · Marketplace" : /ota|travel/.test(p.id) ? "Travel technology" : /realestate/.test(p.id) ? "Real estate SaaS" : /ecommerce/.test(p.id) ? "E-commerce" : /dokan|office|fintrack/.test(p.id) ? "Business software" : "Mobile app");
  function projectCard(p) {
    return `<a class="p-card reveal" href="project.html?id=${encodeURIComponent(p.id)}">
      <div class="p-media">${projectImg(p) ? `<img src="${esc(projectImg(p))}" alt="${esc(p.title)} screenshot" loading="lazy">` : `<span class="p-icon"><i class="${esc(p.icon)}"></i></span>`}<span class="p-tag">${category(p)}</span></div>
      <div class="p-body"><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p>
        <div class="chips">${p.tech.slice(0, 3).map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
        <div class="p-foot"><span class="link-arrow">View project <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span></div></div></a>`;
  }

  function courseCard(c) {
    return `<a class="p-card reveal" href="${shopUrl(c)}" target="_blank" rel="noopener">
      <div class="p-media"><img src="${esc(c.image)}" alt="" loading="lazy"><span class="p-tag">Course</span></div>
      <div class="p-body"><h3>${esc(c.title)}</h3><p>${esc(c.summary)}</p>
        <div class="p-foot"><span class="price"><b>${taka(c.price)}</b>${c.originalPrice > c.price ? `<s>${taka(c.originalPrice)}</s>` : ""}</span><span class="link-arrow">${shopCta("Enrol")}</span></div></div></a>`;
  }

  if (hasData) {
    const featured = $("#featuredProducts");
    if (featured) {
      const ids = (featured.dataset.ids || "").split(",").filter(Boolean);
      const list = ids.length ? ids.map((id) => KHOOZO_SHOP_ITEMS.find((p) => p.id === id)).filter(Boolean) : KHOOZO_SHOP_ITEMS.slice(0, 6);
      featured.innerHTML = list.map(shopCard).join("");
    }

    const shopGrid = $("#shopGrid");
    if (shopGrid) {
      const tabs = $("#shopTabs");
      const draw = (kind) => {
        const items = KHOOZO_SHOP_ITEMS.filter((p) => kind === "all" || (kind === "software" ? p.software : !p.software));
        shopGrid.innerHTML = items.map(shopCard).join("");
        reveal();
      };
      tabs && tabs.addEventListener("click", (e) => {
        const b = e.target.closest("[data-kind]");
        if (!b) return;
        $$(".tab", tabs).forEach((t) => { t.classList.toggle("is-active", t === b); t.setAttribute("aria-selected", String(t === b)); });
        draw(b.dataset.kind);
      });
      draw("all");
    }

    const courseGrid = $("#courseGrid");
    if (courseGrid) courseGrid.innerHTML = KHOOZO_COURSES.map(courseCard).join("");

    const projectGrid = $("#projectGrid");
    if (projectGrid) {
      const limit = Number(projectGrid.dataset.limit) || 0;
      const list = limit ? KHOOZO_PROJECTS.slice(0, limit) : KHOOZO_PROJECTS;
      projectGrid.innerHTML = list.map(projectCard).join("");
    }

    const shots = $("#appShots");
    if (shots) {
      const role = shots.dataset.role;
      shots.innerHTML = KHOOZO_APP_SHOWCASE.filter((s) => !role || s.role === role || s.role === "all").map((s) =>
        `<figure class="shot"><img src="${esc(s.src)}" alt="${esc(s.title)}" loading="lazy"><figcaption><b>${esc(s.title)}</b><span>${esc(s.text)}</span></figcaption></figure>`).join("");
    }

    /* Customer reviews: shown only when real ones exist */
    const reviews = typeof KHOOZO_REVIEWS !== "undefined" ? KHOOZO_REVIEWS : [];
    const reviewBox = $("#reviews");
    if (reviewBox && reviews.length) {
      $("#reviewGrid").innerHTML = reviews.map((r) => `<blockquote class="review reveal">
        <div class="stars" aria-label="${Number(r.rating) || 5} out of 5">${"<i class=\"fa-solid fa-star\"></i>".repeat(Number(r.rating) || 5)}</div>
        <p>${esc(r.text)}</p><footer><span><b>${esc(r.name)}</b>${r.service ? " · " + esc(r.service) : ""}</span><span>${esc(r.source || "")}</span></footer></blockquote>`).join("");
      reviewBox.hidden = false;
    }

    /* project.html?id=… */
    const detail = $("#projectDetail");
    if (detail) {
      const id = new URLSearchParams(location.search).get("id");
      if (id === "khoozo") { location.replace("app.html"); return; }
      const p = KHOOZO_PROJECTS.find((x) => x.id === id);
      if (!p) {
        detail.innerHTML = `<div class="center"><h2>Project not found</h2><p>It may have moved.</p><a class="btn btn-primary" href="projects.html">See all projects</a></div>`;
      } else {
        document.title = `${p.title} | Khoozo Projects`;
        const m = $('meta[name="description"]'); if (m) m.setAttribute("content", p.summary);
        $("#projectTitle").textContent = p.title;
        $("#projectLede").textContent = p.summary;
        $("#projectCrumb").textContent = p.title;
        const g = p.gallery;
        detail.innerHTML = `
          <div class="detail-grid">
            <div>
              ${g.length ? `<div class="gallery-main reveal"><img id="galMain" src="${esc(g[0].src)}" alt="${esc(g[0].alt)}"></div>
              <div class="gallery-thumbs" role="list">${g.map((x, i) => `<button type="button" role="listitem" class="${i ? "" : "is-active"}" data-src="${esc(x.src)}" data-alt="${esc(x.alt)}" aria-label="Show ${esc(x.alt)}"><img src="${esc(x.src)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
              <div class="panel reveal"><h2 style="font-size:1.4rem">About this project</h2><p>${esc(p.desc)}</p>
                ${p.features.length ? `<ul class="check-list">${p.features.map((f) => `<li><i class="fa-solid fa-check" aria-hidden="true"></i><span>${esc(f)}</span></li>`).join("")}</ul>` : ""}</div>
            </div>
            <aside class="sticky">
              <div class="panel reveal"><h3>Category</h3><p>${category(p)}</p><h3>Built with</h3><div class="chips">${p.tech.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div></div>
              <div class="panel reveal"><h3>Want something like this?</h3><p>We build custom software, or adapt this one to your business.</p>
                <a class="btn btn-primary" style="width:100%" href="contact.html?topic=Custom%20software">Talk to us <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a></div>
            </aside>
          </div>`;
        const main = $("#galMain");
        $$(".gallery-thumbs button", detail).forEach((b) => b.addEventListener("click", () => {
          main.src = b.dataset.src; main.alt = b.dataset.alt;
          $$(".gallery-thumbs button", detail).forEach((x) => x.classList.toggle("is-active", x === b));
        }));
      }
    }
  }

  reveal();
})();
