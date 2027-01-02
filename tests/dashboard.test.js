// Lightweight rendering smoke tests, no DOM dependencies. These validate the
// dashboard's generated markup and event handler wiring, not browser layout.
const {test} = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const source = name=>fs.readFileSync(path.join(__dirname,"..",name),"utf8");
function load(preview) {
  class Element {
    constructor(id){this.id=id;this.value="";this.innerHTML="";this.textContent="";this.hidden=false;this.disabled=false;this.options=[];this.events={};this.style={setProperty(){}};this.dataset={};this.classList={toggle(){}};}
    add(option){this.options.push(option);}
    addEventListener(name,fn){this.events[name]=fn;}
    fire(name){this.events[name]?.({target:this});}
    focus(){}
    showModal(){this.open=true;}
    close(){this.open=false;this.events.close?.();}
    querySelector(sel){return sel===".feature-kicker" && this.innerHTML.includes("feature-kicker") ? {} : null;}
    querySelectorAll(){return [];}
  }
  const els=new Map();
  const $=id=>{if(!els.has(id))els.set(id,new Element(id));return els.get(id);};
  const listeners={};
  const document={getElementById:$,documentElement:new Element("root"),addEventListener:(n,f)=>{listeners[n]=f;},querySelectorAll:()=>[]};
  class Option {constructor(text,value=text){this.text=text;this.value=String(value);}}
  const ctx=vm.createContext({document,location:{search:"?preview="+preview},URLSearchParams,Option,
    localStorage:{getItem(){return null;},setItem(){}},setInterval(){},console});
  for (const file of ["theme.js","events.js","countdown.js","script.js"]) vm.runInContext(source(file),ctx,{filename:file});
  function select(id,value){$(id).value=value;$(id).fire(id==="search"?"input":"change");}
  function count(){return ($("events").innerHTML.match(/<article class=/g)||[]).length;}
  function details(id,year=2027){listeners.click({target:{closest(){return {dataset:{id,year:String(year)},isConnected:true,focus(){}};}}});}
  return {$,select,count,details};
}
test("directory first page, load more, combined filters, reset and source modal",()=>{
  const { $, select, count, details }=load("2027-01-02T12:00");
  assert.equal(count(),12);
  assert.match($("result-count").textContent,/12 of 79/);
  assert.match($("featured").innerHTML,/Next upcoming event/);
  assert.match($("featured").innerHTML,/Ati-Atihan/);
  assert.ok(!$("featured").innerHTML.includes("National Bible Month"));
  assert.match($("monthly").innerHTML,/Awaiting exact dates/);
  $("load-more").fire("click");assert.equal(count(),24);
  select("category","Festival");select("area","Luzon");select("status-filter","tba");select("month","2");
  assert.match($("events").innerHTML,/Panagbenga/);
  assert.ok(!$("events").innerHTML.includes("data-until"));
  select("search","panagbenga");assert.equal(count(),1);assert.equal($("directory-more").hidden,true);
  details("panagbenga");
  assert.ok($("details").open);
  assert.match($("detailbody").innerHTML,/Baguio Flower Festival Foundation/);
  assert.match($("detailbody").innerHTML,/Exact date to be announced/);
  $("close").fire("click");assert.equal($("details").open,false);
  $("reset-filters").fire("click");assert.equal(count(),12);
  $("explore-month").fire("click");assert.equal($("month").value,"1");
  assert.match($("result-count").textContent,/8 of 8/);
  select("search","zzzz");assert.match($("events").innerHTML,/No events match/);
});
test("seasonal features remain visible and month-long observances do not replace them",()=>{
  for(const [preview,word] of [
    ["2027-02-05T18:00","Chinese New Year Countdown"],["2027-02-06T12:00","Fire Goat"],
    ["2027-12-24T18:00","Noche Buena Countdown"],["2027-12-31T23:59","Let's welcome 2028"]
  ]){
    const {$}=load(preview);assert.ok($("featured").innerHTML.includes(word.replace("'","&#39;")),word);
  }
});
test("published festival detail shows source, location link and date countdown",()=>{
  const {$,details}=load("2027-01-02T12:00");
  details("sinulog");
  assert.match($("detailbody").innerHTML,/Sinulog Foundation/);
  assert.match($("detailbody").innerHTML,/View location on Google Maps/);
  assert.match($("detailbody").innerHTML,/data-until/);
  details("kuyamis");
  assert.match($("detailbody").innerHTML,/not a nationwide holiday/);
});
