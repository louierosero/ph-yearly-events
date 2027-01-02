// PH Yearly Events — event directory.
// Edit this file to add events or update year-specific dates. No build tool needed.
// Fixed dates repeat annually. Movable schedules require published YYYY-MM-DD dates.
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
    atiAtihan: { start: "2027-01-07", end: "2027-01-17" }, // Full festival period; culmination on January 17.
    sinulog: { start: "2027-01-16", end: "2027-01-17" }, // Main weekend, not the full activity calendar.
    dinagyang: { start: "2027-01-22", end: "2027-01-24" }, // Main highlights.
    bambooOrgan: { start: "2027-02-14", end: "2027-02-28" },
    moriones: { start: "2027-03-22", end: "2027-03-28" } // DOT tourism listing; local activities may vary.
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
    checked: "2027-01-02",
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



// A geographic area describes the event's main location, not its holiday status.
// The TPB calendar is a general reference (some entries are historical). Do NOT
// turn its old festival dates into current-year countdowns without verification.
const TPB_REFERENCE = {
  title: "Tourism Promotions Board · festival reference calendar",
  url: "https://tpb.gov.ph/tpb-calendar-of-promotions-and-marketing-activities/calendar-of-philippine-festivals-and-monthly-observances-theme/",
  checked: "2027-01-02"
};
const source = (title, url, year) => ({ title, url, checked:"2027-01-02", ...(year ? {year} : {}) });
// Published dates are year-specific and are never automatically reused.
const festival = (id, name, area, location, usualMonths, icon, description, options = {}) => ({
  id, name, category:"Festival", area, location, map:location + ", Philippines",
  ...(options.rule?{}:{schedule:id}), usualMonths, icon, description, sources:[TPB_REFERENCE], ...options
});
const observance = (id, name, month, icon, description, reference) => ({
  id, name, category:"Observance", area:"Nationwide", location:"Nationwide",
  month, wholeMonth:true, icon, description, sources:[reference]
});

