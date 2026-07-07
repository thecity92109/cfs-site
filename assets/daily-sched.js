// Daily schedule (Week 2) — collapsible section rendered from the
// CFS-26/Orario schedule files. Highlights and scrolls to today's entry.
(function () {
  "use strict";

  var SCHED = {
    en: {
      title: "Today's Schedule",
      heading: "Week 2 (29 June – 6 July)",
      standardTitle: "Standard schedule",
      todayLabel: "Today",
      standard: [
        ["6:45", "Lauds (in private), personal prayer"],
        ["7:30", "Eucharistic celebration"],
        ["8:15", "Breakfast"],
        ["9:00", "1st Unit"],
        ["10:00", "Break"],
        ["10:30", "2nd Unit"],
        ["11:30", "Break / Snack (dining hall)"],
        ["12:00", "3rd Unit"],
        ["13:10", "Lunch"],
        ["16:00", "4th Unit"],
        ["17:00", "Break / Snack (dining hall)"],
        ["17:30", "5th Unit"],
        ["18:30", "Break"],
        ["19:00", "Adoration"],
        ["19:45", "Dinner"],
      ],
      days: [
        {
          date: "2026-06-29",
          title: "29 June (Monday) — Classes (Solemnity of Sts. Peter and Paul)",
          intro: "Standard schedule.",
          notes: [
            "Today classes are held in classroom 2 (below the auditorium).",
            "Make sure you have the Zoom app downloaded and updated on your device, along with headphones to follow the translation.",
          ],
        },
        {
          date: "2026-06-30",
          title: "30 June (Tuesday)",
          intro: "Standard schedule.",
          notes: [
            "From today, classes will be held at the Ateneo (Aula Máster, 1st floor).",
            "We meet at 8:45 in front of the dining hall to go to the university together.",
            "Today the rooms on floor 1 will be cleaned, 9:00 to 12:00. Nothing should be left on the desk so the cleaning can be done. We recommend keeping your valuables in a safe place.",
          ],
        },
        {
          date: "2026-07-01",
          title: "1 July (Wednesday)",
          intro: "Standard schedule.",
          notes: [
            "Today the rooms on floors 2 and 3 will be cleaned, 9:00 to 12:00. Nothing should be left on the desk so the cleaning can be done. We recommend keeping your valuables in a safe place.",
          ],
        },
        {
          date: "2026-07-02",
          title: "2 July (Thursday) — Mass at St. Peter's — Day off",
          rows: [
            ["6:15", "Breakfast (prepare a packed lunch)"],
            ["7:00", "Departure from the porter's lodge"],
            ["7:16", "Train"],
            ["8:00", "Mass at St. Peter's with H.E. Card. Mauro Piacenza"],
            ["—", "Day off"],
            ["19:00", "Adoration"],
            ["19:45", "Dinner"],
          ],
          notes: [
            "Bring alb and stole.",
            "Do not bring thermoses, as they are not allowed in St. Peter's; plastic water bottles will be available.",
            "After Mass, you are free to stay in the city or return home — it is a day off.",
            "There will be no lunch in the dining hall. If you decide to return home, you can eat the lunch prepared in the morning whenever you like.",
          ],
        },
        {
          date: "2026-07-03",
          title: "3 July (Friday)",
          intro: "Standard schedule, with a change in the afternoon for logistical reasons:",
          rows: [
            ["15:30", "4th Unit"],
            ["16:30", "Break / Snack (dining hall)"],
            ["16:45", "5th Unit"],
            ["17:45", "Break"],
            ["19:00", "Adoration"],
            ["19:45", "Dinner"],
          ],
        },
        {
          date: "2026-07-04",
          title: "4 July (Saturday) — Free afternoon",
          notes: [
            "Standard schedule in the morning.",
            "Free afternoon (no Units 4 and 5).",
            "Adoration 19:00 and Dinner 19:45.",
          ],
        },
        {
          date: "2026-07-05",
          title: "5 July (Sunday) — Catacombs, St. Paul Outside the Walls",
          rows: [
            ["7:15", "Lauds (in private), personal prayer"],
            ["8:00", "Breakfast (prepare a packed lunch)"],
            ["9:00", "Departure by bus from the porter's lodge"],
            ["10:00", "Mass in the Catacombs of Domitilla"],
            ["—", "Visit to the catacomb"],
            ["—", "Transfer to St. Paul Outside the Walls"],
            ["13:30", "Return home by bus from St. Paul Outside the Walls (optional)"],
            ["—", "Free afternoon"],
            ["19:00", "Adoration"],
            ["19:45", "Dinner"],
          ],
          notes: [
            "Bring: alb and stole, hat, water, sunscreen, packed lunch.",
            "There will be no lunch in the dining hall. If you decide to return home, you can eat the lunch prepared in the morning whenever you like.",
          ],
        },
        {
          date: "2026-07-06",
          title: "6 July (Monday)",
          intro: "Standard schedule, with changes in the morning (Mass at midday):",
          rows: [
            ["7:30", "Lauds (in private), personal prayer"],
            ["8:15", "Breakfast"],
            ["9:00", "1st Unit"],
            ["10:00", "Break / Snack (dining hall)"],
            ["10:30", "2nd Unit"],
            ["11:30", "Break"],
            ["12:00", "Mass with Mons. Eamonn McLaughlin"],
            ["13:10", "Lunch"],
          ],
          notes: ["(Standard afternoon.)"],
        },
      ],
    },

    es: {
      title: "Horario de Hoy",
      heading: "Semana 2 (29 de junio – 6 de julio)",
      standardTitle: "Horario ordinario",
      todayLabel: "Hoy",
      standard: [
        ["6:45", "Laudes (en privado), oración personal"],
        ["7:30", "Celebración eucarística"],
        ["8:15", "Desayuno"],
        ["9:00", "1ª Unidad"],
        ["10:00", "Pausa"],
        ["10:30", "2ª Unidad"],
        ["11:30", "Pausa / Refrigerio (comedor)"],
        ["12:00", "3ª Unidad"],
        ["13:10", "Almuerzo"],
        ["16:00", "4ª Unidad"],
        ["17:00", "Pausa / Merienda (comedor)"],
        ["17:30", "5ª Unidad"],
        ["18:30", "Pausa"],
        ["19:00", "Adoración"],
        ["19:45", "Cena"],
      ],
      days: [
        {
          date: "2026-06-29",
          title: "29 de junio (lunes) — Clases (Solemnidad SS. Pedro y Pablo)",
          intro: "Horario ordinario.",
          notes: [
            "Hoy las clases se tienen en el aula 2 (debajo del auditorio).",
            "Asegúrense de tener la aplicación Zoom descargada y actualizada en su dispositivo y audífonos para seguir la traducción.",
          ],
        },
        {
          date: "2026-06-30",
          title: "30 de junio (martes)",
          intro: "Horario ordinario.",
          notes: [
            "A partir de hoy las clases se tendrán en el Ateneo (Aula Máster, 1er piso).",
            "Nos reunimos a las 8:45 delante del comedor para ir juntos a la universidad.",
            "Este día habrá limpieza de las habitaciones del piso 1, 9:00 a 12:00. No debe quedar nada sobre el escritorio para que puedan hacer el aseo. Les recomendamos guardar sus objetos de valor en seguridad.",
          ],
        },
        {
          date: "2026-07-01",
          title: "1 de julio (miércoles)",
          intro: "Horario ordinario.",
          notes: [
            "Este día habrá limpieza de las habitaciones de los pisos 2 y 3, 9:00 a 12:00. No debe quedar nada sobre el escritorio para que puedan hacer el aseo. Les recomendamos guardar sus objetos de valor en seguridad.",
          ],
        },
        {
          date: "2026-07-02",
          title: "2 de julio (jueves) — Misa en S. Pedro — Día libre",
          rows: [
            ["6:15", "Desayuno (preparar comida para llevar)"],
            ["7:00", "Salida desde la portería"],
            ["7:16", "Tren"],
            ["8:00", "Misa en S. Pedro con S.E. Card. Mauro Piacenza"],
            ["—", "Día libre"],
            ["19:00", "Adoración"],
            ["19:45", "Cena"],
          ],
          notes: [
            "Llevar alba y estola.",
            "No llevar los termos porque no los permiten en S. Pedro; habrá botellas plásticas de agua.",
            "Después de la misa pueden quedarse en la ciudad o regresar a casa. Es día libre.",
            "No habrá almuerzo en el comedor. Si deciden regresar a casa, pueden comer el almuerzo preparado por la mañana cuando quieran.",
          ],
        },
        {
          date: "2026-07-03",
          title: "3 de julio (viernes)",
          intro: "Horario ordinario, con modificación por la tarde por motivos logísticos:",
          rows: [
            ["15:30", "4ª Unidad"],
            ["16:30", "Pausa / Merienda (comedor)"],
            ["16:45", "5ª Unidad"],
            ["17:45", "Pausa"],
            ["19:00", "Adoración"],
            ["19:45", "Cena"],
          ],
        },
        {
          date: "2026-07-04",
          title: "4 de julio (sábado) — Tarde libre",
          notes: [
            "Horario ordinario por la mañana.",
            "Tarde libre (sin Unidades 4 y 5).",
            "Adoración 19:00 y Cena 19:45.",
          ],
        },
        {
          date: "2026-07-05",
          title: "5 de julio (domingo) — Catacumbas, S. Pablo Extramuros",
          rows: [
            ["7:15", "Laudes (en privado), oración personal"],
            ["8:00", "Desayuno (preparar comida para llevar)"],
            ["9:00", "Salida en autobús desde la portería"],
            ["10:00", "Misa en Catacumbas de Domitila"],
            ["—", "Visita a la catacumba"],
            ["—", "Traslado a S. Pablo Extramuros"],
            ["13:30", "Regreso a casa en autobús desde S. Pablo Extramuros (opcional)"],
            ["—", "Tarde libre"],
            ["19:00", "Adoración"],
            ["19:45", "Cena"],
          ],
          notes: [
            "Llevar: alba y estola, sombrero, agua, bloqueador, comida para llevar.",
            "No habrá almuerzo en el comedor. Si deciden regresar a casa, pueden comer el almuerzo preparado por la mañana cuando quieran.",
          ],
        },
        {
          date: "2026-07-06",
          title: "6 de julio (lunes)",
          intro: "Horario ordinario, con variaciones por la mañana (Misa al mediodía):",
          rows: [
            ["7:30", "Laudes (en privado), oración personal"],
            ["8:15", "Desayuno"],
            ["9:00", "1ª Unidad"],
            ["10:00", "Pausa / Refrigerio (comedor)"],
            ["10:30", "2ª Unidad"],
            ["11:30", "Pausa"],
            ["12:00", "Misa con Mons. Eamonn McLaughlin"],
            ["13:10", "Almuerzo"],
          ],
          notes: ["(Tarde ordinaria.)"],
        },
      ],
    },

    fr: {
      title: "Horaire du Jour",
      heading: "Semaine 2 (29 juin – 6 juillet)",
      standardTitle: "Horaire ordinaire",
      todayLabel: "Aujourd'hui",
      standard: [
        ["6:45", "Laudes (en privé), prière personnelle"],
        ["7:30", "Célébration eucharistique"],
        ["8:15", "Petit-déjeuner"],
        ["9:00", "1re Unité"],
        ["10:00", "Pause"],
        ["10:30", "2e Unité"],
        ["11:30", "Pause / Goûter (réfectoire)"],
        ["12:00", "3e Unité"],
        ["13:10", "Déjeuner"],
        ["16:00", "4e Unité"],
        ["17:00", "Pause / Goûter (réfectoire)"],
        ["17:30", "5e Unité"],
        ["18:30", "Pause"],
        ["19:00", "Adoration"],
        ["19:45", "Dîner"],
      ],
      days: [
        {
          date: "2026-06-29",
          title: "29 juin (lundi) — Cours (Solennité des SS. Pierre et Paul)",
          intro: "Horaire ordinaire.",
          notes: [
            "Aujourd'hui, les cours ont lieu dans la salle 2 (sous l'auditorium).",
            "Assurez-vous d'avoir l'application Zoom téléchargée et à jour sur votre appareil, ainsi que des écouteurs pour suivre la traduction.",
          ],
        },
        {
          date: "2026-06-30",
          title: "30 juin (mardi)",
          intro: "Horaire ordinaire.",
          notes: [
            "À partir d'aujourd'hui, les cours auront lieu à l'Ateneo (Aula Máster, 1er étage).",
            "Nous nous retrouvons à 8:45 devant le réfectoire pour aller ensemble à l'université.",
            "Aujourd'hui, les chambres de l'étage 1 seront nettoyées de 9:00 à 12:00. Merci de ne rien laisser sur le bureau afin de faciliter le ménage. Nous vous recommandons de ranger vos objets de valeur en lieu sûr.",
          ],
        },
        {
          date: "2026-07-01",
          title: "1er juillet (mercredi)",
          intro: "Horaire ordinaire.",
          notes: [
            "Aujourd'hui, les chambres des étages 2 et 3 seront nettoyées de 9:00 à 12:00. Merci de ne rien laisser sur le bureau afin de faciliter le ménage. Nous vous recommandons de ranger vos objets de valeur en lieu sûr.",
          ],
        },
        {
          date: "2026-07-02",
          title: "2 juillet (jeudi) — Messe à Saint-Pierre — Jour libre",
          rows: [
            ["6:15", "Petit-déjeuner (préparer un repas à emporter)"],
            ["7:00", "Départ depuis la réception"],
            ["7:16", "Train"],
            ["8:00", "Messe à Saint-Pierre avec S.E. le Card. Mauro Piacenza"],
            ["—", "Jour libre"],
            ["19:00", "Adoration"],
            ["19:45", "Dîner"],
          ],
          notes: [
            "Apporter l'aube et l'étole.",
            "Ne pas apporter de thermos, car ils ne sont pas autorisés à Saint-Pierre ; des bouteilles d'eau en plastique seront disponibles.",
            "Après la messe, vous pouvez rester en ville ou rentrer à la maison. C'est un jour libre.",
            "Il n'y aura pas de déjeuner au réfectoire. Si vous décidez de rentrer, vous pourrez manger le déjeuner préparé auparavant quand vous le souhaitez.",
          ],
        },
        {
          date: "2026-07-03",
          title: "3 juillet (vendredi)",
          intro: "Horaire ordinaire, avec une modification l'après-midi pour des raisons logistiques :",
          rows: [
            ["15:30", "4e Unité"],
            ["16:30", "Pause / Goûter (réfectoire)"],
            ["16:45", "5e Unité"],
            ["17:45", "Pause"],
            ["19:00", "Adoration"],
            ["19:45", "Dîner"],
          ],
        },
        {
          date: "2026-07-04",
          title: "4 juillet (samedi) — Après-midi libre",
          notes: [
            "Horaire ordinaire le matin.",
            "Après-midi libre (sans les Unités 4 et 5).",
            "Adoration 19:00 et Dîner 19:45.",
          ],
        },
        {
          date: "2026-07-05",
          title: "5 juillet (dimanche) — Catacombes, Saint-Paul-hors-les-Murs",
          rows: [
            ["7:15", "Laudes (en privé), prière personnelle"],
            ["8:00", "Petit-déjeuner (préparer un repas à emporter)"],
            ["9:00", "Départ en bus depuis la réception"],
            ["10:00", "Messe dans les Catacombes de Domitille"],
            ["—", "Visite de la catacombe"],
            ["—", "Transfert à Saint-Paul-hors-les-Murs"],
            ["13:30", "Retour à la maison en bus depuis Saint-Paul-hors-les-Murs (facultatif)"],
            ["—", "Après-midi libre"],
            ["19:00", "Adoration"],
            ["19:45", "Dîner"],
          ],
          notes: [
            "Apporter : aube et étole, chapeau, eau, crème solaire, repas à emporter.",
            "Il n'y aura pas de déjeuner au réfectoire. Si vous décidez de rentrer, vous pourrez manger le déjeuner préparé auparavant quand vous le souhaitez.",
          ],
        },
        {
          date: "2026-07-06",
          title: "6 juillet (lundi)",
          intro: "Horaire ordinaire, avec des modifications le matin (Messe à midi) :",
          rows: [
            ["7:30", "Laudes (en privé), prière personnelle"],
            ["8:15", "Petit-déjeuner"],
            ["9:00", "1re Unité"],
            ["10:00", "Pause / Goûter (réfectoire)"],
            ["10:30", "2e Unité"],
            ["11:30", "Pause"],
            ["12:00", "Messe avec Mons. Eamonn McLaughlin"],
            ["13:10", "Déjeuner"],
          ],
          notes: ["(Après-midi ordinaire.)"],
        },
      ],
    },

    it: {
      title: "Orario di Oggi",
      heading: "Settimana 2 (29 giugno – 6 luglio)",
      standardTitle: "Orario ordinario",
      todayLabel: "Oggi",
      standard: [
        ["6:45", "Lodi (in privato), preghiera personale"],
        ["7:30", "Celebrazione eucaristica"],
        ["8:15", "Colazione"],
        ["9:00", "1ª Unità"],
        ["10:00", "Pausa"],
        ["10:30", "2ª Unità"],
        ["11:30", "Pausa / Spuntino (sala da pranzo)"],
        ["12:00", "3ª Unità"],
        ["13:10", "Pranzo"],
        ["16:00", "4ª Unità"],
        ["17:00", "Pausa / Merenda (sala da pranzo)"],
        ["17:30", "5ª Unità"],
        ["18:30", "Pausa"],
        ["19:00", "Adorazione"],
        ["19:45", "Cena"],
      ],
      days: [
        {
          date: "2026-06-29",
          title: "29 giugno (lunedì) — Lezioni (Solennità dei SS. Pietro e Paolo)",
          intro: "Orario ordinario.",
          notes: [
            "Oggi le lezioni si tengono nell'aula 2 (sotto l'auditorium).",
            "Assicuratevi di avere l'app Zoom scaricata e aggiornata sul vostro dispositivo e gli auricolari per seguire la traduzione.",
          ],
        },
        {
          date: "2026-06-30",
          title: "30 giugno (martedì)",
          intro: "Orario ordinario.",
          notes: [
            "Da oggi le lezioni si terranno all'Ateneo (Aula Máster, 1º piano).",
            "Ci ritroviamo alle 8:45 davanti alla sala da pranzo per andare insieme all'università.",
            "Oggi verranno pulite le camere del piano 1, dalle 9:00 alle 12:00. Non deve rimanere nulla sulla scrivania per consentire le pulizie. Vi consigliamo di custodire gli oggetti di valore in un luogo sicuro.",
          ],
        },
        {
          date: "2026-07-01",
          title: "1 luglio (mercoledì)",
          intro: "Orario ordinario.",
          notes: [
            "Oggi verranno pulite le camere dei piani 2 e 3, dalle 9:00 alle 12:00. Non deve rimanere nulla sulla scrivania per consentire le pulizie. Vi consigliamo di custodire gli oggetti di valore in un luogo sicuro.",
          ],
        },
        {
          date: "2026-07-02",
          title: "2 luglio (giovedì) — Messa a S. Pietro — Giorno libero",
          rows: [
            ["6:15", "Colazione (preparare il pranzo al sacco)"],
            ["7:00", "Partenza dalla portineria"],
            ["7:16", "Treno"],
            ["8:00", "Messa a S. Pietro con S.E. il Card. Mauro Piacenza"],
            ["—", "Giorno libero"],
            ["19:00", "Adorazione"],
            ["19:45", "Cena"],
          ],
          notes: [
            "Portare camice e stola.",
            "Non portare i thermos perché non sono ammessi a S. Pietro; ci saranno bottigliette d'acqua di plastica.",
            "Dopo la Messa potete rimanere in città o tornare a casa. È giorno libero.",
            "Non ci sarà il pranzo in sala da pranzo. Se decidete di tornare a casa, potete mangiare il pranzo preparato al mattino quando volete.",
          ],
        },
        {
          date: "2026-07-03",
          title: "3 luglio (venerdì)",
          intro: "Orario ordinario, con una modifica nel pomeriggio per motivi logistici:",
          rows: [
            ["15:30", "4ª Unità"],
            ["16:30", "Pausa / Merenda (sala da pranzo)"],
            ["16:45", "5ª Unità"],
            ["17:45", "Pausa"],
            ["19:00", "Adorazione"],
            ["19:45", "Cena"],
          ],
        },
        {
          date: "2026-07-04",
          title: "4 luglio (sabato) — Pomeriggio libero",
          notes: [
            "Orario ordinario al mattino.",
            "Pomeriggio libero (senza le Unità 4 e 5).",
            "Adorazione alle 19:00 e Cena alle 19:45.",
          ],
        },
        {
          date: "2026-07-05",
          title: "5 luglio (domenica) — Catacombe, S. Paolo fuori le Mura",
          rows: [
            ["7:15", "Lodi (in privato), preghiera personale"],
            ["8:00", "Colazione (preparare il pranzo al sacco)"],
            ["9:00", "Partenza in autobus dalla portineria"],
            ["10:00", "Messa nelle Catacombe di Domitilla"],
            ["—", "Visita alla catacomba"],
            ["—", "Trasferimento a S. Paolo fuori le Mura"],
            ["13:30", "Ritorno a casa in autobus da S. Paolo fuori le Mura (facoltativo)"],
            ["—", "Pomeriggio libero"],
            ["19:00", "Adorazione"],
            ["19:45", "Cena"],
          ],
          notes: [
            "Portare: camice e stola, cappello, acqua, crema solare, pranzo al sacco.",
            "Non ci sarà il pranzo in sala da pranzo. Se decidete di tornare a casa, potete mangiare il pranzo preparato al mattino quando volete.",
          ],
        },
        {
          date: "2026-07-06",
          title: "6 luglio (lunedì)",
          intro: "Orario ordinario, con variazioni al mattino (Messa a mezzogiorno):",
          rows: [
            ["7:30", "Lodi (in privato), preghiera personale"],
            ["8:15", "Colazione"],
            ["9:00", "1ª Unità"],
            ["10:00", "Pausa / Spuntino (sala da pranzo)"],
            ["10:30", "2ª Unità"],
            ["11:30", "Pausa"],
            ["12:00", "Messa con Mons. Eamonn McLaughlin"],
            ["13:10", "Pranzo"],
          ],
          notes: ["(Pomeriggio ordinario.)"],
        },
      ],
    },
  };

  var container = document.getElementById("dailySched");
  if (!container) return;

  var lang = container.getAttribute("data-lang") || "en";
  var data = SCHED[lang] || SCHED.en;

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function rowsTable(rows) {
    var html = '<table class="daily-sched-table"><tbody>';
    rows.forEach(function (r) {
      html += '<tr><td class="sched-time">' + esc(r[0]) + '</td><td class="sched-activity">' + esc(r[1]) + "</td></tr>";
    });
    return html + "</tbody></table>";
  }

  // Local date (not UTC) — "today" from the visitor's perspective in Rome-ish terms
  var now = new Date();
  var todayISO = now.getFullYear() + "-" +
    String(now.getMonth() + 1).padStart(2, "0") + "-" +
    String(now.getDate()).padStart(2, "0");

  var html = "";
  html += '<button type="button" class="daily-sched-toggle" id="dsToggle" aria-expanded="true" aria-controls="dsBody">' +
          '<span class="daily-sched-titles">' +
          '<h2 class="daily-sched-heading">' + esc(data.title) + "</h2>" +
          '<span class="sched-week-sub">' + esc(data.heading) + "</span>" +
          "</span>" +
          '<span class="sched-chevron" aria-hidden="true">▾</span>' +
          "</button>";
  html += '<div class="daily-sched-body" id="dsBody">';
  html += '<div class="sched-scroll" id="dsScroll">';

  // Standard schedule (collapsible sub-block, open by default)
  html += '<details class="sched-standard" open><summary>' + esc(data.standardTitle) + "</summary>" +
          rowsTable(data.standard) + "</details>";

  // Day-by-day entries
  data.days.forEach(function (d) {
    var isToday = d.date === todayISO;
    html += '<div class="sched-day' + (isToday ? " sched-today" : "") + '" data-date="' + d.date + '">';
    html += '<h3 class="sched-day-title">' + esc(d.title) +
            (isToday ? ' <span class="sched-today-badge">' + esc(data.todayLabel) + "</span>" : "") + "</h3>";
    if (d.intro) html += '<p class="sched-day-intro">' + esc(d.intro) + "</p>";
    if (d.rows && d.rows.length) html += rowsTable(d.rows);
    if (d.notes && d.notes.length) {
      html += '<ul class="sched-day-notes">';
      d.notes.forEach(function (n) { html += "<li>" + esc(n) + "</li>"; });
      html += "</ul>";
    }
    html += "</div>";
  });

  html += "</div></div>";
  container.innerHTML = html;

  // Toggle behavior
  var toggle = document.getElementById("dsToggle");
  var body = document.getElementById("dsBody");
  toggle.addEventListener("click", function () {
    var collapsed = container.classList.toggle("sched-collapsed");
    toggle.setAttribute("aria-expanded", collapsed ? "false" : "true");
  });

  // Default: scroll to today's entry within the schedule scroll container
  var todayEl = container.querySelector(".sched-day.sched-today");
  if (todayEl) {
    var scroll = document.getElementById("dsScroll");
    // Wait a frame so layout is done
    requestAnimationFrame(function () {
      scroll.scrollTop = Math.max(0, todayEl.offsetTop - scroll.offsetTop - 8);
    });
  }
})();
