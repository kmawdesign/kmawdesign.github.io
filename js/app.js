(function () {
  const S = window.SITE, P = window.PROJECTS;
  const $ = (sel) => document.querySelector(sel);
  // Hand-lettered headline words: [name, width, height] of img/verbs/<name>.png
  const VERBS = [["connects", 1252, 327], ["delights", 1324, 499], ["resonates", 1279, 406], ["sings", 1277, 370], ["invites", 1358, 243], ["lingers", 1064, 555], ["sticks", 1138, 424], ["shines", 1194, 448], ["surprises", 1410, 453], ["inspires", 1353, 415], ["engages", 1314, 376], ["comforts", 1405, 329], ["celebrates", 1296, 330], ["adapts", 1117, 504], ["pops", 934, 385]];
  const pad = (n) => String(n).padStart(2, "0");
  const esc = (s) => String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function header() {
    const resume = S.resume ? `<a class="hide-sm" href="${esc(S.resume)}" target="_blank" rel="noopener">Résumé</a>` : "";
    return `
      <header class="site-header">
        <div class="wrap">
          <a class="brand" href="index.html" aria-label="${esc(S.name)} — home">
            <span>${esc(S.name)}</span>
          </a>
          <nav class="site-nav">
            <a href="index.html#work">Work</a>
            <a class="hide-sm" href="index.html#about">About</a>
            ${resume}
            <a href="index.html#contact">Contact</a>
          </nav>
        </div>
      </header>`;
  }

  function footer() {
    return `<footer class="site-footer"><div class="wrap label"><span>© ${new Date().getFullYear()} ${esc(S.name)}</span><a class="link" href="#top">Back to top ↑</a></div></footer>`;
  }

  function setFavicon() {
    const l = document.createElement("link");
    l.rel = "icon"; l.href = S.favicon;
    document.head.appendChild(l);
  }

  // ---------- Home ----------
  function renderHome() {
    document.title = `${S.name} — ${S.title}`;

    const cards = P.map((p, i) => `
      <a class="card reveal" href="project.html?p=${p.slug}">
        <div class="card-media">
          <img src="${p.card || p.cover}" alt="${esc(p.title)}" loading="lazy"${p.cardPosition ? ` style="object-position:${p.cardPosition}"` : ""}>
        </div>
        <div class="card-meta">
          <span class="card-title"><span class="num">${pad(i + 1)}</span>${esc(p.title)}<span class="arrow">→</span></span>
          <span class="card-tags">${p.tags.map(esc).join(" · ")}</span>
        </div>
      </a>`).join("");

    const links = [
      S.linkedin && `<a class="link" href="${esc(S.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>`,
      S.instagram && `<a class="link" href="${esc(S.instagram)}" target="_blank" rel="noopener">Instagram ↗</a>`,
      S.resume && `<a class="link" href="${esc(S.resume)}" target="_blank" rel="noopener">Résumé ↗</a>`,
      `<a class="link" href="portfolio.pdf" target="_blank" rel="noopener">PDF portfolio ↗</a>`,
    ].filter(Boolean).join("");

    $("#app").innerHTML = `
      ${header()}
      <section class="hero" id="top">
        <div class="wrap">
          <p class="status"><i></i>Open to new roles</p>
          <h1>Visual design that <span class="verbs" role="img" aria-label="connects">${VERBS.map(([w, W, H], k) => `<span class="scrap${k ? "" : " on"}"><span class="paper" style="clip-path:${torn()}"><span class="verb" style="-webkit-mask-image:url(img/verbs/${w}.png);mask-image:url(img/verbs/${w}.png);aspect-ratio:${W}/${H};height:${Math.min(1.1, 3.5 * H / W).toFixed(3)}em"></span></span></span>`).join("")}</span></h1>
          <p class="hero-intro">${esc(S.intro)}</p>
          <div class="hero-meta">
            <div><span class="label">Currently</span>${esc(S.title)}, Sur la table</div>
            <div><span class="label">Based in</span>${esc(S.location)}</div>
            <div><span class="label">Contact</span><a class="link" href="mailto:${esc(S.email)}">${esc(S.email)}</a></div>
          </div>
        </div>
      </section>

      <section class="section" id="work">
        <div class="wrap">
          <div class="section-head"><h2>Selected work</h2><span class="label">${pad(P.length)} projects</span></div>
          <div class="work-grid">${cards}</div>
        </div>
      </section>

      <section class="section about" id="about">
        <div class="wrap">
          <div class="section-head"><h2>About</h2><span class="label">${esc(S.location)}</span></div>
          <div class="about-grid">
            <div class="about-photo reveal"><img src="${S.portrait}" alt="Portrait of ${esc(S.name)}"></div>
            <div class="about-copy reveal">
              ${S.about.map((p) => `<p>${esc(p)}</p>`).join("")}
              ${S.facts ? `<dl class="facts">${S.facts.map(([k, v]) => `<div><dt class="label">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : ""}
              ${S.experience ? `<div class="experience"><span class="label">Experience</span><ul>${S.experience.map(([r, c, d]) => `<li><b>${esc(r)}</b><span>${esc(c)}</span><span class="label">${esc(d)}</span></li>`).join("")}</ul></div>` : ""}
              <div class="about-lists">
                <div><span class="label">What I do</span><ul>${S.skills.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div>
                <div><span class="label">Tools</span><ul class="tools">${S.tools.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section contact" id="contact">
        <div class="wrap">
          <p class="label">Contact</p>
          <h2 style="margin-top:1rem">Let's make something <span class="accent">great.</span></h2>
          <a class="contact-email" href="mailto:${esc(S.email)}">${esc(S.email)}</a>
          <div class="contact-links">${links}</div>
        </div>
      </section>
      ${footer()}`;
  }

  // ---------- Project ----------
  function renderProject() {
    const slug = new URLSearchParams(location.search).get("p");
    const i = Math.max(0, P.findIndex((p) => p.slug === slug));
    const p = P[i], next = P[(i + 1) % P.length];
    document.title = `${p.title} — ${S.name}`;

    const story = [["Challenge", p.challenge], ["Approach", p.approach], ["Outcome", p.outcome]]
      .filter(([, t]) => t)
      .map(([h, t]) => `<div class="reveal"><h3 class="label">${h}</h3><p>${esc(t)}</p></div>`).join("");

    const gallery = p.gallery.map((g) => g.carousel ? carouselHTML(g) : g.spacer ? `<div class="g-spacer"></div>` : g.split ? `<figure class="g ${g.size || "half"} split reveal"><div class="split-pat" style="background-image:url(${g.split})"></div><img src="${g.src}" alt="${esc(p.title)}" loading="lazy"${g.h ? ` style="max-height:${g.h}"` : ""}></figure>` : g.heading ? `<div class="g-head${g.first ? " first" : ""}${g.sub ? " sub" : ""}"><span class="label">${esc(g.heading)}</span>${g.note ? `<p class="g-note">${esc(g.note)}</p>` : ""}</div>` : `
      <figure class="g ${g.size || "full"}${g.fit ? " fit" : ""}${g.shrink ? " shrink" : ""} reveal"${(g.ratio || g.col || g.style) ? ` style="${g.ratio ? `aspect-ratio:${g.ratio};` : ""}${g.col ? `grid-column:${g.col};` : ""}${g.style || ""}"` : ""}><img src="${g.src}" alt="${esc(p.title)}" loading="lazy"></figure>`).join("");

    $("#app").innerHTML = `
      ${header()}
      <section class="p-hero${p.noCover ? " tight" : ""}" id="top">
        <div class="wrap">
          ${p.mark ? `<img class="p-mark" src="${p.mark}" alt="" aria-hidden="true">` : ""}
          <a class="label link p-back" href="index.html#work">← All work</a>
          <p class="label">${pad(i + 1)} — ${esc(p.tags.join(" · "))}</p>
          <h1>${esc(p.title)}</h1>
          <p class="summary">${esc(p.summary)}</p>
          ${p.hideMeta ? "" : `<div class="p-meta">
            <div><span class="label">Client</span>${esc(p.client)}</div>
            <div><span class="label">Year</span>${esc(p.year)}</div>
            ${p.role ? `<div><span class="label">Role</span>${esc(p.role)}</div>` : ""}
            ${p.hideDisciplines ? "" : `<div><span class="label">Disciplines</span>${esc(p.tags.join(", "))}</div>`}
          </div>`}
        </div>
      </section>
      <div class="wrap">
        ${p.noCover ? "" : `<div class="p-cover${p.coverFull ? " full" : ""}"><div class="p-cover-inner"><img src="${p.cover}" alt="${esc(p.title)}"${(p.coverPosition || p.coverStyle) ? ` style="${p.coverPosition ? `object-position:${p.coverPosition};` : ""}${p.coverStyle || ""}"` : ""}>${p.coverCallout ? `<div class="callout" style="left:${p.coverCallout.x}%;top:${p.coverCallout.y}%"><span>${esc(p.coverCallout.text)}</span><svg viewBox="0 0 120 90" aria-hidden="true"><path d="M14 10 C 2 30, 8 58, 52 74"/><path d="M40 66 L 54 75 L 42 84"/></svg></div>` : ""}</div></div>`}
        <section class="p-story${p.noCover ? " tight" : ""}">${story}</section>
        <section class="p-gallery">${gallery}</section>
        ${(p.skills || p.credits) ? `<section class="p-credits">
          ${p.skills ? `<div><span class="label">Skills</span>${p.skills.map(esc).join("<br>")}</div>` : ""}
          ${p.credits ? `<div><span class="label">Credits</span>${p.credits.map(esc).join("<br>")}</div>` : ""}
        </section>` : ""}
      </div>
      <a class="next" href="project.html?p=${next.slug}">
        <div class="wrap">
          <span class="label">Next project</span>
          <div class="t">${esc(next.title)}<span>→</span></div>
        </div>
      </a>
      ${footer()}`;
    initCarousels();
    if (p.lightbox) initLightbox();
    window.scrollTo(0, 0);
  }

  // Click-through gallery: { carousel: [src, ...] }
  function carouselHTML(g) {
    const n = g.carousel.length;
    return `<figure class="g full carousel reveal" tabindex="0" aria-roledescription="carousel" aria-label="${esc(g.label || "Gallery")}">
      <div class="car-track">${g.carousel.map((s, k) => `<div class="car-slide${k ? "" : " on"}" aria-hidden="${k ? "true" : "false"}"><img src="${s}" alt="${esc(g.label || "Illustration")} ${k + 1} of ${n}" loading="${k ? "lazy" : "eager"}"></div>`).join("")}</div>
      <button class="car-btn car-prev" aria-label="Previous">←</button><button class="car-btn car-next" aria-label="Next">→</button>
      <div class="car-foot"><div class="car-dots">${g.carousel.map((_, k) => `<button aria-label="Go to ${k + 1}"${k ? "" : ' class="on"'}></button>`).join("")}</div><span class="label car-count">01 / ${pad(n)}</span></div>
    </figure>`;
  }

  function initCarousels() {
    document.querySelectorAll(".carousel").forEach((c) => {
      const slides = [...c.querySelectorAll(".car-slide")], dots = [...c.querySelectorAll(".car-dots button")], count = c.querySelector(".car-count");
      let i = 0;
      const go = (k) => {
        i = (k + slides.length) % slides.length;
        slides.forEach((s, j) => { s.classList.toggle("on", j === i); s.setAttribute("aria-hidden", j === i ? "false" : "true"); });
        dots.forEach((d, j) => d.classList.toggle("on", j === i));
        count.textContent = `${pad(i + 1)} / ${pad(slides.length)}`;
      };
      c.querySelector(".car-prev").addEventListener("click", () => go(i - 1));
      c.querySelector(".car-next").addEventListener("click", () => go(i + 1));
      dots.forEach((d, j) => d.addEventListener("click", () => go(j)));
      c.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") go(i - 1); if (e.key === "ArrowRight") go(i + 1); });
      let x0 = null;
      c.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
      c.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); x0 = null; });
    });
  }

  // Click-to-zoom viewer (projects with lightbox: true)
  function initLightbox() {
    const imgs = [...document.querySelectorAll(".p-gallery img")];
    if (!imgs.length) return;
    const box = document.createElement("div");
    box.className = "lb"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Image viewer"); box.hidden = true;
    box.innerHTML = `<img class="lb-img" alt=""><button class="lb-btn lb-close" aria-label="Close">×</button><button class="lb-btn lb-prev" aria-label="Previous">←</button><button class="lb-btn lb-next" aria-label="Next">→</button><span class="label lb-count"></span>`;
    document.body.appendChild(box);
    const big = box.querySelector(".lb-img"), count = box.querySelector(".lb-count");
    let i = 0, last = null;
    const show = (k) => { i = (k + imgs.length) % imgs.length; big.src = imgs[i].currentSrc || imgs[i].src; big.alt = imgs[i].alt; count.textContent = `${pad(i + 1)} / ${pad(imgs.length)}`; };
    const open = (k) => { last = document.activeElement; show(k); box.hidden = false; document.body.style.overflow = "hidden"; box.querySelector(".lb-close").focus(); };
    const close = () => { box.hidden = true; document.body.style.overflow = ""; if (last) last.focus(); };
    imgs.forEach((im, k) => { im.classList.add("zoomable"); im.addEventListener("click", () => open(k)); });
    box.querySelector(".lb-close").addEventListener("click", close);
    box.querySelector(".lb-prev").addEventListener("click", (e) => { e.stopPropagation(); show(i - 1); });
    box.querySelector(".lb-next").addEventListener("click", (e) => { e.stopPropagation(); show(i + 1); });
    box.addEventListener("click", (e) => { if (e.target === box) close(); });
    document.addEventListener("keydown", (e) => { if (box.hidden) return; if (e.key === "Escape") close(); if (e.key === "ArrowLeft") show(i - 1); if (e.key === "ArrowRight") show(i + 1); });
    let x0 = null;
    box.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1)); x0 = null; });
  }

  function reveal() {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  }

  // Hero headline: each hand-lettered verb sits on a torn paper scrap; a new
  // scrap drops onto the pile every few seconds, building a small messy stack.
  function rotateVerbs() {
    const box = document.querySelector(".verbs");
    if (!box) return;
    const scraps = [...box.querySelectorAll(".scrap")];
    const rnd = (a, b) => a + Math.random() * (b - a);
    const place = (s) => {
      s.style.setProperty("--r", `${rnd(-4.5, 4.5).toFixed(1)}deg`);
      s.style.setProperty("--x", `${rnd(-0.12, 0.3).toFixed(2)}em`);
      s.style.setProperty("--y", `${rnd(-0.06, 0.08).toFixed(2)}em`);
    };
    place(scraps[0]); scraps[0].style.setProperty("--r", "-2deg");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const KEEP = 4; // scraps visible in the pile
    const pile = [scraps[0]];
    let i = 0, z = 1;
    setInterval(() => {
      i = (i + 1) % scraps.length;
      const s = scraps[i];
      s.classList.remove("gone", "drop", "on");
      place(s);
      s.style.zIndex = ++z;
      void s.offsetWidth; // restart the drop animation
      s.classList.add("on", "drop");
      pile.push(s);
      while (pile.length > KEEP) { const old = pile.shift(); old.classList.add("gone"); old.classList.remove("on"); }
      box.setAttribute("aria-label", VERBS[i][0]);
    }, 2600);
  }

  // Random torn-paper outline for clip-path (jagged edges all around)
  function torn() {
    const p = [], j = (a) => (a + (Math.random() - 0.5) * 3.2).toFixed(1);
    for (let x = 0; x <= 100; x += 5) p.push(`${x}% ${j(2.5)}%`);
    for (let y = 8; y <= 92; y += 12) p.push(`${j(98)}% ${y}%`);
    for (let x = 100; x >= 0; x -= 5) p.push(`${x}% ${j(97.5)}%`);
    for (let y = 92; y >= 8; y -= 12) p.push(`${j(2)}% ${y}%`);
    return `polygon(${p.join(",")})`;
  }

  function headerOnScroll() {
    const h = $(".site-header");
    const on = () => h.classList.toggle("scrolled", window.scrollY > 8);
    window.addEventListener("scroll", on, { passive: true }); on();
  }

  setFavicon();
  if (document.body.dataset.page === "project") renderProject(); else renderHome();
  reveal();
  headerOnScroll();
  rotateVerbs();
})();
