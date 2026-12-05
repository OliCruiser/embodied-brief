(function () {
  "use strict";

  const ISSUE_CACHE = Object.create(null);
  let CURRENT_ISSUE = null;
  let ACTIVE_ROUTE = "全部";
  let SEARCH_TERM = "";
  let ACTIVE_RADAR_ID = "";
  let DECK_SLIDES = [];
  let DECK_INDEX = 0;

  let PREVIEW_ANIM = null;
  let DECK_ANIM = null;
  let SCROLL_RAF = 0;
  let LIGHTBOX_HIDE_TIMER = 0;
  let DRAWER_HIDE_TIMER = 0;
  let TOAST_FADE_TIMER = 0;
  let TOAST_HIDE_TIMER = 0;

  const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";

  const ICONS = {
    sun: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/></svg>`,
    copy: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" aria-hidden="true"><rect x="9" y="9" width="13" height="13"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    checkAnimated: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path class="check-path" pathLength="100" d="M20 6L9 17l-5-5"/></svg>`,
    arrowUpRight: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>`,
  };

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

  function isMotionCollapsed() {
    return document.body.classList.contains("instant-mode") || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    clearTimeout(TOAST_FADE_TIMER);
    clearTimeout(TOAST_HIDE_TIMER);
    el.textContent = msg;
    el.hidden = false;
    void el.offsetWidth;
    el.classList.add("is-open");

    TOAST_FADE_TIMER = setTimeout(() => {
      el.classList.remove("is-open");
      TOAST_HIDE_TIMER = setTimeout(() => {
        el.hidden = true;
      }, isMotionCollapsed() ? 0 : 170);
    }, 2200);
  }

  /* 主题初始化与切换 (Light 默认 + Dark 可切) */
  function applyTheme(mode, persist) {
    const theme = mode === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#141414" : "#FFFFFF");
    }

    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.setAttribute("aria-pressed", String(theme === "dark"));
      btn.setAttribute("aria-label", theme === "dark" ? "切换到浅色主题" : "切换到深色主题");
      const iconHost = btn.querySelector(".theme-icon");
      if (iconHost) {
        iconHost.innerHTML = theme === "dark" ? ICONS.sun : ICONS.moon;
      }
    }

    const drawerBtn = document.getElementById("drawer-theme-btn");
    if (drawerBtn) {
      drawerBtn.textContent = theme === "dark" ? "切换到浅色模式" : "切换到深色模式";
    }

    if (persist) {
      try {
        window.localStorage.setItem("brief_theme", theme);
      } catch (_) {}
    }
  }

  function initTheme() {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("theme");
    let saved = "";
    try {
      saved = window.localStorage.getItem("brief_theme") || "";
    } catch (_) {}
    const initial = q === "dark" || q === "light" ? q : saved === "dark" || saved === "light" ? saved : "light";
    applyTheme(initial, false);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    applyTheme(current === "dark" ? "light" : "dark", true);
  }

  /* Copy Button Micro-Choreography: press -> blur swap -> sequenced SVG checkmark draw */
  function markButtonCopied(btn) {
    if (!btn) return;
    clearTimeout(btn._copyTimer);
    if (!btn.dataset.origHtml) {
      btn.dataset.origHtml = btn.innerHTML;
    }

    const isWire = btn.classList.contains("wire-copy-btn");
    const isDeck = btn.classList.contains("deck-action-btn");
    const label = isWire ? "已复制" : isDeck ? "已复制精读口令 · /kelip-paper-reading" : "已复制口令";

    btn.classList.add("is-copied");
    btn.innerHTML = `<span class="copy-content">${ICONS.checkAnimated}<span>${label}</span></span>`;

    const content = btn.querySelector(".copy-content");
    if (content && !isMotionCollapsed() && content.animate) {
      content.animate(
        [
          { opacity: 0.45, filter: "blur(1.5px)" },
          { opacity: 1, filter: "blur(0px)" },
        ],
        { duration: 140, easing: EASE_OUT }
      );
    }

    btn._copyTimer = setTimeout(() => {
      btn.classList.remove("is-copied");
      btn.innerHTML = btn.dataset.origHtml;
    }, 1800);
  }

  function copyReadingPrompt(arxivId, triggerBtn) {
    const cmd = `/kelip-paper-reading https://arxiv.org/abs/${arxivId}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(cmd).then(
        () => {
          markButtonCopied(triggerBtn);
          showToast(`已复制精读口令 · ${arxivId}`);
        },
        () => fallbackCopy(cmd, arxivId, triggerBtn)
      );
    } else {
      fallbackCopy(cmd, arxivId, triggerBtn);
    }
  }

  function fallbackCopy(text, label, triggerBtn) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      markButtonCopied(triggerBtn);
      showToast(`已复制精读口令 · ${label}`);
    } catch (_) {
      showToast(`请手动复制 · ${text}`);
    }
    document.body.removeChild(ta);
  }

  function loadIssue(dateStr) {
    if (ISSUE_CACHE[dateStr]) {
      return Promise.resolve(ISSUE_CACHE[dateStr]);
    }
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = `issues/${encodeURIComponent(dateStr)}.js?v=20261205-0938`;
      s.onload = () => {
        if (ISSUE_CACHE[dateStr]) resolve(ISSUE_CACHE[dateStr]);
        else reject(new Error(`期号 ${dateStr} 数据注册缺失`));
      };
      s.onerror = () => reject(new Error(`加载 issues/${dateStr}.js 失败`));
      document.head.appendChild(s);
    });
  }

  function buildPaperActions(p) {
    const out = [
      `<button class="btn-ink" type="button" data-copy-id="${esc(p.arxiv_id)}"><span class="copy-content">${ICONS.copy}<span>复制精读口令</span></span></button>`,
      `<a class="quiet-link" href="${esc(p.abs_url)}" target="_blank" rel="noopener"><span>arXiv</span>${ICONS.arrowUpRight}</a>`,
      `<a class="quiet-link" href="${esc(p.pdf_url || p.abs_url)}" target="_blank" rel="noopener"><span>PDF</span>${ICONS.arrowUpRight}</a>`,
    ];
    if (p.code_url) {
      out.push(`<a class="quiet-link" href="${esc(p.code_url)}" target="_blank" rel="noopener"><span>Code</span>${ICONS.arrowUpRight}</a>`);
    } else if (p.project_url) {
      out.push(`<a class="quiet-link" href="${esc(p.project_url)}" target="_blank" rel="noopener"><span>主页</span>${ICONS.arrowUpRight}</a>`);
    }
    return out.join("");
  }

  function formatHeroLines(raw) {
    const clean = String(raw || "").trim().replace(/[。.]+$/, "");
    const idx = clean.indexOf("：");
    if (idx > 0 && idx < clean.length - 2) {
      return [clean.slice(0, idx + 1), clean.slice(idx + 1).trim()];
    }
    return [clean];
  }

  function renderHeroPhraseHtml(line) {
    if (line.length > 10) {
      for (const tok of ["决定", "让", "把", "，"]) {
        const idx = line.indexOf(tok, 4);
        if (idx > 3 && idx < line.length - 2) {
          const cut = tok === "，" ? idx + 1 : idx;
          return `<span class="hero-phrase">${esc(line.slice(0, cut))}</span><span class="hero-phrase">${esc(line.slice(cut))}</span>`;
        }
      }
    }
    return esc(line);
  }

  /* 1. 封面 6x2 马赛克画带与双行标题 */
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
        <div class="mosaic-stat-num mono">${totalFeatured} 篇精选 · ${totalWire} 条快讯</div>
        <p class="mosaic-label">${esc(issue.route_focus)}</p>
      </div>`);

    cells.push(`
      <div class="mosaic-cell mosaic-accent">
        <div class="mosaic-stat-num mono">${esc(issue.date)}</div>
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
    const lines = formatHeroLines(issue.editor_headline);
    h1.innerHTML = lines
      .map((line, i) => `<span class="mask-wrap"><span class="mask-inner" style="--line-delay:${i === 0 ? 0 : 75}ms">${renderHeroPhraseHtml(line)}</span></span>`)
      .join("");
  }

  /* 2. 头版重磅 */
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
                <p class="paper-submeta mono">arXiv:${esc(p.arxiv_id)} · ${esc(p.grounding)} · ${esc(p.code_status)}</p>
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
            <span class="mono">${esc(c.heat_label || "")}</span>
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
          ${c.source_url ? `<a class="quiet-link on-dark-muted" href="${esc(c.source_url)}" target="_blank" rel="noopener"><span>查看原文或检索线索</span>${ICONS.arrowUpRight}</a>` : ""}
        </article>`
      )
      .join("");
  }

  /* 4. 路线精选交互式预览图谱 (Static sticky outer frame + Interruptible WAAPI crossfade) */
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

  function renderPreviewPane(paper, animate) {
    const pane = document.getElementById("specimen-preview");
    if (!pane) return;
    if (PREVIEW_ANIM) {
      PREVIEW_ANIM.cancel();
      PREVIEW_ANIM = null;
    }

    if (!paper) {
      pane.innerHTML = `<div class="preview-body"><p class="small-note muted-text">暂无匹配条目，请切换筛选条件。</p></div>`;
      return;
    }

    pane.innerHTML = `
      <div class="preview-body">
        <div class="preview-mat" role="button" tabindex="0" data-lightbox-src="${esc(paper.fig_path)}" data-lightbox-cap="${esc(paper.verdict_title)}">
          <img src="${esc(paper.fig_path)}" alt="${esc(paper.title)}">
        </div>
        <p class="fig-guide">${esc(paper.fig_guide)}</p>
        <div class="preview-spec-list">
          <p class="preview-spec-item"><strong>吃与吐：</strong>${esc(paper.io_spec)}</p>
          <p class="preview-spec-item"><strong>真机与开源：</strong>${esc(paper.grounding)} · ${esc(paper.code_status)}</p>
        </div>
        <div class="action-row">${buildPaperActions(paper)}</div>
      </div>`;

    const body = pane.querySelector(".preview-body");
    if (animate && body && !isMotionCollapsed() && body.animate) {
      PREVIEW_ANIM = body.animate(
        [
          { opacity: 0, transform: "translateY(6px)", filter: "blur(1.5px)" },
          { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
        ],
        { duration: 170, easing: EASE_OUT }
      );
    }
  }

  function renderRadarFilters(issue) {
    const papers = issue.radar_papers || [];
    const routes = ["全部", ...Array.from(new Set(papers.map((p) => p.route)))];
    if (!routes.includes(ACTIVE_ROUTE)) ACTIVE_ROUTE = "全部";

    document.getElementById("route-filters").innerHTML = routes
      .map(
        (r) =>
          `<button class="filter-btn${r === ACTIVE_ROUTE ? " is-active" : ""}" type="button" data-route="${esc(r)}" aria-pressed="${String(r === ACTIVE_ROUTE)}">${esc(r)}</button>`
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
      renderPreviewPane(null, false);
      container.innerHTML = `
        <div class="empty-state">
          <p>当前筛选条件下没有匹配论文，请切换路线或清空关键词。</p>
          <button class="btn-secondary" type="button" data-reset-radar>重置路线与关键词</button>
        </div>`;
      return;
    }

    if (!filtered.some((p) => p.arxiv_id === ACTIVE_RADAR_ID)) {
      ACTIVE_RADAR_ID = filtered[0].arxiv_id;
    }
    const activePaper = filtered.find((p) => p.arxiv_id === ACTIVE_RADAR_ID) || filtered[0];
    renderPreviewPane(activePaper, false);

    container.innerHTML = filtered
      .map((p) => {
        const isActive = p.arxiv_id === ACTIVE_RADAR_ID;
        return `
          <article class="index-item${isActive ? " is-active" : ""}" data-radar-id="${esc(p.arxiv_id)}" tabindex="0">
            <p class="paper-submeta mono" style="margin:0">${esc(p.route)} · ${esc(p.affiliation)} · arXiv:${esc(p.arxiv_id)}</p>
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
            <span class="wire-org mono">${esc(w.affiliation_or_authors || "")} · arXiv:${esc(w.arxiv_id)}</span>
          </td>
          <td>${esc(w.one_liner)}</td>
          <td class="num-col">
            <div class="wire-actions">
              <button class="wire-copy-btn" type="button" data-copy-id="${esc(w.arxiv_id)}"><span class="copy-content">${ICONS.copy}<span>复制精读</span></span></button>
              <a class="quiet-link" href="${esc(w.abs_url)}" target="_blank" rel="noopener"><span>摘要</span>${ICONS.arrowUpRight}</a>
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

  /* 晨读幻灯模式 (1920x1080 + Direction-aware interruptible WAAPI) */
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
            <span class="deck-issue-stamp mono">${esc(issue.issue_no)} · EMBODIED BRIEF</span>
            <span class="deck-cover-focus">${esc(issue.route_focus)}</span>
          </div>
          <div class="deck-cover-main">
            <h1 class="deck-cover-h1">${esc(issue.editor_headline)}</h1>
            <p class="deck-cover-sub">${esc(issue.editor_deck)}</p>
          </div>
          <div class="deck-cover-foot mono">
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
                <span class="deck-agenda-meta mono">${idx < leadCount ? "头版" : "路线"} · ${esc(p.route)} · ${esc(p.affiliation)}</span>
                <span class="deck-agenda-title">${esc(p.verdict_title)}</span>
              </button>`
              )
              .join("")}
            <button class="deck-agenda-item is-pulse" type="button" data-slide-idx="${allPapers.length + 1}">
              <span class="deck-agenda-meta">社区风向 · 舆论与论文对照</span>
              <span class="deck-agenda-title">社区在吵什么，论文真解了什么</span>
            </button>
          </div>
        </div>
      </section>`);

    allPapers.forEach((p) => {
      slides.push(`
        <section class="deck-slide" data-title="${esc(p.verdict_title)}">
          <div class="deck-meta mono">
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
                <button class="deck-action-btn" type="button" data-copy-id="${esc(p.arxiv_id)}"><span class="copy-content">复制精读口令 · /kelip-paper-reading</span></button>
                <a class="deck-action-link" href="${esc(p.pdf_url || p.abs_url)}" target="_blank" rel="noopener">原论文 PDF</a>
                ${p.code_url ? `<a class="deck-action-link" href="${esc(p.code_url)}" target="_blank" rel="noopener">Code</a>` : ""}
              </div>
            </div>
          </div>
        </section>`);
    });

    slides.push(`
      <section class="deck-slide is-dark" data-title="社区风向与内参冷思考">
        <div class="deck-meta mono">
          <span>COMMUNITY RADAR · 社区风向与内参冷思考</span>
          <span>${esc(issue.issue_no)}</span>
        </div>
        <h2 class="deck-h1">社区在吵什么，论文真解了什么</h2>
        <div class="deck-pulse-grid">
          ${pulse
            .map(
              (c) => `
              <div class="deck-pulse-card">
                <div>
                  <div class="deck-pulse-src mono">${esc(c.platform_source)} · ${esc(c.heat_label || "")}</div>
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
      (s, i) => `<button class="deck-toc-item" type="button" data-slide-idx="${i}"><span class="mono">${i + 1}</span><span>${esc(s.dataset.title || "")}</span></button>`
    ).join("");
  }

  function scaleDeckStage() {
    const stage = document.getElementById("deck-stage");
    if (!stage) return;
    const scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    stage.style.transform = `translate(-50%, -50%) scale(${scale})`;
  }

  function showDeckSlide(idx, animateDirection) {
    if (!DECK_SLIDES.length) return;
    if (DECK_ANIM) {
      DECK_ANIM.cancel();
      DECK_ANIM = null;
    }

    syncDeckSlideAspects();
    const prevIdx = DECK_INDEX;
    DECK_INDEX = Math.max(0, Math.min(DECK_SLIDES.length - 1, idx));
    const dir = DECK_INDEX > prevIdx ? 1 : DECK_INDEX < prevIdx ? -1 : 0;

    DECK_SLIDES.forEach((s, i) => s.classList.toggle("active", i === DECK_INDEX));
    document.getElementById("deck-counter").textContent = `${DECK_INDEX + 1} / ${DECK_SLIDES.length}`;
    document.querySelectorAll(".deck-toc-item").forEach((btn, i) => {
      btn.classList.toggle("is-cur", i === DECK_INDEX);
    });

    const activeSlide = DECK_SLIDES[DECK_INDEX];
    if (animateDirection && dir !== 0 && activeSlide && !isMotionCollapsed() && activeSlide.animate) {
      DECK_ANIM = activeSlide.animate(
        [
          { opacity: 0.4, transform: `translateX(${18 * dir}px)` },
          { opacity: 1, transform: "translateX(0px)" },
        ],
        { duration: 190, easing: EASE_OUT }
      );
    }
  }

  function openDeck(startIdx) {
    closeMobileDrawer(true);
    document.getElementById("deck-overlay").hidden = false;
    document.body.style.overflow = "hidden";
    scaleDeckStage();
    syncDeckSlideAspects();
    showDeckSlide(typeof startIdx === "number" ? startIdx : 0, false);
  }

  function closeDeck() {
    if (DECK_ANIM) {
      DECK_ANIM.cancel();
      DECK_ANIM = null;
    }
    document.getElementById("deck-overlay").hidden = true;
    document.getElementById("deck-toc").hidden = true;
    document.body.style.overflow = "";
    if (window.location.hash.startsWith("#deck=")) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  /* Lightbox: Together enter (220ms) & faster exit (160ms), never scale(0) */
  function openLightbox(src, cap) {
    const lb = document.getElementById("lightbox");
    if (!lb) return;
    clearTimeout(LIGHTBOX_HIDE_TIMER);
    document.getElementById("lightbox-img").src = src;
    document.getElementById("lightbox-cap").textContent = cap || "";
    lb.hidden = false;
    void lb.offsetWidth;
    lb.classList.add("is-open");
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (!lb || lb.hidden) return;
    lb.classList.remove("is-open");
    if (isMotionCollapsed()) {
      lb.hidden = true;
      return;
    }
    clearTimeout(LIGHTBOX_HIDE_TIMER);
    LIGHTBOX_HIDE_TIMER = setTimeout(() => {
      if (!lb.classList.contains("is-open")) {
        lb.hidden = true;
      }
    }, 170);
  }

  /* Mobile Drawer: One entrance per container (no child stagger) */
  function openMobileDrawer() {
    const drawer = document.getElementById("mobile-drawer");
    const toggle = document.getElementById("menu-toggle");
    if (!drawer || !toggle) return;
    clearTimeout(DRAWER_HIDE_TIMER);
    drawer.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    void drawer.offsetWidth;
    drawer.classList.add("is-open");
  }

  function closeMobileDrawer(immediate) {
    const drawer = document.getElementById("mobile-drawer");
    const toggle = document.getElementById("menu-toggle");
    if (!drawer || !toggle || drawer.hidden) return;
    drawer.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (immediate || isMotionCollapsed()) {
      drawer.hidden = true;
      return;
    }
    clearTimeout(DRAWER_HIDE_TIMER);
    DRAWER_HIDE_TIMER = setTimeout(() => {
      if (!drawer.classList.contains("is-open")) {
        drawer.hidden = true;
      }
    }, 190);
  }

  /* Scroll progress throttled via single requestAnimationFrame */
  function updateReadProgress() {
    const bar = document.getElementById("read-progress");
    if (!bar) return;
    const maxY = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.max(0, Math.min(1, window.scrollY / maxY));
    bar.style.transform = `scaleX(${ratio})`;
  }

  function scheduleScrollFrame() {
    if (SCROLL_RAF) return;
    SCROLL_RAF = window.requestAnimationFrame(() => {
      SCROLL_RAF = 0;
      updateReadProgress();
    });
  }

  /* Motion initialization: one-shot hero wave + plate shutter + active nav observer */
  function initMotion() {
    const params = new URLSearchParams(window.location.search);
    const instant = params.get("instant") === "1" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shutters = Array.from(document.querySelectorAll(".shutter-target"));

    if (instant) {
      document.body.classList.remove("anim-ready", "hero-enter");
      document.body.classList.add("instant-mode");
      shutters.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    document.body.classList.remove("instant-mode", "hero-enter");
    document.body.classList.add("anim-ready");
    void document.body.offsetWidth;
    document.body.classList.add("hero-enter");

    if ("IntersectionObserver" in window) {
      const shutterIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("is-revealed");
              shutterIo.unobserve(en.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      shutters.forEach((el) => shutterIo.observe(el));

      const navSections = Array.from(document.querySelectorAll("#leads, #pulse, #radar, #wire"));
      const navIo = new IntersectionObserver(
        (entries) => {
          const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (!visible.length) return;
          const activeId = visible[0].target.id;
          document.querySelectorAll("[data-nav-section]").forEach((link) => {
            const match = link.dataset.navSection === activeId;
            link.classList.toggle("is-current", match);
            if (match) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          });
        },
        { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.2] }
      );
      navSections.forEach((sec) => navIo.observe(sec));
    } else {
      shutters.forEach((el) => el.classList.add("is-revealed"));
    }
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
    renderPreviewPane(found, true);
  }

  function resetRadarFilters() {
    ACTIVE_ROUTE = "全部";
    SEARCH_TERM = "";
    const input = document.getElementById("radar-search");
    const clearBtn = document.getElementById("radar-search-clear");
    if (input) input.value = "";
    if (clearBtn) clearBtn.hidden = true;
    if (CURRENT_ISSUE) {
      renderRadarFilters(CURRENT_ISSUE);
      renderRadarList(CURRENT_ISSUE);
    }
  }

  function syncIssueSelects(value) {
    const desk = document.getElementById("issue-select");
    const mob = document.getElementById("mobile-issue-select");
    if (desk && desk.value !== value) desk.value = value;
    if (mob && mob.value !== value) mob.value = value;
  }

  function switchIssue(dateStr) {
    syncIssueSelects(dateStr);
    loadIssue(dateStr)
      .then((issue) => renderIssue(issue))
      .catch((err) => showToast(err.message));
  }

  function bindEvents() {
    document.addEventListener("click", (e) => {
      const copyBtn = e.target.closest("[data-copy-id]");
      if (copyBtn) {
        e.stopPropagation();
        copyReadingPrompt(copyBtn.dataset.copyId, copyBtn);
        return;
      }

      if (e.target.closest("[data-reset-radar]")) {
        resetRadarFilters();
        return;
      }

      if (e.target.closest("a")) {
        if (e.target.closest(".drawer-link")) {
          closeMobileDrawer(true);
        }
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
        showDeckSlide(parseInt(tocItem.dataset.slideIdx, 10), true);
        document.getElementById("deck-toc").hidden = true;
      }
    });

    document.getElementById("radar-container").addEventListener("mouseover", (e) => {
      if (window.innerWidth <= 1024) return;
      const row = e.target.closest("[data-radar-id]");
      if (row) selectRadarItem(row.dataset.radarId);
    });

    const searchInput = document.getElementById("radar-search");
    const searchClear = document.getElementById("radar-search-clear");
    searchInput.addEventListener("input", (e) => {
      SEARCH_TERM = e.target.value || "";
      if (searchClear) searchClear.hidden = !SEARCH_TERM;
      if (CURRENT_ISSUE) renderRadarList(CURRENT_ISSUE);
    });
    if (searchClear) {
      searchClear.addEventListener("click", () => {
        SEARCH_TERM = "";
        searchInput.value = "";
        searchClear.hidden = true;
        searchInput.focus();
        if (CURRENT_ISSUE) renderRadarList(CURRENT_ISSUE);
      });
    }

    document.getElementById("issue-select").addEventListener("change", (e) => {
      switchIssue(e.target.value);
    });

    const mobSelect = document.getElementById("mobile-issue-select");
    if (mobSelect) {
      mobSelect.addEventListener("change", (e) => {
        switchIssue(e.target.value);
        closeMobileDrawer(false);
      });
    }

    document.getElementById("theme-toggle").addEventListener("click", toggleTheme);
    const drawerThemeBtn = document.getElementById("drawer-theme-btn");
    if (drawerThemeBtn) drawerThemeBtn.addEventListener("click", toggleTheme);

    document.getElementById("menu-toggle").addEventListener("click", () => {
      const drawer = document.getElementById("mobile-drawer");
      if (drawer && drawer.hidden) openMobileDrawer();
      else closeMobileDrawer(false);
    });

    document.getElementById("open-deck-btn").addEventListener("click", () => openDeck(0));
    const heroDeckBtn = document.getElementById("hero-deck-btn");
    if (heroDeckBtn) heroDeckBtn.addEventListener("click", () => openDeck(0));
    const drawerDeckBtn = document.getElementById("drawer-deck-btn");
    if (drawerDeckBtn) drawerDeckBtn.addEventListener("click", () => openDeck(0));
    document.getElementById("footer-deck-btn").addEventListener("click", () => openDeck(0));

    document.getElementById("deck-exit-btn").addEventListener("click", closeDeck);
    document.getElementById("deck-prev-btn").addEventListener("click", () => showDeckSlide(DECK_INDEX - 1, true));
    document.getElementById("deck-next-btn").addEventListener("click", () => showDeckSlide(DECK_INDEX + 1, true));
    document.getElementById("deck-nav-btn").addEventListener("click", () => {
      const toc = document.getElementById("deck-toc");
      toc.hidden = !toc.hidden;
    });

    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    document.getElementById("lightbox").addEventListener("click", (e) => {
      if (e.target.id === "lightbox") closeLightbox();
    });

    window.addEventListener("resize", scaleDeckStage);
    window.addEventListener("scroll", scheduleScrollFrame, { passive: true });

    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
        if (e.key === "Escape") e.target.blur();
        return;
      }

      if (e.key === "Enter" || e.key === " ") {
        const focusedFig = document.activeElement && document.activeElement.closest("[data-lightbox-src]");
        if (focusedFig && document.activeElement === focusedFig) {
          e.preventDefault();
          openLightbox(focusedFig.dataset.lightboxSrc, focusedFig.dataset.lightboxCap);
          return;
        }
        const focusedRow = document.activeElement && document.activeElement.closest("[data-radar-id]");
        if (focusedRow && document.activeElement === focusedRow) {
          e.preventDefault();
          selectRadarItem(focusedRow.dataset.radarId);
          return;
        }
      }

      const drawer = document.getElementById("mobile-drawer");
      if (drawer && !drawer.hidden) {
        if (e.key === "Escape") {
          closeMobileDrawer(false);
          return;
        }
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
        showDeckSlide(DECK_INDEX + 1, true);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        showDeckSlide(DECK_INDEX - 1, true);
      } else if (e.key === "Home") {
        e.preventDefault();
        showDeckSlide(0, true);
      } else if (e.key === "End") {
        e.preventDefault();
        showDeckSlide(DECK_SLIDES.length - 1, true);
      } else if (e.key.toLowerCase() === "g") {
        const toc = document.getElementById("deck-toc");
        toc.hidden = !toc.hidden;
      }
    });
  }

  function bootstrap() {
    initTheme();
    bindEvents();

    const manifest = Array.isArray(window.__BRIEF_MANIFEST__) ? window.__BRIEF_MANIFEST__ : [];
    if (!manifest.length) {
      document.getElementById("editor-headline").textContent = "暂未找到已编译期号";
      return;
    }

    const optsHtml = manifest
      .map((m) => `<option value="${esc(m.date)}">${esc(m.issue_no)} (${m.lead_count + m.radar_count} 篇)</option>`)
      .join("");
    const select = document.getElementById("issue-select");
    const mobSelect = document.getElementById("mobile-issue-select");
    if (select) select.innerHTML = optsHtml;
    if (mobSelect) mobSelect.innerHTML = optsHtml;

    const params = new URLSearchParams(window.location.search);
    const reqIssue = params.get("issue");
    const chosen = manifest.find((m) => m.date === reqIssue) ? reqIssue : manifest[0].date;
    syncIssueSelects(chosen);

    loadIssue(chosen)
      .then((issue) => {
        renderIssue(issue);
        handleQueryAndHash();
        updateReadProgress();
      })
      .catch((err) => {
        const leads = document.getElementById("lead-container");
        if (leads) {
          leads.innerHTML = `<div class="wrap"><div class="error-banner"><strong>当期数据加载失败</strong><p style="margin:8px 0 0">${esc(err.message)}</p></div></div>`;
        }
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})();
