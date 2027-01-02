// Date calculations only. UTC+8 is Philippine Standard Time; no daylight saving.
const PHCalendar = (() => {
  const TZ = "Asia/Manila";
  const HOUR = 3600000;
  const DAY = 24 * HOUR;
  const datePartsFormatter = new Intl.DateTimeFormat("en-US", {
    timeZone: TZ, year: "numeric", month: "numeric", day: "numeric",
    hour: "numeric", minute: "numeric", second: "numeric", hourCycle: "h23"
  });
  const format = (date, options) => new Intl.DateTimeFormat("en-PH", { timeZone: TZ, ...options }).format(date);
  function parts(date) {
    return Object.fromEntries(datePartsFormatter.formatToParts(date)
      .filter(part => part.type !== "literal").map(part => [part.type, Number(part.value)]));
  }
  function midnight(year, month, day) {
    // Reject overflowing dates (e.g., February 30) instead of silently moving the event.
    const date = Date.UTC(year, month - 1, day) - 8 * HOUR;
    if (!Number.isFinite(date)) return null;
    const p = parts(date);
    return p.year === year && p.month === month && p.day === day ? date : null;
  }
  function parseDate(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
    const [y, m, d] = value.split("-").map(Number);
    return midnight(y, m, d);
  }
  function occurrence(event, year, schedules = {}) {
    let start = null, end = null;
    if (event.wholeMonth) {
      start = midnight(year, event.month, 1);
      end = event.month === 12 ? midnight(year + 1, 1, 1) : midnight(year, event.month + 1, 1);
    } else if (event.rule) {
      const {month, weekday, nth} = event.rule;
      const first = midnight(year, month, 1);
      if (first !== null && Number.isInteger(weekday) && weekday >= 0 && weekday <= 6 && Number.isInteger(nth) && nth >= 1 && nth <= 5) {
        const firstWeekday = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
        start = midnight(year, month, 1 + ((weekday - firstWeekday + 7) % 7) + 7 * (nth - 1));
      }
    } else if (event.schedule) {
      const entry = schedules[year]?.[event.schedule];
      start = parseDate(typeof entry === "string" ? entry : entry?.start);
      if (start !== null && parts(start).year !== year) start = null;
      // A related event may be derived from the confirmed anchor date. Its
      // own duration is independent of any multi-day range on the anchor.
      if (start !== null && Number.isInteger(event.offsetDays)) {
        start += event.offsetDays * DAY;
      } else if (start !== null && entry && typeof entry === "object" && entry.end) {
        const last = parseDate(entry.end);
        if (last !== null && last >= start) end = last + DAY;
        else start = null;
      }
    } else {
      start = midnight(year, event.month, event.day);
    }
    if (start !== null && end === null) end = start + Math.max(1, event.duration || 1) * DAY;
    return { event, year, start, end };
  }
  // Traditional Chinese zodiac for the lunar year beginning in this Gregorian year.
  // Only display it for known Lunar New Year occurrences, not as a birth-date horoscope.
  function zodiacForYear(year) {
    const names = ["Rat","Ox","Tiger","Rabbit","Dragon","Snake","Horse","Goat","Monkey","Rooster","Dog","Pig"];
    const icons = ["🐀","🐂","🐅","🐇","🐉","🐍","🐎","🐐","🐒","🐓","🐕","🐖"];
    const elements = ["Wood","Fire","Earth","Metal","Water"];
    const mod = (n,m) => ((n % m) + m) % m;
    const animalIndex = mod(year - 4,12);
    const stemIndex = mod(year - 4,10);
    const animal = names[animalIndex], element = elements[Math.floor(stemIndex/2)];
    return { animal, element, icon:icons[animalIndex], label:`Year of the ${element} ${animal}` };
  }

  function state(record, now) {
    if (record.start === null) return "tba";
    if (now < record.start) return "upcoming";
    if (now < record.end) return "active";
    return "completed";
  }
  function duration(record) {
    return record.start === null ? null : Math.round((record.end - record.start) / DAY);
  }
  function dayNumber(record, now) {
    return Math.floor((now - record.start) / DAY) + 1;
  }
  function timeLeft(ms) {
    if (ms <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, short: "Today!" };
    const s = ms < DAY ? Math.min(86399, Math.ceil(ms / 1000)) : Math.ceil(ms / 1000);
    const days = Math.floor(s / 86400), hours = Math.floor(s / 3600) % 24;
    const minutes = Math.floor(s / 60) % 60, seconds = s % 60;
    const pad = n => String(n).padStart(2, "0");
    const short = ms < DAY ? `${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s` :
      `${days} ${days === 1 ? "day" : "days"}${days === 1 && hours ? " " + hours + "h" : ""} left`;
    return { days, hours, minutes, seconds, short };
  }
  function dateLabel(record) {
    if (record.start === null) {
      const months = record.event.usualMonths || [];
      const typical = months.length ? months.map(m => format(Date.UTC(2024,m-1,1), { month:"short" })).join(" / ") : "";
      return typical ? `Usually ${typical} · Date TBA` : "Date to be announced";
    }
    if (record.event.wholeMonth) return format(record.start, { month:"long", year:"numeric" }) + " · All month";
    const first = format(record.start, { month: "short", day: "numeric" });
    if (duration(record) > 1) {
      const last = format(record.end - DAY, { month: "short", day: "numeric", year: "numeric" });
      return `${first} – ${last}`;
    }
    return format(record.start, { month: "long", day: "numeric", year: "numeric" });
  }
  function statusLabel(record, now) {
    switch (state(record, now)) {
      case "active": return record.event.wholeMonth ? "Ongoing · All month" : duration(record) > 1 ? `Ongoing · Day ${dayNumber(record, now)} of ${duration(record)}` : "Happening today!";
      case "completed": return "Completed";
      case "tba": return "Date TBA";
      default: return timeLeft(record.start - now).short;
    }
  }
  // Ongoing first, then upcoming by date, completed newest first, unknown dates last.
  function sortByRelevance(records, now) {
    const priority = {active: 0, upcoming: 1, completed: 2, tba: 3};
    return [...records].sort((a,b) => {
      const as = state(a,now), bs = state(b,now);
      if (as !== bs) return priority[as] - priority[bs];
      if (as === "tba") return a.event.name.localeCompare(b.event.name);
      return as === "completed" ? b.start - a.start : a.start - b.start;
    });
  }
  function overlapsMonth(record, year, month) {
    if (record.start === null) return false;
    const first = midnight(year, month, 1);
    const next = month === 12 ? midnight(year+1,1,1) : midnight(year,month+1,1);
    return record.start < next && record.end > first;
  }
  function matchesMonth(record, year, month) {
    return record.start === null ? (record.event.usualMonths || []).includes(month) : overlapsMonth(record,year,month);
  }
  const normalize = value => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
  function matchesSearch(record, query) {
    const event = record.event;
    const words = normalize(query).split(/\s+/).filter(Boolean);
    const haystack = normalize([event.name,event.description,event.location,event.area,event.category,event.localHoliday].join(" "));
    return words.every(word=>haystack.includes(word));
  }
  function filterRecords(records, filters, now, year, classifications = {}) {
    return records.filter(record=>{
      const e = record.event;
      if (filters.category === "national-holiday" && !classifications[e.id]) return false;
      if (filters.category && filters.category !== "national-holiday" && e.category !== filters.category) return false;
      if (filters.month && !matchesMonth(record,year,Number(filters.month))) return false;
      if (filters.area && e.area !== filters.area) return false;
      if (filters.status && state(record,now) !== filters.status) return false;
      return matchesSearch(record,filters.search);
    });
  }
  function featuredEligible(record) { return !record.event.wholeMonth && record.start !== null; }
  return { TZ, DAY, HOUR, parts, format, midnight, parseDate, occurrence, zodiacForYear, state, duration, dayNumber, timeLeft, dateLabel, statusLabel, sortByRelevance, overlapsMonth, matchesMonth, filterRecords, featuredEligible };
})();
if (typeof module !== "undefined" && module.exports) module.exports = PHCalendar;
