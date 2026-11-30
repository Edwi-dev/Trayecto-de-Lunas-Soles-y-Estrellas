/* Trayecto de Lunas, Soles y Estrellas — lógica de la plataforma.
   No es necesario editar este archivo para cambiar contenidos: use js/data.js */
(() => {
  "use strict";
  const S = window.SITE;
  const $ = (s, el = document) => el.querySelector(s);
  const main = $("#main");
  const root = document.documentElement;

  /* ---------- Preferencias (guardadas en el navegador si es posible) ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem("tlse:" + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem("tlse:" + k, JSON.stringify(v)); } catch { /* sin almacenamiento */ } },
  };
  const browserLang = (navigator.language || "es").slice(0, 2);
  let lang = store.get("lang", S.idiomas.some(l => l.code === browserLang) ? browserLang : "es");
  const prefs = Object.assign({ fs: 1, contrast: false, underline: false, motion: false }, store.get("prefs", {}));

  /* ---------- Traducción ---------- */
  const t = key => (S.ui[lang] && S.ui[lang][key]) || S.ui.es[key] || key;
  const tx = v => v == null ? "" : typeof v === "string" ? v : (v[lang] ?? v.es ?? "");
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isLac = () => lang === "lac";

  /* ---------- Símbolos (luna, sol, estrella) ---------- */
  const glyph = (etapa, size = 40) => {
    const g = {
      luna: `<path class="sym-luna" d="M26 6A15 15 0 1 0 26 34A12 12 0 1 1 26 6Z"/>`,
      sol: `<circle class="sym-sol" cx="20" cy="20" r="8"/><g class="sym-sol-rays"><path d="M20 3v5M20 32v5M3 20h5M32 20h5M8 8l3.5 3.5M28.5 28.5 32 32M8 32l3.5-3.5M28.5 11.5 32 8"/></g>`,
      estrella: `<path class="sym-estrella" d="M20 3l4.6 11.2 12 .9-9.2 7.8 2.9 11.8L20 28.4 9.7 34.7l2.9-11.8-9.2-7.8 12-.9z"/>`,
    }[etapa] || "";
    return `<svg viewBox="0 0 40 40" width="${size}" height="${size}" aria-hidden="true" focusable="false">${g}</svg>`;
  };

  /* ---------- Componentes de contenido ---------- */
  const ytId = id => esc(id).replace(/[^\w-]/g, "");
  function mediaCard(it) {
    const title = esc(tx(it.titulo));
    const desc = it.descripcion ? `<p>${esc(tx(it.descripcion))}</p>` : "";
    switch (it.tipo) {
      case "libro":
        return `<article class="card"><span class="tag">📖 ${t("sec_publicaciones")}</span><h3>${title}</h3>${desc}
          <div class="actions">
            ${it.pdf ? `<button class="btn solid" data-read="${esc(it.pdf)}" data-title="${title}">${t("read")}</button>
            <a class="btn" href="${esc(it.pdf)}" download>${t("download")} <span class="visually-hidden">${title}</span> (PDF)</a>` : ""}
            ${it.epub ? `<a class="btn" href="${esc(it.epub)}" download>${t("download")} (EPUB)</a>` : ""}
          </div></article>`;
      case "video": {
        let player = "";
        if (it.youtube) player = `<iframe src="https://www.youtube-nocookie.com/embed/${ytId(it.youtube)}?cc_load_policy=1&hl=${lang}&cc_lang_pref=${lang}" title="${title}" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
        else if (it.vimeo) player = `<iframe src="https://player.vimeo.com/video/${ytId(it.vimeo)}?texttrack=${lang}" title="${title}" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>`;
        else if (it.src) player = `<video controls preload="metadata" ${it.poster ? `poster="${esc(it.poster)}"` : ""}><source src="${esc(it.src)}">${it.subtitulos ? `<track kind="captions" src="${esc(it.subtitulos)}" srclang="${lang}" label="${esc(lang)}" default>` : ""}</video>`;
        return `<article class="card media-card"><span class="tag">🎬 Video</span><h3>${title}</h3>${player}${desc}${transcript(it)}</article>`;
      }
      case "audio":
        return `<article class="card media-card"><span class="tag">🎧 Audio</span><h3>${title}</h3>${desc}
          ${it.src ? `<audio controls preload="none" src="${esc(it.src)}"></audio>` : `<p class="empty">${t("empty")}</p>`}${transcript(it)}</article>`;
      case "imagen":
        return `<figure class="card media-card" style="margin:0"><img src="${esc(it.src)}" alt="${esc(tx(it.alt))}" loading="lazy"><figcaption><h3>${title}</h3>${desc}</figcaption></figure>`;
      case "enlace":
        return `<article class="card"><span class="tag">🔗 ${t("sec_cursos")}</span><h3>${title}</h3>${desc}
          <div class="actions"><a class="btn" href="${esc(it.url)}" ${/^https?:/.test(it.url) ? 'target="_blank" rel="noopener"' : ""}>${t("open_link")}</a></div></article>`;
      case "envivo": {
        const d = it.fecha ? new Date(it.fecha) : null;
        const when = d ? new Intl.DateTimeFormat(isLac() ? "es" : lang, { dateStyle: "full", timeStyle: "short" }).format(d) : "";
        const player = it.youtube ? `<iframe src="https://www.youtube-nocookie.com/embed/${ytId(it.youtube)}?cc_load_policy=1" title="${title}" loading="lazy" allow="fullscreen" allowfullscreen></iframe>` : "";
        return `<article class="card media-card"><div class="live"><span class="dot" aria-hidden="true"></span><span class="tag">${t("live_next")}</span></div>
          <h3>${title}</h3>${when ? `<p><time datetime="${esc(it.fecha)}">${esc(when)}</time></p>` : ""}${player}${desc}</article>`;
      }
      case "producto":
        return `<article class="card"><span class="tag">🛍️ ${t("nav_store")}</span><h3>${title}</h3>${desc}${it.precio ? `<p><strong>${esc(it.precio)}</strong></p>` : ""}
          <div class="actions"><a class="btn solid" href="${esc(it.url || "#")}">${t("nav_store")}</a></div></article>`;
      default: return "";
    }
  }
  const transcript = it => it.transcripcion ? `<details class="transcript"><summary>${t("transcript")}</summary><p>${esc(tx(it.transcripcion))}</p></details>` : "";
  const list = (items, emptyMsg = t("empty")) => items && items.length
    ? `<div class="cards">${items.map(mediaCard).join("")}</div>`
    : `<p class="empty">${emptyMsg}</p>`;

  /* ---------- Vistas ---------- */
  function trayectoSVG() {
    const caps = S.capitulos;
    return `
    <div class="trayecto">
      <svg viewBox="0 0 1200 560" role="img" aria-labelledby="tray-t">
        <title id="tray-t">${t("index")}: ${caps.map(c => `${t("chapter")} ${c.id}, ${esc(tx(c.titulo))}`).join("; ")}</title>
        <path id="river" class="river" d="M40 500 C 170 420, 260 520, 380 440 S 540 300, 650 360 S 840 300, 930 200 S 1060 130, 1110 70"/>
        <path class="river-line" d="M40 500 C 170 420, 260 520, 380 440 S 540 300, 650 360 S 840 300, 930 200 S 1060 130, 1110 70"/>
        <path class="arrow" d="M1078 64 L1122 58 L1112 100"/>
        <text class="stage-label" x="60" y="420">Lunas</text>
        <text class="stage-label" x="560" y="470">Soles</text>
        <text class="stage-label" x="820" y="400">Estrellas</text>
        <text class="end-label" x="900" y="44">Trayectos</text>
        <g id="nodes"></g>
      </svg>
      <ol class="trayecto-list">
        ${caps.map(c => `<li><a href="#/capitulo/${c.id}"><span class="ico">${glyph(c.etapa, 26)}</span><span><small>${t("chapter")} ${c.id}</small>${esc(tx(c.titulo))}</span></a></li>`).join("")}
      </ol>
    </div>`;
  }
  function placeNodes() {
    const path = $("#river"), g = $("#nodes");
    if (!path || !g) return;
    const L = path.getTotalLength();
    const ts = [0.12, 0.31, 0.5, 0.69, 0.87];
    g.innerHTML = S.capitulos.map((c, i) => {
      const p = path.getPointAtLength(L * ts[i]);
      const above = i % 2 === 1;
      const name = esc(tx(c.titulo));
      return `<g class="node" transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})">
        <a href="#/capitulo/${c.id}" aria-label="${t("chapter")} ${c.id}: ${name}">
          <circle class="halo" r="34"/>
          <g transform="translate(-20 -20)">${glyph(c.etapa).replace(/<svg[^>]*>|<\/svg>/g, "")}</g>
          <text class="num" y="${above ? -78 : 62}">${t("chapter").toUpperCase()} ${c.id}</text>
          <text class="ttl" y="${above ? -56 : 84}">${name}</text>
        </a></g>`;
    }).join("");
  }

  const views = {
    home() {
      const I = S.intro;
      const stars = Array.from({ length: 40 }, () => `<i style="left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 100).toFixed(1)}%;animation-delay:${(Math.random() * 4).toFixed(1)}s"></i>`).join("");
      return `
      <div class="hero"><div class="sky" aria-hidden="true">${stars}</div>
        <div class="wrap">
          <p class="eyebrow">${t("intro")} · 2026 – 2029</p>
          <h1 tabindex="-1">Trayecto <span>de Lunas, Soles y Estrellas</span></h1>
          <p class="lead">${esc(tx(I.lema))}</p>
          ${trayectoSVG()}
        </div>
      </div>

      <section class="block" aria-labelledby="h-index"><div class="wrap">
        <h2 id="h-index">${t("index")}</h2>
        <ol class="indice">
          <li><a href="#/inicio/historia">${t("history")}</a></li>
          <li><a href="#/inicio/como-usar">${t("howto")}</a></li>
          ${S.capitulos.map(c => `<li><a href="#/capitulo/${c.id}">${t("chapter")} ${c.id}. ${esc(tx(c.titulo))}</a></li>`).join("")}
          <li><a href="#/colaboradores">${t("nav_collab")}</a></li>
          <li><a href="#/porton">${t("nav_porton")}</a></li>
          <li><a href="#/patrocinadores">${t("nav_sponsors")}</a></li>
          ${S.config.tiendaActiva ? `<li><a href="#/tienda">${t("nav_store")}</a></li>` : ""}
        </ol>
      </div></section>

      <section class="block" id="historia" aria-labelledby="h-hist"><div class="wrap intro-grid">
        <div><h2 id="h-hist">${t("history")}</h2>${(tx(I.historia) || []).map(p => `<p>${esc(p)}</p>`).join("")}</div>
        <dl class="ficha">${I.ficha.map(f => `<div><dt>${esc(tx(f.k))}</dt><dd>${esc(tx(f.v))}</dd></div>`).join("")}</dl>
      </div></section>

      <section class="block" id="como-usar" aria-labelledby="h-how"><div class="wrap">
        <h2 id="h-how">${t("howto")}</h2>
        <ol class="howto">${(tx(I.comoUsar) || []).map(s => `<li>${esc(s)}</li>`).join("")}</ol>
      </div></section>

      <section class="block" aria-labelledby="h-caps"><div class="wrap">
        <h2 id="h-caps">${t("nav_chapters")}</h2>${chapterCards()}
      </div></section>`;
    },

    capitulos() {
      return `<div class="wrap" style="padding-block:3rem"><h1 tabindex="-1">${t("nav_chapters")}</h1>${chapterCards()}</div>`;
    },

    capitulo(id, sec) {
      const i = S.capitulos.findIndex(c => String(c.id) === id);
      const c = S.capitulos[i];
      if (!c) return views.notfound();
      const secs = ["publicaciones", "obras", "cursos", "envivo"].concat(S.config.tiendaActiva ? ["tienda"] : []);
      const prev = S.capitulos[i - 1], next = S.capitulos[i + 1];
      return `<div class="wrap">
        <header class="ch-head">
          <div class="glyph">${glyph(c.etapa, 120)}</div>
          <div><p class="eyebrow">${t("chapter")} ${c.id} · ${{ luna: "Lunas", sol: "Soles", estrella: "Estrellas" }[c.etapa]}</p>
            <h1 tabindex="-1">${esc(tx(c.titulo))}</h1><p class="lead">${esc(tx(c.resumen))}</p></div>
        </header>
        <nav aria-label="${esc(tx(c.titulo))}"><ul class="ch-tabs">
          ${secs.map(s => `<li><a href="#/capitulo/${c.id}/${s}">${t("sec_" + s)}</a></li>`).join("")}
        </ul></nav>
        ${secs.map(s => `<section class="ch-sec" id="${s}" aria-labelledby="h-${s}"><h2 id="h-${s}">${t("sec_" + s)}</h2>
          ${list(c[s], s === "envivo" ? t("live_none") : t("empty"))}</section>`).join("")}
        <nav class="pager" aria-label="${t("nav_chapters")}">
          ${prev ? `<a class="btn" href="#/capitulo/${prev.id}">← ${t("prev")}: ${esc(tx(prev.titulo))}</a>` : "<span></span>"}
          ${next ? `<a class="btn" href="#/capitulo/${next.id}">${t("next")}: ${esc(tx(next.titulo))} →</a>` : `<a class="btn" href="#/colaboradores">${t("nav_collab")} →</a>`}
        </nav>
      </div>`;
    },

    colaboradores() {
      return `<div class="wrap" style="padding-block:3rem">
        <h1 tabindex="-1">${t("nav_collab")}</h1><p class="lead">${t("collab_intro")}</p>
        ${S.grupos.map(g => {
          const ppl = S.colaboradores.filter(p => p.grupo === g.id);
          return `<section class="group" aria-labelledby="g-${g.id}"><h2 id="g-${g.id}">${esc(tx(g.nombre))}</h2>
            ${ppl.length ? `<div class="cards">${ppl.map(person).join("")}</div>` : `<p class="empty">${t("empty")}</p>`}</section>`;
        }).join("")}
      </div>`;
    },

    porton() {
      const P = S.porton;
      return `<div class="wrap" style="padding-block:3rem">
        <h1 tabindex="-1">Portón de Atrás</h1><p class="lead">${t("porton_intro")}</p>
        <div class="cards">${P.servicios.map(s => `<article class="card"><span style="font-size:2rem" aria-hidden="true">${s.icono}</span><h2 style="font-size:1.25rem;margin:0">${esc(tx(s.titulo))}</h2><p>${esc(tx(s.texto))}</p></article>`).join("")}</div>
        <p style="margin-top:2rem"><a class="btn solid" href="mailto:${esc(P.contacto)}">${esc(P.contacto)}</a></p>
      </div>`;
    },

    patrocinadores() {
      return `<div class="wrap" style="padding-block:3rem">
        <h1 tabindex="-1">${t("nav_sponsors")}</h1><p class="lead">${t("sponsors_intro")}</p>
        <div class="cards">${S.patrocinadores.map(s => `<article class="card sponsor">
          ${s.logo ? `<img src="${esc(s.logo)}" alt="${esc(s.nombre)}" style="max-height:64px;width:auto">` : ""}
          <h2 style="font-size:1.2rem;margin:0">${esc(s.nombre)}</h2><p>${esc(tx(s.tipo))}</p>
          ${s.url ? `<div class="actions"><a class="btn" href="${esc(s.url)}" target="_blank" rel="noopener">${t("open_link")}</a></div>` : ""}</article>`).join("")}</div>
        <div class="sponsor-cta"><p>${t("sponsors_intro")}</p><a class="btn" href="mailto:${esc(S.config.correo)}?subject=Patrocinio">${t("sponsor_cta")}</a></div>
      </div>`;
    },

    tienda() {
      if (!S.config.tiendaActiva) return `<div class="wrap" style="padding-block:3rem"><h1 tabindex="-1">${t("nav_store")}</h1><p class="empty">${t("store_off")}</p></div>`;
      const all = S.capitulos.flatMap(c => c.tienda || []);
      return `<div class="wrap" style="padding-block:3rem"><h1 tabindex="-1">${t("nav_store")}</h1>${list(all)}</div>`;
    },

    notfound() { return `<div class="wrap" style="padding-block:3rem"><h1 tabindex="-1">${t("not_found")}</h1><p><a href="#/">${t("nav_home")}</a></p></div>`; },
  };

  function chapterCards() {
    return `<div class="cards">${S.capitulos.map(c => `
      <a class="card chapter-card" href="#/capitulo/${c.id}">
        <span class="big" aria-hidden="true">${c.id}</span>
        ${glyph(c.etapa, 36)}
        <span class="tag">${t("chapter")} ${c.id}</span>
        <h3>${esc(tx(c.titulo))}</h3><p>${esc(tx(c.resumen))}</p>
      </a>`).join("")}</div>`;
  }

  function person(p) {
    const initials = p.nombre.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join("");
    const caps = (p.capitulos || []).map(n => S.capitulos.find(c => c.id === n)).filter(Boolean);
    return `<article class="card person">
      ${p.foto ? `<img class="avatar" src="${esc(p.foto)}" alt="">` : `<span class="avatar" aria-hidden="true">${esc(initials)}</span>`}
      <div class="body"><h3>${esc(p.nombre)}</h3><p><strong>${esc(tx(p.rol))}</strong></p>
        ${p.semblanza ? `<details class="transcript"><summary>${t("cv")}</summary><p>${esc(tx(p.semblanza))}</p></details>` : ""}
        ${caps.length ? `<p class="tag">${t("chapter_in")}</p><div class="chips">${caps.map(c => `<a href="#/capitulo/${c.id}">${c.id}. ${esc(tx(c.titulo))}</a>`).join("")}</div>` : ""}
        ${p.enlace ? `<a href="${esc(p.enlace)}" target="_blank" rel="noopener">${t("open_link")}</a>` : ""}
      </div></article>`;
  }

  /* ---------- Lector de libros ---------- */
  function openReader(src, title) {
    let dlg = $("#reader");
    if (!dlg) { dlg = document.createElement("dialog"); dlg.id = "reader"; dlg.className = "reader"; document.body.append(dlg); }
    dlg.setAttribute("aria-label", t("book_reader") + ": " + title);
    dlg.innerHTML = `<header><h2>${title}</h2><div style="display:flex;gap:.5rem">
      <a class="btn" href="${esc(src)}" download>${t("download")}</a><button class="btn solid" data-close>${t("close")}</button></div></header>
      <iframe src="${esc(src)}#view=FitH" title="${title}"></iframe>`;
    dlg.querySelector("[data-close]").onclick = () => dlg.close();
    dlg.showModal();
  }

  /* ---------- Router ---------- */
  function route() {
    const parts = (location.hash.replace(/^#\/?/, "") || "").split("/").filter(Boolean);
    const [name = "", a, b] = parts;
    let html, anchor = null, titleKey;
    if (!name || name === "inicio") { html = views.home(); anchor = a; titleKey = "nav_home"; }
    else if (name === "capitulo") { html = views.capitulo(a, b); anchor = b; }
    else if (views[name]) { html = views[name](); titleKey = { capitulos: "nav_chapters", colaboradores: "nav_collab", porton: "nav_porton", patrocinadores: "nav_sponsors", tienda: "nav_store" }[name]; }
    else html = views.notfound();
    main.innerHTML = html;
    placeNodes();

    // Navegación activa
    const base = "#/" + (name === "capitulo" ? "capitulos" : name);
    document.querySelectorAll(".mainnav a").forEach(l => {
      const on = l.getAttribute("href") === (name ? base : "#/");
      on ? l.setAttribute("aria-current", "page") : l.removeAttribute("aria-current");
    });
    $("#mainnav").classList.remove("open");
    $(".nav-toggle").setAttribute("aria-expanded", "false");

    const h1 = $("h1", main);
    const heading = h1 ? h1.textContent.trim() : "";
    document.title = (name ? heading + " · " : "") + "Trayecto de Lunas, Soles y Estrellas";
    $("#live").textContent = heading;

    if (anchor && document.getElementById(anchor)) {
      const target = document.getElementById(anchor);
      target.scrollIntoView();
      const h = target.querySelector("h2"); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
    } else {
      window.scrollTo(0, 0);
      if (route.ran && h1) h1.focus({ preventScroll: true });
    }
    route.ran = true;
  }

  /* ---------- Idioma ---------- */
  function applyLang() {
    root.lang = isLac() ? "es" : lang;         // el contenido real sigue en español mientras no haya traducción
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    const n = $("#lac-notice");
    n.hidden = !isLac(); n.textContent = t("lac_notice");
    $(".a11y-btn").setAttribute("aria-label", t("a11y"));
    $("#mainnav").setAttribute("aria-label", t("menu"));
  }
  const sel = $("#lang");
  sel.innerHTML = S.idiomas.map(l => `<option value="${l.code}" lang="${l.code === "lac" ? "lac" : l.code}">${l.label}</option>`).join("");
  sel.value = lang;
  sel.addEventListener("change", () => { lang = sel.value; store.set("lang", lang); applyLang(); route(); });

  /* ---------- Accesibilidad ---------- */
  const dlg = $("#a11y");
  function applyPrefs() {
    root.style.setProperty("--fs", prefs.fs);
    root.classList.toggle("hc", prefs.contrast);
    root.classList.toggle("ul", prefs.underline);
    root.classList.toggle("still", prefs.motion);
    $("#fs-out").textContent = Math.round(prefs.fs * 100) + "%";
    dlg.querySelectorAll("input[data-a11y]").forEach(i => { i.checked = prefs[i.dataset.a11y]; });
    store.set("prefs", prefs);
  }
  $(".a11y-btn").addEventListener("click", () => dlg.showModal());
  dlg.addEventListener("click", e => {
    if (e.target === dlg) return dlg.close();
    const b = e.target.closest("button[data-a11y]"); if (!b) return;
    const a = b.dataset.a11y;
    if (a === "smaller") prefs.fs = Math.max(0.85, +(prefs.fs - 0.15).toFixed(2));
    if (a === "larger") prefs.fs = Math.min(1.9, +(prefs.fs + 0.15).toFixed(2));
    if (a === "reset") Object.assign(prefs, { fs: 1, contrast: false, underline: false, motion: false });
    if (a === "close") return dlg.close();
    applyPrefs();
  });
  dlg.addEventListener("change", e => { const i = e.target.closest("input[data-a11y]"); if (i) { prefs[i.dataset.a11y] = i.checked; applyPrefs(); } });

  /* ---------- Varios ---------- */
  $(".nav-toggle").addEventListener("click", e => {
    const open = $("#mainnav").classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", String(open));
  });
  main.addEventListener("click", e => {
    const b = e.target.closest("[data-read]");
    if (b) openReader(b.dataset.read, b.dataset.title);
  });
  document.querySelector(".store-link").hidden = !S.config.tiendaActiva;
  const mail = $("#mail"); mail.href = "mailto:" + S.config.correo; mail.textContent = S.config.correo;

  applyPrefs();
  applyLang();
  window.addEventListener("hashchange", route);
  route();
})();
