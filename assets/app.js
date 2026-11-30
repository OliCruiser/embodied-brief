(function () {
  "use strict";

  const ISSUE_CACHE = Object.create(null);
  let CURRENT_ISSUE = null;
  let ACTIVE_ROUTE = "全部";
  let SEARCH_TERM = "";
  let ACTIVE_RADAR_ID = "";
  let DECK_SLIDES = [];
  let DECK_INDEX = 0;

  window.__registerBriefIssue = function (dateStr, payload) {
    ISSUE_CACHE[dateStr] = payload;
  };

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(el._timer);
    el._timer = setTimeout(() => {
      el.hidden = true;
    }, 2400);
  }

  function copyReadingPrompt(arxivId) {
    const cmd = `/kelip-paper-reading https://arxiv.org/abs/${arxivId}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(cmd).then(
        () => showToast(`已复制精读口令：${arxivId}`),
        () => fallbackCopy(cmd, arxivId)
      );
    } else {
      fallbackCopy(cmd, arxivId);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(`已复制精读口令：${label}`);
    } catch (_) {
      showToast(`请手动复制：${text}`);
    }
    document.body.removeChild(ta);
  }

  function loadIssue(dateStr) {
    if (ISSUE_CACHE[dateStr]) {
      return Promise.resolve(ISSUE_CACHE[dateStr]);
    }
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = `issues/${encodeURIComponent(dateStr)}.js?v=20261130-2114`;
      s.onload = () => {
        if (ISSUE_CACHE[dateStr]) resolve(ISSUE_CACHE[dateStr]);
        else reject(new Error(`Issue ${dateStr} missing registration`));
      };
      s.onerror = () => reject(new Error(`Failed to load issues/${dateStr}.js`));
      document.head.appendChild(s);
    });
  }

  function buildPaperActions(p) {
    const out = [
      `<button class="btn-ink" type="button" data-copy-id="${esc(p.arxiv_id)}">复制精读口令</button>`,
      `<a class="quiet-link" href="${esc(p.abs_url)}" target="_blank" rel="noopener">arXiv</a>`,
      `<a class="quiet-link" href="${esc(p.pdf_url || p.abs_url)}" target="_blank" rel="noopener">PDF</a>`,
    ];
    if (p.code_url) {
      out.push(`<a class="quiet-link" href="${esc(p.code_url)}" target="_blank" rel="noopener">Code</a>`);
    } else if (p.project_url) {
      out.push(`<a class="quiet-link" href="${esc(p.project_url)}" target="_blank" rel="noopener">主页</a>`);
    }
    return out.join("");
  }

  /* 1. 封面 6x2 马赛克画带与双行遮罩标题 */
  function renderHero(issue) {
    const all = [...(issue.lead_papers || []), ...(issue.radar_papers || [])];
    const figs = all.slice(0, 4);
    const totalFeatured = (issue.lead_papers || []).length + (issue.radar_papers || []).length;
    const totalWire = (issue.wire_papers || []).length;

    const mosaic = document.getElementById("hero-mosaic");
    const cells = [];

    if (figs[0]) {
      cells.push(`
        <div class="mosaic-cell mosaic-fig" role="button" tabindex="0" data-lightbox-src="${esc(figs[0].fig_path)}" data-lightbox-cap="${esc(figs[0].verdict_title)}">
          <img src="${esc(figs[0].fig_path)}" alt="${esc(figs[0].title)}">
        </div>`);
    }
    if (figs[1]) {
      cells.push(`
        <div class="mosaic-cell mosaic-fig alt-tone" role="button" tabindex="0" data-lightbox-src="${esc(figs[1].fig_path)}" data-lightbox-cap="${esc(figs[1].verdict_title)}">
          <img src="${esc(figs[1].fig_path)}" alt="${esc(figs[1].title)}">
        </div>`);
    }
    cells.push(`
      <div class="mosaic-cell mosaic-ink">
        <div class="mosaic-stat-num">${totalFeatured} 篇精选 · ${totalWire} 条快讯</div>
        <p class="mosaic-label">${esc(issue.route_focus)}</p>
      </div>`);

    cells.push(`
      <div class="mosaic-cell mosaic-accent">
        <div class="mosaic-stat-num">${esc(issue.date)}</div>
        <p class="mosaic-label">${esc(issue.issue_no)} · 按 Space 进入晨读</p>
      </div>`);

    if (figs[2]) {
      cells.push(`
        <div class="mosaic-cell mosaic-fig alt-tone hide-sm" role="button" tabindex="0" data-lightbox-src="${esc(figs[2].fig_path)}" data-lightbox-cap="${esc(figs[2].verdict_title)}">
          <img src="${esc(figs[2].fig_path)}" alt="${esc(figs[2].title)}">
        </div>`);
    }
    if (figs[3]) {
      cells.push(`
        <div class="mosaic-cell mosaic-fig hide-sm" role="button" tabindex="0" data-lightbox-src="${esc(figs[3].fig_path)}" data-lightbox-cap="${esc(figs[3].verdict_title)}">
          <img src="${esc(figs[3].fig_path)}" alt="${esc(figs[3].title)}">
        </div>`);
    }

    mosaic.innerHTML = cells.join("");

    document.getElementById("editor-deck").textContent = issue.editor_deck;
    document.getElementById("issue-meta").textContent = `${issue.issue_no} · 焦点：${issue.route_focus}`;

    const h1 = document.getElementById("editor-headline");
    h1.classList.remove("is-revealed");
    h1.innerHTML = `<span class="mask-wrap"><span class="mask-inner">${esc(issue.editor_headline)}</span></span>`;
  }

  /* 2. 头版重磅（42% 中轴对页） */
  function renderLeads(issue) {
    const container = document.getElementById("lead-container");
    const leads = issue.lead_papers || [];
    container.innerHTML = leads
      .map((p, idx) => {
        const tintClass = idx % 2 === 1 ? " is-tint" : "";
        return `
          <article class="lead-band${tintClass}">
            <div class="wrap axis-grid">
              <div class="axis-left">
                <p class="paper-meta">${esc(p.route)} · ${esc(p.affiliation)}</p>
                <p class="paper-submeta">arXiv:${esc(p.arxiv_id)} · ${esc(p.grounding)} · ${esc(p.code_status)}</p>
                <div class="action-row">${buildPaperActions(p)}</div>
              </div>
              <div class="axis-right">
                <h2 class="lead-h2">${esc(p.verdict_title)}</h2>
                <p class="orig-title">${esc(p.title)}</p>
                <div class="triage-grid">
                  <div class="triage-item">
                    <p class="triage-k">卡在哪</p>
                    <p class="triage-v">${esc(p.pain)}</p>
                  </div>
                  <div class="triage-item">
                    <p class="triage-k">赌什么</p>
                    <p class="triage-v">${esc(p.bet)}</p>
                  </div>
                  <div class="triage-item">
                    <p class="triage-k">吃与吐</p>
                    <p class="triage-v">${esc(p.io_spec)}</p>
                  </div>
                </div>
                <div class="paper-plate shutter-target" role="button" tabindex="0" data-lightbox-src="${esc(p.fig_path)}" data-lightbox-cap="${esc(p.verdict_title)}">
                  <img src="${esc(p.fig_path)}" alt="${esc(p.title)}">
                </div>
                <p class="fig-guide">${esc(p.fig_guide)}</p>
              </div>
            </div>
          </article>`;
      })
      .join("");
  }

  /* 3. 深黑社区风向雷达 */
  function renderPulse(issue) {
    const pulse = issue.community_pulse || [];
    const statusNote = document.getElementById("pulse-status-note");
    const hasLiveXhs = pulse.some((c) => String(c.platform_source || "").includes("小红书实采"));
    statusNote.textContent = hasLiveXhs
      ? "今日已直接采集小红书热门与最新具身笔记，与 arXiv 论文实质交叉对照。"
      : "当前浏览器未登录小红书，已交叉公开检索与 Hugging Face Daily Papers 投票对照。";

    document.getElementById("pulse-container").innerHTML = pulse
      .map(
        (c) => `
        <article class="pulse-row">
          <div class="pulse-meta">
            <span>${esc(c.platform_source)}</span>
            <span>${esc(c.heat_label || "")}</span>
          </div>
          <h3 class="pulse-h3">${esc(c.topic_title)}</h3>
          <div class="pulse-cols">
            <div>
              <p class="pulse-col-label">社区讨论重点</p>
              <p class="pulse-p">${esc(c.hot_take)}</p>
            </div>
            <div>
              <p class="pulse-col-label">内参冷思考</p>
              <p class="pulse-p">${esc(c.sober_note)}</p>
            </div>
          </div>
          ${c.source_url ? `<a class="quiet-link on-dark-muted" href="${esc(c.source_url)}" target="_blank" rel="noopener">查看原文或检索线索</a>` : ""}
        </article>`
      )
      .join("");
  }

  /* 4. 路线精选交互式预览图谱 */
  function getFilteredRadar(issue) {
    const papers = issue.radar_papers || [];
    const q = SEARCH_TERM.trim().toLowerCase();
    return papers.filter((p) => {
      const okRoute = ACTIVE_ROUTE === "全部" || p.route === ACTIVE_ROUTE;
      if (!okRoute) return false;
      if (!q) return true;
      const hay = `${p.title} ${p.verdict_title} ${p.affiliation} ${p.route} ${p.pain} ${p.bet} ${p.io_spec} ${p.arxiv_id}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function renderPreviewPane(paper) {
    const pane = document.getElementById("specimen-preview");
    if (!paper) {
      pane.innerHTML = `<p class="small-note muted-text">暂无匹配条目，请切换筛选条件。</p>`;
      return;
    }
    pane.innerHTML = `
      <div class="preview-mat" role="button" tabindex="0" data-lightbox-src="${esc(paper.fig_path)}" data-lightbox-cap="${esc(paper.verdict_title)}">
        <img src="${esc(paper.fig_path)}" alt="${esc(paper.title)}">
      </div>
      <p class="fig-guide">${esc(paper.fig_guide)}</p>
      <div class="preview-spec-list">
        <p class="preview-spec-item"><strong>吃与吐：</strong>${esc(paper.io_spec)}</p>
        <p class="preview-spec-item"><strong>真机与开源：</strong>${esc(paper.grounding)} · ${esc(paper.code_status)}</p>
      </div>
      <div class="action-row">${buildPaperActions(paper)}</div>`;
  }

  function renderRadarFilters(issue) {
    const papers = issue.radar_papers || [];
    const routes = ["全部", ...Array.from(new Set(papers.map((p) => p.route)))];
    if (!routes.includes(ACTIVE_ROUTE)) ACTIVE_ROUTE = "全部";

    document.getElementById("route-filters").innerHTML = routes
      .map(
        (r) =>
          `<button class="filter-btn${r === ACTIVE_ROUTE ? " is-active" : ""}" type="button" data-route="${esc(r)}">${esc(r)}</button>`
      )
      .join("");
  }

  function renderRadarList(issue) {
    const allCount = (issue.radar_papers || []).length;
    const filtered = getFilteredRadar(issue);

    document.getElementById("radar-count-note").textContent =
      `共 ${allCount} 篇精选，当前显示 ${filtered.length} 篇。悬停或点击右侧条目即可在左侧放大对比原图与规格。`;

    const container = document.getElementById("radar-container");
    if (!filtered.length) {
      ACTIVE_RADAR_ID = "";
      renderPreviewPane(null);
      container.innerHTML = `<div class="empty-state">当前筛选条件下没有匹配论文，请切换路线或清空关键词。</div>`;
      return;
    }

    if (!filtered.some((p) => p.arxiv_id === ACTIVE_RADAR_ID)) {
      ACTIVE_RADAR_ID = filtered[0].arxiv_id;
    }
    const activePaper = filtered.find((p) => p.arxiv_id === ACTIVE_RADAR_ID) || filtered[0];
    renderPreviewPane(activePaper);

    container.innerHTML = filtered
      .map((p) => {
        const isActive = p.arxiv_id === ACTIVE_RADAR_ID ? " is-active" : "";
        return `
          <article class="index-item${isActive}" data-radar-id="${esc(p.arxiv_id)}">
            <p class="paper-submeta">${esc(p.route)} · ${esc(p.affiliation)} · arXiv:${esc(p.arxiv_id)}</p>
            <h3 class="index-h3">${esc(p.verdict_title)}</h3>
            <p class="triage-v"><strong>卡在哪：</strong>${esc(p.pain)} <strong>赌什么：</strong>${esc(p.bet)}</p>
            <div class="index-inline-media">
              <div class="preview-mat" role="button" tabindex="0" data-lightbox-src="${esc(p.fig_path)}" data-lightbox-cap="${esc(p.verdict_title)}">
                <img src="${esc(p.fig_path)}" alt="${esc(p.title)}">
              </div>
              <p class="fig-guide">${esc(p.fig_guide)}</p>
              <p class="preview-spec-item"><strong>吃与吐：</strong>${esc(p.io_spec)}</p>
              <p class="preview-spec-item"><strong>落地边界：</strong>${esc(p.grounding)} · ${esc(p.code_status)}</p>
              <div class="action-row">${buildPaperActions(p)}</div>
            </div>
          </article>`;
      })
      .join("");
  }

  /* 5. 当日全量快讯底表 */
  function renderWire(issue) {
    const wire = issue.wire_papers || [];
    document.getElementById("wire-tbody").innerHTML = wire
      .map(
        (w) => `
        <tr>
          <td class="wire-route">${esc(w.route)}</td>
          <td>
            <span class="wire-title">${esc(w.title)}</span>
            <span class="wire-org">${esc(w.affiliation_or_authors || "")} · arXiv:${esc(w.arxiv_id)}</span>
          </td>
          <td>${esc(w.one_liner)}</td>
          <td class="num-col">
            <div class="wire-actions">
              <button class="wire-copy-btn" type="button" data-copy-id="${esc(w.arxiv_id)}">复制精读</button>
              <a href="${esc(w.abs_url)}" target="_blank" rel="noopener">摘要</a>
            </div>
          </td>
        </tr>`
      )
      .join("");
  }

  function renderIssue(issue) {
    CURRENT_ISSUE = issue;
    document.title = `${issue.issue_no} · 具身内参 EMBODIED BRIEF`;
    document.getElementById("footer-window").textContent = `信源窗口：${issue.source_window || "arXiv + 社区雷达"}`;

    renderHero(issue);
    renderLeads(issue);
    renderPulse(issue);
    renderRadarFilters(issue);
    renderRadarList(issue);
    renderWire(issue);
    buildDeckSlides(issue);
    initMotion();
  }

  /* 晨读幻灯模式 (1920x1080) */
  function applyDeckImgAspect(img) {
    if (!img || !img.naturalWidth || !img.naturalHeight) return;
    const slide = img.closest(".deck-slide");
    if (!slide) return;
    const ratio = img.naturalWidth / img.naturalHeight;
    slide.classList.toggle("is-wide-fig", ratio >= 2.1);
  }

  function syncDeckSlideAspects() {
    document.querySelectorAll("#deck-stage .deck-fig-img").forEach((img) => {
      applyDeckImgAspect(img);
    });
  }

  function buildDeckSlides(issue) {
    const leads = issue.lead_papers || [];
    const radars = issue.radar_papers || [];
    const leadCount = leads.length;
    const allPapers = [...leads, ...radars];
    const pulse = (issue.community_pulse || []).slice(0, 4);

    const slides = [];
    slides.push(`
      <section class="deck-slide deck-cover" data-title="封面：今日风向总判断">
        <div class="deck-cover-left">
          <div class="deck-cover-head">
            <span class="deck-issue-stamp">${esc(issue.issue_no)} · EMBODIED BRIEF</span>
            <span class="deck-cover-focus">${esc(issue.route_focus)}</span>
          </div>
          <div class="deck-cover-main">
            <h1 class="deck-cover-h1">${esc(issue.editor_headline)}</h1>
            <p class="deck-cover-sub">${esc(issue.editor_deck)}</p>
          </div>
          <div class="deck-cover-foot">
            <span>${allPapers.length} 篇核心大图 · ${(issue.wire_papers || []).length} 条快讯 · ${pulse.length} 条社区风向</span>
            <span class="deck-cover-cta">按 → 或 Space 进入晨读</span>
          </div>
        </div>
        <div class="deck-cover-right">
          <div class="deck-agenda-head">
            <span>本期速览目录</span>
            <span class="deck-agenda-hint">点击直达该页</span>
          </div>
          <div class="deck-agenda-list">
            ${allPapers
              .map(
                (p, idx) => `
              <button class="deck-agenda-item ${idx < leadCount ? "is-lead" : ""}" type="button" data-slide-idx="${idx + 1}">
                <span class="deck-agenda-meta">${idx < leadCount ? "头版" : "路线"} · ${esc(p.route)} · ${esc(p.affiliation)}</span>
                <span class="deck-agenda-title">${esc(p.verdict_title)}</span>
              </button>`
              )
              .join("")}
            <button class="deck-agenda-item is-pulse" type="button" data-slide-idx="${allPapers.length + 1}">
              <span class="deck-agenda-meta">社区风向 · 舆论 vs 论文</span>
              <span class="deck-agenda-title">社区在吵什么，论文真解了什么</span>
            </button>
          </div>
        </div>
      </section>`);

    allPapers.forEach((p) => {
      slides.push(`
        <section class="deck-slide" data-title="${esc(p.verdict_title)}">
          <div class="deck-meta">
            <span><span class="acc">${esc(p.route)}</span> · ${esc(p.affiliation)} · arXiv:${esc(p.arxiv_id)}</span>
            <span>${esc(p.grounding)} · ${esc(p.code_status)}</span>
          </div>
          <h2 class="deck-h1">${esc(p.verdict_title)}</h2>
          <div class="deck-paper-grid">
            <div class="deck-fig-slot">
              <div class="deck-fig-frame" role="button" tabindex="0" data-lightbox-src="${esc(p.fig_path)}" data-lightbox-cap="${esc(p.verdict_title)}">
                <img class="deck-fig-img" src="${esc(p.fig_path)}" alt="${esc(p.title)}">
              </div>
              <p class="deck-fig-guide">${esc(p.fig_guide)}</p>
            </div>
            <div class="deck-brief-col">
              <div class="deck-cards-stack">
                <div class="deck-card">
                  <div class="deck-card-label">以前卡在哪</div>
                  <p class="deck-card-text">${esc(p.pain)}</p>
                </div>
                <div class="deck-card is-bet">
                  <div class="deck-card-label">作者赌什么</div>
                  <p class="deck-card-text">${esc(p.bet)}</p>
                </div>
                <div class="deck-card">
                  <div class="deck-card-label">吃什么吐什么</div>
                  <p class="deck-card-text">${esc(p.io_spec)}</p>
                </div>
              </div>
              <div class="deck-slide-actions">
                <button class="deck-action-btn" type="button" data-copy-id="${esc(p.arxiv_id)}">复制精读口令 · /kelip-paper-reading</button>
                <a class="deck-action-link" href="${esc(p.pdf_url || p.abs_url)}" target="_blank" rel="noopener">原论文 PDF</a>
                ${p.code_url ? `<a class="deck-action-link" href="${esc(p.code_url)}" target="_blank" rel="noopener">Code</a>` : ""}
              </div>
            </div>
          </div>
        </section>`);
    });

    slides.push(`
      <section class="deck-slide is-dark" data-title="社区风向 vs 内参冷思考">
        <div class="deck-meta">
          <span>COMMUNITY RADAR · 社区风向 vs 内参冷思考</span>
          <span>${esc(issue.issue_no)}</span>
        </div>
        <h2 class="deck-h1">社区在吵什么，论文真解了什么</h2>
        <div class="deck-pulse-grid">
          ${pulse
            .map(
              (c) => `
              <div class="deck-pulse-card">
                <div>
                  <div class="deck-pulse-src">${esc(c.platform_source)} · ${esc(c.heat_label || "")}</div>
                  <div class="deck-pulse-title">${esc(c.topic_title)}</div>
                </div>
                <p class="deck-pulse-body">${esc(c.hot_take)}</p>
                <p class="deck-pulse-sober">冷思考：${esc(c.sober_note)}</p>
              </div>`
            )
            .join("")}
        </div>
      </section>`);

    const stage = document.getElementById("deck-stage");
    stage.innerHTML = slides.join("");
    DECK_SLIDES = Array.from(stage.querySelectorAll(".deck-slide"));
    stage.querySelectorAll(".deck-fig-img").forEach((img) => {
      img.addEventListener("load", () => applyDeckImgAspect(img));
      if (img.complete) applyDeckImgAspect(img);
    });

    document.getElementById("deck-toc").innerHTML = DECK_SLIDES.map(
      (s, i) => `<button class="deck-toc-item" type="button" data-slide-idx="${i}"><span>${i + 1}</span><span>${esc(s.dataset.title || "")}</span></button>`
    ).join("");
  }

  function scaleDeckStage() {
    const stage = document.getElementById("deck-stage");
    if (!stage) return;
    const scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    stage.style.transform = `translate(-50%, -50%) scale(${scale})`;
  }

  function showDeckSlide(idx) {
    if (!DECK_SLIDES.length) return;
    syncDeckSlideAspects();
    DECK_INDEX = Math.max(0, Math.min(DECK_SLIDES.length - 1, idx));
    DECK_SLIDES.forEach((s, i) => s.classList.toggle("active", i === DECK_INDEX));
    document.getElementById("deck-counter").textContent = `${DECK_INDEX + 1} / ${DECK_SLIDES.length}`;
    document.querySelectorAll(".deck-toc-item").forEach((btn, i) => {
      btn.classList.toggle("is-cur", i === DECK_INDEX);
    });
  }

  function openDeck(startIdx) {
    document.getElementById("deck-overlay").hidden = false;
    document.body.style.overflow = "hidden";
    scaleDeckStage();
    syncDeckSlideAspects();
    showDeckSlide(typeof startIdx === "number" ? startIdx : 0);
  }

  function closeDeck() {
    document.getElementById("deck-overlay").hidden = true;
    document.getElementById("deck-toc").hidden = true;
    document.body.style.overflow = "";
    if (window.location.hash.startsWith("#deck=")) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  function openLightbox(src, cap) {
    document.getElementById("lightbox-img").src = src;
    document.getElementById("lightbox-cap").textContent = cap || "";
    document.getElementById("lightbox").hidden = false;
  }

  function closeLightbox() {
    document.getElementById("lightbox").hidden = true;
  }

  /* 差异化动效：masked-headline + shutter-image + scroll progress bar */
  function initMotion() {
    const params = new URLSearchParams(window.location.search);
    const instant = params.get("instant") === "1" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const h1 = document.getElementById("editor-headline");
    const shutters = Array.from(document.querySelectorAll(".shutter-target"));

    if (instant) {
      document.body.classList.remove("anim-ready");
      if (h1) h1.classList.add("is-revealed");
      shutters.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    document.body.classList.add("anim-ready");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (h1) h1.classList.add("is-revealed");
      });
    });

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("is-revealed");
              io.unobserve(en.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      shutters.forEach((el) => io.observe(el));
    } else {
      shutters.forEach((el) => el.classList.add("is-revealed"));
    }
  }

  function updateReadProgress() {
    const bar = document.getElementById("read-progress");
    if (!bar) return;
    const maxY = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.max(0, Math.min(1, window.scrollY / maxY));
    bar.style.transform = `scaleX(${ratio})`;
  }

  function handleQueryAndHash() {
    const params = new URLSearchParams(window.location.search);
    const scrollRatio = parseFloat(params.get("scroll") || "");
    if (!Number.isNaN(scrollRatio) && scrollRatio > 0) {
      const applyScroll = () => {
        const shell = document.getElementById("page-shell");
        const totalH = shell ? shell.scrollHeight : document.documentElement.scrollHeight;
        const maxY = Math.max(0, totalH - window.innerHeight);
        const offset = Math.round(maxY * Math.min(1, scrollRatio));
        if (params.get("instant") === "1" && shell) {
          document.documentElement.style.height = "100dvh";
          document.documentElement.style.overflow = "hidden";
          document.body.style.height = "100dvh";
          document.body.style.overflow = "hidden";
          shell.style.transform = `translateY(-${offset}px)`;
        } else {
          window.scrollTo({ top: offset, behavior: "auto" });
        }
      };
      if (document.readyState === "complete") applyScroll();
      else window.addEventListener("load", applyScroll, { once: true });
      setTimeout(applyScroll, 300);
    }

    const hash = window.location.hash || "";
    if (hash.startsWith("#deck=")) {
      const target = hash.slice(6);
      const idx = target === "end" ? Math.max(0, DECK_SLIDES.length - 1) : Math.max(0, (parseInt(target, 10) || 1) - 1);
      openDeck(idx);
    }
  }

  function selectRadarItem(aid) {
    if (!CURRENT_ISSUE || !aid || aid === ACTIVE_RADAR_ID) return;
    const filtered = getFilteredRadar(CURRENT_ISSUE);
    const found = filtered.find((p) => p.arxiv_id === aid);
    if (!found) return;
    ACTIVE_RADAR_ID = aid;
    document.querySelectorAll(".index-item").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.radarId === aid);
    });
    renderPreviewPane(found);
  }

  function bindEvents() {
    document.addEventListener("click", (e) => {
      const copyBtn = e.target.closest("[data-copy-id]");
      if (copyBtn) {
        e.stopPropagation();
        copyReadingPrompt(copyBtn.dataset.copyId);
        return;
      }

      if (e.target.closest("a")) {
        return;
      }

      const fig = e.target.closest("[data-lightbox-src]");
      if (fig) {
        e.stopPropagation();
        openLightbox(fig.dataset.lightboxSrc, fig.dataset.lightboxCap);
        return;
      }

      const radarRow = e.target.closest("[data-radar-id]");
      if (radarRow) {
        selectRadarItem(radarRow.dataset.radarId);
        return;
      }

      const filterBtn = e.target.closest("[data-route]");
      if (filterBtn && CURRENT_ISSUE) {
        ACTIVE_ROUTE = filterBtn.dataset.route;
        renderRadarFilters(CURRENT_ISSUE);
        renderRadarList(CURRENT_ISSUE);
        return;
      }

      const tocItem = e.target.closest("[data-slide-idx]");
      if (tocItem) {
        showDeckSlide(parseInt(tocItem.dataset.slideIdx, 10));
        document.getElementById("deck-toc").hidden = true;
      }
    });

    document.getElementById("radar-container").addEventListener("mouseover", (e) => {
      if (window.innerWidth <= 1024) return;
      const row = e.target.closest("[data-radar-id]");
      if (row) selectRadarItem(row.dataset.radarId);
    });

    document.getElementById("radar-search").addEventListener("input", (e) => {
      SEARCH_TERM = e.target.value || "";
      if (CURRENT_ISSUE) renderRadarList(CURRENT_ISSUE);
    });

    document.getElementById("issue-select").addEventListener("change", (e) => {
      loadIssue(e.target.value)
        .then((issue) => renderIssue(issue))
        .catch((err) => showToast(err.message));
    });

    document.getElementById("open-deck-btn").addEventListener("click", () => openDeck(0));
    document.getElementById("footer-deck-btn").addEventListener("click", () => openDeck(0));
    document.getElementById("deck-exit-btn").addEventListener("click", closeDeck);
    document.getElementById("deck-prev-btn").addEventListener("click", () => showDeckSlide(DECK_INDEX - 1));
    document.getElementById("deck-next-btn").addEventListener("click", () => showDeckSlide(DECK_INDEX + 1));
    document.getElementById("deck-nav-btn").addEventListener("click", () => {
      const toc = document.getElementById("deck-toc");
      toc.hidden = !toc.hidden;
    });

    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    document.getElementById("lightbox").addEventListener("click", (e) => {
      if (e.target.id === "lightbox") closeLightbox();
    });

    window.addEventListener("resize", scaleDeckStage);
    window.addEventListener("scroll", updateReadProgress, { passive: true });

    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
        if (e.key === "Escape") e.target.blur();
        return;
      }

      if (!document.getElementById("lightbox").hidden) {
        if (e.key === "Escape") closeLightbox();
        return;
      }

      if (document.getElementById("deck-overlay").hidden) {
        if (e.key === " ") {
          e.preventDefault();
          openDeck(0);
        }
        return;
      }

      if (e.key === "Escape") closeDeck();
      else if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " ") {
        e.preventDefault();
        showDeckSlide(DECK_INDEX + 1);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        showDeckSlide(DECK_INDEX - 1);
      } else if (e.key === "Home") {
        e.preventDefault();
        showDeckSlide(0);
      } else if (e.key === "End") {
        e.preventDefault();
        showDeckSlide(DECK_SLIDES.length - 1);
      } else if (e.key.toLowerCase() === "g") {
        const toc = document.getElementById("deck-toc");
        toc.hidden = !toc.hidden;
      }
    });
  }

  function bootstrap() {
    bindEvents();
    const manifest = Array.isArray(window.__BRIEF_MANIFEST__) ? window.__BRIEF_MANIFEST__ : [];
    if (!manifest.length) {
      document.getElementById("editor-headline").textContent = "暂未找到已编译期号";
      return;
    }

    const select = document.getElementById("issue-select");
    select.innerHTML = manifest
      .map((m) => `<option value="${esc(m.date)}">${esc(m.issue_no)} (${m.lead_count + m.radar_count} 篇)</option>`)
      .join("");

    const params = new URLSearchParams(window.location.search);
    const reqIssue = params.get("issue");
    const chosen = manifest.find((m) => m.date === reqIssue) ? reqIssue : manifest[0].date;
    select.value = chosen;

    loadIssue(chosen)
      .then((issue) => {
        renderIssue(issue);
        handleQueryAndHash();
        updateReadProgress();
      })
      .catch((err) => {
        document.getElementById("editor-headline").textContent = err.message;
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})();
