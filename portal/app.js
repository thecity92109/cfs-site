(function () {
  "use strict";

  const state = {
    talks: [],
    query: "",
    lang: "all",
    date: "all",
  };

  const grid = document.getElementById("cardsGrid");
  const emptyState = document.getElementById("emptyState");
  const resultCount = document.getElementById("resultCount");
  const searchInput = document.getElementById("searchInput");
  const dateFilter = document.getElementById("dateFilter");
  const langFilters = document.getElementById("langFilters");
  const clearBtn = document.getElementById("clearFilters");
  const template = document.getElementById("cardTemplate");

  const modalOverlay = document.getElementById("modalOverlay");
  const modalClose = document.getElementById("modalClose");
  const modalSpeaker = document.getElementById("modalSpeaker");
  const modalRole = document.getElementById("modalRole");
  const modalSessionsList = document.getElementById("modalSessionsList");
  const modalMaterialsHeader = document.getElementById("modalMaterialsHeader");
  const modalMaterialsList = document.getElementById("modalMaterialsList");
  const modalSelectAll = document.getElementById("modalSelectAll");
  const modalDownloadSelected = document.getElementById("modalDownloadSelected");

  function formatDate(iso) {
    if (!iso) return "";
    const d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  }

  function normalize(s) {
    return (s || "").toString().toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");
  }

  async function loadData() {
    try {
      const res = await fetch("../data/talks.json", { cache: "no-store" });
      state.talks = await res.json();
    } catch (e) {
      resultCount.textContent = "Could not load talks.json — check that the file exists in data/.";
      return;
    }
    populateDateFilter();
    render();
  }

  function populateDateFilter() {
    const dates = Array.from(
      new Set(state.talks.flatMap((t) => (t.sessions || []).map((s) => s.date)))
    ).sort();
    for (const d of dates) {
      const opt = document.createElement("option");
      opt.value = d;
      opt.textContent = formatDate(d);
      dateFilter.appendChild(opt);
    }
    if (state.date !== "all" && dates.includes(state.date)) {
      dateFilter.value = state.date;
    }
  }

  function matchesQuery(talk, q) {
    if (!q) return true;
    const sessionText = (talk.sessions || [])
      .map((s) => [s.title, s.date, formatDate(s.date), s.language].join(" "))
      .join(" ");
    const haystack = normalize(
      [talk.speaker_name, talk.speaker_role, talk.speaker_bio, sessionText].join(" ")
    );
    return haystack.includes(normalize(q));
  }

  function filteredMaterials(talk) {
    if (state.lang === "all") return talk.materials || [];
    // Always include materials whose language couldn't be determined — e.g. a
    // folder that only has one file uploaded so far, or a file with no
    // language marker in its name at all. We never want the language toggle
    // to hide the only copy of a file just because we don't know what
    // language it's in.
    return (talk.materials || []).filter(
      (m) => !m.language_code || m.language_code === state.lang
    );
  }

  function render() {
    grid.innerHTML = "";
    const q = state.query.trim();

    let visible = state.talks.filter((t) => {
      if (state.date !== "all" && !(t.sessions || []).some((s) => s.date === state.date)) return false;
      if (!matchesQuery(t, q)) return false;
      if (state.lang !== "all" && filteredMaterials(t).length === 0) return false;
      return true;
    });

    visible.sort((a, b) => {
      const da = (a.sessions && a.sessions[0] && a.sessions[0].date) || "";
      const db = (b.sessions && b.sessions[0] && b.sessions[0].date) || "";
      return da.localeCompare(db);
    });

    resultCount.textContent = `${visible.length} speaker${visible.length === 1 ? "" : "s"} found`;
    emptyState.hidden = visible.length !== 0;

    for (const talk of visible) {
      grid.appendChild(buildCard(talk));
    }
  }

  function buildSessionRow(s) {
    const row = document.createElement("div");
    row.className = "session-row";

    const date = document.createElement("span");
    date.className = "date-pill";
    date.textContent = formatDate(s.date);

    const lang = document.createElement("span");
    lang.className = "lang-pill";
    lang.textContent = s.language_code ? s.language_code.toUpperCase() : "?";

    const title = document.createElement("span");
    title.className = "session-title";
    title.textContent = s.title;

    row.appendChild(date);
    row.appendChild(lang);
    row.appendChild(title);
    return row;
  }

  function buildMaterialRow(m) {
    const row = document.createElement("div");
    row.className = "material-row";

    const checkLabel = document.createElement("label");
    checkLabel.className = "material-checkbox";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = true;
    checkbox.dataset.url = m.url;
    checkbox.dataset.filename = m.filename || "";
    checkLabel.appendChild(checkbox);

    const info = document.createElement("div");
    info.className = "material-info";
    const name = document.createElement("span");
    name.className = "material-name";
    name.textContent = m.filename;
    const kind = document.createElement("span");
    kind.className = "material-kind";
    const langLabel = m.language_code ? m.language_code.toUpperCase() : "Language unmarked";
    kind.textContent = `${m.kind || "Material"} · ${langLabel}`;
    info.appendChild(name);
    info.appendChild(kind);

    const a = document.createElement("a");
    a.className = "dl-btn";
    a.href = m.url;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = "Download ↓";

    row.appendChild(checkLabel);
    row.appendChild(info);
    row.appendChild(a);
    return row;
  }

  function downloadAll(mats) {
    // Triggering several downloads back-to-back can make the browser show a
    // "this site is trying to download multiple files" prompt the first
    // time — that's normal; the user just needs to allow it once per site.
    mats.forEach((m, i) => {
      setTimeout(() => {
        const a = document.createElement("a");
        a.href = m.url;
        a.target = "_blank";
        a.rel = "noopener";
        a.download = m.filename || "";
        document.body.appendChild(a);
        a.click();
        a.remove();
      }, i * 250);
    });
  }

  function updateDownloadSelectedState() {
    const checkboxes = modalMaterialsList.querySelectorAll("input[type=checkbox]");
    const checked = modalMaterialsList.querySelectorAll("input[type=checkbox]:checked");
    modalDownloadSelected.textContent = `Download selected (${checked.length}) ↓`;
    modalDownloadSelected.disabled = checked.length === 0;
    modalSelectAll.checked = checkboxes.length > 0 && checked.length === checkboxes.length;
    modalSelectAll.indeterminate = checked.length > 0 && checked.length < checkboxes.length;
  }

  function openMaterialsModal(talk, mats) {
    modalSpeaker.textContent = talk.speaker_name;
    modalRole.textContent = talk.speaker_bio || talk.speaker_role || "";
    modalRole.classList.toggle("has-bio", Boolean(talk.speaker_bio));

    modalSessionsList.innerHTML = "";
    for (const s of talk.sessions || []) {
      modalSessionsList.appendChild(buildSessionRow(s));
    }

    modalMaterialsList.innerHTML = "";
    for (const m of mats) {
      modalMaterialsList.appendChild(buildMaterialRow(m));
    }
    modalMaterialsHeader.hidden = mats.length === 0;
    updateDownloadSelectedState();

    modalOverlay.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeModal() {
    modalOverlay.hidden = true;
    document.body.classList.remove("modal-open");
  }

  modalClose.addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modalOverlay.hidden) closeModal();
  });

  modalMaterialsList.addEventListener("change", (e) => {
    if (e.target.matches("input[type=checkbox]")) updateDownloadSelectedState();
  });

  modalSelectAll.addEventListener("change", () => {
    modalMaterialsList.querySelectorAll("input[type=checkbox]").forEach((cb) => {
      cb.checked = modalSelectAll.checked;
    });
    updateDownloadSelectedState();
  });

  modalDownloadSelected.addEventListener("click", () => {
    const mats = Array.from(modalMaterialsList.querySelectorAll("input[type=checkbox]:checked")).map(
      (cb) => ({ url: cb.dataset.url, filename: cb.dataset.filename })
    );
    downloadAll(mats);
  });

  function buildCard(talk) {
    const node = template.content.cloneNode(true);
    const card = node.querySelector(".talk-card");
    node.querySelector(".talk-speaker").textContent = talk.speaker_name;
    const roleEl = node.querySelector(".talk-role");
    roleEl.textContent = talk.speaker_bio || talk.speaker_role || "";
    roleEl.classList.toggle("has-bio", Boolean(talk.speaker_bio));

    const sessionsList = node.querySelector(".sessions-list");
    for (const s of talk.sessions || []) {
      sessionsList.appendChild(buildSessionRow(s));
    }

    const mats = filteredMaterials(talk);
    const countEl = node.querySelector(".materials-count");
    const downloadAllBtn = node.querySelector(".download-all-btn");
    const viewBtn = node.querySelector(".view-materials-btn");

    if (mats.length === 0) {
      countEl.textContent = state.lang === "all"
        ? "Materials not yet available."
        : "No materials in this language for this talk.";
    } else {
      countEl.textContent = `${mats.length} file${mats.length === 1 ? "" : "s"} available`;
      downloadAllBtn.hidden = false;
      viewBtn.hidden = false;

      downloadAllBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        downloadAll(mats);
      });
      viewBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openMaterialsModal(talk, mats);
      });
      card.classList.add("clickable");
      card.addEventListener("click", () => openMaterialsModal(talk, mats));
    }
    return node;
  }

  searchInput.addEventListener("input", (e) => {
    state.query = e.target.value;
    render();
  });

  dateFilter.addEventListener("change", (e) => {
    state.date = e.target.value;
    render();
  });

  langFilters.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    state.lang = btn.dataset.lang;
    langFilters.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === btn));
    render();
  });

  clearBtn.addEventListener("click", () => {
    state.query = "";
    state.lang = "all";
    state.date = "all";
    searchInput.value = "";
    dateFilter.value = "all";
    langFilters.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c.dataset.lang === "all"));
    render();
  });

  // Pre-fill search/filter state from URL params (used by deep links from the
  // calendar page, e.g. portal/?q=Speaker+Name or portal/?date=2026-07-02).
  (function applyUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    const date = params.get("date");
    if (q) {
      state.query = q;
      searchInput.value = q;
    }
    if (date) {
      state.date = date;
    }
  })();

  loadData();
})();
