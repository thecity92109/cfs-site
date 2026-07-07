(function () {
  "use strict";

  // ── Language & i18n ────────────────────────────────────────────────────────
  const params = new URLSearchParams(window.location.search);
  const lang = params.get("lang") || "en";

  const I18N = {
    en: {
      pageTitle: "Course Program & Materials",
      pageSubtitle: "Daily schedule, speaker biographies, and downloadable conference materials — June 24 to July 22, 2026.",
      backLabel: "← Back",
      footerLine: "Formation program for seminary formators — Rome",
      searchPlaceholder: "Search by speaker or title…",
      loadingMsg: "Loading program…",
      statusTpl: (n) => `${n} days · June 24 – July 22, 2026`,
      noResults: "No entries match your search.",
      selectAll: "Select all",
      downloadBtn: "Download ↓",
      viewBioBtn: "Biography",
      materialsBtn: "Materials",
      downloadAllBtn: "Download all ↓",
      noMaterials: "No materials available.",
      tags: { lecture:"Conference", mass:"Mass", retreat:"Retreat", pilgrimage:"Pilgrimage", outing:"Outing", day_off:"Day off", ceremony:"Ceremony", event:"Event" },
      headerSub: "2026 · Program",
      moreSacerdos: "More about Sacerdos",
      moreApra: "More about APRA",
    },
    es: {
      pageTitle: "Programa y Materiales del Curso",
      pageSubtitle: "Horario diario, currículos de los ponentes y materiales descargables — del 24 de junio al 22 de julio de 2026.",
      backLabel: "← Volver",
      footerLine: "Programa de formación para formadores de seminario — Roma",
      searchPlaceholder: "Buscar por ponente o título…",
      loadingMsg: "Cargando programa…",
      statusTpl: (n) => `${n} días · 24 junio – 22 julio 2026`,
      noResults: "Ningún resultado coincide con su búsqueda.",
      selectAll: "Seleccionar todo",
      downloadBtn: "Descargar ↓",
      viewBioBtn: "Currículum",
      materialsBtn: "Materiales",
      downloadAllBtn: "Descargar todo ↓",
      noMaterials: "No hay materiales disponibles.",
      tags: { lecture:"Conferencia", mass:"Misa", retreat:"Retiro", pilgrimage:"Peregrinación", outing:"Excursión", day_off:"Día libre", ceremony:"Ceremonia", event:"Evento" },
      headerSub: "2026 · Programa",
      moreSacerdos: "Más sobre Sacerdos",
      moreApra: "Más sobre el APRA",
    },
    fr: {
      pageTitle: "Programme et Matériaux du Cours",
      pageSubtitle: "Planning quotidien, curriculums des intervenants et documents téléchargeables — du 24 juin au 22 juillet 2026.",
      backLabel: "← Retour",
      footerLine: "Programme de formation pour formateurs de séminaire — Rome",
      searchPlaceholder: "Rechercher par intervenant ou titre…",
      loadingMsg: "Chargement du programme…",
      statusTpl: (n) => `${n} jours · 24 juin – 22 juillet 2026`,
      noResults: "Aucun résultat ne correspond à votre recherche.",
      selectAll: "Tout sélectionner",
      downloadBtn: "Télécharger ↓",
      viewBioBtn: "Curriculum",
      materialsBtn: "Documents",
      downloadAllBtn: "Tout télécharger ↓",
      noMaterials: "Aucun document disponible.",
      tags: { lecture:"Conférence", mass:"Messe", retreat:"Retraite", pilgrimage:"Pèlerinage", outing:"Sortie", day_off:"Jour libre", ceremony:"Cérémonie", event:"Événement" },
      headerSub: "2026 · Programme",
      moreSacerdos: "En savoir plus sur Sacerdos",
      moreApra: "En savoir plus sur l'APRA",
    },
    it: {
      pageTitle: "Programma e Materiali del Corso",
      pageSubtitle: "Calendario giornaliero, biografie dei relatori e materiali scaricabili — dal 24 giugno al 22 luglio 2026.",
      backLabel: "← Indietro",
      footerLine: "Programma di formazione per formatori di seminario — Roma",
      searchPlaceholder: "Cerca per relatore o titolo…",
      loadingMsg: "Caricamento programma…",
      statusTpl: (n) => `${n} giorni · 24 giugno – 22 luglio 2026`,
      noResults: "Nessun risultato corrisponde alla ricerca.",
      selectAll: "Seleziona tutto",
      downloadBtn: "Scarica ↓",
      viewBioBtn: "Curriculum",
      materialsBtn: "Materiali",
      downloadAllBtn: "Scarica tutto ↓",
      noMaterials: "Nessun materiale disponibile.",
      tags: { lecture:"Conferenza", mass:"Messa", retreat:"Ritiro", pilgrimage:"Pellegrinaggio", outing:"Gita", day_off:"Giorno libero", ceremony:"Cerimonia", event:"Evento" },
      headerSub: "2026 · Programma",
      moreSacerdos: "Scopri di più su Sacerdos",
      moreApra: "Scopri di più sull'APRA",
    },
  };

  const t = I18N[lang] || I18N.en;

  // ── Content translations (titles, roles, times) ───────────────────────────
  const TR = window.PROGRAM_TR || { times: {}, titles: {}, roles: {}, rolesBySpeaker: {} };
  function trTitle(s) {
    if (!s) return s;
    const m = TR.titles[s];
    return (m && m[lang]) || s;
  }
  function trRole(role, speakerName) {
    const bySpeaker = TR.rolesBySpeaker[speakerName];
    if (bySpeaker && bySpeaker[lang]) return bySpeaker[lang];
    const m = TR.roles[role];
    return (m && m[lang]) || role || "";
  }
  function trTime(s) {
    if (!s) return s;
    const m = TR.times[s];
    return (m && m[lang]) || s;
  }

  // Apply i18n to static elements
  document.getElementById("backToLang").href = "../" + lang + "/";
  document.getElementById("backToLang").textContent = t.backLabel;
  document.getElementById("pageTitle").textContent = t.pageTitle;
  document.getElementById("pageSubtitle").textContent = t.pageSubtitle;
  document.getElementById("headerSub").textContent = t.headerSub;
  document.getElementById("footerLine").textContent = t.footerLine;
  document.getElementById("programSearch").placeholder = t.searchPlaceholder;
  document.getElementById("progStatus").textContent = t.loadingMsg;
  document.getElementById("mmSelectLabel").textContent = t.selectAll;
  document.getElementById("moreSacerdos").textContent = t.moreSacerdos;
  document.getElementById("moreApra").textContent = t.moreApra;
  document.title = t.pageTitle + " — Istituto Sacerdos 2026";
  document.documentElement.lang = lang;

  // ── DOM refs ───────────────────────────────────────────────────────────────
  const list = document.getElementById("programList");
  const status = document.getElementById("progStatus");
  const searchInput = document.getElementById("programSearch");

  // Speaker modal
  const speakerModal = document.getElementById("speakerModal");
  const smClose = document.getElementById("smClose");
  const smPhoto = document.getElementById("smPhoto");
  const smSpeaker = document.getElementById("smSpeaker");
  const smRole = document.getElementById("smRole");
  const smBio = document.getElementById("smBio");

  // Materials modal
  const materialsModal = document.getElementById("materialsModal");
  const mmClose = document.getElementById("mmClose");
  const mmSpeaker = document.getElementById("mmSpeaker");
  const mmList = document.getElementById("mmList");
  const mmSelectAll = document.getElementById("mmSelectAll");
  const mmDownload = document.getElementById("mmDownloadSelected");

  let allDays = [];
  let cvs = {};
  let currentMaterialsTalk = null;

  // ── Helpers ────────────────────────────────────────────────────────────────
  function formatDate(iso) {
    const d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString(lang === "en" ? "en-US" : lang === "es" ? "es-ES" : lang === "fr" ? "fr-FR" : "it-IT", {
      weekday: "long", month: "long", day: "numeric",
    });
  }

  function normalize(s) {
    return (s || "").toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");
  }

  function entryType(title) {
    return /holy mass/i.test(title || "") ? "mass" : "lecture";
  }

  function initials(name) {
    return (name || "")
      .replace(/^(Fr\.|Don|Card\.|Mons\.|Most Rev\.|Dr\.)\s+/i, "")
      .split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join("").toUpperCase();
  }

  function primaryPhoto(photo) {
    return Array.isArray(photo) ? photo[0] : photo;
  }

  // ── Load data ──────────────────────────────────────────────────────────────
  async function load() {
    try {
      const [talksRes, actsRes, cvsRes] = await Promise.all([
        fetch("../data/talks.json", { cache: "no-store" }),
        fetch("../data/activities.json", { cache: "no-store" }),
        fetch("../data/cvs.json", { cache: "no-store" }),
      ]);
      const talks = await talksRes.json();
      const activities = await actsRes.json();
      cvs = await cvsRes.json();

      // Build date → entries map
      const byDate = {};
      function bucket(date) {
        if (!byDate[date]) byDate[date] = [];
        return byDate[date];
      }

      talks.forEach(talk => {
        (talk.sessions || []).forEach(s => {
          if (!s.date) return;
          const filteredMaterials = talk.materials || [];
          bucket(s.date).push({
            time_of_day: s.time_of_day,
            title: trTitle(s.title),
            type: entryType(s.title),
            speaker_name: talk.speaker_name,
            speaker_role: trRole(talk.speaker_role, talk.speaker_name),
            speaker_bio: talk.speaker_bio,
            photo: talk.photo,
            materials: filteredMaterials,
          });
        });
      });

      activities.forEach(a => {
        bucket(a.date).push({
          time_of_day: a.time_of_day,
          title: trTitle(a.title),
          type: a.type,
          optional: a.optional,
        });
      });

      const timeOrder = { Morning: 0, Afternoon: 1, Evening: 2, "All day": -1 };
      const dates = Object.keys(byDate).sort();

      allDays = dates.map(date => ({
        date,
        entries: byDate[date].slice().sort((a, b) => (timeOrder[a.time_of_day] ?? 9) - (timeOrder[b.time_of_day] ?? 9)),
      }));

      status.textContent = t.statusTpl(dates.length);
      render(allDays);
      scrollToToday();
    } catch (e) {
      status.textContent = "Could not load program data.";
      console.error(e);
    }
  }

  // ── Scroll to today's day card on first load ───────────────────────────────
  function scrollToToday() {
    const now = new Date();
    const todayISO = now.getFullYear() + "-" +
      String(now.getMonth() + 1).padStart(2, "0") + "-" +
      String(now.getDate()).padStart(2, "0");
    const cards = [...list.querySelectorAll(".cal-day")];
    // Exact match first; otherwise the first day on/after today
    let target = cards.find(c => c.dataset.date === todayISO) ||
                 cards.find(c => c.dataset.date >= todayISO);
    if (!target) return;
    target.classList.add("cal-day-today");
    requestAnimationFrame(() => {
      const headerOffset = 150; // sticky header + sticky search panel
      const y = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    });
  }

  // ── Render ─────────────────────────────────────────────────────────────────
  function render(days) {
    list.innerHTML = "";
    const q = normalize(searchInput.value.trim());
    const visible = q
      ? days.filter(day => day.entries.some(e =>
          normalize(e.title).includes(q) || normalize(e.speaker_name || "").includes(q)
        ))
      : days;

    if (!visible.length) {
      list.innerHTML = `<p class="empty-state">${t.noResults}</p>`;
      return;
    }

    visible.forEach(day => {
      const article = document.createElement("article");
      article.className = "cal-day";
      article.dataset.date = day.date;
      article.innerHTML = `<div class="cal-day-header"><span class="cal-date">${formatDate(day.date)}</span></div>`;

      day.entries.forEach(e => {
        const row = buildEntry(e, day.date, q);
        article.appendChild(row);
      });

      list.appendChild(article);
    });
  }

  function buildEntry(e, date, q) {
    const wrap = document.createElement("div");
    wrap.className = "cal-entry prog-entry";

    const typeLabel = t.tags[e.type] || e.type;
    const optTag = e.optional ? `<span class="cal-tag day_off">${lang==='es'?'Opcional':lang==='fr'?'Optionnel':lang==='it'?'Facoltativo':'Optional'}</span>` : "";

    // Main info
    const mainDiv = document.createElement("div");
    mainDiv.className = "cal-entry-main";
    mainDiv.innerHTML = `
      <span class="cal-entry-time">${trTime(e.time_of_day) || ""}</span>
      <span class="cal-entry-title">${e.title}${optTag}</span>`;

    // Speaker block (if speaker present)
    if (e.speaker_name) {
      const photo = primaryPhoto(e.photo);
      const bioLang = cvs[lang]?.[e.speaker_name] || cvs["en"]?.[e.speaker_name] || e.speaker_bio || "";

      const speakerBlock = document.createElement("div");
      speakerBlock.className = "prog-speaker-block";

      const avatar = photo
        ? `<img class="prog-avatar" src="../${photo}" alt="${e.speaker_name}" loading="lazy">`
        : `<span class="speaker-avatar-fallback">${initials(e.speaker_name)}</span>`;

      // Strict per-language filter: only files from this language's Drive folder
      const langMaterials = (e.materials || []).filter(m => m.language_code === lang);
      const hasMaterials = langMaterials.length > 0;

      speakerBlock.innerHTML = `
        <div class="prog-speaker-info">
          <button type="button" class="prog-bio-trigger">
            ${avatar}
            <span class="prog-speaker-text">
              <span class="prog-speaker-name">${e.speaker_name}</span>
              <span class="prog-speaker-role">${e.speaker_role || ""}</span>
            </span>
          </button>
        </div>
        <div class="prog-speaker-actions">
          ${hasMaterials ? `<button type="button" class="prog-mat-btn">${t.materialsBtn} (${langMaterials.length})</button>` : ""}
          ${hasMaterials ? `<button type="button" class="prog-dl-all-btn">${t.downloadAllBtn}</button>` : ""}
        </div>`;

      // Bio trigger
      speakerBlock.querySelector(".prog-bio-trigger").addEventListener("click", () => {
        openSpeakerModal(e, bioLang);
      });

      // Materials trigger
      if (hasMaterials) {
        speakerBlock.querySelector(".prog-mat-btn").addEventListener("click", () => {
          openMaterialsModal(e, langMaterials);
        });
        speakerBlock.querySelector(".prog-dl-all-btn").addEventListener("click", async (ev) => {
          const btn = ev.currentTarget;
          btn.disabled = true;
          btn.textContent = "…";
          try { await downloadAllMaterials(langMaterials, e.speaker_name); }
          finally { btn.disabled = false; btn.textContent = t.downloadAllBtn; }
        });
      }

      mainDiv.appendChild(speakerBlock);
    }

    wrap.appendChild(mainDiv);

    // Type tag on the right
    const tagSpan = document.createElement("span");
    tagSpan.className = `cal-tag ${e.type}`;
    tagSpan.textContent = typeLabel;
    wrap.appendChild(tagSpan);

    return wrap;
  }

  // ── Speaker modal ──────────────────────────────────────────────────────────
  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  // Light markdown in bios: **name** → asterisks removed (plain text),
  // *book title* → italics.
  function formatBioText(text) {
    let h = escapeHtml(text);
    h = h.replace(/\*\*([^*]+)\*\*/g, "$1");
    h = h.replace(/\*([^*\n]+)\*/g, "<em>$1</em>");
    return h;
  }

  function openSpeakerModal(e, bio) {
    smSpeaker.textContent = e.speaker_name;
    smRole.textContent = e.speaker_role || "";

    const fallback = lang === "es" ? "No hay biografía disponible." : lang === "fr" ? "Aucune biographie disponible." : lang === "it" ? "Nessuna biografia disponibile." : "No biography available.";
    const text = bio || fallback;
    const paragraphs = text.split(/\n\s*\n/);
    const extraPhotos = Array.isArray(e.photo) ? e.photo.slice(1) : [];

    let html = "";
    paragraphs.forEach((p, i) => {
      // For shared sessions (e.g. Don Daniele Piccolo & Don Michele Scognamiglio),
      // the 2nd speaker's photo is shown right before their own paragraph.
      if (i >= 1 && extraPhotos[i - 1]) {
        html += `<img class="speaker-modal-photo bio-inline-photo" src="../${extraPhotos[i - 1]}" alt="" loading="lazy">`;
      }
      html += `<p class="bio-paragraph">${formatBioText(p)}</p>`;
    });
    smBio.innerHTML = html;

    const photo = primaryPhoto(e.photo);
    if (photo) {
      smPhoto.src = "../" + photo;
      smPhoto.alt = e.speaker_name;
      smPhoto.hidden = false;
    } else {
      smPhoto.hidden = true;
    }
    speakerModal.hidden = false;
    document.body.classList.add("modal-open");
  }

  smClose.addEventListener("click", () => { speakerModal.hidden = true; document.body.classList.remove("modal-open"); });
  speakerModal.addEventListener("click", e => { if (e.target === speakerModal) { speakerModal.hidden = true; document.body.classList.remove("modal-open"); } });

  // ── Download all helper ───────────────────────────────────────────────────
  async function downloadAllMaterials(materials, speakerName) {
    const speakerSlug = (speakerName || "materials").replace(/[/\\:*?"<>|]/g, "_");
    if (materials.length === 1) {
      const m = materials[0];
      const a = document.createElement("a");
      a.href = m.url;
      a.download = m.name || m.filename || "file";
      a.target = "_blank";
      a.rel = "noopener";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } else {
      const zip = new JSZip();
      const folder = zip.folder(speakerSlug);
      await Promise.all(materials.map(async (m) => {
        const name = m.name || m.filename || "file";
        try {
          const res = await fetch(m.url);
          const blob = await res.blob();
          folder.file(name, blob);
        } catch (_) { /* skip CORS-blocked files */ }
      }));
      const content = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(content);
      const a = document.createElement("a");
      a.href = url;
      a.download = speakerSlug + ".zip";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    }
  }

  // ── Materials modal ────────────────────────────────────────────────────────
  function openMaterialsModal(talk, filteredMaterials) {
    const materials = filteredMaterials !== undefined ? filteredMaterials : (talk.materials || []);
    currentMaterialsTalk = Object.assign({}, talk, { materials: materials });
    mmSpeaker.textContent = talk.speaker_name;
    mmList.innerHTML = "";
    mmSelectAll.checked = true;

    materials.forEach((m, i) => {
      const name = m.name || m.filename || `File ${i + 1}`;
      const kind = m.kind || m.type || "";
      const row = document.createElement("div");
      row.className = "material-row";
      row.innerHTML = `
        <div class="material-checkbox"><input type="checkbox" checked data-idx="${i}"></div>
        <div class="material-info">
          <span class="material-name">${name}</span>
          ${kind ? `<span class="material-kind">${kind}</span>` : ""}
        </div>
        <a class="dl-btn" href="${m.url}" target="_blank" rel="noopener" download="${name}">${t.downloadBtn}</a>`;
      mmList.appendChild(row);
    });

    materialsModal.hidden = false;
    document.body.classList.add("modal-open");
  }

  mmSelectAll.addEventListener("change", () => {
    mmList.querySelectorAll("input[type=checkbox]").forEach(cb => { cb.checked = mmSelectAll.checked; });
  });

  mmDownload.addEventListener("click", async () => {
    if (!currentMaterialsTalk) return;
    const checked = [...mmList.querySelectorAll("input[type=checkbox]:checked")];
    if (!checked.length) return;

    mmDownload.disabled = true;
    mmDownload.textContent = "Preparing…";

    const speakerName = currentMaterialsTalk.speaker_name.replace(/[/\\:*?"<>|]/g, "_");
    const mats = currentMaterialsTalk.materials;

    try {
      if (checked.length === 1) {
        // Single file — direct link
        const idx = Number(checked[0].dataset.idx);
        const m = mats[idx];
        const a = document.createElement("a");
        a.href = m.url;
        a.download = m.name || m.filename || "file";
        a.target = "_blank";
        a.rel = "noopener";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } else {
        // Multiple files → ZIP named after speaker
        const zip = new JSZip();
        const folder = zip.folder(speakerName);
        await Promise.all(checked.map(async cb => {
          const idx = Number(cb.dataset.idx);
          const m = mats[idx];
          const name = m.name || m.filename || `file_${idx}`;
          try {
            const res = await fetch(m.url);
            const blob = await res.blob();
            folder.file(name, blob);
          } catch (_) {
            // if fetch blocked by CORS, skip
          }
        }));
        const content = await zip.generateAsync({ type: "blob" });
        const url = URL.createObjectURL(content);
        const a = document.createElement("a");
        a.href = url;
        a.download = speakerName + ".zip";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 5000);
      }
    } finally {
      mmDownload.disabled = false;
      mmDownload.textContent = t.downloadBtn;
    }
  });

  mmClose.addEventListener("click", () => { materialsModal.hidden = true; document.body.classList.remove("modal-open"); currentMaterialsTalk = null; });
  materialsModal.addEventListener("click", e => { if (e.target === materialsModal) { materialsModal.hidden = true; document.body.classList.remove("modal-open"); currentMaterialsTalk = null; } });

  // ── Search ─────────────────────────────────────────────────────────────────
  searchInput.addEventListener("input", () => render(allDays));

  // ── Boot ───────────────────────────────────────────────────────────────────
  load();
})();
