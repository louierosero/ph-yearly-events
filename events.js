// PH Yearly Events — event directory.
// Edit this file to add events or update year-specific dates. No build tool needed.
// Fixed dates repeat annually. Movable schedules require confirmed YYYY-MM-DD dates.
// Categories describe the type of event, NOT the official legal holiday classification.

const annualSchedules = {
  2027: {
    chineseNewYear: "2027-02-06", // Eve (-1 day) and Lantern Festival (+14 days) derive from this date.
    maundyThursday: "2027-03-25",
    goodFriday: "2027-03-26",
    blackSaturday: "2027-03-27",
    nationalHeroesDay: "2027-08-30", // Last Monday of August.
    eidulFitr: null, // Awaiting a separate official proclamation.
    eidulAdha: null, // Awaiting a separate official proclamation.
    atiAtihan: { start: "2027-01-07", end: "2027-01-17" } // Full festival period; culmination on January 17.
  }
  // Add the next year's verified dates here. Multi-day schedules may use
  // { start: "YYYY-MM-DD", end: "YYYY-MM-DD" } with an inclusive end date.
};

// Legal classifications apply ONLY to the year listed. Editorial categories
// remain independent, so religious and cultural events retain their filters.
const holidayCalendars = {
  2027: {
    source: "https://pco.gov.ph/issuances/proclamation-no-1427-declaring-the-regular-holidays-and-special-non-working-days-for-the-year-2027/",
    title: "Proclamation No. 1427, s. 2026",
    classifications: {
      "new-year": "Regular holiday",
      "maundy-thursday": "Regular holiday",
      "good-friday": "Regular holiday",
      "araw-ng-kagitingan": "Regular holiday",
      "labor-day": "Regular holiday",
      "independence-day": "Regular holiday",
      "national-heroes-day": "Regular holiday",
      "bonifacio": "Regular holiday",
      "christmas": "Regular holiday",
      "rizal": "Regular holiday",
      "eidul-fitr": "Regular holiday",
      "eidul-adha": "Regular holiday",
      "chinese-new-year": "Special non-working day",
      "black-saturday": "Special non-working day",
      "ninoy-aquino-day": "Special non-working day",
      "all-saints": "Special non-working day",
      "all-souls": "Special non-working day",
      "immaculate-conception": "Special non-working day",
      "christmas-eve": "Special non-working day",
      "new-years-eve": "Special non-working day",
      "edsa-anniversary": "Special working day"
    }
  }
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
    id: "chinese-new-years-eve", name: "Chinese New Year's Eve", schedule: "chineseNewYear", offsetDays: -1, usualMonths: [1, 2], category: "Cultural",
    location: "Nationwide · Binondo, Manila", map: "Binondo, Manila, Philippines", icon: "🏮",
    description: "Families prepare for the Lunar New Year with reunion meals, traditions and wishes for a prosperous year ahead.",
    greeting: "Happy Chinese New Year's Eve!", effect: "lanterns"
  },
  {
    id: "chinese-new-year", name: "Chinese New Year", schedule: "chineseNewYear", usualMonths: [1, 2], category: "Cultural",
    location: "Nationwide · Binondo, Manila", map: "Binondo, Manila, Philippines", icon: "🏮",
    description: "Marks the beginning of the lunar new year in Chinese-Filipino communities and beyond.",
    greeting: "Gong Xi Fa Cai!", effect: "lunar-celebration"
  },
  {
    id: "lantern-festival", name: "Lantern Festival", schedule: "chineseNewYear", offsetDays: 14, usualMonths: [2, 3], category: "Cultural",
    location: "Chinese-Filipino communities", map: "Binondo, Manila, Philippines", icon: "🏮",
    description: "The fifteenth day of the first lunar month traditionally closes the Spring Festival with lanterns, riddles and family gatherings. Local celebrations vary.",
    greeting: "Happy Lantern Festival!", effect: "lanterns"
  },
  {
    id: "valentines", name: "Valentine's Day", month: 2, day: 14, category: "Occasion",
    location: "Nationwide", icon: "💝", description: "A day celebrating love and affection.",
    greeting: "Happy Valentine's Day!", effect: "hearts"
  },
  {
    id: "edsa-anniversary", name: "EDSA People Power Revolution Anniversary", month: 2, day: 25, category: "Holiday",
    location: "Nationwide · EDSA, Metro Manila", map: "EDSA People Power Monument, Quezon City, Philippines", icon: "🕊️",
    description: "Remembers the 1986 People Power Revolution and the Filipinos who stood together for democracy.",
    greeting: "Remembering People Power", effect: "glow"
  },
  {
    id: "maundy-thursday", name: "Maundy Thursday", schedule: "maundyThursday", usualMonths: [3, 4], category: "Religious",
    location: "Nationwide", icon: "⛪", description: "A Holy Week observance commemorating the Last Supper, traditionally marked by prayer and Visita Iglesia.",
    greeting: "A blessed Maundy Thursday", effect: "glow"
  },
  {
    id: "good-friday", name: "Good Friday", schedule: "goodFriday", usualMonths: [3, 4], category: "Religious",
    location: "Nationwide", icon: "✝️", description: "A solemn Christian observance remembering the crucifixion of Jesus Christ.",
    greeting: "A peaceful Good Friday", effect: "glow"
  },
  {
    id: "black-saturday", name: "Black Saturday", schedule: "blackSaturday", usualMonths: [3, 4], category: "Religious",
    location: "Nationwide", icon: "🕯️", description: "A day of quiet reflection and anticipation of Easter Sunday during Holy Week.",
    greeting: "A peaceful Black Saturday", effect: "glow"
  },
  {
    id: "araw-ng-kagitingan", name: "Araw ng Kagitingan", month: 4, day: 9, category: "Holiday",
    location: "Nationwide · Bataan", map: "Mount Samat National Shrine, Pilar, Bataan, Philippines", icon: "🇵🇭",
    description: "The Day of Valor honors the courage and sacrifice of Filipino and Allied defenders during World War II.",
    greeting: "Honoring our heroes", effect: "glow"
  },
  {
    id: "labor-day", name: "Labor Day", month: 5, day: 1, category: "Holiday",
    location: "Nationwide", icon: "🛠️", description: "Recognizes the contributions, rights and dignity of Filipino workers.",
    greeting: "Happy Labor Day!", effect: "stars"
  },
  {
    id: "eidul-fitr", name: "Eidul Fitr (Eid al-Fitr)", schedule: "eidulFitr", category: "Religious",
    location: "Nationwide", icon: "🌙", description: "Marks the end of Ramadan with prayers, charity and gatherings.",
    greeting: "Eid Mubarak!", effect: "stars"
  },
  {
    id: "eidul-adha", name: "Eidul Adha (Eid al-Adha)", schedule: "eidulAdha", category: "Religious",
    location: "Nationwide", icon: "🌙", description: "The Festival of Sacrifice is observed through worship, generosity and community gatherings.",
    greeting: "Eid Mubarak!", effect: "stars"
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
    id: "ninoy-aquino-day", name: "Ninoy Aquino Day", month: 8, day: 21, category: "Holiday",
    location: "Nationwide", icon: "🎗️", description: "Commemorates Benigno Aquino Jr. and his role in the country's struggle for democracy.",
    greeting: "Remembering Ninoy Aquino", effect: "glow"
  },
  {
    id: "national-heroes-day", name: "National Heroes Day", schedule: "nationalHeroesDay", usualMonths: [8], category: "Holiday",
    location: "Nationwide", icon: "🇵🇭", description: "Honors Philippine heroes, known and unsung, for their contributions to the nation's freedom. Traditionally observed on the last Monday of August.",
    greeting: "Honoring our national heroes", effect: "glow"
  },
  {
    id: "all-saints", name: "All Saints' Day", month: 11, day: 1, category: "Religious",
    location: "Nationwide", icon: "🕯️", description: "A day of remembrance, prayer and visits to cemeteries.",
    greeting: "All Saints' Day", effect: "glow"
  },
  {
    id: "all-souls", name: "All Souls' Day", month: 11, day: 2, category: "Religious",
    location: "Nationwide", icon: "🕯️", description: "A day of prayer and remembrance for departed loved ones, often observed with family visits to cemeteries.",
    greeting: "Remembering our loved ones", effect: "glow"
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
    id: "christmas-eve", name: "Christmas Eve", month: 12, day: 24, category: "Occasion",
    location: "Nationwide", icon: "⭐", description: "The evening before Christmas, traditionally celebrated with family gatherings, Mass and Noche Buena.",
    greeting: "Merry Christmas Eve!", effect: "sparkles"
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

if (typeof module !== "undefined" && module.exports) module.exports = { EVENTS, annualSchedules, holidayCalendars };
