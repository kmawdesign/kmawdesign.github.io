(function () {
  const S = window.SITE, P = window.PROJECTS;
  const $ = (sel) => document.querySelector(sel);
  // Headline verbs, typed out in turn
  const VERBS = [["adapts", 1117, 504], ["connects", 1252, 327], ["delights", 1324, 499], ["resonates", 1279, 406], ["sings", 1277, 370], ["invites", 1358, 243], ["lingers", 1064, 555], ["sticks", 1138, 424], ["shines", 1194, 448], ["surprises", 1410, 453], ["inspires", 1353, 415], ["engages", 1314, 376], ["comforts", 1405, 329], ["celebrates", 1296, 330], ["pops", 934, 385]];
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
          <div class="hero-top label"><span>Portfolio © ${new Date().getFullYear()}</span><span>${esc(S.title)}</span><span>${esc(S.location)}</span></div>
          <h1>Visual design that <span class="accent typed" aria-live="off">${VERBS.map((v) => `<span class="ghost" aria-hidden="true">${v[0]}.</span>`).join("")}<span class="live"><span class="verb-word">${VERBS[0][0]}</span><span class="caret" aria-hidden="true"></span>.</span></span></h1>
          <div class="hero-foot">
            <p class="hero-intro">${esc(S.intro)}</p>
            <p class="status"><i></i>Open to new roles</p>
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
      <figure class="g ${g.size || "full"}${g.fit ? " fit" : ""}${g.shrink ? " shrink" : ""}${g.center ? " center" : ""} reveal"${(g.ratio || g.col || g.style) ? ` style="${g.ratio ? `aspect-ratio:${g.ratio};` : ""}${g.col ? `grid-column:${g.col};` : ""}${g.style || ""}"` : ""}><img src="${g.src}" alt="${esc(p.title)}" loading="lazy"></figure>`).join("");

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

  // Click-through gallery: { carousel: [src, ...] }. Slides sit on a strip with the
  // neighbours peeking in at each side; the set is rendered three times so it loops.
  function carouselHTML(g) {
    const n = g.carousel.length;
    const slide = (s, k, copy) => `<div class="car-slide${copy ? " car-clone" : ""}" data-k="${k}"${copy ? ' aria-hidden="true"' : ""}><img src="${s}" alt="${copy ? "" : `${esc(g.label || "Illustration")} ${k + 1} of ${n}`}"></div>`;
    return `<figure class="g full carousel reveal" tabindex="0" aria-roledescription="carousel" aria-label="${esc(g.label || "Gallery")}">
      <div class="car-view"><div class="car-track">${[1, 0, 1].map((copy) => g.carousel.map((s, k) => slide(s, k, copy)).join("")).join("")}</div></div>
      <button class="car-btn car-prev" aria-label="Previous">←</button><button class="car-btn car-next" aria-label="Next">→</button>
      <div class="car-foot"><div class="car-dots">${g.carousel.map((_, k) => `<button aria-label="Go to ${k + 1}"${k ? "" : ' class="on"'}></button>`).join("")}</div><span class="label car-count">01 / ${pad(n)}</span></div>
    </figure>`;
  }

  function initCarousels() {
    document.querySelectorAll(".carousel").forEach((c) => {
      const view = c.querySelector(".car-view"), track = c.querySelector(".car-track");
      const slides = [...c.querySelectorAll(".car-slide")], n = slides.length / 3;
      const dots = [...c.querySelectorAll(".car-dots button")], count = c.querySelector(".car-count");
      let v = n; // index into the tripled strip; the middle copy is n..2n-1
      const place = (animate) => {
        track.style.transition = animate ? "" : "none";
        const s = slides[v];
        track.style.transform = `translateX(${view.clientWidth / 2 - (s.offsetLeft + s.offsetWidth / 2)}px)`;
        slides.forEach((el, j) => el.classList.toggle("on", j === v));
        const i = v % n;
        dots.forEach((d, j) => d.classList.toggle("on", j === i));
        count.textContent = `${pad(i + 1)} / ${pad(n)}`;
        if (!animate) { void track.offsetWidth; track.style.transition = ""; }
      };
      const go = (to) => { v = to; place(true); };
      track.addEventListener("transitionend", (e) => { if (e.target !== track) return; if (v < n || v >= 2 * n) { v = n + (v % n); place(false); } });
      c.querySelector(".car-prev").addEventListener("click", () => go(v - 1));
      c.querySelector(".car-next").addEventListener("click", () => go(v + 1));
      dots.forEach((d, j) => d.addEventListener("click", () => go(n + j)));
      slides.forEach((s, j) => s.addEventListener("click", () => { if (j !== v) go(j); }));
      c.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") go(v - 1); if (e.key === "ArrowRight") go(v + 1); });
      let x0 = null;
      c.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
      c.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(v + (dx < 0 ? 1 : -1)); x0 = null; });
      c.querySelectorAll("img").forEach((im) => { if (!im.complete) im.addEventListener("load", () => place(false)); });
      window.addEventListener("resize", () => place(false));
      place(false);
    });
  }

  // Click-to-zoom viewer (projects with lightbox: true)
  function initLightbox() {
    const imgs = [...document.querySelectorAll(".p-gallery img")].filter((im) => !im.closest(".car-clone"));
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
    imgs.forEach((im, k) => { im.classList.add("zoomable"); im.addEventListener("click", () => { const s = im.closest(".car-slide"); if (!s || s.classList.contains("on")) open(k); }); });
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

  // Hero headline: type out each verb, pause, backspace it, type the next.
  function rotateVerbs() {
    const el = document.querySelector(".verb-word");
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = VERBS.map((v) => v[0]);
    let i = 0, n = words[0].length, del = true;
    const tick = () => {
      const w = words[i];
      if (del) {
        n--; el.textContent = w.slice(0, n);
        if (n === 0) { del = false; i = (i + 1) % words.length; return setTimeout(tick, 250); }
        return setTimeout(tick, 45);
      }
      n++; el.textContent = w.slice(0, n);
      if (n === w.length) { del = true; return setTimeout(tick, 2000); }
      setTimeout(tick, 80 + Math.random() * 60);
    };
    setTimeout(tick, 2000);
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
