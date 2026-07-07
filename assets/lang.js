// Shared logic for the four per-language landing pages.
// Renders "Today's Schedule" dropdown content from talks.json + activities.json.
(function () {
  const body = document.body;
  const noItemsText = body.dataset.noItems || "No items scheduled for today.";
  const todayStr = new Date().toISOString().slice(0, 10);

  async function loadToday() {
    const panel = document.getElementById("todaySchedulePanel");
    if (!panel) return;
    try {
      const [talksRes, actsRes] = await Promise.all([
        fetch("../data/talks.json", { cache: "no-store" }),
        fetch("../data/activities.json", { cache: "no-store" }),
      ]);
      const talks = await talksRes.json();
      const acts = await actsRes.json();

      const items = [];
      talks.forEach((t) => {
        (t.sessions || []).forEach((s) => {
          if (s.date === todayStr) {
            items.push({
              time_of_day: s.time_of_day,
              title: s.title,
              speaker: t.speaker_name,
            });
          }
        });
      });
      acts.forEach((a) => {
        if (a.date === todayStr) {
          items.push({ time_of_day: a.time_of_day, title: a.title, speaker: null });
        }
      });

      const order = { Morning: 0, Afternoon: 1, Evening: 2, "All day": -1 };
      items.sort((a, b) => (order[a.time_of_day] ?? 9) - (order[b.time_of_day] ?? 9));

      if (!items.length) {
        panel.innerHTML = `<p class="no-materials">${noItemsText}</p>`;
        return;
      }
      panel.innerHTML = items
        .map(
          (it) => `
        <div class="cal-entry">
          <div class="cal-entry-main">
            <span class="cal-entry-time">${it.time_of_day || ""}</span>
            <span class="cal-entry-title">${it.title}</span>
            ${it.speaker ? `<span class="cal-entry-meta">${it.speaker}</span>` : ""}
          </div>
        </div>`
        )
        .join("");
    } catch (e) {
      panel.innerHTML = `<p class="no-materials">${noItemsText}</p>`;
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const trigger = document.getElementById("todayScheduleTrigger");
    const panel = document.getElementById("todaySchedulePanel");
    if (trigger && panel) {
      trigger.addEventListener("click", () => {
        const isOpen = !panel.hidden;
        panel.hidden = isOpen;
        if (!isOpen) loadToday();
      });
    }
  });
})();
