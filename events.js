// PH Yearly Events — event directory.
// Edit this file to add events or update year-specific dates. No build tool needed.
// Fixed dates repeat annually. Movable schedules require confirmed YYYY-MM-DD dates.
// Categories describe the type of event, NOT the official legal holiday classification.

const annualSchedules = {
  // Add verified dates each year, for example:
  // 2027: { chineseNewYear: "2027-MM-DD", atiAtihan: "2027-MM-DD" },
  // For a festival spanning multiple days, supply { start: "YYYY-MM-DD", end: "YYYY-MM-DD" }.
};

const EVENTS = [
  {
    id: "new-year", name: "New Year's Day", month: 1, day: 1, category: "Holiday",
    location: "Nationwide", icon: "🎆", description: "Welcomes the beginning of a new calendar year.",
    greeting: "Happy New Year!", effect: "fireworks"
  },
  {
    id: "black-nazarene", name: "Feast of the Black Nazarene", month: 1, day: 9, category: "Religious",
    location: "Quiapo, Manila", map: "Quiapo Church, Manila, Philippines", icon: "⛪",
    description: "A Catholic devotion honoring the image of the Black Nazarene.",
    greeting: "Feast of the Black Nazarene", effect: "glow"
  },
  {
    id: "ati-atihan", name: "Ati-Atihan Festival", schedule: "atiAtihan", usualMonths: [1], category: "Festival",
    location: "Kalibo, Aklan", map: "Kalibo, Aklan, Philippines", icon: "🥁",
    description: "A festival honoring the Santo Niño, known for street dancing and music.",
    greeting: "Happy Ati-Atihan!", effect: "confetti"
  },
  {
    id: "chinese-new-year", name: "Chinese New Year", schedule: "chineseNewYear", usualMonths: [1, 2], category: "Cultural",
    location: "Nationwide · Binondo, Manila", map: "Binondo, Manila, Philippines", icon: "🏮",
    description: "Marks the beginning of the lunar new year in Chinese-Filipino communities and beyond.",
    greeting: "Happy Lunar New Year!", effect: "lanterns"
  },
  {
    id: "valentines", name: "Valentine's Day", month: 2, day: 14, category: "Occasion",
    location: "Nationwide", icon: "💝", description: "A day celebrating love and affection.",
    greeting: "Happy Valentine's Day!", effect: "hearts"
  },
  {
    id: "pahiyas", name: "Pahiyas Festival", month: 5, day: 15, category: "Festival",
    location: "Lucban, Quezon", map: "Lucban, Quezon, Philippines", icon: "🌾",
    description: "A thanksgiving celebration featuring colorful harvest decorations and kiping.",
    greeting: "Happy Pahiyas Festival!", effect: "confetti"
  },
  {
    id: "independence-day", name: "Independence Day", month: 6, day: 12, category: "Holiday",
    location: "Nationwide", icon: "🇵🇭", description: "Commemorates the proclamation of Philippine independence in 1898.",
    greeting: "Happy Independence Day!", effect: "stars"
  },
  {
    id: "all-saints", name: "All Saints' Day", month: 11, day: 1, category: "Religious",
    location: "Nationwide", icon: "🕯️", description: "A day of remembrance, prayer and visits to cemeteries.",
    greeting: "All Saints' Day", effect: "glow"
  },
  {
    id: "bonifacio", name: "Bonifacio Day", month: 11, day: 30, category: "Holiday",
    location: "Nationwide", icon: "🇵🇭", description: "Commemorates the birth of Andrés Bonifacio.",
    greeting: "Remembering Andrés Bonifacio", effect: "glow"
  },
  {
    id: "immaculate-conception", name: "Feast of the Immaculate Conception", month: 12, day: 8, category: "Religious",
    location: "Nationwide", icon: "⛪", description: "A Catholic feast honoring the Immaculate Conception of Mary.",
    greeting: "Feast of the Immaculate Conception", effect: "glow"
  },
  {
    id: "simbang-gabi", name: "Simbang Gabi", month: 12, day: 16, duration: 9, category: "Religious",
    location: "Nationwide", icon: "⭐", description: "A traditional nine-day series of Masses leading up to Christmas.",
    greeting: "Simbang Gabi is here!", effect: "stars"
  },
  {
    id: "christmas", name: "Christmas Day", month: 12, day: 25, category: "Holiday",
    location: "Nationwide", icon: "🎄", description: "Celebrates the birth of Jesus Christ.",
    greeting: "Merry Christmas!", effect: "sparkles"
  },
  {
    id: "rizal", name: "Rizal Day", month: 12, day: 30, category: "Holiday",
    location: "Nationwide", icon: "🕯️", description: "Commemorates the life and sacrifice of José Rizal.",
    greeting: "Remembering Dr. José Rizal", effect: "glow"
  },
  {
    id: "new-years-eve", name: "New Year's Eve", month: 12, day: 31, category: "Occasion",
    location: "Nationwide", icon: "🎇", description: "Marks the final day of the calendar year.",
    greeting: "Happy New Year's Eve!", effect: "fireworks"
  }
];

if (typeof module !== "undefined" && module.exports) module.exports = { EVENTS, annualSchedules };
