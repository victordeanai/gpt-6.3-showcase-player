(() => {
  const CATEGORY_ORDER = [
    "All",
    "Games",
    "Apps",
    "Websites",
    "Short Films",
    "X Viral",
    "YouTube",
    "Community",
  ];
  const MODE_META = {
    interactive: { label: "Playable Live", className: "mode-interactive", dot: "dot-interactive" },
    video: { label: "Video", className: "mode-video", dot: "dot-video" },
    youtube: { label: "YouTube", className: "mode-youtube", dot: "dot-youtube" },
    external: { label: "External", className: "mode-external", dot: "dot-external" },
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
  let playQueue = []; // array of showcase objects in current playback order (sequential or shuffled)
  let currentQueueIdx = -1;
  let currentItemId = null;

  let activeCategory = "All";
  let searchQuery = "";
  let playableOnly = false;
  let isShuffled = false;
  let repeatMode = "all"; // 'all' (sequential/loop playlist) | 'one' (repeat single)
  let autoAdvanceSetting = "video-only"; // 'video-only' | '20' | '45' | 'off'
  let preferMode = "live"; // 'live' | 'video'
  let currentViewMode = "live"; // per-item override: 'live' | 'video'
  let isPaused = false;
  let layoutMode = "player"; // 'player' | 'grid'

  let slideshowTimer = null;
  let slideshowRemainingMs = 0;
  let slideshowDurationMs = 0;
  let activeVideoEl = null;

  const $ = (id) => document.getElementById(id);
  const topbarMeta = $("topbarMeta");
  const stageFrame = $("stageFrame");
  const stageContent = $("stageContent");
  const stageLoader = $("stageLoader");
  const stageModePill = $("stageModePill");
  const trackPosition = $("trackPosition");
  const queueModeBadge = $("queueModeBadge");
  const viewSwitch = $("viewSwitch");
  const switchLiveBtn = $("switchLiveBtn");
  const switchVideoBtn = $("switchVideoBtn");
  const autoplayProgressWrap = $("autoplayProgressWrap");
  const autoplayProgressBar = $("autoplayProgressBar");

  const shuffleBtn = $("shuffleBtn");
  const prevBtn = $("prevBtn");
  const playPauseBtn = $("playPauseBtn");
  const playPauseIcon = $("playPauseIcon");
  const playPauseLabel = $("playPauseLabel");
  const nextBtn = $("nextBtn");
  const repeatBtn = $("repeatBtn");
  const repeatIcon = $("repeatIcon");
  const repeatLabel = $("repeatLabel");
  const autoAdvanceSelect = $("autoAdvanceSelect");
  const preferModeSelect = $("preferModeSelect");
  const copyLinkBtn = $("copyLinkBtn");

  const nowTitle = $("nowTitle");
  const nowAuthor = $("nowAuthor");
  const nowSummary = $("nowSummary");
  const nowTags = $("nowTags");
  const openLiveLink = $("openLiveLink");
  const openSourceLink = $("openSourceLink");
  const openPostLink = $("openPostLink");

  const playlistList = $("playlistList");
  const playlistCount = $("playlistCount");
  const playlistEmpty = $("playlistEmpty");
  const categoryBar = $("categoryBar");
  const searchInput = $("searchInput");
  const playableOnlyCheckbox = $("playableOnly");

  const playerWorkspace = $("playerWorkspace");
  const gridView = $("gridView");
  const showcaseGrid = $("showcaseGrid");
  const gridResultsCount = $("gridResultsCount");
  const playerViewBtn = $("playerViewBtn");
  const gridViewBtn = $("gridViewBtn");

  async function init() {
    try {
      const res = await fetch("showcases.json", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      allShowcases = data.showcases || [];
      const playableCount = allShowcases.filter((s) => s.embeddable).length;
      topbarMeta.textContent = `${allShowcases.length} cases · ${playableCount} playable in-page`;

      renderCategories();
      bindEvents();

      // Build initial playlist & launch deep-linked item or first item
      rebuildPlaylist({ preserveCurrent: false });
      const hashId = readHashId();
      if (hashId) {
        const idx = playQueue.findIndex((s) => s.id === hashId);
        if (idx >= 0) {
          playAtIndex(idx);
          return;
        }
      }
      if (playQueue.length) {
        playAtIndex(0);
      }
    } catch (err) {
      nowTitle.textContent = `Failed to load showcases.json (${err.message})`;
    }
  }

  function fisherYates(items) {
    const arr = items.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function rebuildPlaylist({ preserveCurrent = true, keepCurrentFirst = false } = {}) {
    const q = searchQuery.trim().toLowerCase();
    filteredShowcases = allShowcases.filter((item) => {
      if (activeCategory !== "All" && item.category !== activeCategory) return false;
      if (playableOnly && !item.embeddable) return false;
      if (!q) return true;
      const hay = [item.title, item.author, item.category, item.summary, ...(item.tags || [])]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    if (isShuffled) {
      playQueue = fisherYates(filteredShowcases);
      if (keepCurrentFirst && currentItemId) {
        const curIdx = playQueue.findIndex((s) => s.id === currentItemId);
        if (curIdx > 0) {
          const [cur] = playQueue.splice(curIdx, 1);
          playQueue.unshift(cur);
        }
      }
    } else {
      playQueue = filteredShowcases.slice();
    }

    if (preserveCurrent && currentItemId) {
      const newIdx = playQueue.findIndex((s) => s.id === currentItemId);
      currentQueueIdx = newIdx;
    } else {
      currentQueueIdx = playQueue.length ? 0 : -1;
    }

    updateQueueIndicators();
    renderPlaylist();
    renderGrid();
  }

  function updateQueueIndicators() {
    shuffleBtn.classList.toggle("active", isShuffled);
    shuffleBtn.setAttribute("aria-pressed", String(isShuffled));

    repeatBtn.classList.toggle("active", repeatMode === "one");
    repeatIcon.textContent = repeatMode === "one" ? "🔂" : "🔁";
    repeatLabel.textContent = repeatMode === "one" ? "Repeat 1" : "Order";

    if (repeatMode === "one") {
      queueModeBadge.textContent = "Repeat One";
    } else if (isShuffled) {
      queueModeBadge.textContent = "Shuffle Queue";
    } else {
      queueModeBadge.textContent = "Sequential";
    }

    const pos = currentQueueIdx >= 0 ? `${currentQueueIdx + 1} / ${playQueue.length}` : `0 / ${playQueue.length}`;
    trackPosition.textContent = pos;
    playlistCount.textContent = `${playQueue.length} ${playQueue.length === 1 ? "case" : "cases"}`;
    gridResultsCount.textContent = `Showing ${playQueue.length} of ${allShowcases.length} showcases (${isShuffled ? "Shuffled" : "Sequential"})`;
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
      btn.innerHTML = `${escapeHtml(cat)}<span class="cat-count">${counts[cat] || 0}</span>`;
      btn.addEventListener("click", () => {
        activeCategory = cat;
        renderCategories();
        rebuildPlaylist({ preserveCurrent: true });
        if (currentQueueIdx < 0 && playQueue.length) {
          playAtIndex(0);
        }
      });
      categoryBar.appendChild(btn);
    }
  }

  function renderPlaylist() {
    playlistList.innerHTML = "";
    if (!playQueue.length) {
      playlistEmpty.classList.remove("hidden");
      return;
    }
    playlistEmpty.classList.add("hidden");

    const frag = document.createDocumentFragment();
    playQueue.forEach((item, idx) => {
      const isCurrent = item.id === currentItemId;
      const mode = MODE_META[item.playMode] || MODE_META.external;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `playlist-item${isCurrent ? " active" : ""}`;
      btn.dataset.id = item.id;
      btn.setAttribute("role", "listitem");

      const thumbHtml = item.coverImage
        ? `<img src="${escapeAttr(item.coverImage)}" alt="" loading="lazy" />`
        : `<span>${CATEGORY_ICON[item.category] || "✨"}</span>`;

      btn.innerHTML = `
        <span class="track-idx">${isCurrent ? "▶" : idx + 1}</span>
        <span class="track-thumb">${thumbHtml}</span>
        <span class="track-info">
          <span class="track-title">${escapeHtml(item.title)}</span>
          <span class="track-meta">
            <span class="mini-dot ${mode.dot}"></span>
            <span>${escapeHtml(item.category)} · ${escapeHtml(item.author)}</span>
          </span>
        </span>
      `;
      btn.addEventListener("click", () => playAtIndex(idx));
      frag.appendChild(btn);
    });
    playlistList.appendChild(frag);
  }

  function renderGrid() {
    showcaseGrid.innerHTML = "";
    const frag = document.createDocumentFragment();
    playQueue.forEach((item, idx) => {
      const card = document.createElement("article");
      card.className = `grid-card${item.id === currentItemId ? " active" : ""}`;
      const thumb = item.coverImage
        ? `<img src="${escapeAttr(item.coverImage)}" alt="${escapeAttr(item.title)}" loading="lazy" />`
        : `<span>${CATEGORY_ICON[item.category] || "✨"}</span>`;
      card.innerHTML = `
        <div class="grid-media">${thumb}</div>
        <div class="grid-body">
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.category)} · ${escapeHtml(item.author)}</p>
        </div>
      `;
      card.addEventListener("click", () => {
        setLayoutMode("player");
        playAtIndex(idx);
      });
      frag.appendChild(card);
    });
    showcaseGrid.appendChild(frag);
  }

  function canEmbedLive(item) {
    if (item.playMode !== "interactive" || !item.embeddable || item.iframeEmbeddable === false) {
      return false;
    }
    try {
      const host = new URL(item.liveUrl).hostname.toLowerCase();
      if (host === "chatgpt.site" || host.endsWith(".chatgpt.site")) return false;
    } catch {
      return false;
    }
    return true;
  }

  function playAtIndex(idx, { scrollIntoView = true } = {}) {
    if (!playQueue.length) return;
    const bounded = ((idx % playQueue.length) + playQueue.length) % playQueue.length;
    currentQueueIdx = bounded;
    const item = playQueue[bounded];
    currentItemId = item.id;
    isPaused = false;

    // Choose initial view mode for this item
    const liveEmbeddable = canEmbedLive(item);
    const hasLiveAndVideo = liveEmbeddable && Boolean(item.videoUrl);
    if (hasLiveAndVideo) {
      currentViewMode = preferMode === "video" ? "video" : "live";
    } else if (liveEmbeddable) {
      currentViewMode = "live";
    } else if (item.videoUrl) {
      currentViewMode = "video";
    } else {
      currentViewMode = "live";
    }

    updateNowInfo(item);
    updateQueueIndicators();
    renderStage(item);
    highlightActivePlaylistItem(scrollIntoView);
    history.replaceState(null, "", `#play=${encodeURIComponent(item.id)}`);
  }

  function updateNowInfo(item) {
    const liveEmbeddable = canEmbedLive(item);
    const mode = MODE_META[item.playMode] || MODE_META.external;
    if (item.playMode === "interactive" && !liveEmbeddable && item.videoUrl) {
      stageModePill.textContent = "Video · Live ↗";
      stageModePill.className = `mode-pill ${MODE_META.video.className}`;
    } else {
      stageModePill.textContent = mode.label;
      stageModePill.className = `mode-pill ${mode.className}`;
    }

    nowTitle.textContent = item.title;
    nowAuthor.textContent = `${item.author} · ${item.category}`;
    nowSummary.textContent = item.summary;
    nowTags.innerHTML = (item.tags || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("");

    openLiveLink.href = item.liveUrl || item.sourceUrl || "#";
    openLiveLink.textContent =
      item.playMode === "interactive"
        ? "Open Live ↗"
        : item.playMode === "youtube"
        ? "Watch on YouTube ↗"
        : "Open Link ↗";

    if (item.sourceUrl && item.sourceUrl !== item.liveUrl) {
      openSourceLink.href = item.sourceUrl;
      openSourceLink.textContent = item.sourceUrl.includes("github.com") ? "GitHub ↗" : "Details ↗";
      openSourceLink.classList.remove("hidden");
    } else {
      openSourceLink.classList.add("hidden");
    }

    if (item.postUrl && item.postUrl !== item.liveUrl && item.postUrl !== item.sourceUrl) {
      openPostLink.href = item.postUrl;
      openPostLink.classList.remove("hidden");
    } else {
      openPostLink.classList.add("hidden");
    }

    const hasBoth = liveEmbeddable && Boolean(item.videoUrl);
    viewSwitch.classList.toggle("hidden", !hasBoth);
    switchLiveBtn.classList.toggle("active", currentViewMode === "live");
    switchVideoBtn.classList.toggle("active", currentViewMode === "video");
  }

  function clearTimers() {
    if (slideshowTimer) {
      clearInterval(slideshowTimer);
      slideshowTimer = null;
    }
    autoplayProgressWrap.classList.add("hidden");
    autoplayProgressBar.style.width = "0%";
    activeVideoEl = null;
  }

  function updatePlayPauseButton() {
    if (activeVideoEl) {
      const playing = !activeVideoEl.paused && !activeVideoEl.ended;
      playPauseIcon.textContent = playing ? "⏸" : "▶";
      playPauseLabel.textContent = playing ? "Pause" : "Play";
      return;
    }
    if (slideshowDurationMs > 0) {
      playPauseIcon.textContent = isPaused ? "▶" : "⏸";
      playPauseLabel.textContent = isPaused ? "Resume" : "Pause";
      return;
    }
    playPauseIcon.textContent = "▶";
    playPauseLabel.textContent = "Next";
  }

  function startSlideshowTimer(seconds) {
    slideshowDurationMs = seconds * 1000;
    slideshowRemainingMs = slideshowDurationMs;
    autoplayProgressWrap.classList.remove("hidden");
    autoplayProgressBar.style.width = "0%";

    slideshowTimer = setInterval(() => {
      if (isPaused) return;
      slideshowRemainingMs -= 250;
      const pct = Math.min(100, ((slideshowDurationMs - slideshowRemainingMs) / slideshowDurationMs) * 100);
      autoplayProgressBar.style.width = `${pct}%`;
      if (slideshowRemainingMs <= 0) {
        clearTimers();
        advanceNext();
      }
    }, 250);
    updatePlayPauseButton();
  }

  function renderStage(item) {
    clearTimers();
    stageContent.innerHTML = "";
    stageLoader.classList.add("hidden");
    slideshowDurationMs = 0;

    // 1. Interactive Live App
    if (canEmbedLive(item) && currentViewMode === "live") {
      stageLoader.classList.remove("hidden");
      const iframe = document.createElement("iframe");
      iframe.src = item.liveUrl;
      iframe.title = item.title;
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; fullscreen; microphone";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      iframe.addEventListener("load", () => stageLoader.classList.add("hidden"));
      stageContent.appendChild(iframe);

      if (autoAdvanceSetting === "20" || autoAdvanceSetting === "45") {
        startSlideshowTimer(Number(autoAdvanceSetting));
      } else {
        updatePlayPauseButton();
      }
      return;
    }

    // 2. Direct Video (Short Films, X Viral MP4s, or Interactive Preview Video)
    if ((item.playMode === "video" || currentViewMode === "video") && item.videoUrl) {
      const video = document.createElement("video");
      video.src = item.videoUrl;
      video.controls = true;
      video.playsInline = true;
      video.setAttribute("referrerpolicy", "no-referrer");
      video.loop = repeatMode === "one" || autoAdvanceSetting === "off";
      if (item.coverImage) video.poster = item.coverImage;
      activeVideoEl = video;

      video.addEventListener("play", updatePlayPauseButton);
      video.addEventListener("pause", updatePlayPauseButton);
      video.addEventListener("error", () => {
        if (stageContent.contains(video)) {
          stageContent.innerHTML = `
            <div class="external-card">
              <h3>${escapeHtml(item.title)}</h3>
              <p>This video stream could not be loaded directly in your browser. You can watch it on the original post.</p>
              <div class="external-card-actions">
                <a class="btn btn-primary" href="${escapeAttr(item.postUrl || item.liveUrl)}" target="_blank" rel="noopener noreferrer">
                  Watch Original ↗
                </a>
              </div>
            </div>
          `;
        }
      });
      video.addEventListener("ended", () => {
        if (repeatMode === "one") {
          video.currentTime = 0;
          video.play().catch(() => {});
          return;
        }
        if (autoAdvanceSetting !== "off") {
          advanceNext();
        }
      });

      stageContent.appendChild(video);
      // Graceful autoplay: try normal play, fallback to muted if browser blocks unmuted autoplay
      video.play().catch(() => {
        video.muted = true;
        video.play().catch(() => {});
      });
      updatePlayPauseButton();
      return;
    }

    // 3. YouTube Embed
    if (item.playMode === "youtube" && item.youtubeId) {
      stageLoader.classList.remove("hidden");
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.youtubeId)}?rel=0`;
      iframe.title = item.title;
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.allowFullscreen = true;
      iframe.addEventListener("load", () => stageLoader.classList.add("hidden"));
      stageContent.appendChild(iframe);
      if (autoAdvanceSetting === "20" || autoAdvanceSetting === "45") {
        startSlideshowTimer(Number(autoAdvanceSetting));
      } else {
        updatePlayPauseButton();
      }
      return;
    }

    // 4. External Non-Embeddable Card
    const card = document.createElement("div");
    card.className = "external-card";
    card.innerHTML = `
      <h3>${escapeHtml(item.title)}</h3>
      <p>
        This showcase sets frame-protection headers (<code>X-Frame-Options</code> / <code>CSP</code>),
        so it opens directly in a new tab.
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
    if (autoAdvanceSetting === "20" || autoAdvanceSetting === "45") {
      startSlideshowTimer(Number(autoAdvanceSetting));
    } else {
      updatePlayPauseButton();
    }
  }

  function highlightActivePlaylistItem(scrollIntoView) {
    const items = playlistList.querySelectorAll(".playlist-item");
    items.forEach((el, idx) => {
      const isActive = el.dataset.id === currentItemId;
      el.classList.toggle("active", isActive);
      const badge = el.querySelector(".track-idx");
      if (badge) badge.textContent = isActive ? "▶" : String(idx + 1);
      if (isActive && scrollIntoView) {
        el.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    });
  }

  function advanceNext() {
    if (!playQueue.length) return;
    if (repeatMode === "one" && currentQueueIdx >= 0) {
      playAtIndex(currentQueueIdx);
      return;
    }
    playAtIndex(currentQueueIdx + 1);
  }

  function advancePrev() {
    if (!playQueue.length) return;
    playAtIndex(currentQueueIdx - 1);
  }

  function toggleShuffle() {
    isShuffled = !isShuffled;
    rebuildPlaylist({ preserveCurrent: true, keepCurrentFirst: isShuffled });
    if (currentQueueIdx < 0 && playQueue.length) {
      playAtIndex(0);
    }
  }

  function setLayoutMode(mode) {
    layoutMode = mode;
    const isPlayer = mode === "player";
    playerWorkspace.classList.toggle("hidden", !isPlayer);
    gridView.classList.toggle("hidden", isPlayer);
    playerViewBtn.classList.toggle("active", isPlayer);
    gridViewBtn.classList.toggle("active", !isPlayer);
  }

  function readHashId() {
    const m = location.hash.match(/^#play=(.+)$/);
    return m ? decodeURIComponent(m[1]) : null;
  }

  function bindEvents() {
    prevBtn.addEventListener("click", advancePrev);
    nextBtn.addEventListener("click", advanceNext);
    shuffleBtn.addEventListener("click", toggleShuffle);

    $("reshuffleBtn").addEventListener("click", () => {
      isShuffled = true;
      rebuildPlaylist({ preserveCurrent: false });
      if (playQueue.length) playAtIndex(0);
    });

    repeatBtn.addEventListener("click", () => {
      repeatMode = repeatMode === "all" ? "one" : "all";
      if (activeVideoEl) {
        activeVideoEl.loop = repeatMode === "one" || autoAdvanceSetting === "off";
      }
      updateQueueIndicators();
    });

    playPauseBtn.addEventListener("click", () => {
      if (activeVideoEl) {
        if (activeVideoEl.paused || activeVideoEl.ended) {
          activeVideoEl.play().catch(() => {});
        } else {
          activeVideoEl.pause();
        }
        updatePlayPauseButton();
        return;
      }
      if (slideshowDurationMs > 0) {
        isPaused = !isPaused;
        updatePlayPauseButton();
        return;
      }
      advanceNext();
    });

    autoAdvanceSelect.addEventListener("change", (e) => {
      autoAdvanceSetting = e.target.value;
      if (currentQueueIdx >= 0) {
        renderStage(playQueue[currentQueueIdx]);
      }
    });

    preferModeSelect.addEventListener("change", (e) => {
      preferMode = e.target.value;
      if (currentQueueIdx >= 0) {
        playAtIndex(currentQueueIdx, { scrollIntoView: false });
      }
    });

    switchLiveBtn.addEventListener("click", () => {
      if (currentQueueIdx < 0 || currentViewMode === "live") return;
      currentViewMode = "live";
      updateNowInfo(playQueue[currentQueueIdx]);
      renderStage(playQueue[currentQueueIdx]);
    });

    switchVideoBtn.addEventListener("click", () => {
      if (currentQueueIdx < 0 || currentViewMode === "video") return;
      currentViewMode = "video";
      updateNowInfo(playQueue[currentQueueIdx]);
      renderStage(playQueue[currentQueueIdx]);
    });

    $("reloadBtn").addEventListener("click", () => {
      if (currentQueueIdx >= 0) renderStage(playQueue[currentQueueIdx]);
    });

    $("fullscreenBtn").addEventListener("click", () => {
      if (!document.fullscreenElement) {
        stageFrame.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });

    copyLinkBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(location.href);
        copyLinkBtn.textContent = "Copied ✓";
        setTimeout(() => (copyLinkBtn.textContent = "Share"), 1500);
      } catch {
        copyLinkBtn.textContent = "Copy URL";
        setTimeout(() => (copyLinkBtn.textContent = "Share"), 1500);
      }
    });

    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      rebuildPlaylist({ preserveCurrent: true });
    });

    playableOnlyCheckbox.addEventListener("change", (e) => {
      playableOnly = e.target.checked;
      rebuildPlaylist({ preserveCurrent: true });
    });

    $("resetFiltersBtn").addEventListener("click", () => {
      activeCategory = "All";
      searchQuery = "";
      playableOnly = false;
      searchInput.value = "";
      playableOnlyCheckbox.checked = false;
      renderCategories();
      rebuildPlaylist({ preserveCurrent: true });
      if (currentQueueIdx < 0 && playQueue.length) playAtIndex(0);
    });

    playerViewBtn.addEventListener("click", () => setLayoutMode("player"));
    gridViewBtn.addEventListener("click", () => setLayoutMode("grid"));
    $("backToPlayerBtn").addEventListener("click", () => setLayoutMode("player"));

    window.addEventListener("keydown", (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
        if (e.key === "Escape") document.activeElement.blur();
        return;
      }
      if (e.key === "/") {
        e.preventDefault();
        searchInput.focus();
      } else if (e.key === "ArrowRight" || e.key.toLowerCase() === "n") {
        e.preventDefault();
        advanceNext();
      } else if (e.key === "ArrowLeft" || e.key.toLowerCase() === "p") {
        e.preventDefault();
        advancePrev();
      } else if (e.key.toLowerCase() === "s") {
        e.preventDefault();
        toggleShuffle();
      } else if (e.key.toLowerCase() === "r") {
        e.preventDefault();
        repeatBtn.click();
      } else if (e.key.toLowerCase() === "f") {
        e.preventDefault();
        $("fullscreenBtn").click();
      } else if (e.key.toLowerCase() === "v") {
        if (!viewSwitch.classList.contains("hidden")) {
          e.preventDefault();
          (currentViewMode === "live" ? switchVideoBtn : switchLiveBtn).click();
        }
      }
    });

    window.addEventListener("hashchange", () => {
      const id = readHashId();
      if (!id || id === currentItemId) return;
      const idx = playQueue.findIndex((s) => s.id === id);
      if (idx >= 0) playAtIndex(idx);
    });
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
