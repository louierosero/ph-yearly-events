// Dashboard rendering and interactions. All times are based on Asia/Manila.
(() => {
  "use strict";
  const C = PHCalendar;
  const $ = id => document.getElementById(id);
  const escape = value => String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[c]);
  const byID = new Map(EVENTS.map(event => [event.id, event]));
  const themeSelect = $("theme-select");
  const dialog = $("details");
  let selected = null;
  let lastTrigger = null;
  let signature = "";
  let clockSignature = "";
  let themeSignature = "";

  // Optional local preview. Example: index.html?preview=2026-12-25T06:30
  // An offset-less value is interpreted in Philippine time, not device time.
  const previewParam = new URLSearchParams(location.search).get("preview");
  let preview = null;
  if (previewParam && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(previewParam)) {
    const midnight = C.parseDate(previewParam.slice(0,10));
    const [hour, minute, second = 0] = previewParam.slice(11).split(":").map(Number);
    if (midnight !== null && hour < 24 && minute < 60 && second < 60) {
      preview = midnight + hour * C.HOUR + minute * 60000 + second * 1000;
    }
  }
  const nowValue = () => preview ?? Date.now();
  if (preview !== null) {
    $("preview-notice").hidden = false;
    $("preview-time").textContent = C.format(preview, {year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"});
  }

  let mode = "auto";
  try {
    const saved = localStorage.getItem("ph-yearly-events-theme");
    if (["auto","light","dark"].includes(saved)) mode = saved;
  } catch (_) { /* Local files and private browsing may disable storage. */ }
  themeSelect.value = mode;
  themeSelect.addEventListener("change", () => {
    mode = themeSelect.value;
    try { localStorage.setItem("ph-yearly-events-theme", mode); } catch (_) {}
    updateClock(nowValue(), true);
  });

  function updateClock(now, force = false) {
    const p = C.parts(now);
    const key = [p.year,p.month,p.day,p.hour,p.minute].join("-");
    if (key !== clockSignature || force) {
      clockSignature = key;
      $("today").textContent = C.format(now, {weekday:"long",month:"long",day:"numeric",year:"numeric"});
      $("today").dateTime = new Date(now).toISOString();
      $("clock-time").textContent = C.format(now, {hour:"numeric",minute:"2-digit",hour12:true});
      $("clock-time").dateTime = new Date(now).toISOString();
      $("year").textContent = p.year;
      $("greeting").textContent = p.hour < 5 ? "Still awake?" :
        p.hour < 12 ? "Good morning, Philippines!" :
        p.hour < 17 ? "Good afternoon, Philippines!" : "Good evening, Philippines!";
    }
    const themeKey = key + "-" + mode;
    if (themeKey !== themeSignature || force) {
      themeSignature = themeKey;
      const phase = PHTheme.apply(mode, p.hour + p.minute / 60);
      $("theme-icon").textContent = mode === "light" ? "☀" : mode === "dark" ? "☾" : phase.icon;
      $("clock-icon").textContent = phase.icon;
      $("clock-icon").style.color = phase.factor < .4 ? "#F4C44E" : "#142D4E";
      $("daylight-phase").textContent = phase.phase;
    }
  }

  const rec = (event, year) => C.occurrence(event, year, annualSchedules);
  const allForYear = year => EVENTS.map(event => rec(event, year));
  const status = (record, now) => C.state(record, now);
  const date = record => C.dateLabel(record);
  const dataAttrs = record => `data-id="${escape(record.event.id)}" data-year="${record.year}"`;
  const button = record => `<button class="details-button" type="button" ${dataAttrs(record)}>Event details <span aria-hidden="true">→</span></button>`;
  const countdownAttr = (record, now, type = "card") =>
    status(record,now) === "upcoming" ? ` data-until="${record.start}" data-count-mode="${type}"` : "";
  const locationLine = event => `<span>⌖ ${escape(event.location)}</span>`;

  function card(record, now, compact = false) {
    const event = record.event, current = status(record, now);
    const completed = current === "completed";
    const label = completed ? "✓ Completed" : C.statusLabel(record, now);
    return `<article class="${compact?"month-card":"event-card"} ${current}">
      <div class="event-card-header">
        <span class="event-icon" aria-hidden="true">${escape(event.icon)}</span>
        <span class="category-label">${escape(event.category)}</span>
      </div>
      <h3 class="event-title">${escape(event.name)}</h3>
      <div class="event-meta"><span>${escape(date(record))}</span>${locationLine(event)}</div>
      <p class="event-description">${escape(event.description)}</p>
      <div class="event-bottom">
        <span class="event-status"${countdownAttr(record,now)}>${escape(label)}</span>
        ${button(record)}
      </div>
    </article>`;
  }

  function timerText(record, now) {
    if (status(record,now) === "active") {
      return `<div class="big-timer"><span class="digits">${C.duration(record)>1?"Ongoing":"Today!"}</span>
        <span class="timer-label">${C.duration(record)>1?`Day ${C.dayNumber(record,now)} of ${C.duration(record)}`:"Happening now"}</span></div>`;
    }
    return `<div class="big-timer" data-until="${record.start}" data-count-mode="hero">
      <span class="digits"></span><span class="timer-label"></span><span class="timer-extra"></span>
    </div>`;
  }

  // Event-day animation: symbolic particles for festivities; gentle glow for observances.
  function effect(event) {
    if (!event.effect) return "";
    const glyphs = {
      fireworks:["✦","✧","✷","•"], confetti:["▪","✦","●","◆"],
      lanterns:["🏮","✦"], hearts:["♥","♡"], stars:["✦","✧"],
      sparkles:["✦","✧","❄"], glow:["✧","•"]
    };
    const set = glyphs[event.effect] || glyphs.sparkles;
    const count = event.effect === "glow" ? 7 : 14;
    return `<div class="effect-layer effect-${escape(event.effect)}" aria-hidden="true">${Array.from({length:count},(_,i) => {
      const x = 54 + (i * 17) % 45;
      const y = 10 + (i * 29) % 78;
      return `<span class="effect-particle" style="--x:${x}%;--y:${y}%;--size:${12+i%6*3}px;--speed:${2+i%4*.5}s;--delay:${i*.12}s">${set[i%set.length]}</span>`;
    }).join("")}</div>`;
  }

  function feature(record, now) {
    const event = record.event, active = status(record, now) === "active";
    return `<div class="feature-item ${active?"active":""}">
      ${active?effect(event):""}
      <div class="feature-copy">
        <div class="feature-title"><span class="event-icon" aria-hidden="true">${escape(event.icon)}</span>
          <h2>${escape(active?(event.greeting||event.name):event.name)}</h2>
        </div>
        <p class="feature-date">${escape(date(record))} · ${escape(event.location)}</p>
        <p class="feature-description">${escape(event.description)}</p>
        ${button(record)}
      </div>
      ${timerText(record,now)}
    </div>`;
  }

  function updateTimers(now) {
    document.querySelectorAll("[data-until]").forEach(el => {
      const ms = Number(el.dataset.until) - now;
      const t = C.timeLeft(ms);
      if (el.dataset.countMode === "hero") {
        const digits = el.querySelector(".digits"), label = el.querySelector(".timer-label"), extra = el.querySelector(".timer-extra");
        if (ms < C.DAY && ms > 0) {
          const pad = n => String(n).padStart(2,"0");
          digits.textContent = `${pad(t.hours)}:${pad(t.minutes)}:${pad(t.seconds)}`;
          digits.classList.add("short");
          label.textContent = "Hours : min : sec";
          extra.textContent = "Until the celebration";
        } else if (ms <= 0) {
          digits.textContent = "Today!";
          digits.classList.add("short");
          label.textContent = "Happening now";
          extra.textContent = "";
        } else {
          digits.textContent = t.days;
          digits.classList.remove("short");
          label.textContent = t.days===1?"Day left":"Days left";
          extra.textContent = t.days===1&&t.hours?`+ ${t.hours} ${t.hours===1?"hour":"hours"}`:"";
        }
      } else {
        el.textContent = t.short;
      }
    });
  }

  // Initialize filter choices from the directory, so adding an event never requires HTML edits.
  Array.from(new Set(EVENTS.map(event => event.category))).sort().forEach(category =>
    $("category").add(new Option(category,category)));
  for (let month=1;month<=12;month++) {
    const monthName = C.format(C.midnight(2024,month,1),{month:"long"});
    $("month").add(new Option(monthName,month));
  }

  $("category").addEventListener("change",()=>render(true));
  $("month").addEventListener("change",()=>render(true));
  $("reset-filters").addEventListener("click",()=>{
    $("category").value=""; $("month").value=""; render(true);
  });
  $("explore-month").addEventListener("click",()=>{
    $("category").value=""; $("month").value=String(C.parts(nowValue()).month); render(true);
  });

  function futureRecords(now, year) {
    const years = Array.from(new Set([year,year+1,...Object.keys(annualSchedules).map(Number).filter(y=>y>year+1)]));
    return years.flatMap(allForYear).filter(record=>status(record,now)==="upcoming").sort((a,b)=>a.start-b.start);
  }

  function render(force = false) {
    const now = nowValue(), today = C.parts(now), year = today.year, month = today.month;
    const key = [year,month,today.day,$("category").value,$("month").value].join("|");
    updateClock(now);
    if (!force && key === signature) { updateTimers(now); return; }
    const previous = signature;
    signature = key;

    const current = allForYear(year);
    // Previous-year events may still be ongoing if a future entry spans New Year.
    const carryover = allForYear(year-1).filter(r=>r.end!==null&&r.end>C.midnight(year,1,1)&&status(r,now)==="active");
    const active = [...carryover,...current].filter(r=>status(r,now)==="active").sort((a,b)=>a.start-b.start);
    const upcoming = futureRecords(now,year);

    // Rebuild featured/monthly only when the date changes, not while changing filters.
    // This keeps active celebration animation and keyboard focus stable.
    const dayChanged = previous.split("|").slice(0,3).join("|") !== key.split("|").slice(0,3).join("|");
    if (dayChanged || !$("featured").querySelector(".feature-kicker")) {
      const highlights = active.length ? active : upcoming.slice(0,1);
      $("featured").innerHTML = `<div class="feature-kicker">${active.length?"Happening now":"Next upcoming event"}</div>
        ${active.length?"":'<p class="feature-note">No scheduled celebrations in this directory today. Here\'s what\'s next!</p>'}
        ${highlights.length?highlights.map(r=>feature(r,now)).join(""):'<h2>No confirmed upcoming dates yet.</h2><p class="feature-note">Check back after the event directory is updated.</p>'}`;

      const monthName = C.format(now,{month:"long"});
      const monthly = [...carryover,...current].filter(r=>C.overlapsMonth(r,year,month));
      const total = monthly.length;
      const completed = monthly.filter(r=>status(r,now)==="completed").length;
      const happening = monthly.filter(r=>status(r,now)==="active").length;
      const upcomingMonth = monthly.filter(r=>status(r,now)==="upcoming").length;
      const unknownMonth = current.filter(r=>status(r,now)==="tba"&&r.event.usualMonths?.includes(month)).length;
      const ratio = count=>total?count/total*100:0;
      $("summary").innerHTML = `<h2>${escape(monthName)} at a glance</h2>
        <div class="summary-total"><strong>${total}</strong><span>confirmed events</span></div>
        <div class="summary-row"><span>Happening now</span><strong>${happening}</strong></div>
        <div class="summary-row"><span>Upcoming</span><strong>${upcomingMonth}</strong></div>
        <div class="summary-row"><span>Completed</span><strong>${completed}</strong></div>
        ${unknownMonth?`<div class="summary-row"><span>Awaiting dates</span><strong>${unknownMonth}</strong></div>`:""}
        <div class="summary-progress" aria-hidden="true">
          <span class="progress-completed" style="width:${ratio(completed)}%"></span>
          <span class="progress-active" style="width:${ratio(happening)}%"></span>
          <span class="progress-upcoming" style="width:${ratio(upcomingMonth)}%"></span>
        </div>`;

      $("month-subtitle").textContent = `${monthName} ${year} · Events in this directory`;
      if (monthly.length) {
        $("monthly").innerHTML = C.sortByRelevance(monthly,now).map(r=>card(r,now,true)).join("");
      } else {
        const next = upcoming[0];
        const nextRecords = next ? upcoming.filter(r=>C.parts(r.start).year===C.parts(next.start).year&&C.parts(r.start).month===C.parts(next.start).month).slice(0,3) : [];
        $("monthly").innerHTML = `<div class="empty"><h3>No confirmed events this month.</h3><p>${nextRecords.length?`Coming up in ${escape(C.format(next.start,{month:"long",year:"numeric"}))}:`:"Check the full directory for dates to be announced."}</p></div>`
          + nextRecords.map(r=>card(r,now,true)).join("");
      }
    }

    const selectedCategory = $("category").value, selectedMonth = Number($("month").value);
    const filtered = current.filter(r => {
      if (selectedCategory && r.event.category!==selectedCategory) return false;
      if (!selectedMonth) return true;
      return r.start===null ? (r.event.usualMonths||[]).includes(selectedMonth) : C.overlapsMonth(r,year,selectedMonth);
    });
    $("explore-subtitle").textContent = `${year} event directory · sorted by what's happening soon`;
    $("result-count").textContent = `${filtered.length} of ${current.length} events`;
    $("reset-filters").disabled = !selectedCategory && !selectedMonth;
    $("events").innerHTML = filtered.length ? C.sortByRelevance(filtered,now).map(r=>card(r,now)).join("") :
      '<div class="empty"><h3>No events match these filters.</h3><p>Try another category or month.</p></div>';

    if (dialog.open && selected && dayChanged) renderDetail(selected,now);
    updateTimers(now);
  }

  function renderDetail(record, now) {
    const e = record.event;
    $("detailbody").innerHTML = `<div class="detail-top"><span class="event-icon" aria-hidden="true">${escape(e.icon)}</span>
      <p class="category-label">${escape(e.category)}</p>
      <h2 id="detail-title">${escape(e.name)}</h2>
      <p class="detail-status"${countdownAttr(record,now)}>${escape(C.statusLabel(record,now))}</p>
      <div class="event-meta"><span>📅 ${escape(date(record))}</span>${locationLine(e)}</div>
    </div>
    <div class="detail-section"><h3>About this event</h3><p>${escape(e.description)}</p></div>
    <div class="detail-section"><h3>When and where</h3>
      <p>${e.schedule?"Movable date · checked year by year.":"Observed annually on a fixed date."}
      ${C.duration(record)>1?` Duration: ${C.duration(record)} days.`:""} ${escape(e.location)}.</p>
      ${e.map?`<a class="map-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.map)}" target="_blank" rel="noopener noreferrer">View location on Google Maps ↗</a>`:""}
    </div>
    <p class="detail-note">This directory isn't an official holiday calendar. Confirm dates, schedules and holiday classifications with official announcements before making plans.</p>`;
  }

  document.addEventListener("click", event => {
    const trigger = event.target.closest("button[data-id]");
    if (!trigger) return;
    const entry = byID.get(trigger.dataset.id);
    if (!entry) return;
    selected = rec(entry,Number(trigger.dataset.year));
    lastTrigger = trigger;
    renderDetail(selected,nowValue());
    dialog.showModal();
    $("close").focus();
  });
  $("close").addEventListener("click",()=>dialog.close());
  dialog.addEventListener("click", ev => {
    if (ev.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) dialog.close();
  });
  dialog.addEventListener("close",()=>{
    selected = null;
    if(lastTrigger?.isConnected) lastTrigger.focus({preventScroll:true});
  });

  render();
  setInterval(render,1000);
})();
