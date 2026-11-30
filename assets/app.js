(function () {
  "use strict";

  const ISSUE_CACHE = Object.create(null);
  let CURRENT_ISSUE = null;
  let ACTIVE_ROUTE = "全部";
  let SEARCH_TERM = "";
  let ACTIVE_RADAR_ID = "";
  let DECK_SLIDES = [];
  let DECK_INDEX = 0;
  let TAGLINE_WORDS = [];
  let SCROLL_RAF = 0;

  const ICONS = {
    sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/></svg>`,
    copy: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    check: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>`,
    arrowUpRight: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>`,
    reset: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>`,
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

  /* 双模式主题初始化与切换 */
  function applyTheme(mode, persist) {
    const theme = mode === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#181818" : "#FFFFFF");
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

  function markButtonCopied(btn) {
    if (!btn) return;
    const prevHtml = btn.dataset.origHtml || btn.innerHTML;
    btn.dataset.origHtml = prevHtml;
    btn.classList.add("is-copied");
    const isWire = btn.classList.contains("wire-copy-btn");
    btn.innerHTML = `${ICONS.check}<span>${isWire ? "已复制" : "已复制口令"}</span>`;
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => {
      btn.classList.remove("is-copied");
      btn.innerHTML = prevHtml;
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
      s.src = `issues/${encodeURIComponent(dateStr)}.js?v=20261130-2229`;
      s.onload = () => {
        if (ISSUE_CACHE[dateStr]) resolve(ISSUE_CACHE[dateStr]);
        else reject(new Error(`期号 ${dateStr} 数据注册缺失，请重新运行 build_site.py。`));
      };
      s.onerror = () => reject(new Error(`加载 issues/${dateStr}.js 失败，请检查文件是否存在。`));
      document.head.appendChild(s);
    });
  }

  function buildPaperActions(p) {
    const out = [
      `<button class="btn-ink button-sm" type="button" data-copy-id="${esc(p.arxiv_id)}">${ICONS.copy}<span>复制精读口令</span></button>`,
      `<a class="quiet-link button-sm" href="${esc(p.abs_url)}" target="_blank" rel="noopener"><span>arXiv</span>${ICONS.arrowUpRight}</a>`,
      `<a class="quiet-link button-sm" href="${esc(p.pdf_url || p.abs_url)}" target="_blank" rel="noopener"><span>PDF</span>${ICONS.arrowUpRight}</a>`,
    ];
    if (p.code_url) {
      out.push(`<a class="quiet-link button-sm" href="${esc(p.code_url)}" target="_blank" rel="noopener"><span>Code</span>${ICONS.arrowUpRight}</a>`);
    } else if (p.project_url) {
      out.push(`<a class="quiet-link button-sm" href="${esc(p.project_url)}" target="_blank" rel="noopener"><span>主页</span>${ICONS.arrowUpRight}</a>`);
    }
    return out.join("");
  }

  function formatHeroHeadlineLines(raw) {
    const clean = String(raw || "").trim().replace(/[。.]+$/, "");
    const colonIdx = clean.indexOf("：");
    let lines = colonIdx > 0 && colonIdx < clean.length - 2
      ? [clean.slice(0, colonIdx + 1), clean.slice(colonIdx + 1).trim()]
      : [clean];

    const out = [];
    lines.forEach((seg) => {
      if (seg.length <= 11) {
        out.push(seg);
        return;
      }
      const splitTokens = ["，", "决定", "让", "把", "与"];
      let cut = -1;
      for (const tok of splitTokens) {
        const idx = seg.indexOf(tok, 4);
        if (idx > 3 && idx <= 10) {
          cut = tok === "，" ? idx + 1 : idx;
          break;
        }
      }
      if (cut > 0 && cut < seg.length - 2) {
        out.push(seg.slice(0, cut).trim(), seg.slice(cut).trim());
      } else {
        out.push(seg);
      }
    });
    return out;
  }

  /* 1. 封面 6x2 马赛克画带与双行渐变标题 */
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
        <div class="mosaic-cell mosaic-fig" role="button" tabindex="0" data-lightbox-src="${esc(figs[1].fig_path)}" data-lightbox-cap="${esc(figs[1].verdict_title)}">
          <img src="${esc(figs[1].fig_path)}" alt="${esc(figs[1].title)}">
        </div>`);
    }
    cells.push(`
      <div class="mosaic-cell mosaic-ink">
        <div class="mosaic-stat-num heading-5 mono">${totalFeatured} 篇精选 · ${totalWire} 条快讯</div>
        <p class="mosaic-label caption-2">${esc(issue.route_focus)}</p>
      </div>`);

    cells.push(`
      <div class="mosaic-cell mosaic-accent">
        <div class="mosaic-stat-num heading-5 mono">${esc(issue.date)}</div>
        <p class="mosaic-label caption-2">${esc(issue.issue_no)} · 按 Space 进入晨读</p>
      </div>`);

    if (figs[2]) {
      cells.push(`
        <div class="mosaic-cell mosaic-fig hide-sm" role="button" tabindex="0" data-lightbox-src="${esc(figs[2].fig_path)}" data-lightbox-cap="${esc(figs[2].verdict_title)}">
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
    const proofEl = document.getElementById("hero-proof");
    if (proofEl) {
      proofEl.textContent = `${totalFeatured} 篇精筛 · ${totalWire} 条快讯 · 开源链接自动实测`;
    }

    const h1 = document.getElementById("editor-headline");
    h1.classList.remove("is-revealed");
    const lines = formatHeroHeadlineLines(issue.editor_headline);
    h1.innerHTML = lines
      .map((line) => `<span class="mask-wrap"><span class="mask-inner">${esc(line)}</span></span>`)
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
                <p class="paper-meta title-4">${esc(p.route)} · ${esc(p.affiliation)}</p>
                <p class="paper-submeta caption-2 mono">arXiv:${esc(p.arxiv_id)} · ${esc(p.grounding)} · ${esc(p.code_status)}</p>
                <div class="action-row">${buildPaperActions(p)}</div>
              </div>
              <div class="axis-right">
                <h2 class="lead-h2 heading-3">${esc(p.verdict_title)}</h2>
                <p class="orig-title caption-1">${esc(p.title)}</p>
                <div class="triage-grid">
                  <div class="triage-item">
                    <p class="triage-k caption-3">卡在哪</p>
                    <p class="triage-v body-6">${esc(p.pain)}</p>
                  </div>
                  <div class="triage-item">
                    <p class="triage-k caption-3">赌什么</p>
                    <p class="triage-v body-6">${esc(p.bet)}</p>
                  </div>
                  <div class="triage-item">
                    <p class="triage-k caption-3">吃与吐</p>
                    <p class="triage-v body-6">${esc(p.io_spec)}</p>
                  </div>
                </div>
                <div class="paper-plate shutter-target" role="button" tabindex="0" data-lightbox-src="${esc(p.fig_path)}" data-lightbox-cap="${esc(p.verdict_title)}">
                  <img src="${esc(p.fig_path)}" alt="${esc(p.title)}">
                </div>
                <p class="fig-guide caption-2">${esc(p.fig_guide)}</p>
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
          <div class="pulse-meta caption-2">
            <span>${esc(c.platform_source)}</span>
            <span class="mono">${esc(c.heat_label || "")}</span>
          </div>
          <h3 class="pulse-h3 heading-5">${esc(c.topic_title)}</h3>
          <div class="pulse-cols">
            <div>
              <p class="pulse-col-label caption-3">社区讨论重点</p>
              <p class="pulse-p body-3">${esc(c.hot_take)}</p>
            </div>
            <div>
              <p class="pulse-col-label caption-3">内参冷思考</p>
              <p class="pulse-p body-3">${esc(c.sober_note)}</p>
            </div>
          </div>
          ${c.source_url ? `<a class="quiet-link button-sm on-dark-muted" href="${esc(c.source_url)}" target="_blank" rel="noopener"><span>查看原文或检索线索</span>${ICONS.arrowUpRight}</a>` : ""}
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
      pane.innerHTML = `<p class="caption-2 muted-text">暂无匹配条目，请切换筛选条件或重置搜索。</p>`;
      return;
    }
    pane.innerHTML = `
      <div class="preview-mat" role="button" tabindex="0" data-lightbox-src="${esc(paper.fig_path)}" data-lightbox-cap="${esc(paper.verdict_title)}">
        <img src="${esc(paper.fig_path)}" alt="${esc(paper.title)}">
      </div>
      <p class="fig-guide caption-2">${esc(paper.fig_guide)}</p>
      <div class="preview-spec-list">
        <p class="preview-spec-item body-6"><strong>吃与吐：</strong>${esc(paper.io_spec)}</p>
        <p class="preview-spec-item body-6"><strong>真机与开源：</strong>${esc(paper.grounding)} · ${esc(paper.code_status)}</p>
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
          `<button class="filter-btn button-sm${r === ACTIVE_ROUTE ? " is-active" : ""}" type="button" data-route="${esc(r)}" aria-pressed="${String(r === ACTIVE_ROUTE)}">${esc(r)}</button>`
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
      container.innerHTML = `
        <div class="empty-state">
          <h3 class="empty-state-title heading-6">当前筛选条件下没有匹配论文</h3>
          <p class="empty-state-desc body-6">你可以切换技术路线标签，或一键恢复全部精选条目。</p>
          <button class="btn-secondary button-sm" type="button" data-reset-radar>${ICONS.reset}<span>重置路线与关键词</span></button>
        </div>`;
      return;
    }

    if (!filtered.some((p) => p.arxiv_id === ACTIVE_RADAR_ID)) {
      ACTIVE_RADAR_ID = filtered[0].arxiv_id;
    }
    const activePaper = filtered.find((p) => p.arxiv_id === ACTIVE_RADAR_ID) || filtered[0];
    renderPreviewPane(activePaper);

    container.innerHTML = filtered
      .map((p) => {
        const isActive = p.arxiv_id === ACTIVE_RADAR_ID;
        return `
          <article class="index-item${isActive ? " is-active" : ""}" data-radar-id="${esc(p.arxiv_id)}" tabindex="0">
            <div class="index-item-head">
              <p class="paper-submeta caption-2 mono" style="margin:0">${esc(p.route)} · ${esc(p.affiliation)} · arXiv:${esc(p.arxiv_id)}</p>
              <span class="index-active-pill caption-3" aria-hidden="${String(!isActive)}">预览中</span>
            </div>
            <h3 class="index-h3 heading-5">${esc(p.verdict_title)}</h3>
            <p class="triage-v body-6"><strong>卡在哪：</strong>${esc(p.pain)} <strong>赌什么：</strong>${esc(p.bet)}</p>
            <div class="index-inline-media">
              <div class="preview-mat" role="button" tabindex="0" data-lightbox-src="${esc(p.fig_path)}" data-lightbox-cap="${esc(p.verdict_title)}">
                <img src="${esc(p.fig_path)}" alt="${esc(p.title)}">
              </div>
              <p class="fig-guide caption-2">${esc(p.fig_guide)}</p>
              <p class="preview-spec-item body-6"><strong>吃与吐：</strong>${esc(p.io_spec)}</p>
              <p class="preview-spec-item body-6"><strong>落地边界：</strong>${esc(p.grounding)} · ${esc(p.code_status)}</p>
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
          <td class="wire-route title-4">${esc(w.route)}</td>
          <td>
            <span class="wire-title body-4">${esc(w.title)}</span>
            <span class="wire-org caption-2 mono">${esc(w.affiliation_or_authors || "")} · arXiv:${esc(w.arxiv_id)}</span>
          </td>
          <td class="body-6">${esc(w.one_liner)}</td>
          <td class="num-col">
            <div class="wire-actions">
              <button class="wire-copy-btn button-sm" type="button" data-copy-id="${esc(w.arxiv_id)}">${ICONS.copy}<span>复制精读</span></button>
              <a class="quiet-link button-sm" href="${esc(w.abs_url)}" target="_blank" rel="noopener"><span>摘要</span>${ICONS.arrowUpRight}</a>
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
            <span class="deck-issue-stamp title-1 mono">${esc(issue.issue_no)} · EMBODIED BRIEF</span>
            <span class="deck-cover-focus title-1">${esc(issue.route_focus)}</span>
          </div>
          <div class="deck-cover-main">
            <h1 class="deck-cover-h1">${esc(issue.editor_headline)}</h1>
            <p class="deck-cover-sub heading-5">${esc(issue.editor_deck)}</p>
          </div>
          <div class="deck-cover-foot title-1 mono">
            <span>${allPapers.length} 篇核心大图 · ${(issue.wire_papers || []).length} 条快讯 · ${pulse.length} 条社区风向</span>
            <span class="deck-cover-cta">按 → 或 Space 进入晨读</span>
          </div>
        </div>
        <div class="deck-cover-right">
          <div class="deck-agenda-head">
            <span class="heading-6">本期速览目录</span>
            <span class="deck-agenda-hint body-2">点击直达该页</span>
          </div>
          <div class="deck-agenda-list">
            ${allPapers
              .map(
                (p, idx) => `
              <button class="deck-agenda-item ${idx < leadCount ? "is-lead" : ""}" type="button" data-slide-idx="${idx + 1}">
                <span class="deck-agenda-meta body-4 mono">${idx < leadCount ? "头版" : "路线"} · ${esc(p.route)} · ${esc(p.affiliation)}</span>
                <span class="deck-agenda-title title-1">${esc(p.verdict_title)}</span>
              </button>`
              )
              .join("")}
            <button class="deck-agenda-item is-pulse" type="button" data-slide-idx="${allPapers.length + 1}">
              <span class="deck-agenda-meta body-4">社区风向 · 舆论与论文对照</span>
              <span class="deck-agenda-title title-1">社区在吵什么，论文真解了什么</span>
            </button>
          </div>
        </div>
      </section>`);

    allPapers.forEach((p) => {
      slides.push(`
        <section class="deck-slide" data-title="${esc(p.verdict_title)}">
          <div class="deck-meta title-1 mono">
            <span><span class="acc">${esc(p.route)}</span> · ${esc(p.affiliation)} · arXiv:${esc(p.arxiv_id)}</span>
            <span>${esc(p.grounding)} · ${esc(p.code_status)}</span>
          </div>
          <h2 class="deck-h1 heading-2">${esc(p.verdict_title)}</h2>
          <div class="deck-paper-grid">
            <div class="deck-fig-slot">
              <div class="deck-fig-frame" role="button" tabindex="0" data-lightbox-src="${esc(p.fig_path)}" data-lightbox-cap="${esc(p.verdict_title)}">
                <img class="deck-fig-img" src="${esc(p.fig_path)}" alt="${esc(p.title)}">
              </div>
              <p class="deck-fig-guide title-1">${esc(p.fig_guide)}</p>
            </div>
            <div class="deck-brief-col">
              <div class="deck-cards-stack">
                <div class="deck-card">
                  <div class="deck-card-label body-1">以前卡在哪</div>
                  <p class="deck-card-text title-1">${esc(p.pain)}</p>
                </div>
                <div class="deck-card is-bet">
                  <div class="deck-card-label body-1">作者赌什么</div>
                  <p class="deck-card-text title-1">${esc(p.bet)}</p>
                </div>
                <div class="deck-card">
                  <div class="deck-card-label body-1">吃什么吐什么</div>
                  <p class="deck-card-text title-1">${esc(p.io_spec)}</p>
                </div>
              </div>
              <div class="deck-slide-actions">
                <button class="deck-action-btn button-lg" type="button" data-copy-id="${esc(p.arxiv_id)}">复制精读口令 · /kelip-paper-reading</button>
                <a class="deck-action-link button-lg" href="${esc(p.pdf_url || p.abs_url)}" target="_blank" rel="noopener">原论文 PDF</a>
                ${p.code_url ? `<a class="deck-action-link button-lg" href="${esc(p.code_url)}" target="_blank" rel="noopener">Code</a>` : ""}
              </div>
            </div>
          </div>
        </section>`);
    });

    slides.push(`
      <section class="deck-slide is-dark" data-title="社区风向与内参冷思考">
        <div class="deck-meta title-1 mono">
          <span>COMMUNITY RADAR · 社区风向与内参冷思考</span>
          <span>${esc(issue.issue_no)}</span>
        </div>
        <h2 class="deck-h1 heading-2">社区在吵什么，论文真解了什么</h2>
        <div class="deck-pulse-grid">
          ${pulse
            .map(
              (c) => `
              <div class="deck-pulse-card">
                <div>
                  <div class="deck-pulse-src title-2 mono">${esc(c.platform_source)} · ${esc(c.heat_label || "")}</div>
                  <div class="deck-pulse-title heading-5">${esc(c.topic_title)}</div>
                </div>
                <p class="deck-pulse-body title-1">${esc(c.hot_take)}</p>
                <p class="deck-pulse-sober title-2">冷思考：${esc(c.sober_note)}</p>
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
      (s, i) => `<button class="deck-toc-item body-4" type="button" data-slide-idx="${i}"><span class="mono">${i + 1}</span><span>${esc(s.dataset.title || "")}</span></button>`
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
    closeMobileDrawer();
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

  /* 移动全高抽屉开关 */
  function openMobileDrawer() {
    const drawer = document.getElementById("mobile-drawer");
    const toggle = document.getElementById("menu-toggle");
    if (!drawer || !toggle) return;
    drawer.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => {
      drawer.classList.add("is-open");
    });
  }

  function closeMobileDrawer() {
    const drawer = document.getElementById("mobile-drawer");
    const toggle = document.getElementById("menu-toggle");
    if (!drawer || !toggle || drawer.hidden) return;
    drawer.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    setTimeout(() => {
      if (!drawer.classList.contains("is-open")) {
        drawer.hidden = true;
      }
    }, 320);
  }

  /* B11 强制逐词滚动揭晓初始化 */
  function initTaglineReveal() {
    const el = document.getElementById("tagline-text");
    if (!el) return;
    const tokenLines = [
      ["每天", "五分钟", "扫清", "真机", "与", "开源"],
      ["把算力", "留给", "值得", "精读", "的", "那一篇"],
    ];
    el.innerHTML = tokenLines
      .map((line) => line.map((w) => `<span class="reveal-word">${esc(w)}</span>`).join(""))
      .join("<br>");
    TAGLINE_WORDS = Array.from(el.querySelectorAll(".reveal-word"));
  }

  function updateTaglineWords(instant) {
    if (!TAGLINE_WORDS.length) return;
    if (instant) {
      TAGLINE_WORDS.forEach((w) => w.classList.add("is-lit"));
      return;
    }
    const band = document.getElementById("tagline-reveal");
    if (!band) return;
    const rect = band.getBoundingClientRect();
    const vh = window.innerHeight || 900;
    const startY = vh * 0.86;
    const endY = vh * 0.28;
    const progress = Math.max(0, Math.min(1, (startY - rect.top) / Math.max(1, startY - endY)));
    const total = TAGLINE_WORDS.length;
    TAGLINE_WORDS.forEach((word, idx) => {
      const threshold = (idx + 0.35) / total;
      word.classList.toggle("is-lit", progress >= threshold);
    });
  }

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
      const instant = document.body.classList.contains("instant-mode");
      updateTaglineWords(instant);
    });
  }

  /* B7: IntersectionObserver 单次揭示 + 导航当前区块高亮 */
  function initMotion() {
    const params = new URLSearchParams(window.location.search);
    const instant = params.get("instant") === "1" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const h1 = document.getElementById("editor-headline");
    const shutters = Array.from(document.querySelectorAll(".shutter-target"));
    const revealSections = Array.from(document.querySelectorAll(".reveal-section"));

    if (instant) {
      document.body.classList.remove("anim-ready");
      document.body.classList.add("instant-mode");
      if (h1) h1.classList.add("is-revealed");
      shutters.forEach((el) => el.classList.add("is-revealed"));
      revealSections.forEach((el) => el.classList.add("is-revealed"));
      updateTaglineWords(true);
      return;
    }

    document.body.classList.remove("instant-mode");
    document.body.classList.add("anim-ready");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (h1) h1.classList.add("is-revealed");
      });
    });

    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("is-revealed");
              revealObserver.unobserve(en.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      shutters.forEach((el) => revealObserver.observe(el));
      revealSections.forEach((el) => revealObserver.observe(el));

      const navSections = Array.from(document.querySelectorAll("#leads, #pulse, #radar, #wire"));
      const navObserver = new IntersectionObserver(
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
      navSections.forEach((sec) => navObserver.observe(sec));
    } else {
      shutters.forEach((el) => el.classList.add("is-revealed"));
      revealSections.forEach((el) => el.classList.add("is-revealed"));
      updateTaglineWords(true);
    }

    updateTaglineWords(false);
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
      const match = el.dataset.radarId === aid;
      el.classList.toggle("is-active", match);
      const pill = el.querySelector(".index-active-pill");
      if (pill) pill.setAttribute("aria-hidden", String(!match));
    });
    renderPreviewPane(found);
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
      .catch((err) => {
        showToast(err.message);
      });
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
          closeMobileDrawer();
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
        showDeckSlide(parseInt(tocItem.dataset.slideIdx, 10));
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
        closeMobileDrawer();
      });
    }

    document.getElementById("theme-toggle").addEventListener("click", toggleTheme);
    const drawerThemeBtn = document.getElementById("drawer-theme-btn");
    if (drawerThemeBtn) drawerThemeBtn.addEventListener("click", toggleTheme);

    document.getElementById("menu-toggle").addEventListener("click", () => {
      const drawer = document.getElementById("mobile-drawer");
      if (drawer && drawer.hidden) openMobileDrawer();
      else closeMobileDrawer();
    });

    document.getElementById("open-deck-btn").addEventListener("click", () => openDeck(0));
    const heroDeckBtn = document.getElementById("hero-deck-btn");
    if (heroDeckBtn) heroDeckBtn.addEventListener("click", () => openDeck(0));
    const drawerDeckBtn = document.getElementById("drawer-deck-btn");
    if (drawerDeckBtn) drawerDeckBtn.addEventListener("click", () => openDeck(0));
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
          closeMobileDrawer();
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
    initTheme();
    initTaglineReveal();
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
          leads.innerHTML = `<div class="wrap"><div class="error-banner"><strong class="title-3">当期数据加载失败</strong><p class="body-6" style="margin:0">${esc(err.message)}</p></div></div>`;
        }
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})();
