# PH Yearly Events — v2.1

A static, Philippine-time countdown and event directory by Louie Rosero.
Discover. Celebrate. Plan Ahead.

## Run locally

Extract the archive, then double-click `index.html` in your browser. No server,
build command, API key, Python, Node.js, or framework is needed. To publish with
GitHub and Netlify, use the directory containing `index.html` as the publish
directory and leave the build command empty.

## Features

- Responsive dashboard, current-month highlights, and category/month filters.
- Nearest confirmed upcoming event when no listed celebrations are active.
- Live countdowns in Philippine Standard Time; hours/minutes/seconds under a day.
- Event details, location links, ongoing multi-day events, and completed cards.
- Celebration effects on the event day, with reduced-motion support.
- Daylight Mode defaults to an approximate Philippine-time sunrise/sunset:
  5–7 AM gradual sunrise, 7 AM–5 PM light, 5–7 PM gradual sunset, 7 PM–5 AM dark.
  Light and Dark overrides are remembered when local storage is available.
- Automatic copyright year and social/profile links.

## Preview different times

To check how the dashboard behaves without waiting, append a preview query to
the `index.html` address in the browser. The preview is frozen in Philippine
time; remove the query or click "Return to live time" to restore the live clock.

- `?preview=2026-12-29T06:00` — sunrise transition
- `?preview=2026-12-29T12:00` — daylight
- `?preview=2026-12-29T18:00` — sunset transition
- `?preview=2026-12-29T23:55` — late-night countdown to Rizal Day
- `?preview=2026-12-25T12:00` — Christmas Day celebration
- `?preview=2026-12-18T08:00` — ongoing Simbang Gabi
- `?preview=2027-01-01T00:00` — New Year's Day

Select Daylight Mode to see the time-based theme in these previews. A saved manual
theme overrides it.

## Add or update events

All event information lives in `events.js`. Fixed dates use `month` (1–12) and
`day`. Use `duration` for multi-day events. Each event needs a unique ID, name,
category, location, icon, and description. Optional `map`, `greeting`, and
`effect` fields control location links and event-day appearance.

For a movable event, use a `schedule` key and add a confirmed date to
`annualSchedules` for that year. Dates must be YYYY-MM-DD. Example format:

```js
const annualSchedules = {
  2027: {
    // Replace the placeholders with verified dates.
    chineseNewYear: null,
    atiAtihan: null
  }
};
```

A multi-day announced schedule can use an object with start and inclusive end
dates: `{ start: "YYYY-MM-DD", end: "YYYY-MM-DD" }`. Unknown or invalid dates
are shown as TBA, not guessed. Review the following year's official calendars
and festival announcements regularly.

## Source files

- index.html — page structure
- style.css — responsive design, palette, and celebration animations
- theme.js — daylight schedule and contrast-aware palette calculations
- events.js — event data and annual schedules
- countdown.js — Philippine-time date and countdown logic
- script.js — dashboard rendering, filters, modal, and live updates
- images/favicon.ico — original favicon
- LICENSE — original MIT license

This is a personal directory, not a comprehensive official holiday calendar.
Google Maps links open externally, and dates and holiday classifications should
be verified before planning. The original MIT license is retained.
