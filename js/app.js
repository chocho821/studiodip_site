/* =========================================================
   화면 그리기 — 보통은 수정할 필요 없습니다. 내용은 data.js에서 바꿉니다.
   주소 구조: #work(목록) · #p-프로젝트slug(상세) · #about · #contact
   ========================================================= */
(function () {
  const app = document.getElementById("app");
  const L = {
    ko: {
      work: "Work",
      about: "About",
      contact: "Contact",
      projects: " Projects",
      client: "Client",
      year: "Year",
      role: "Role",
      category: "Field",
      prev: "Previous",
      next: "Next",
      back: "Back to list",
      caps: "Capabilities",
      exp: "Experience",
      selected: "Projects",
      director: "Brand Director",
      edu: "Education",
      lang: "Languages",
      copy: "Copy",
      copied: "Copied",
      contactLead: "_.",
      empty: "No projects in this field yet.",
    },
    en: {
      work: "Work",
      about: "About",
      contact: "Contact",
      projects: " projects",
      client: "Client",
      year: "Year",
      role: "Role",
      category: "Field",
      prev: "Previous",
      next: "Next",
      back: "Back to list",
      caps: "Capabilities",
      exp: "Experience",
      selected: "Projects",
      director: "Brand Director",
      edu: "Education",
      lang: "Languages",
      copy: "Copy",
      copied: "Copied",
      contactLead: "_",
      empty: "No projects in this field yet.",
    },
    ja: {
      work: "Work",
      about: "About",
      contact: "Contact",
      projects: " projects",
      client: "Client",
      year: "Year",
      role: "Role",
      category: "Field",
      prev: "Previous",
      next: "Next",
      back: "一覧に戻る",
      caps: "Capabilities",
      exp: "Experience",
      selected: "Projects",
      director: "Brand Director",
      edu: "Education",
      lang: "Languages",
      copy: "コピー",
      copied: "コピーしました",
      contactLead: "_",
      empty: "この分野のプロジェクトはまだありません。",
    },
  };
  // 펼치기 버튼 문구
  const MORE = {
    ko: ["전체 보기", "접기"],
    en: ["View full pages", "Fold"],
    ja: ["全ページを見る", "閉じる"],
  };

  /* ---------- 상태 ---------- */
  let lang = "ko";
  try {
    lang = localStorage.getItem("lang") || "ko";
  } catch (e) {}
  // 주소에 ?lang=ja / en / ko 가 있으면 우선 적용
  const qLang = new URLSearchParams(location.search).get("lang");
  if (qLang && L[qLang]) lang = qLang;
  if (!L[lang]) lang = "ko";
  let filter = "all";
  let timers = [];

  const params = new URLSearchParams(location.search);
  const curation = CURATIONS[params.get("v")] || null;
  const visible = curation
    ? curation.projects
        .map((s) => PROJECTS.find((p) => p.slug === s))
        .filter(Boolean)
    : PROJECTS.filter((p) => !p.hidden); // hidden: true 프로젝트는 목록에서 제외

  const t = (k) => L[lang][k];
  const tx = (o) => (o && typeof o === "object" ? (o[lang] ?? (lang === "ja" ? o.en : undefined) ?? o.ko) : o) || "";
  const img = (p, f) => `images/${p.slug}/${f}`;
  const isVideo = (f) => /\.(mp4|webm|mov)$/i.test(f);
  const catName = (id) => { const c = CATEGORIES.find((c) => c.id === id); return c ? tx(c) : ""; };
  const esc = (s) =>
    String(s).replace(
      /[&<>"]/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
    );

  /* ---------- 헤더 ---------- */
  function renderChrome(route) {
    document.documentElement.lang = lang;
    document.querySelector(".logo").textContent = tx(SITE.name);
    document.querySelectorAll(".nav a").forEach((a) => {
      const r = a.dataset.route;
      a.textContent = t(r);
      const on = r === route || (r === "work" && route === "project");
      on
        ? a.setAttribute("aria-current", "page")
        : a.removeAttribute("aria-current");
    });
    document
      .querySelectorAll(".lang button")
      .forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.lang === lang)),
      );
    document.querySelector(".foot-name").textContent =
      `© ${new Date().getFullYear()} ${tx(SITE.name)}`;
  }

  /* ---------- 목록 ---------- */
  function inCat(p, id) {
    if (id === "all") return true;
    if (id === "highlights") return !!p.highlight;
    return [].concat(p.category || []).includes(id); // 여러 카테고리 가능
  }

  function renderWork() {
    const list = visible.filter((p) => inCat(p, filter));
    const cats = CATEGORIES.filter((c) => visible.some((p) => inCat(p, c.id)));
    const current = CATEGORIES.find((c) => c.id === filter) || CATEGORIES[0];
    app.innerHTML = `
      <section class="wrap">
        <div class="work-head">
          <h1 class="display">Work<br>Archive</h1>
          <div class="count">${list.length}${t("projects")}</div>
        </div>
        ${curation ? `<p class="curation-note">${esc(tx(curation.intro))}</p>` : ""}
        <div class="dropdown">
          <button type="button" class="dropdown-toggle" id="cat-toggle" aria-expanded="false" aria-controls="cat-menu">
            <span>${esc(tx(current))}</span><span class="chev" aria-hidden="true"></span>
          </button>
          <ul class="dropdown-menu" id="cat-menu" hidden>
            ${cats.map((c) => `<li><button type="button" data-cat="${c.id}" aria-current="${c.id === filter}">${esc(tx(c))}</button></li>`).join("")}
          </ul>
        </div>
        <div class="grid">
          ${list.length ? list.map(cardHTML).join("") : `<p class="eyebrow">${t("empty")}</p>`}
        </div>
      </section>`;
    const toggle = document.getElementById("cat-toggle");
    const menu = document.getElementById("cat-menu");
    toggle.addEventListener("click", () => {
      menu.hidden = !menu.hidden;
      toggle.setAttribute("aria-expanded", String(!menu.hidden));
    });
    menu.querySelectorAll("button").forEach((b) =>
      b.addEventListener("click", () => {
        filter = b.dataset.cat;
        renderWork();
      }),
    );
    startThumbs();
  }

  function cardHTML(p) {
    // 썸네일은 thumbs의 첫 장으로 고정
    const thumbs = (
      p.thumbs && p.thumbs.length ? p.thumbs : p.images
    )
      .filter((f) => !isVideo(f))
      .slice(0, 1);
    const media = p.video
      ? `<video src="${p.video}" muted autoplay loop playsinline preload="metadata"></video>`
      : thumbs
          .map(
            (f, i) =>
              `<img src="${img(p, f)}" alt="" loading="lazy" class="${i === 0 ? "on" : ""}">`,
          )
          .join("");
    const ix =
      !p.video && thumbs.length > 1
        ? `<div class="ix">${thumbs.map((_, i) => `<i class="${i === 0 ? "on" : ""}"></i>`).join("")}</div>`
        : "";
    return `
      <a class="card" href="#p-${p.slug}">
        <div class="thumb" role="img" aria-label="${esc(tx(p.title))}">${media}${ix}</div>
        ${p.card
          ? `<h2 class="card-title"><strong>${esc(p.card.name)}</strong>${p.card.type ? ` <span class="card-type">${esc(p.card.type)}</span>` : ""}</h2>
        <div class="card-meta"><span>${esc(p.card.sub)}</span></div>`
          : `<h2 class="card-title">${esc(tx(p.title))}</h2>
        <div class="card-meta"><span>${esc(tx(p.client))}</span></div>`}

        </a>`;
  }

  /* 썸네일 모션: 카드마다 시차를 두고 이미지를 교차 */
  function startThumbs() {
    stopThumbs();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    app.querySelectorAll(".thumb").forEach((el, n) => {
      const imgs = el.querySelectorAll("img");
      const bars = el.querySelectorAll(".ix i");
      if (imgs.length < 2) return;
      let i = 0;
      const step = () => {
        imgs[i].classList.remove("on");
        bars[i] && bars[i].classList.remove("on");
        i = (i + 1) % imgs.length;
        imgs[i].classList.add("on");
        bars[i] && bars[i].classList.add("on");
      };
      const start = setTimeout(
        () => {
          step();
          timers.push(setInterval(step, 3600));
        },
        1400 + (n % 4) * 700 + Math.floor(n / 4) * 350,
      );
      timers.push(start);
    });
  }
  function stopThumbs() {
    timers.forEach((id) => {
      clearTimeout(id);
      clearInterval(id);
    });
    timers = [];
  }

  /* ---------- 상세 ---------- */
  // 상세 이미지: 기본 1열(가로폭 가득) / layout: "2" 이면 2열(좌우 번갈아 쌓기)
  function galleryHTML(p) {
    const media = (f, n) =>
      f && f.stack ? `<div class="grp-stack${f.bg ? " is-spread" : ""}" style="${f.bg ? `background:${f.bg};` : ""}${f.inset ? `padding-inline:${f.inset}%;` : ""}">${f.stack.map((s, i) => media(s, n + i)).join("")}</div>` // 칸 안에서 위아래로 이어 붙이기: { stack: [a, b] } / bg를 주면 배경색 위에 고르게 배치, inset = 좌우 여백 %
      : f && f.side ? `<div class="grp-side">${f.side.map((s, i) => media(s, n + i)).join("")}</div>` // 칸 안에서 좌우로 나란히(약간 간격): { side: [a, b] }
      : f && typeof f === "object" ? overlayMedia(f, n) : `<figure>${isVideo(f) ? `<video src="${img(p, f)}" muted autoplay loop playsinline preload="metadata" aria-label="${esc(tx(p.title))} ${n + 1}"></video>` : `<img src="${img(p, f)}" alt="${esc(tx(p.title))} ${n + 1}" loading="${n < 3 ? "eager" : "lazy"}">`}</figure>`;
    // 이미지 위 일부 영역에 영상 겹치기: { src, video, size: [이미지 폭, 높이], box: [x, y, 폭, 높이] } (px)
    function overlayMedia(f, n) {
      const [W, H] = f.size;
      const [x, y, w, h] = f.box;
      const pc = (a, b) => `${((a / b) * 100).toFixed(3)}%`;
      return `<figure class="has-overlay"><img src="${img(p, f.src)}" alt="${esc(tx(p.title))} ${n + 1}" loading="lazy"><video class="overlay" src="${img(p, f.video)}" muted autoplay loop playsinline preload="metadata" aria-hidden="true" style="left:${pc(x, W)};top:${pc(y, H)};width:${pc(w, W)};height:${pc(h, H)}"></video></figure>`;
    }
    // rows: 피그마처럼 행(row) 단위로 배치 (data.js 상단 설명 참고)
    if (p.rows) {
      let n = 0;
      const rowGap = p.rowGap != null ? `--row-gap:${p.rowGap}px;` : "";
      return `<div class="gallery gallery-rows" style="${rowGap}">${p.rows
        .map((r) => {
          const row = typeof r === "string" ? { cols: [r] } : r;
          const space = row.space ? `margin-top:calc(var(--base, 16px) * ${row.space / 16});` : "";
          // 글 행: { text: { title, roles: [..], body: {ko,en} } } — 제목 왼쪽 / 역할·설명 오른쪽, 위에 구분선
          if (row.text) {
            const tt = row.text;
            const lines = (v) => (Array.isArray(tx(v)) ? tx(v) : [tx(v)]).filter(Boolean).map(esc).join("<br>");
            const tInset = row.inset ? `--inset:${row.inset === true ? 6.25 : row.inset}%;` : "";
            return `<div class="row row-text${row.inset ? " is-inset" : ""}" style="${space}${tInset}">
              <h3 class="row-text-title">${esc(tx(tt.title))}</h3>
              <div class="row-text-body">
                ${tt.roles ? `<p class="row-text-roles">${tt.roles.map(esc).join("<br>")}</p>` : ""}
                ${tt.body ? `<p lang="${lang}">${lines(tt.body)}</p>` : ""}
              </div>
            </div>`;
          }
          const files = row.stack || row.cols || [];
          const style = [
            row.bg ? `background:${row.bg};` : "",
            row.inset ? `--inset:${row.inset === true ? 6.25 : row.inset}%;` : "",
            row.pad ? `--pad:${row.pad}%;` : "",
            row.ratio ? `--ratio:${row.ratio};` : "",
            row.gap != null ? `column-gap:${row.gap}%;` : "", // 좌우 칸 사이 간격 (%)
            row.fr ? `grid-template-columns:${row.fr.map((f) => `minmax(0,${f}fr)`).join(" ")};` : "",
            space,
          ].join("");
          const cls = [
            "row",
            row.stack ? "is-stack" : `cols-${files.length}`,
            row.inset ? "is-inset" : "",
            row.pad ? "is-pad" : "",
            row.ratio ? "is-ratio" : "",
            row.fr ? "is-fr" : "",
          ].filter(Boolean).join(" ");
          return `<div class="${cls}" style="${style}">${files.map((f) => media(f, n++)).join("")}</div>`;
        })
        .join("")}</div>`;
    }
    // columns: [[왼쪽 열 이미지], [오른쪽 열 이미지]] 로 열마다 직접 지정
    // 추가 옵션: cover(열 위 대표 이미지), colLabels(열 이름 — 모바일에서는 탭), colGap(열 안 이미지 간격 px), collapse(true면 접기·펼치기)
    if (p.columns) {
      let n = 0;
      const k = p.columns.length;
      const labels = p.colLabels ? p.colLabels.map((l) => tx(l)) : null;
      const cover = p.cover ? `<figure class="gallery-cover"><img src="${img(p, p.cover)}" alt="${esc(tx(p.title))}" loading="eager"></figure>` : "";
      const tabs = labels
        ? `<div class="col-tabs" role="tablist">${labels.map((l, i) => `<button type="button" role="tab" data-col="${i}" aria-selected="${i === 0}">${esc(l)}</button>`).join("")}</div>`
        : "";
      const cls = ["gallery", "gallery-2", `cols-${k}`, labels ? "has-tabs" : "", p.collapse ? "is-collapsed" : ""].filter(Boolean).join(" ");
      const gap = p.colGap != null ? ` style="--col-gap:${p.colGap}px"` : "";
      const cols = p.columns
        .map((col, i) => `<div class="col${i === 0 ? " is-active" : ""}">${labels ? `<p class="col-label">${esc(labels[i])}</p>` : ""}${col.map((f) => media(f, n++)).join("")}</div>`)
        .join("");
      const more = p.collapse ? `<div class="gallery-more-wrap"><button type="button" class="gallery-more" aria-expanded="false">${MORE[lang][0]}</button></div>` : "";
      return `${cover}${tabs}<div class="${cls}"${gap}>${cols}</div>${more}`;
    }
    if (p.layout === "2") {
      const cols = [[], []];
      p.images.forEach((f, n) => cols[n % 2].push(media(f, n)));
      return `<div class="gallery gallery-2"><div class="col">${cols[0].join("")}</div><div class="col">${cols[1].join("")}</div></div>`;
    }
    return `<div class="gallery">${p.images.map(media).join("")}</div>`;
  }

  // 제목: 배열이면 한 줄씩, **텍스트**는 볼드 / 나머지는 레귤러 (** 없으면 전체 볼드)
  function nameHTML(value) {
    const lines = Array.isArray(value) ? value : String(tx(value) || "").split("\n");
    const joined = lines.join("\n");
    const bold = (l) => esc(l).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
    return joined.includes("**")
      ? lines.map(bold).join("<br>")
      : `<b>${lines.map((l) => esc(l)).join("<br>")}</b>`;
  }

  // 프로젝트 소개: 왼쪽 제목 / 오른쪽 한·영 설명
  function introHTML(p) {
    const content = p.intro || {
      kicker: p.role,
      name: p.title,
      body: p.summary,
    };
    const paras = (value) => {
      const texts = Array.isArray(value) ? value : [tx(value)];
      return texts
        .filter(Boolean)
        .map((t) => `<p>${esc(t)}</p>`)
        .join("");
    };
    const mainLang = lang === "ja" && content.body?.ja ? "ja" : "ko";
    const bodyKo = paras(content.body?.[mainLang]);
    const bodyEn = paras(content.body?.en);
    return `
        <div class="intro-split">
          <div class="intro-title">
            ${SITE.showKicker && content.kicker ? `<p class="intro-kicker">${esc(tx(content.kicker))}</p>` : ""} <!-- 제목 위 작은 글씨: 2026-12-11 전체 숨김 (SITE.showKicker: true로 다시 표시) -->
            <h1 class="intro-name">${nameHTML(content.name)}</h1>
          </div>
          ${bodyKo || bodyEn ? `<div class="intro-body">
            ${bodyKo ? `<div class="intro-ko" lang="${mainLang}">${bodyKo}</div>` : ""}
            ${bodyEn ? `<div class="intro-en" lang="en">${bodyEn}</div>` : ""}
          </div>` : ""}
        </div>`;
  }

  function projectFactsHTML(p) {
    const scope = tx(p.scope);
    const scopeItems = Array.isArray(scope) ? scope : [];
    const fact = (label, value) =>
      `<div><dt class="eyebrow">${label}</dt><dd>${esc(value || "—")}</dd></div>`;
    return `<dl class="facts">
      ${fact(p.clientLabel || t("client"), tx(p.client))}
      ${fact(t("year"), p.year)}
      ${fact(t("role"), p.role)}
      <div><dt class="eyebrow">Work Scope</dt><dd><ul class="facts-scope">${
        scopeItems.length
          ? scopeItems.map((item) => `<li>${esc(item)}</li>`).join("")
          : "<li>—</li>"
      }</ul></dd></div>
    </dl>`;
  }

  // 브랜드 컨셉 섹션 (data.js의 concept) — 로고 · 대표 비주얼 · 컨셉 문구 · 컬러 · 추가 이미지
  function conceptHTML(p) {
    const c = p.concept;
    if (!c) return "";
    const lines = (v) => (Array.isArray(tx(v)) ? tx(v) : [tx(v)]).filter(Boolean).map(esc).join("<br>");
    const colors = (c.colors || [])
      .map((k) => {
        const fill = k.image ? `background-image:url('${img(p, k.image)}')` : `background:${k.hex}`;
        return `<li><span class="concept-chip" style="${fill}"></span><span class="concept-chip-name">${esc(tx(k.name))}</span></li>`;
      })
      .join("");
    return `<section class="concept">
      ${c.logo ? `<img class="concept-logo" src="${img(p, c.logo)}" alt="${esc(tx(p.title))} logo">` : ""}
      ${c.hero ? `<img class="concept-hero" src="${img(p, c.hero)}" alt="">` : ""}
      ${c.title ? `<h2 class="concept-title">${esc(tx(c.title))}</h2>` : ""}
      ${c.body ? `<p class="concept-body" lang="${lang}">${lines(c.body)}</p>` : ""}
      ${c.tags ? `<p class="concept-tags">${lines(c.tags)}</p>` : ""}
      ${colors ? `<ul class="concept-colors">${colors}</ul>` : ""}
      ${(c.extra || []).map((f) => `<img class="concept-extra" src="${img(p, f)}" alt="" loading="lazy">`).join("")}
    </section>`;
  }

  function renderProject(slug) {
    const idx = visible.findIndex((p) => p.slug === slug);
    const p = visible[idx] || PROJECTS.find((x) => x.slug === slug);
    if (!p) return renderWork();
    const list = visible.includes(p) ? visible : PROJECTS;
    const i = list.indexOf(p);
    const prev = list[(i - 1 + list.length) % list.length];
    const next = list[(i + 1) % list.length];
    app.innerHTML = `
      <section class="wrap is-figma">
        <div class="detail-bar">
          <a class="back" href="#work" aria-label="${t("back")}">←</a>
          <span class="eyebrow">${t("work")}${catName([].concat(p.category || [])[0]) ? ` / ${esc(catName([].concat(p.category || [])[0]))}` : ""}</span>
        </div>
        ${introHTML(p)}
        ${projectFactsHTML(p)}
        ${conceptHTML(p)}
        ${galleryHTML(p)}
        <nav class="pager">
          <a href="#p-${prev.slug}"><span class="eyebrow">${t("prev")}</span><strong>${esc(tx(prev.title))}</strong></a>
          <a href="#p-${next.slug}"><span class="eyebrow">${t("next")}</span><strong>${esc(tx(next.title))}</strong></a>
        </nav>
      </section>`;
    bindGallery();
  }

  // 열 탭(모바일) · 전체 보기 버튼
  function bindGallery() {
    const g = app.querySelector(".gallery-2.has-tabs, .gallery-2.is-collapsed");
    if (!g) return;
    app.querySelectorAll(".col-tabs button").forEach((b) =>
      b.addEventListener("click", () => {
        const i = Number(b.dataset.col);
        app.querySelectorAll(".col-tabs button").forEach((x, j) => x.setAttribute("aria-selected", String(j === i)));
        g.querySelectorAll(".col").forEach((c, j) => c.classList.toggle("is-active", j === i));
      }),
    );
    const more = app.querySelector(".gallery-more");
    if (more)
      more.addEventListener("click", () => {
        const open = g.classList.toggle("is-collapsed") === false;
        more.setAttribute("aria-expanded", String(open));
        more.textContent = MORE[lang][open ? 1 : 0];
        if (!open) g.scrollIntoView({ block: "start" });
      });
  }

  /* ---------- About ---------- */
  function renderAbout() {
    const rows = (arr, key) =>
      `<ul class="rows">${arr.map((r) => `<li><span class="when">${esc(r[key] || "")}</span><span>${esc(tx(r))}</span></li>`).join("")}</ul>`;
    app.innerHTML = `
      <section class="wrap">
        ${SITE.motto || tx(SITE.intro) ? `<div class="about-hero">
          <!-- 이름·직함(SITE.title)·업무범위(SITE.scope) 줄은 제거 — 가치관 문구만 표시 -->
          ${SITE.motto ? `<h1 class="display motto">${esc(tx(SITE.motto))}</h1>` : ""}
          <p class="intro">${esc(tx(SITE.intro))}</p>
        </div>` : ""}
        ${PROFILE.director ? `<div class="section"><h2 class="eyebrow">${t("director")}</h2>
          <div class="director">
            <p class="director-name">${esc(tx(PROFILE.director.name)).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")}</p>
            ${PROFILE.director.groups.map((g) => `<ul class="director-group">${(tx(g) || []).map((line) => `<li>${esc(line)}</li>`).join("")}</ul>`).join("")}
          </div>
        </div>` : ""}
        ${PROFILE.showCapabilities === false ? "" : `<div class="section"><h2 class="eyebrow">${t("caps")}</h2>
          <div class="caps">${PROFILE.capabilities.map((c) => `<div><h3>${esc(tx(c.title))}</h3><p>${esc(tx(c.body))}</p></div>`).join("")}</div>
        </div>`}
        <div class="section"><h2 class="eyebrow">${t("selected")}</h2>${rows(PROFILE.projects, "year")}</div>
        <!-- Experience·Education·Languages는 Brand Director로 통합 (data.js의 원래 데이터는 남겨 둠) -->
      </section>`;
  }

  /* ---------- Contact ---------- */
  function renderContact() {
    app.innerHTML = `
      <section class="wrap contact">
        <h1 class="display">Contact</h1>
        <div class="mail-row">
          <span class="mail"><span class="mail-label">E.</span> <span id="mail">${esc(SITE.email)}</span></span>
          <button type="button" class="copy" id="copy-mail">${t("copy")}</button>
        </div>
        ${SITE.phone ? `<div class="mail-row"><span class="mail"><span class="mail-label">M.</span> ${esc(SITE.phone)}</span></div>` : ""}
        <div class="links">${SITE.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</div>
      </section>`;
    const btn = document.getElementById("copy-mail");
    btn.addEventListener("click", () => {
      const done = () => {
        btn.textContent = t("copied");
        setTimeout(() => (btn.textContent = t("copy")), 1600);
      };
      const fallback = () => {
        const r = document.createRange();
        r.selectNodeContents(document.getElementById("mail"));
        const s = getSelection();
        s.removeAllRanges();
        s.addRange(r);
      };
      try {
        navigator.clipboard.writeText(SITE.email).then(done, fallback);
      } catch (e) {
        fallback();
      }
    });
  }

  /* ---------- 라우터 ---------- */
  function route() {
    stopThumbs();
    const h = location.hash.replace(/^#/, "");
    let r = "work";
    if (h === "about") {
      r = "about";
      renderAbout();
    } else if (h === "contact") {
      r = "contact";
      renderContact();
    } else if (h.startsWith("p-")) {
      r = "project";
      renderProject(h.slice(2));
    } else {
      renderWork();
    }
    renderChrome(r);
    window.scrollTo(0, 0);
  }

  document.querySelectorAll(".lang button").forEach((b) =>
    b.addEventListener("click", () => {
      lang = b.dataset.lang;
      try {
        localStorage.setItem("lang", lang);
      } catch (e) {}
      const y = window.scrollY;
      route();
      window.scrollTo(0, y);
    }),
  );
  // 드롭다운 바깥을 누르거나 Esc를 누르면 닫기
  function closeMenu() {
    const menu = document.getElementById("cat-menu");
    const toggle = document.getElementById("cat-toggle");
    if (menu && !menu.hidden) {
      menu.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    }
  }
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".dropdown")) closeMenu();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
  window.addEventListener("hashchange", route);
  route();
})();