EVENTS.push(
  festival("sinulog", "Sinulog Festival", "Visayas", "Cebu City, Cebu", [1], "🥁", "Santo Niño celebrations bring devotional processions, music and dance to Cebu.", {"schedule": "sinulog", "dateNote": "Main weekend, January 16–17; the grand parade is January 17. Other activities take place outside this range.", "sources": [{"title": "eTourism · 2027 main weekend", "url": "https://etourism.e.gov.ph/places/sinulog-festival-2027", "year": 2027, "checked": "2027-01-02"}, {"title": "Sinulog Foundation · 2027 grand parade", "url": "https://www.sinulogfoundationinc.com/festival/2027/", "year": 2027, "checked": "2027-01-02"}], "effect": "confetti"}),
  festival("dinagyang", "Dinagyang Festival", "Visayas", "Iloilo City, Iloilo", [1], "🥁", "Ilonggo groups perform music and intricate dances honoring the Santo Niño.", {"dateNote": "Main festival highlights, rather than the entire season of activities.", "sources": [{"title": "eTourism · Dinagyang 2027", "url": "https://etourism.e.gov.ph/places/dinagyang-festival-2027", "year": 2027, "checked": "2027-01-02"}], "effect": "confetti"}),
  festival("kuyamis", "Kuyamis Festival (local holiday)", "Mindanao", "Misamis Oriental", [1], "🥥", "Celebrates the province’s coconut heritage. The second Friday of January is the local holiday established in law; the full festival program may differ.", {"rule": {"month": 1, "weekday": 5, "nth": 2}, "dateNote": "Second Friday of January: special non-working holiday within Misamis Oriental only. This countdown marks the statutory local holiday, not the full festival.", "sources": [{"title": "Republic Act No. 12275 · official festival and local holiday", "url": "https://elibrary.judiciary.gov.ph//thebookshelf//showdocs/2/99774", "checked": "2027-01-02"}], "localHoliday": "Special non-working holiday in Misamis Oriental only"}),
  festival("pasalamat", "Pasalamat Festival", "Mindanao", "Pagadian City, Zamboanga del Sur", [1], "🎉", "A Santo Niño celebration featuring processions and community festivities."),
  festival("panagbenga", "Panagbenga (Baguio Flower Festival)", "Luzon", "Baguio City, Benguet", [2, 3], "🌸", "Floral artistry, street performances and Cordilleran cultural traditions fill the city.", {"dateNote": "The annual festival season is usually in February. Await the organizer’s exact 2027 program.", "sources": [{"title": "Baguio Flower Festival Foundation · about Panagbenga", "url": "https://www.panagbengaflowerfestival.com/about-us/", "checked": "2027-01-02"}]}),
  festival("paraw-regatta", "Paraw Regatta", "Visayas", "Iloilo City and Guimaras", [2], "⛵", "Traditional outrigger sailboats compete in the waters between Iloilo and Guimaras."),
  festival("bamboo-organ", "International Bamboo Organ Festival", "Luzon", "Las Piñas City, Metro Manila", [2], "🎼", "Concerts and other cultural programs celebrate the historic bamboo pipe organ.", {"schedule": "bambooOrgan", "map": "St. Joseph Parish Church, Las Piñas, Philippines", "sources": [{"title": "Bamboo Organ Foundation · 52nd festival program", "url": "https://bamboo-organ.com/ibof/52nd-2027/", "year": 2027, "checked": "2027-01-02"}]}),
  festival("kalilangan", "Kalilangan Festival", "Mindanao", "General Santos City", [2], "🎭", "Community performances and exhibits celebrate the city’s cultural diversity."),
  festival("tinagba", "Tinagba Festival", "Luzon", "Iriga City, Camarines Sur", [2], "🌾", "A harvest-offering tradition linked to the feast of Our Lady of Lourdes."),
  festival("moriones", "Moriones Festival", "Luzon", "Boac and other towns, Marinduque", [3, 4], "🎭", "Holy Week traditions include masked Roman-centurion figures and religious reenactments.", {"dateNote": "Published Holy Week festival period; individual town schedules may vary.", "sources": [{"title": "eTourism · 2027 festival listing", "url": "https://etourism.e.gov.ph/explore/festivals", "year": 2027, "checked": "2027-01-02"}]}),
  festival("alimango", "Alimango Festival", "Mindanao", "Lala, Lanao del Norte", [3], "🦀", "Celebrates the town’s crab industry and its local food and livelihood traditions."),
  festival("kaamulan", "Kaamulan Festival", "Mindanao", "Malaybalay City, Bukidnon", [2, 3, 4], "🪘", "A gathering celebrating the distinct living traditions of Bukidnon’s seven Indigenous peoples.", {dateNote:"Await the provincial organizer’s program; past dates have varied from February to April.",sources:[source("Provincial Government of Bukidnon · Kaamulan","https://bukidnon.gov.ph/kaamulan-festival/"),source("Philippine Information Agency · April 2026 festival report","https://pia.gov.ph/features/all-set-for-kaamulan-street-dancing-event-featuring-bukidnons-seven-tribes/")]}),
  festival("kadaugan", "Kadaugan sa Mactan", "Visayas", "Lapu-Lapu City, Cebu", [4], "🛡️", "Commemorates the historic Battle of Mactan through local cultural and historical activities.", {"dateNote": "The historical anniversary is April 27; the festival program is year-specific."}),
  festival("masbate-rodeo", "Rodeo Festival", "Luzon", "Masbate City, Masbate", [4], "🐎", "Celebrates Masbate’s ranching heritage and traditions."),
  festival("lami-lamihan", "Lami-Lamihan Festival", "Mindanao", "Lamitan City, Basilan", [6], "🧵", "Showcases Yakan heritage, arts and community traditions.", {dateNote:"Recent celebrations were held in June, not the older April dates in the TPB listing. Await the city’s 2027 program.",sources:[source("Bangsamoro Government · June 2026 festival report","https://bangsamoro.gov.ph/news/latest-news/mtit-basilan-reaffirms-support-to-msmes-tourism-at-lamitans-lami-lamihan-festival/")]}),
  festival("butanding", "Butanding Festival", "Luzon", "Donsol, Sorsogon", [5], "🐋", "A coastal celebration centered on the whale shark and Donsol’s marine heritage."),
  festival("pista-y-dayat", "Pista’y Dayat", "Luzon", "Pangasinan", [5], "🌊", "A seaside thanksgiving celebration recognizing the province’s coastal communities."),
  festival("parada-lechon", "Parada ng mga Lechon", "Luzon", "Balayan, Batangas", [6], "🐖", "A festive parade of decorated roast pigs associated with the feast of St. John the Baptist."),
  festival("pinyasan", "Pinyasan (Pineapple) Festival", "Luzon", "Daet, Camarines Norte", [6], "🍍", "Showcases Daet’s pineapple produce through cultural and community events."),
  festival("naliyagan", "Naliyagan Festival", "Mindanao", "Prosperidad, Agusan del Sur", [6], "🎉", "Celebrates Agusan del Sur’s cultural heritage and provincial founding anniversary."),
  festival("pintados", "Pintados Festival", "Visayas", "Tacloban City, Leyte", [6], "🎨", "Dance performances and body-paint traditions form part of Tacloban’s festival season."),
  festival("sandugo", "Sandugo Festival", "Visayas", "Tagbilaran City, Bohol", [7], "🤝", "Commemorates the historical blood compact between Sikatuna and Legazpi."),
  festival("sublian", "Sublian Festival", "Luzon", "Batangas City, Batangas", [7], "💃", "Highlights the traditional subli dance and the city’s heritage."),
  festival("pagoda", "Pagoda Festival", "Luzon", "Bocaue, Bulacan", [7], "⛵", "Honors the Holy Cross of Wawa with a traditional river procession."),
  festival("kadayawan", "Kadayawan Festival", "Mindanao", "Davao City", [8], "🌺", "A harvest thanksgiving that celebrates Davao’s diverse Indigenous and cultural communities.", {"dateNote": "Usually held in August; wait for the city’s final festival program."}),
  festival("higalaay", "Higalaay Festival", "Mindanao", "Cagayan de Oro City", [8], "🎊", "City fiesta celebrations honor St. Augustine and feature community events."),
  festival("penafrancia", "Peñafrancia Festival", "Luzon", "Naga City, Camarines Sur", [9], "⛪", "Devotees honor Our Lady of Peñafrancia with religious festivities and processions."),
  festival("diyandi-iligan", "Diyandi Festival", "Mindanao", "Iligan City, Lanao del Norte", [9], "🎭", "City celebrations honor St. Michael the Archangel and feature cultural performances."),
  festival("banigan-kawayan", "Banigan-Kawayan Festival", "Visayas", "Basey, Samar", [9], "🧺", "Celebrates local mat weaving and bamboo craftsmanship."),
  festival("masskara", "MassKara Festival", "Visayas", "Bacolod City, Negros Occidental", [10], "🎭", "Smiling masks and street dancing celebrate the spirit of Bacolod.", {"dateNote": "Festival season is in October; await the city’s final schedule."}),
  festival("lanzones", "Lanzones Festival", "Mindanao", "Mambajao, Camiguin", [10], "🍈", "A thanksgiving festival celebrating Camiguin’s lanzones harvest."),
  festival("zamboanga-hermosa", "Zamboanga Hermosa Festival", "Mindanao", "Zamboanga City", [10], "🌺", "Fiesta Pilar celebrations honor Our Lady of the Pillar through cultural and religious events."),
  festival("higantes", "Higantes Festival", "Luzon", "Angono, Rizal", [11], "🎨", "Giant papier-mâché figures parade in a celebration of Angono’s artistic heritage."),
  festival("pintaflores", "Pintaflores Festival", "Visayas", "San Carlos City, Negros Occidental", [11], "🌸", "Floral body art and dancing celebrate the city’s traditions."),
  festival("giant-lantern", "Giant Lantern Festival", "Luzon", "City of San Fernando, Pampanga", [12], "🏮", "Competing giant parols showcase the city’s Christmas lantern-making craftsmanship.", {"dateNote": "Different from the Chinese Lantern Festival. The competition date requires a current organizer announcement."}),
  festival("kamundagan", "Kamundagan Festival", "Luzon", "Naga City, Camarines Sur", [12], "🎄", "Christmas-season performances highlight local Bicolano arts and traditions."),
  festival("sinadya", "Sinadya Festival", "Visayas", "Roxas City, Capiz", [12], "🎉", "City fiesta festivities bring cultural, community and religious activities together."),
  observance("bible-month", "National Bible Month", 1, "📖", "An annual observance encouraging reading and studying the Bible.", source("Proclamation No. 124, s. 2017", "https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/7/73497")),
  observance("arts-month", "National Arts Month", 2, "🎨", "Recognizes Filipino creativity and the country’s artistic traditions.", source("NCCA · Cultural laws / Proclamation No. 683", "https://ncca.gov.ph/about-culture-and-arts/culture-profile/cultural-laws/")),
  observance("womens-month", "National Women’s Month", 3, "💜", "Recognizes women’s contributions and promotes gender equality.", source("Philippine Commission on Women · National Women’s Month", "https://pcw.gov.ph/national-womens-month/")),
  observance("literature-month", "National Literature Month", 4, "📚", "Promotes Philippine literature in the country’s many languages.", source("Proclamation No. 968, s. 2015", "https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/7/61059")),
  observance("heritage-month", "National Heritage Month", 5, "🏛️", "Encourages appreciation and preservation of Philippine heritage.", source("Proclamation No. 439, s. 2003", "https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/7/5685")),
  observance("environment-month", "Philippine Environment Month", 6, "🌱", "Encourages the protection and improvement of the Philippine environment.", source("DILG · Philippine Environment Month", "https://dilg.gov.ph/article/philippine-environment-month-16674")),
  observance("nutrition-month", "Nutrition Month", 7, "🥗", "Promotes awareness of nutrition and public health.", source("Presidential Decree No. 491, s. 1974", "https://issuances-library.senate.gov.ph/executive-issuance/presidential-decree-no-491-s-1974")),
  observance("disaster-resilience-month", "National Disaster Resilience Month", 7, "🛟", "Promotes disaster preparedness, risk reduction and community resilience.", source("Executive Order No. 29, s. 2017", "https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/5/77134")),
  observance("buwan-ng-wika", "Buwan ng Wikang Pambansa", 8, "🗣️", "Celebrates Filipino as the national language and its role in national identity.", source("DILG · Proclamation No. 1041, s. 1997", "https://www.dilg.gov.ph/article/buwan-ng-wikang-pambansa-8685")),
  observance("mana-month", "Maritime and Archipelagic Nation Awareness Month", 9, "🌊", "Promotes awareness of the country's waters, maritime resources and archipelagic identity.", source("Proclamation No. 316, s. 2017", "https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/7/79160")),
  observance("indigenous-peoples-month", "National Indigenous Peoples Month", 10, "🧵", "Recognizes and respects the cultures, rights and contributions of Indigenous peoples.", source("Proclamation No. 1906, s. 2009", "https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/7/36597")),
  observance("childrens-month", "National Children’s Month", 11, "🧒", "Promotes children’s rights, protection and welfare.", source("Republic Act No. 10661", "https://ldr.senate.gov.ph/legislative%2Bissuances/Republic%20Act%20No.%2010661")),
  observance("volunteer-month", "National Volunteer Month", 12, "🤝", "Recognizes volunteers and the Filipino tradition of bayanihan.", source("PNVSCA · National Volunteer Month", "https://pnvsca.gov.ph/?page_id=92")),
  observance("flores-de-mayo", "Flores de Mayo", 5, "🌷", "A Marian devotional tradition observed during May, with local ceremonies and celebrations varying by community.", TPB_REFERENCE)
);

