const {test} = require("node:test");
const assert = require("node:assert/strict");
const C = require("../countdown");
const {EVENTS,annualSchedules,holidayCalendars} = require("../events");
const theme = require("../theme");
const recordsFor = year => EVENTS.map(event=>C.occurrence(event,year,annualSchedules));
const get = (id,year=2027) => C.occurrence(EVENTS.find(e=>e.id===id),year,annualSchedules);
const jan2 = C.parseDate("2027-01-02");
const filter = (f,now=jan2,year=2027) => C.filterRecords(recordsFor(year),f,now,year,holidayCalendars[year]?.classifications);
test("directory contains 79 unique, well-formed records and all months",()=>{
  assert.equal(EVENTS.length,79);
  assert.equal(new Set(EVENTS.map(e=>e.id)).size,79);
  for (const e of EVENTS) {
    assert.ok(e.name && e.description && e.location && e.category && e.icon);
    assert.ok(["Nationwide","Luzon","Visayas","Mindanao"].includes(e.area));
    assert.ok(e.sources.every(source=>source.url.startsWith("https://")&&source.title));
  }
  for(let m=1;m<=12;m++) assert.ok(recordsFor(2027).some(r=>C.matchesMonth(r,2027,m)));
});
test("all newly scheduled 2027 festivals resolve correctly; dates are inclusive",()=>{
  for(const [id,start,end] of [
    ["sinulog","2027-01-16","2027-01-18"],["dinagyang","2027-01-22","2027-01-25"],
    ["bamboo-organ","2027-02-14","2027-03-01"],["moriones","2027-03-22","2027-03-29"]
  ]) {
    const r=get(id);
    assert.equal(r.start,C.parseDate(start));
    assert.equal(r.end,C.parseDate(end));
    assert.equal(C.state(r,r.start-1),"upcoming");
    assert.equal(C.state(r,r.start),"active");
    assert.equal(C.state(r,r.end-1),"active");
    assert.equal(C.state(r,r.end),"completed");
    assert.equal(get(id,2028).start,null);
  }
});
test("Kuyamis local holiday follows second Friday; not nationwide",()=>{
  assert.equal(get("kuyamis").start,C.parseDate("2027-01-08"));
  assert.equal(get("kuyamis",2028).start,C.parseDate("2028-01-14"));
  assert.ok(!holidayCalendars[2027].classifications.kuyamis);
  assert.ok(get("kuyamis").event.localHoliday);
});
test("month-long observances handle leap years and do not take over featured panel",()=>{
  const feb=get("arts-month",2028);
  assert.equal(C.duration(feb),29);
  assert.equal(feb.end,C.parseDate("2028-03-01"));
  assert.equal(get("bible-month").end,C.parseDate("2027-02-01"));
  assert.equal(get("volunteer-month").end,C.parseDate("2028-01-01"));
  assert.equal(C.featuredEligible(feb),false);
  assert.equal(C.featuredEligible(get("christmas-eve")),true);
  assert.equal(C.featuredEligible(get("kaamulan")),false);
});
test("TBA stays in its usual month(s) and never produces a countdown",()=>{
  const r=get("panagbenga");
  assert.equal(r.start,null); assert.equal(r.end,null);
  assert.equal(C.state(r,jan2),"tba");
  assert.match(C.dateLabel(r),/Date TBA/);
  assert.equal(C.matchesMonth(r,2027,2),true);
  assert.equal(C.matchesMonth(r,2027,10),false);
  assert.equal(C.overlapsMonth(r,2027,2),false);
  assert.equal(filter({status:"tba"}).length,34);
});
test("filters combine location, status, category, month, search; accents ignored",()=>{
  assert.equal(filter({search:"penafrancia"})[0].event.id,"penafrancia");
  assert.deepEqual(filter({search:"bamboo organ",month:2,area:"Luzon",category:"Festival",status:"upcoming"}).map(r=>r.event.id),["bamboo-organ"]);
  assert.equal(filter({search:"noeventzzxyz"}).length,0);
  assert.equal(filter({month:2,area:"Luzon",status:"tba"}).some(r=>r.event.id==="panagbenga"),true);
  assert.equal(filter({status:"active"}).some(r=>r.event.id==="bible-month"),true);
  assert.equal(filter({status:"completed"}).some(r=>r.event.id==="new-year"),true);
});
test("national holiday filter includes all 21 classifications, but no local holiday",()=>{
  const list=filter({category:"national-holiday"});
  assert.equal(list.length,21);
  assert.ok(list.some(r=>r.event.id==="chinese-new-year"));
  assert.ok(list.some(r=>r.event.id==="eidul-fitr"&&r.start===null));
  assert.ok(!list.some(r=>r.event.id==="kuyamis"));
  assert.equal(filter({category:"national-holiday"},jan2,2028).length,0);
});
test("existing seasonal celebrations, lunar zodiac and time-zone behavior retained",()=>{
  assert.equal(C.parts(new Date("2027-01-01T16:00:00Z")).day,2);
  assert.equal(get("chinese-new-years-eve").start,C.parseDate("2027-02-05"));
  assert.equal(get("chinese-new-year").start,C.parseDate("2027-02-06"));
  assert.equal(get("lantern-festival").start,C.parseDate("2027-02-20"));
  assert.equal(C.zodiacForYear(2027).label,"Year of the Fire Goat");
  assert.equal(get("christmas-eve").end,get("christmas").start);
  assert.equal(get("new-years-eve").end,get("new-year",2028).start);
  assert.equal(C.duration(get("ati-atihan")),11);
  assert.equal(C.duration(get("simbang-gabi")),9);
  assert.equal(get("eidul-fitr").start,null);
});
test("daylight phase and contrast remain intact",()=>{
  assert.equal(theme.daylight(6).phase,"Sunrise");
  assert.equal(theme.daylight(12).phase,"Daylight");
  assert.equal(theme.daylight(18).phase,"Sunset");
  assert.equal(theme.daylight(23).phase,"Night");
  for(let i=0;i<=20;i++){
    const p=theme.palette(i/20);
    for(const [a,b] of [[p.ink,p.bg],[p.cardInk,p.card],[p.cardMuted,p.card],[p.cardAccent,p.card],[p.softInk,p.soft]]) assert.ok(theme.contrast(a,b)>=4.5);
  }
});
