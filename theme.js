// Adaptive Daylight Mode. A fixed Philippine-time schedule, not astronomical sunrise.
const PHTheme = (() => {
  const LIGHT = { bg:"#F5F7FA", card:"#FFFFFF", line:"#DCE3EC", soft:"#E9EFF8", skyTop:"#84C6EF", skyBottom:"#DDF1FF" };
  const DARK  = { bg:"#0F172A", card:"#1E293B", line:"#42516A", soft:"#263449", skyTop:"#101B39", skyBottom:"#344B72" };
  const clamp = x => Math.min(1, Math.max(0, x));
  function daylight(hours) {
    if (hours < 5 || hours >= 19) return { factor: 0, phase:"Night", icon:"☾" };
    if (hours < 7) return { factor: clamp((hours - 5) / 2), phase:"Sunrise", icon:"◐" };
    if (hours < 17) return { factor: 1, phase:"Daylight", icon:"☀" };
    return { factor: clamp((19 - hours) / 2), phase:"Sunset", icon:"◒" };
  }
  const rgb = hex => [1,3,5].map(i => parseInt(hex.slice(i,i+2),16));
  function mix(a,b,t) {
    const aa = rgb(a), bb = rgb(b);
    return "#" + aa.map((v,i) => Math.round(v+(bb[i]-v)*t).toString(16).padStart(2,"0")).join("");
  }
  function luminance(hex) {
    const [r,g,b] = rgb(hex).map(c => {
      const a=c/255;
      return a<=0.04045 ? a/12.92 : ((a+0.055)/1.055)**2.4;
    });
    return .2126*r+.7152*g+.0722*b;
  }
  function contrast(a,b) {
    const l1=luminance(a), l2=luminance(b);
    return (Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05);
  }
  // Preserve readable contrast at intermediate twilight colors as well as the endpoints.
  function readable(background, candidates) {
    for (const color of candidates) if (contrast(background,color)>=4.5) return color;
    return contrast(background,"#000000")>contrast(background,"#FFFFFF") ? "#000000":"#FFFFFF";
  }
  function palette(factor) {
    const p = Object.fromEntries(Object.keys(LIGHT).map(key => [key,mix(DARK[key],LIGHT[key],clamp(factor))]));
    p.ink = readable(p.bg,["#142D4E","#F1F5F9"]);
    p.muted = readable(p.bg,["#475569","#CBD5E1"]);
    p.accent = readable(p.bg,["#2457C5","#93C5FD"]);
    p.cardInk = readable(p.card,["#142D4E","#F1F5F9"]);
    p.cardMuted = readable(p.card,["#475569","#CBD5E1"]);
    p.cardAccent = readable(p.card,["#2457C5","#93C5FD"]);
    p.softInk = readable(p.soft,["#142D4E","#F1F5F9"]);
    return p;
  }
  function apply(mode, hours) {
    const realPhase = daylight(hours);
    const factor = mode === "light" ? 1 : mode === "dark" ? 0 : realPhase.factor;
    const colors = palette(factor);
    const root = document.documentElement;
    for (const [key,value] of Object.entries(colors)) {
      root.style.setProperty("--" + key.replace(/[A-Z]/g,m=>"-"+m.toLowerCase()), value);
    }
    root.style.colorScheme = factor >= .5 ? "light" : "dark";
    root.dataset.appearance = mode;
    root.dataset.phase = realPhase.phase.toLowerCase();
    return { ...realPhase, factor };
  }
  return { daylight, palette, contrast, apply };
})();
if (typeof module !== "undefined" && module.exports) module.exports = PHTheme;
