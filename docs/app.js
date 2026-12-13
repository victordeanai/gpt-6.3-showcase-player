(() => {
  const CATEGORY_ORDER = ["All", "Games", "Apps", "Websites", "Short Films", "X Viral", "YouTube", "Community"];
  const MODE_META = {
    interactive: { label: "Playable Live", className: "mode-interactive", cta: "▶ Play Live" },
    video: { label: "Short Film", className: "mode-video", cta: "▶ Watch Film" },
    youtube: { label: "YouTube", className: "mode-youtube", cta: "▶ Watch Video" },
    external: { label: "External", className: "mode-external", cta: "↗ Preview" },
  };
  const CATEGORY_ICON = {
    Games: "🎮",
    Apps: "✨",
    Websites: "🌐",
    "Short Films": "🎬",
    "X Viral": "🔥",
    YouTube: "📺",
    Community: "🧩",
  };

  let allShowcases = [];
  let filteredShowcases = [];
  let activeCategory = "All";
  let searchQuery = "";
  let playableOnly = false;
  let currentShowcaseIndex = -1;
  let currentViewMode = "live"; // 'live' | 'video'

  const $ = (id) => document.getElementById(id);
  const grid = $("showcaseGrid");
  const categoryBar = $("categoryBar");
  const searchInput = $("searchInput");
  const playableOnlyCheckbox = $("playableOnly");
  const resultsCount = $("resultsCount");
  const emptyState = $("emptyState");
  const heroStats = $("heroStats");
  const updatedAtEl = $("updatedAt");

  const modal = $("playerModal");
  const modalShell = $("modalShell");
  const modalTitle = $("modalTitle");
  const modalAuthor = $("modalAuthor");
  const modalModePill = $("modalModePill");
  const modalSummary = $("modalSummary");
  const modalTags = $("modalTags");
  const stageContent = $("stageContent");
  const stageLoader = $("stageLoader");
  const openLiveLink = $("openLiveLink");
  const openSourceLink = $("openSourceLink");
  const viewSwitch = $("viewSwitch");
  const switchLiveBtn = $("switchLiveBtn");
  const switchVideoBtn = $("switchVideoBtn");

  async function init() {
    try {
      const res = await fetch("showcases.json", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      allShowcases = data.showcases || [];
      renderStats(data.meta || {});
      renderCategories();
      applyFilters();
      bindEvents();
      openFromHash();
    } catch (err) {
      resultsCount.textContent = `Failed to load showcases.json: ${err.message}`;
    }
  }

  function renderStats(meta) {
    const total = allShowcases.length;
    const interactive = allShowcases.filter((s) => s.playMode === "interactive" && s.embeddable).length;
    const videos = allShowcases.filter((s) => s.playMode === "video" || s.playMode === "youtube").length;
    heroStats.innerHTML = `
      <span class="stat-pill"><strong>${total}</strong> Curated Showcases</span>
      <span class="stat-pill"><strong>${interactive}</strong> Interactive Live Apps</span>
      <span class="stat-pill"><strong>${videos}</strong> Films &amp; Video Demos</span>
      <span class="stat-pill">Model: <strong>${escapeHtml(meta.model || "GPT-6.3 Astra")}</strong></span>
    `;
    if (meta.updatedAt) {
      updatedAtEl.textContent = `Last link check: ${meta.updatedAt}`;
    }
  }

  function renderCategories() {
    const counts = { All: allShowcases.length };
    for (const s of allShowcases) {
      counts[s.category] = (counts[s.category] || 0) + 1;
    }

    categoryBar.innerHTML = "";
    for (const cat of CATEGORY_ORDER) {
      if (cat !== "All" && !counts[cat]) continue;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cat-btn${cat === activeCategory ? " active" : ""}`;
      btn.dataset.category = cat;
      btn.innerHTML = `${escapeHtml(cat)}<span class="cat-count">${counts[cat] || 0}</span>`;
      btn.addEventListener("click", () => {
        activeCategory = cat;
        renderCategories();
        applyFilters();
      });
      categoryBar.appendChild(btn);
    }
  }

  function applyFilters() {
    const q = searchQuery.trim().toLowerCase();
    filteredShowcases = allShowcases.filter((item) => {
      if (activeCategory !== "All" && item.category !== activeCategory) return false;
      if (playableOnly && !item.embeddable) return false;
      if (!q) return true;
      const haystack = [
        item.title,
        item.author,
        item.category,
        item.summary,
        ...(item.tags || []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    resultsCount.textContent = `Showing ${filteredShowcases.length} of ${allShowcases.length} showcases`;
    renderGrid();
  }

  function renderGrid() {
    grid.innerHTML = "";
    if (!filteredShowcases.length) {
      emptyState.classList.remove("hidden");
      return;
    }
    emptyState.classList.add("hidden");

    const frag = document.createDocumentFragment();
    filteredShowcases.forEach((item, index) => {
      const card = document.createElement("article");
      card.className = "card";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Open ${item.title}`);

      const mode = MODE_META[item.playMode] || MODE_META.external;
      const mediaHtml = item.coverImage
        ? `<img src="${escapeAttr(item.coverImage)}" alt="${escapeAttr(item.title)}" loading="lazy" />`
        : `<div class="media-fallback">
             <span class="media-fallback-icon">${CATEGORY_ICON[item.category] || "✨"}</span>
             <span class="media-fallback-label">${escapeHtml(item.category)}</span>
           </div>`;

      const videoHtml = item.videoUrl
        ? `<video muted loop playsinline preload="none" data-src="${escapeAttr(item.videoUrl)}"></video>`
        : "";

      const tagsHtml = (item.tags || [])
        .slice(0, 4)
        .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
        .join("");

      card.innerHTML = `
        <div class="card-media">
          ${mediaHtml}
          ${videoHtml}
          <div class="card-overlay">
            <div class="card-badges">
              <span class="mode-pill ${mode.className}">${mode.label}</span>
              <span class="cat-pill">${escapeHtml(item.category)}</span>
            </div>
            <span class="play-cta">${mode.cta}</span>
          </div>
        </div>
        <div class="card-body">
          <h3 class="card-title">${escapeHtml(item.title)}</h3>
          <p class="card-author">${escapeHtml(item.author)}</p>
          <p class="card-summary">${escapeHtml(item.summary)}</p>
          <div class="tag-row">${tagsHtml}</div>
        </div>
      `;

      // Smooth lazy hover video preview
      if (item.videoUrl) {
        const vid = card.querySelector("video");
        card.addEventListener("mouseenter", () => {
          if (!vid.src) vid.src = vid.dataset.src;
          vid.play().then(() => card.classList.add("video-active")).catch(() => {});
        });
        card.addEventListener("mouseleave", () => {
          card.classList.remove("video-active");
          vid.pause();
        });
      }

      card.addEventListener("click", () => openPlayer(index));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openPlayer(index);
        }
      });

      frag.appendChild(card);
    });

    grid.appendChild(frag);
  }

  function openPlayer(index) {
    if (index < 0 || index >= filteredShowcases.length) return;
    currentShowcaseIndex = index;
    const item = filteredShowcases[index];

    const mode = MODE_META[item.playMode] || MODE_META.external;
    modalTitle.textContent = item.title;
    modalAuthor.textContent = `${item.author} · ${item.category}`;
    modalModePill.textContent = mode.label;
    modalModePill.className = `mode-pill ${mode.className}`;
    modalSummary.textContent = item.summary;
    modalTags.innerHTML = (item.tags || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("");

    openLiveLink.href = item.liveUrl || item.sourceUrl || "#";
    openLiveLink.textContent =
      item.playMode === "interactive"
        ? "Open Live ↗"
        : item.playMode === "youtube"
        ? "Watch on YouTube ↗"
        : "Open Link ↗";

    if (item.sourceUrl && item.sourceUrl !== item.liveUrl) {
      openSourceLink.href = item.sourceUrl;
      openSourceLink.classList.remove("hidden");
    } else {
      openSourceLink.classList.add("hidden");
    }

    // Show Live/Video switcher if interactive showcase also has a preview video
    const hasBoth = item.playMode === "interactive" && item.embeddable && Boolean(item.videoUrl);
    viewSwitch.classList.toggle("hidden", !hasBoth);
    currentViewMode = "live";
    updateSwitchButtons();

    renderStage(item);
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    history.replaceState(null, "", `#play=${encodeURIComponent(item.id)}`);
  }

  function updateSwitchButtons() {
    switchLiveBtn.classList.toggle("active", currentViewMode === "live");
    switchVideoBtn.classList.toggle("active", currentViewMode === "video");
  }

  function renderStage(item) {
    stageContent.innerHTML = "";
    stageLoader.classList.add("hidden");

    if (item.playMode === "interactive" && item.embeddable && currentViewMode === "live") {
      stageLoader.classList.remove("hidden");
      const iframe = document.createElement("iframe");
      iframe.src = item.liveUrl;
      iframe.title = item.title;
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; fullscreen; microphone";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      iframe.addEventListener("load", () => stageLoader.classList.add("hidden"));
      stageContent.appendChild(iframe);
      return;
    }

    if ((item.playMode === "video" || currentViewMode === "video") && item.videoUrl) {
      const video = document.createElement("video");
      video.src = item.videoUrl;
      video.controls = true;
      video.autoplay = true;
      video.loop = true;
      video.playsInline = true;
      if (item.coverImage) video.poster = item.coverImage;
      stageContent.appendChild(video);
      return;
    }

    if (item.playMode === "youtube" && item.youtubeId) {
      stageLoader.classList.remove("hidden");
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.youtubeId)}?autoplay=1&rel=0`;
      iframe.title = item.title;
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      iframe.addEventListener("load", () => stageLoader.classList.add("hidden"));
      stageContent.appendChild(iframe);
      return;
    }

    // Graceful non-embeddable card
    const card = document.createElement("div");
    card.className = "external-card";
    card.innerHTML = `
      <h3>${escapeHtml(item.title)}</h3>
      <p>
        This showcase sets browser frame protection headers (<code>X-Frame-Options</code> / <code>CSP</code>),
        so it opens directly in its own tab for the best experience.
      </p>
      <div class="external-card-actions">
        <a class="btn btn-primary" href="${escapeAttr(item.liveUrl)}" target="_blank" rel="noopener noreferrer">
          Open Showcase ↗
        </a>
        ${
          item.sourceUrl && item.sourceUrl !== item.liveUrl
            ? `<a class="btn btn-outline" href="${escapeAttr(item.sourceUrl)}" target="_blank" rel="noopener noreferrer">View Details ↗</a>`
            : ""
        }
      </div>
    `;
    stageContent.appendChild(card);
  }

  function closePlayer() {
    modal.classList.add("hidden");
    stageContent.innerHTML = "";
    document.body.style.overflow = "";
    currentShowcaseIndex = -1;
    if (location.hash.startsWith("#play=")) {
      history.replaceState(null, "", location.pathname + location.search);
    }
  }

  function stepPlayer(delta) {
    if (currentShowcaseIndex < 0 || !filteredShowcases.length) return;
    const next = (currentShowcaseIndex + delta + filteredShowcases.length) % filteredShowcases.length;
    openPlayer(next);
  }

  function openFromHash() {
    const match = location.hash.match(/^#play=(.+)$/);
    if (!match) return;
    const targetId = decodeURIComponent(match[1]);
    const idx = filteredShowcases.findIndex((s) => s.id === targetId);
    if (idx >= 0) openPlayer(idx);
  }

  function bindEvents() {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      applyFilters();
    });

    playableOnlyCheckbox.addEventListener("change", (e) => {
      playableOnly = e.target.checked;
      applyFilters();
    });

    $("resetFiltersBtn").addEventListener("click", () => {
      activeCategory = "All";
      searchQuery = "";
      playableOnly = false;
      searchInput.value = "";
      playableOnlyCheckbox.checked = false;
      renderCategories();
      applyFilters();
    });

    $("randomBtn").addEventListener("click", () => {
      const candidates = filteredShowcases
        .map((item, idx) => ({ item, idx }))
        .filter((x) => x.item.embeddable);
      if (!candidates.length) return;
      const pick = candidates[Math.floor(Math.random() * candidates.length)];
      openPlayer(pick.idx);
    });

    $("closeModalBtn").addEventListener("click", closePlayer);
    $("modalBackdrop").addEventListener("click", closePlayer);
    $("prevBtn").addEventListener("click", () => stepPlayer(-1));
    $("nextBtn").addEventListener("click", () => stepPlayer(1));
    $("reloadBtn").addEventListener("click", () => {
      if (currentShowcaseIndex >= 0) renderStage(filteredShowcases[currentShowcaseIndex]);
    });

    $("fullscreenBtn").addEventListener("click", () => {
      if (!document.fullscreenElement) {
        modalShell.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });

    switchLiveBtn.addEventListener("click", () => {
      if (currentViewMode === "live" || currentShowcaseIndex < 0) return;
      currentViewMode = "live";
      updateSwitchButtons();
      renderStage(filteredShowcases[currentShowcaseIndex]);
    });

    switchVideoBtn.addEventListener("click", () => {
      if (currentViewMode === "video" || currentShowcaseIndex < 0) return;
      currentViewMode = "video";
      updateSwitchButtons();
      renderStage(filteredShowcases[currentShowcaseIndex]);
    });

    window.addEventListener("keydown", (e) => {
      const isModalOpen = !modal.classList.contains("hidden");
      if (isModalOpen) {
        if (e.key === "Escape") closePlayer();
        if (e.key === "ArrowLeft") stepPlayer(-1);
        if (e.key === "ArrowRight") stepPlayer(1);
        return;
      }
      if (e.key === "/" && document.activeElement !== searchInput) {
        e.preventDefault();
        searchInput.focus();
      }
    });

    window.addEventListener("hashchange", openFromHash);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, "&#39;");
  }

  init();
})();
