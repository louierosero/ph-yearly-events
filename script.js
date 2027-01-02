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
  const PAGE_SIZE = 12;
  let visibleLimit = PAGE_SIZE;

  // Optional local preview. Example: index.html?preview=2026-12-25T06:30
  // An offset-less value is interpreted in Philippine time, not device time.
  const previewParams = new URLSearchParams(location.search);
  const previewParam = previewParams.get("preview");
  const previewRuns = previewParams.get("run") === "1";
  const previewStartedAt = Date.now();
  let preview = null;
  if (previewParam && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(previewParam)) {
    const midnight = C.parseDate(previewParam.slice(0,10));
    const [hour, minute, second = 0] = previewParam.slice(11).split(":").map(Number);
    if (midnight !== null && hour < 24 && minute < 60 && second < 60) {
      preview = midnight + hour * C.HOUR + minute * 60000 + second * 1000;
    }
  }
  const nowValue = () => preview === null ? Date.now() :
    preview + (previewRuns ? Math.max(0, Date.now() - previewStartedAt) : 0);
  if (preview !== null) {
    $("preview-notice").hidden = false;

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
    if (preview !== null) {
      $("preview-time").textContent = C.format(now, {year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"2-digit",second:"2-digit"}) + (previewRuns ? " · running" : " · frozen");
    }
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
  const holidayCalendar = record => holidayCalendars[record.year];
  const holidayLabel = record => holidayCalendar(record)?.classifications[record.event.id] || "";
  const holidayLine = record => holidayLabel(record) ? `<span>${escape(holidayLabel(record))}</span>` :
    record.event.localHoliday ? `<span>${escape(record.event.localHoliday)}</span>` : "";
  const datedLabel = record => {
    if (record.start === null) return "";
    if (record.event.wholeMonth) return "Month-long observance";
    if (record.event.rule) return "Annual date rule";
    if (record.event.schedule) return "Published year-specific date";
    return "Annual date";
  };
  const dateRule = record => {
    const e = record.event;
    if (e.wholeMonth) return "Observed throughout the calendar month each year; individual activities have their own schedules.";
    if (e.rule) return "Recurring calendar rule, established by law.";
    if (record.start === null) return "Exact date to be announced. The usual month is a reference, not a confirmed schedule.";
    if (Number.isInteger(e.offsetDays)) return "Date derived from the published Chinese New Year date.";
    if (e.schedule) return "Year-specific date; update only when a dependable schedule is published.";
    return "Observed annually on a fixed date.";
  };
  const relevantSources = record => (record.event.sources || []).filter(s=>!s.year || Number(s.year)===record.year);
  const sourceLink = source => `<li><a class="map-link" href="${escape(source.url)}" target="_blank" rel="noopener noreferrer">${escape(source.title)} ↗</a>${source.checked?`<small>Checked ${escape(source.checked)}</small>`:""}</li>`;
  const lunarIDs = ["chinese-new-years-eve","chinese-new-year","lantern-festival"];
  const isLunar = record => lunarIDs.includes(record.event.id);
  const lunarZodiac = record => isLunar(record) && record.start !== null ? C.zodiacForYear(record.year) : null;
  const zodiacLine = record => {
    const zodiac = lunarZodiac(record);
    return zodiac ? `<p class="lunar-zodiac"><span aria-hidden="true">${zodiac.icon}</span> ${escape(zodiac.label)}</p>` : "";
  };
  const binondoLink = record => isLunar(record) ? `<a class="details-button" href="https://www.google.com/maps/search/?api=1&query=Binondo%2C%20Manila%2C%20Philippines" target="_blank" rel="noopener noreferrer">Explore Binondo ↗</a>` : "";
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
      <div class="event-meta"><span>${escape(date(record))}</span>${locationLine(event)}${holidayLine(record)}${datedLabel(record)?`<span class="date-kind">${escape(datedLabel(record))}</span>`:""}</div>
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
    if (event.effect === "lunar-celebration") {
      return effect({...event,effect:"lanterns"}) + effect({...event,effect:"fireworks"});
    }
    const glyphs = {
      fireworks:["✦","✧","✷","•"], confetti:["▪","✦","●","◆"],
      lanterns:["🏮","✦"], hearts:["♥","♡"], stars:["✦","✧"],
      sparkles:["✦","✧","✵","⭐"], glow:["✧","•"]
    };
    if (event.effect === "fireworks") {
      const centers = [[68,34],[86,65],[92,17]];
      const rays = centers.flatMap(([x,y],burst) => Array.from({length:9},(_,i) => {
        const angle = (i/9)*Math.PI*2 + burst*.3;
        const radius = 27 + (i%3)*10;
        const dx = Math.round(Math.cos(angle)*radius), dy = Math.round(Math.sin(angle)*radius);
        return `<span class="effect-particle" style="--x:${x}%;--y:${y}%;--dx:${dx}px;--dy:${dy}px;--size:${12+i%3*3}px;--delay:${burst*.65}s">${glyphs.fireworks[i%4]}</span>`;
      })).join("");
      return `<div class="effect-layer effect-fireworks" aria-hidden="true">${rays}</div>`;
    }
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
    const greeting = active && event.id === "christmas" ? "Maligayang Pasko, Pilipinas!" :
      active && event.id === "new-year" ? `Happy New Year, Philippines! Welcome ${record.year}!` :
      active ? (event.greeting || event.name) : event.name;
    return `<div class="feature-item ${active?"active":""}">
      ${active?effect(event):""}
      <div class="feature-copy">
        <div class="feature-title"><span class="event-icon" aria-hidden="true">${escape(event.icon)}</span>
          <h2>${escape(greeting)}</h2>
        </div>
        <p class="feature-date">${escape(date(record))} · ${escape(event.location)}${holidayLabel(record)||event.localHoliday?` · ${escape(holidayLabel(record)||event.localHoliday)}`:""}</p>
        ${zodiacLine(record)}
        <p class="feature-description">${escape(event.description)}</p>
        <div class="feature-actions">${button(record)}${binondoLink(record)}</div>
      </div>
      ${timerText(record,now)}
    </div>`;
  }

  // Countdown to the end of Eve (Philippine midnight), not its start.
  // Lunar Eve derives from the confirmed annual Chinese New Year date.
  function seasonalFeature(record) {
    const isNewYear = record.event.id === "new-years-eve";
    const isLunarEve = record.event.id === "chinese-new-years-eve";
    const nextYear = C.parts(record.end).year;
    const name = isLunarEve ? "Chinese New Year Countdown" :
      isNewYear ? `Let's welcome ${nextYear}!` : "Noche Buena Countdown";
    const copy = isLunarEve ? "May the coming year bring happiness, prosperity and good fortune." :
      isNewYear ? "Another year, another chapter. Let's count down together!" :
      "The table is almost ready. Christmas is coming!";
    const target = isLunarEve ? "Chinese New Year" : isNewYear ? "New Year" : "Christmas";
    return `<div class="seasonal-feature">
      <div class="feature-title seasonal-heading"><span class="event-icon" aria-hidden="true">${isLunarEve?"🏮":isNewYear?"🎆":"🎄"}</span>
        <h2>${escape(name)}</h2>
      </div>
      ${isLunarEve?zodiacLine(record):""}
      <p class="seasonal-copy">${escape(copy)}</p>
      <div class="seasonal-timer" role="timer" aria-live="off" aria-label="Countdown to ${escape(target)}" data-until="${record.end}" data-count-mode="seasonal">
        <div class="seasonal-unit"><strong class="seasonal-digits" data-unit="hours">00</strong><span>Hours</span></div>
        <div class="seasonal-unit"><strong class="seasonal-digits" data-unit="minutes">00</strong><span>Minutes</span></div>
        <div class="seasonal-unit"><strong class="seasonal-digits" data-unit="seconds">00</strong><span>Seconds</span></div>
      </div>
      <p class="seasonal-date">Until midnight · Philippine Standard Time</p>
      <div class="feature-actions">${button(record)}${binondoLink(record)}</div>
    </div>`;
  }

  function updateTimers(now) {
    document.querySelectorAll("[data-until]").forEach(el => {
      const ms = Number(el.dataset.until) - now;
      const t = C.timeLeft(ms);
      if (el.dataset.countMode === "seasonal") {
        // Keep 24:00:00 at the start of Eve, with no wrap to 00 hours.
        const seconds = Math.max(0, Math.ceil(ms / 1000));
        const units = {hours:Math.floor(seconds / 3600),minutes:Math.floor(seconds/60)%60,seconds:seconds%60};
        for (const [unit,value] of Object.entries(units)) {
          el.querySelector(`[data-unit="${unit}"]`).textContent = String(value).padStart(2,"0");
        }
        const final = seconds > 0 && seconds <= 10;
        el.classList.toggle("final-ten", final);
        el.classList.toggle("pulse-even", final && seconds % 2 === 0);
        el.classList.toggle("pulse-odd", final && seconds % 2 === 1);
      } else if (el.dataset.countMode === "hero") {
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
  $("category").add(new Option("National holidays & special days","national-holiday"));
  Array.from(new Set(EVENTS.map(event => event.category))).sort().forEach(category =>
    $("category").add(new Option(category,category)));
  for (let month=1;month<=12;month++) {
    const monthName = C.format(C.midnight(2024,month,1),{month:"long"});
    $("month").add(new Option(monthName,month));
  }

  const filterIDs = ["search","category","month","area","status-filter"];
  const getFilters = () => ({search:$("search").value.trim(),category:$("category").value,month:$("month").value,area:$("area").value,status:$("status-filter").value});
  const filterChanged = () => { visibleLimit = PAGE_SIZE; render(true); };
  filterIDs.forEach(id => $(id).addEventListener(id==="search"?"input":"change",filterChanged));
  const clearFilters = () => filterIDs.forEach(id=>$(id).value="");
  $("reset-filters").addEventListener("click",()=>{clearFilters();filterChanged();$("search").focus();});
  $("explore-month").addEventListener("click",()=>{
    clearFilters(); $("month").value=String(C.parts(nowValue()).month); filterChanged();
  });
  $("load-more").addEventListener("click",()=>{
    const previous = visibleLimit;
    visibleLimit += PAGE_SIZE;
    render(true);
    $("events").querySelectorAll(".details-button")[previous]?.focus({preventScroll:true});
  });

  function futureRecords(now, year) {
    const years = Array.from(new Set([year,year+1,...Object.keys(annualSchedules).map(Number).filter(y=>y>year+1)]));
    return years.flatMap(allForYear).filter(record=>status(record,now)==="upcoming").sort((a,b)=>a.start-b.start);
  }

  function render(force = false) {
    const now = nowValue(), today = C.parts(now), year = today.year, month = today.month;
    const filters = getFilters();
    const key = [year,month,today.day,JSON.stringify(filters),visibleLimit].join("|");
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
      const featuredActive = active.filter(C.featuredEligible);
      const featuredUpcoming = upcoming.filter(C.featuredEligible);
      const seasonal = featuredActive.find(r => ["christmas-eve","new-years-eve","chinese-new-years-eve"].includes(r.event.id));
      const featured = $("featured");
      featured.classList.toggle("seasonal-christmas", seasonal?.event.id === "christmas-eve");
      featured.classList.toggle("seasonal-new-year", seasonal?.event.id === "new-years-eve");
      featured.classList.toggle("seasonal-lunar", seasonal ? isLunar(seasonal) : featuredActive.some(isLunar));
      if (seasonal) {
        const otherEvents = featuredActive.filter(r => r !== seasonal);
        featured.innerHTML = `<div class="feature-kicker">${escape(seasonal.event.name)}</div>
          ${seasonalFeature(seasonal)}
          ${otherEvents.map(r=>feature(r,now)).join("")}`;
      } else {
        const highlights = featuredActive.length ? featuredActive : featuredUpcoming.slice(0,1);
        featured.innerHTML = `<div class="feature-kicker">${featuredActive.length?"Happening now":"Next upcoming event"}</div>
          ${featuredActive.length?"":'<p class="feature-note">No dated celebrations are active today. Here\'s what\'s next!</p>'}
          ${highlights.length?highlights.map(r=>feature(r,now)).join(""):'<h2>No dated upcoming events yet.</h2><p class="feature-note">Check back after the event directory is updated.</p>'}`;
      }

      const monthName = C.format(now,{month:"long"});
      const monthly = [...carryover,...current].filter(r=>C.overlapsMonth(r,year,month));
      const total = monthly.length;
      const completed = monthly.filter(r=>status(r,now)==="completed").length;
      const happening = monthly.filter(r=>status(r,now)==="active").length;
      const upcomingMonth = monthly.filter(r=>status(r,now)==="upcoming").length;
      const awaiting = current.filter(r=>status(r,now)==="tba"&&r.event.usualMonths?.includes(month));
      const unknownMonth = awaiting.length;
      const ratio = count=>total?count/total*100:0;
      $("summary").innerHTML = `<h2>${escape(monthName)} at a glance</h2>
        <div class="summary-total"><strong>${total}</strong><span>dated events</span></div>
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
      if (monthly.length || awaiting.length) {
        $("monthly").innerHTML = C.sortByRelevance(monthly,now).map(r=>card(r,now,true)).join("")
          + (awaiting.length ? '<div class="month-subheading"><h3>Awaiting exact dates</h3><p>Listed in their usual festival month; no countdown until dates are published.</p></div>' + C.sortByRelevance(awaiting,now).map(r=>card(r,now,true)).join("") : "");
      } else {
        const next = upcoming[0];
        const nextRecords = next ? upcoming.filter(r=>C.parts(r.start).year===C.parts(next.start).year&&C.parts(r.start).month===C.parts(next.start).month).slice(0,3) : [];
        $("monthly").innerHTML = `<div class="empty"><h3>No dated events this month.</h3><p>${nextRecords.length?`Coming up in ${escape(C.format(next.start,{month:"long",year:"numeric"}))}:`:"Check the full directory for dates to be announced."}</p></div>`
          + nextRecords.map(r=>card(r,now,true)).join("");
      }
    }

    const filtered = C.filterRecords(current,filters,now,year,holidayCalendars[year]?.classifications);
    const matches = C.sortByRelevance(filtered,now);
    const visible = matches.slice(0,visibleLimit);
    $("explore-subtitle").textContent = `${year} event directory · sorted by what's happening soon`;
    $("result-count").textContent = `Showing ${visible.length} of ${filtered.length} matching events · ${current.length} total`;
    $("reset-filters").disabled = !Object.values(filters).some(Boolean);
    $("events").innerHTML = visible.length ? visible.map(r=>card(r,now)).join("") :
      '<div class="empty"><h3>No events match these filters.</h3><p>Try a different search, month, location or status.</p></div>';
    $("directory-more").hidden = visible.length >= filtered.length;
    $("load-more").textContent = `Show ${Math.min(PAGE_SIZE,Math.max(0,filtered.length-visible.length))} more events`;

    if (dialog.open && selected && dayChanged) renderDetail(selected,now);
    updateTimers(now);
  }

  function renderDetail(record, now) {
    const e = record.event;
    const calendar = holidayCalendar(record), classification = holidayLabel(record);
    $("detailbody").innerHTML = `<div class="detail-top"><span class="event-icon" aria-hidden="true">${escape(e.icon)}</span>
      <p class="category-label">${escape(e.category)}</p>
      <h2 id="detail-title">${escape(e.name)}</h2>
      <p class="detail-status"${countdownAttr(record,now)}>${escape(C.statusLabel(record,now))}</p>
      <div class="event-meta"><span>📅 ${escape(date(record))}</span>${locationLine(e)}</div>
    </div>
    <div class="detail-section"><h3>About this event</h3><p>${escape(e.description)}</p></div>
    <div class="detail-section"><h3>When and where</h3>
      <p>${escape(dateRule(record))} ${C.duration(record)>1?`Duration: ${C.duration(record)} days.`:""} ${escape(e.location)}.</p>
      ${e.dateNote && (record.year===2027 || e.rule)?`<p class="schedule-note">${escape(e.dateNote)}</p>`:""}
      ${e.localHoliday?`<p class="schedule-note">${escape(e.localHoliday)}. This is not a nationwide holiday.</p>`:""}
      ${e.map?`<a class="map-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.map)}" target="_blank" rel="noopener noreferrer">View location on Google Maps ↗</a>`:""}
    </div>
    ${lunarZodiac(record)?`<div class="detail-section"><h3>Chinese zodiac</h3>
      <p>${escape(lunarZodiac(record).icon)} ${escape(lunarZodiac(record).label)}. The traditional cycle combines twelve animals with five elements; this is a cultural calendar label, not a horoscope.</p>
      <a class="map-link" href="https://www.si.edu/events/lunar-new-year" target="_blank" rel="noopener noreferrer">About Lunar New Year · Smithsonian ↗</a>
    </div>`:""}
    ${classification?`<div class="detail-section"><h3>${record.year} holiday classification</h3>
      <p>${escape(classification)}.${record.start===null?" Date to be announced by separate proclamation.":""}</p>
      <a class="map-link" href="${escape(calendar.source)}" target="_blank" rel="noopener noreferrer">${escape(calendar.title)} ↗</a>
    </div>`:""}
    ${relevantSources(record).length?`<div class="detail-section"><h3>Sources and date references</h3><ul class="source-list">${relevantSources(record).map(sourceLink).join("")}</ul></div>`:""}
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
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) render();
  });
})();
