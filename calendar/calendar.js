(function () {
  "use strict";

  const calendarList = document.getElementById("calendarList");
  const calStatus = document.getElementById("calStatus");
  const backToLang = document.getElementById("backToLang");

  const modal = document.getElementById("calSpeakerModal");
  const modalClose = document.getElementById("calModalClose");
  const modalPhoto = document.getElementById("calModalPhoto");
  const modalSpeaker = document.getElementById("calModalSpeaker");
  const modalRoleLine = document.getElementById("calModalRoleLine");
  const modalBio = document.getElementById("calModalBio");

  const lang = new URLSearchParams(window.location.search).get("lang") || "en";
  if (backToLang) backToLang.href = "../" + lang + "/";

  const TYPE_LABELS = {
    lecture: "Conference",
    mass: "Mass",
    retreat: "Retreat",
    pilgrimage: "Pilgrimage",
    outing: "Outing",
    day_off: "Day off",
    ceremony: "Ceremony",
    event: "Event",
  };

  function formatDate(iso) {
    const d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  }

  function initials(name) {
    return (name || "")
      .replace(/^(Fr\.|Don|Card\.|Mons\.|Most Rev\.|Dr\.)\s+/i, "")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase();
  }

  function entryType(title) {
    return /holy mass/i.test(title || "") ? "mass" : "lecture";
  }

  async function load() {
    let talks = [];
    let activities = [];
    try {
      const [tRes, aRes] = await Promise.all([
        fetch("../data/talks.json", { cache: "no-store" }),
        fetch("../data/activities.json", { cache: "no-store" }),
      ]);
      talks = await tRes.json();
      activities = await aRes.json();
    } catch (e) {
      calStatus.textContent = "Could not load calendar data.";
      return;
    }

    const byDate = {};
    function bucket(date) {
      if (!byDate[date]) byDate[date] = [];
      return byDate[date];
    }

    talks.forEach((t) => {
      (t.sessions || []).forEach((s) => {
        if (!s.date) return;
        bucket(s.date).push({
          time_of_day: s.time_of_day,
          title: s.title,
          type: entryType(s.title),
          speaker_name: t.speaker_name,
          speaker_role: t.speaker_role,
          speaker_bio: t.speaker_bio,
          photo: t.photo,
          materials: t.materials || [],
        });
      });
    });

    activities.forEach((a) => {
      bucket(a.date).push({
        time_of_day: a.time_of_day,
        title: a.title,
        type: a.type,
        optional: a.optional,
      });
    });

    const order = { Morning: 0, Afternoon: 1, Evening: 2, "All day": -1 };
    const dates = Object.keys(byDate).sort();

    if (!dates.length) {
      calStatus.textContent = "No calendar entries found.";
      return;
    }
    calStatus.textContent = `${dates.length} days · ${formatDate(dates[0])} – ${formatDate(dates[dates.length - 1])}`;

    calendarList.innerHTML = dates
      .map((date) => {
        const entries = byDate[date].slice().sort((a, b) => (order[a.time_of_day] ?? 9) - (order[b.time_of_day] ?? 9));
        return `
        <article class="cal-day">
          <div class="cal-day-header">
            <span class="cal-date">${formatDate(date)}</span>
          </div>
          ${entries.map((e) => renderEntry(e)).join("")}
        </article>`;
      })
      .join("");

    calendarList.querySelectorAll("[data-speaker-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.speakerIdx);
        openModal(allSpeakerData[idx]);
      });
    });
  }

  const allSpeakerData = [];

  function primaryPhoto(photo) {
    return Array.isArray(photo) ? photo[0] : photo;
  }

  function renderEntry(e) {
    const typeLabel = TYPE_LABELS[e.type] || e.type;
    const optionalTag = e.optional ? ' <span class="cal-tag day_off">Optional</span>' : "";
    let speakerHtml = "";
    if (e.speaker_name) {
      const idx = allSpeakerData.length;
      allSpeakerData.push(e);
      const photo = primaryPhoto(e.photo);
      const avatar = photo
        ? `<img src="../${photo}" alt="${e.speaker_name}">`
        : `<span class="speaker-avatar-fallback">${initials(e.speaker_name)}</span>`;
      speakerHtml = `
        <button type="button" class="speaker-trigger" data-speaker-idx="${idx}">
          ${avatar}
          <span class="speaker-name-sm">${e.speaker_name}</span>
        </button>`;
    }
    const materialsHtml =
      e.materials && e.materials.length
        ? `<a class="cal-materials-link" href="../portal/?q=${encodeURIComponent(e.speaker_name || "")}">${e.materials.length} file(s) ↓</a>`
        : "";
    return `
      <div class="cal-entry">
        <div class="cal-entry-main">
          <span class="cal-entry-time">${e.time_of_day || ""}</span>
          <span class="cal-entry-title">${e.title}${optionalTag}</span>
          ${speakerHtml}
        </div>
        <span class="cal-tag ${e.type}">${typeLabel}</span>
        ${materialsHtml}
      </div>`;
  }

  function openModal(e) {
    modalSpeaker.textContent = e.speaker_name || "";
    modalRoleLine.textContent = e.speaker_role || "";
    modalBio.textContent = e.speaker_bio || "No biography available.";
    const photo = primaryPhoto(e.photo);
    if (photo) {
      modalPhoto.src = "../" + photo;
      modalPhoto.alt = e.speaker_name;
      modalPhoto.hidden = false;
    } else {
      modalPhoto.hidden = true;
    }
    modal.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
  }

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  load();
})();