// Existing entries retain their IDs, dates, seasonal effects and legal classifications.
const existingAreas = {"black-nazarene":"Luzon","ati-atihan":"Visayas","pahiyas":"Luzon"};
for (const e of EVENTS) {
  if (!e.area) e.area = existingAreas[e.id] || "Nationwide";
  if (!e.sources) e.sources = [];
}
const findEvent = id => EVENTS.find(e=>e.id===id);
findEvent("black-nazarene").sources = [TPB_REFERENCE];
findEvent("ati-atihan").sources = [
  source("Local reporting on Kalibo's festival dates and planning", "https://kalibo.bomboradyo.com/opening-salvo-it-kalibo-ati-atihan-festival-2027-nakataeana-sa-nobyembre-3-kadungan-it-kalibo-foundation-day/", 2027),
  source("eTourism · main festival weekend", "https://etourism.e.gov.ph/places/ati-atihan-festival-2027", 2027)
];
findEvent("ati-atihan").dateNote = "Full festival period per local planning report; main street festivities are January 15–17.";
findEvent("pahiyas").sources = [source("eTourism · annual May 15 festival", "https://etourism.e.gov.ph/places/pahiyas-festival-2027")];
for (const id of ["chinese-new-years-eve","chinese-new-year","lantern-festival"]) {
  findEvent(id).sources = [source("Hong Kong Observatory · 2027 lunar calendar", "https://www.hko.gov.hk/en/gts/time/calendar/pdf/files/2027e.pdf", 2027)];
}
if (typeof module !== "undefined" && module.exports) module.exports = { EVENTS, annualSchedules, holidayCalendars, TPB_REFERENCE };
