# PH Yearly Events — v2.4

**Discover. Celebrate. Plan Ahead.**

PH Yearly Events is a personal mini project by Louie Rosero that helps you discover upcoming holidays, festivals, and celebrations across the Philippines, with live countdowns in Philippine Standard Time.

## Live website

[Explore PH Yearly Events](https://ph-yearly-events.netlify.app/)

Open the website directly in your browser. No installation or download is required.

## About this project

Have you ever wondered what holiday is coming up next, only to realize it was yesterday? Well, that's me.

This project started as a random little idea because I kept forgetting which events were coming up in the Philippines. Instead of repeatedly searching for dates, I decided to build something that remembers them for me.

What began as a simple countdown is now an interactive dashboard for discovering celebrations, exploring Philippine culture, and planning ahead. It's also my little playground for learning and experimenting with web development.

## Features

- Responsive dashboard, current-month highlights, keyword search and category/month/location/status filters.
- Dedicated 2027 national-holiday filter, separately from cultural and religious event categories.
- 79 directory entries, displayed 12 at a time in Explore.
- Date references in event details, including source links and last checked dates.
- Annual, month-long, published year-specific, and date-TBA labels; no countdown for unannounced dates.
- Nearest dated upcoming celebration when no featured celebrations are active.
- Live countdowns in Philippine Standard Time; hours/minutes/seconds under a day.
- Event details, location links, ongoing multi-day events, and completed cards.
- Celebration effects on the event day, with reduced-motion support.
- Daylight Mode defaults to an approximate Philippine-time sunrise/sunset:
  5–7 AM gradual sunrise, 7 AM–5 PM light, 5–7 PM gradual sunset, 7 PM–5 AM dark.
  Light and Dark overrides are remembered when local storage is available.
- Automatic copyright year and social/profile links.

## Festival and observance expansion (v2.4)

The directory grew from 28 to **79 unique entries**: 37 additional regional festival entries and 14 month-long observances (13 national observances plus Flores de Mayo). All 12 months and the three major island groups are represented.

- Search by event name, city, province, island group or description (case-insensitive and accent-insensitive).
- Combine category, month, location and status filters. The special “National holidays & special days” filter uses the verified holiday classifications for the selected calendar year, not the editorial category. Local holidays are not treated as nationwide holidays.
- Current-month cards separate events awaiting exact dates; they remain discoverable without a fake countdown.
- “Show more” reveals 12 additional matching entries at a time. Reset returns to the full directory.
- Month-long observances recur through the last day of the month, including leap-year February. They are visible in the directory and monthly summary, but do not replace the featured celebration countdown.
- Event details include sources and the date they were checked, where available. Year-specific source links are only shown for the applicable year.

### Data quality

The [Tourism Promotions Board festival calendar](https://tpb.gov.ph/tpb-calendar-of-promotions-and-marketing-activities/calendar-of-philippine-festivals-and-monthly-observances-theme/) is a reference for event names, locations and typical festival months. Some entries contain historical dates or cancellation notices. This project does **not** treat those as the 2027 schedule.

Selected published 2027 dates, checked January 2, 2027:

| Entry | Date basis | Source |
|---|---|---|
| Kuyamis Festival local holiday | January 8, second Friday of January; Misamis Oriental only | [RA 12275](https://elibrary.judiciary.gov.ph//thebookshelf//showdocs/2/99774) |
| Sinulog | January 16–17 main weekend; parade January 17 | [eTourism](https://etourism.e.gov.ph/places/sinulog-festival-2027), [Sinulog Foundation](https://www.sinulogfoundationinc.com/festival/2027/) |
| Dinagyang | January 22–24 main highlights | [eTourism](https://etourism.e.gov.ph/places/dinagyang-festival-2027) |
| International Bamboo Organ Festival | February 14–28 | [Bamboo Organ Foundation](https://bamboo-organ.com/ibof/52nd-2027/) |
| Moriones | March 22–28, government tourism listing; local programs may vary | [eTourism](https://etourism.e.gov.ph/explore/festivals) |

The older TPB April listing for Lami-Lamihan has been replaced with a June reference based on the [Bangsamoro Government’s 2026 report](https://bangsamoro.gov.ph/news/latest-news/mtit-basilan-reaffirms-support-to-msmes-tourism-at-lamitans-lami-lamihan-festival/); the exact 2027 date is still TBA. Other festivals with no independently verified final dates remain **Date TBA**, even if there is a typical month or historical day. The directory is a curated reference, not a complete list or an official scheduling service. Dates may change; always check organizers before travel. There is no live API or automated source synchronization.

## Seasonal Celebrations (v2.3)

- December 24: a dedicated Noche Buena countdown to Christmas midnight.
- December 31: a live countdown to the next year, calculated automatically.
- Chinese New Year's Eve: a red-and-gold midnight countdown with an automatically calculated Chinese zodiac animal and element.
- Chinese New Year: a greeting, zodiac highlight, lanterns, gold particles and fireworks, plus a Binondo map link.
- Lantern Festival: a separate cultural event with lantern animation, derived as day 15 of the lunar celebration.
- In the final ten seconds, the featured timer enlarges the remaining seconds.
- At midnight, the featured panel switches to Christmas Day, New Year's Day, or Chinese New Year, with
  a greeting and short, silent celebration effects. It then remains a normal
  event panel for that day. The normal dashboard stays available throughout.
- All countdowns use Philippine Standard Time and respect
  the system's reduced-motion preference. Christmas and Gregorian New Year recur automatically; Chinese New Year follows the confirmed annual date. Other active events remain visible.

## 2027 holiday update (v2.2)

The directory includes all 19 dated holidays and special days declared in
[Proclamation No. 1427, s. 2026](https://pco.gov.ph/issuances/proclamation-no-1427-declaring-the-regular-holidays-and-special-non-working-days-for-the-year-2027/),
plus Eidul Fitr and Eidul Adha, which remain TBA until separately proclaimed.
The existing festivals and personal observances are preserved.

- 10 dated regular holidays, plus two pending Eid dates.
- 8 special non-working days and 1 special working day.
- At v2.3 the directory had 28 unique events (expanded to 79 in v2.4). Legal classifications appear separately
  from the event categories and are shown only for the verified year.
- New Year's Eve represents the proclamation's Last Day of the Year; no duplicate card.
- Chinese New Year's Eve (February 5) and Lantern Festival (February 20) are cultural observances, not additional nationwide holidays. Chinese New Year itself (February 6) is a special non-working day.

See the [Presidential Communications Office summary](https://pco.gov.ph/news_releases/pbbm-declares-2027-regular-and-special-holidays/)
and [DOLE guidance](https://bwc.dole.gov.ph/dole-employers-duty-bound-to-provide-holiday-pay-to-entitled-workers-in-2027/).

The 2027 Ati-Atihan Festival is included as January 7–17, with its culmination on January 17. Festival schedules are independent of the national holiday proclamation.
The 2027 Lunar New Year dates and Fire Goat designation follow the [Smithsonian](https://www.si.edu/spotlight/lunar-year-goat) and the [Hong Kong Observatory lunar calendar](https://www.hko.gov.hk/en/gts/time/calendar/pdf/files/2027e.pdf). The directory is not a substitute for official announcements.

## Preview different times

To check how the dashboard behaves without waiting, append a preview query to
the `index.html` address in the browser. By default, preview time is frozen in Philippine
time. Append `&run=1` to run the simulated clock and watch midnight transitions.
Remove the query or click "Return to live time" to restore the real clock.

- `?preview=2026-12-29T06:00` — sunrise transition
- `?preview=2026-12-29T12:00` — daylight
- `?preview=2026-12-29T18:00` — sunset transition
- `?preview=2026-12-29T23:55` — late-night countdown to Rizal Day
- `?preview=2026-12-25T12:00` — Christmas Day celebration
- `?preview=2026-12-18T08:00` — ongoing Simbang Gabi
- `?preview=2027-01-01T00:00` — New Year's Day
- `?preview=2027-02-05T18:00` — Chinese New Year's Eve countdown
- `?preview=2027-02-05T23:59:50&run=1` — final ten seconds and Lunar New Year transition
- `?preview=2027-02-06T12:00` — Year of the Fire Goat celebration
- `?preview=2027-02-20T18:00` — Lantern Festival
- `?preview=2027-03-25T12:00` — Maundy Thursday
- `?preview=2027-08-30T12:00` — National Heroes Day
- `?preview=2027-12-24T18:00` — Noche Buena countdown
- `?preview=2027-12-24T23:59:50&run=1` — final ten seconds before Christmas
- `?preview=2027-12-31T18:00` — New Year countdown
- `?preview=2027-12-31T23:59:50&run=1` — final ten seconds and transition to 2028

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
    chineseNewYear: "2027-02-06",
    maundyThursday: "2027-03-25",
    goodFriday: "2027-03-26",
    blackSaturday: "2027-03-27",
    nationalHeroesDay: "2027-08-30",
    eidulFitr: null,
    eidulAdha: null,
    atiAtihan: { start: "2027-01-07", end: "2027-01-17" }
  }
};
```

Chinese New Year's Eve and the Lantern Festival use the same `chineseNewYear`
schedule with day offsets (-1 and +14). Update only the confirmed Chinese New
Year date each year; the two related dates follow automatically. If the date is
unknown, all three display TBA and no special countdown activates. The zodiac
animal and element are calculated from the year of the confirmed Lunar New Year.

A multi-day announced schedule can use an object with start and inclusive end
dates: `{ start: "YYYY-MM-DD", end: "YYYY-MM-DD" }`. Unknown or invalid dates
are shown as TBA, not guessed. Review the following year's official calendars
and festival announcements regularly. National Heroes Day is maintained as a
year-specific date (last Monday of August). When official Eid proclamations
are issued, replace only the corresponding null values with verified dates.

For continuing reference entries, a missing schedule (or null date) displays Date TBA.
Use a precise date only with a dependable current-year source. The new optional
fields are:

- `area`: Nationwide, Luzon, Visayas, or Mindanao.
- `wholeMonth: true`: recurring calendar-month observance (requires `month`, not `day`).
- `rule: { month: 1, weekday: 5, nth: 2 }`: second Friday of January; Sunday = 0.
- `usualMonths: [2, 3]`: approximate festival season for TBA entries.
- `sources: [{ title, url, checked, year }]`: optional year limits a source to one calendar year.
- `dateNote`: explanation or scope of the date, e.g. main festival weekend only.
- `localHoliday`: explicit local classification, never included in the nationwide holiday filter.

The `holidayCalendars` object stores the source link and legal classifications
by year. Add a new year's classifications from its official proclamation;
do not copy the 2027 classifications into future years without verification.
Fixed-date observances continue to recur separately from their legal status.

## Run locally (optional)

Clone or download this repository and open `index.html` in your browser. No server, build command, API key, Python, Node.js, or framework is needed.

For deployment on Netlify, use the directory containing `index.html` as the publish directory and leave the build command empty.

## Automated checks

Run the date and data regression tests with Node.js 18 or newer:

```sh
node --test tests/*.test.js
```

The website still has no Node.js runtime dependency.

## Source files

- index.html — page structure
- style.css — responsive design, palette, and celebration animations
- theme.js — daylight schedule and contrast-aware palette calculations
- events.js — event data and annual schedules
- countdown.js — Philippine-time date and countdown logic
- script.js — dashboard rendering, filters, modal, and live updates
- images/favicon.ico — original favicon
- tests/calendar.test.js — date, filter, and event-data regression checks
- tests/dashboard.test.js — simulated dashboard interactions and seasonal rendering
- LICENSE — original MIT license

This is a personal directory, not a comprehensive official holiday calendar.
Google Maps links open externally, and dates and holiday classifications should
be verified before planning. The original MIT license is retained.

## Creator

Created by [Louie Rosero](https://github.com/louierosero). Made with curiosity in the Philippines.

## License

This project is licensed under the [MIT License](LICENSE).
