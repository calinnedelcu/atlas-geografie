/* Progres local (localStorage) + utilitare */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const Store = {
  _g(k, d) { try { const v = localStorage.getItem("geo_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  _s(k, v) { try { localStorage.setItem("geo_" + k, JSON.stringify(v)); } catch (e) {} },
  /* statistici pe element: {"set:id":{o:ok,b:bad,t:ultima}} */
  stats() { return this._g("stats", {}); },
  rec(set, id, ok) {
    const s = this.stats(); const k = set + "|" + id; const e = s[k] || { o: 0, b: 0 };
    ok ? e.o++ : e.b++; e.t = Date.now(); s[k] = e; this._s("stats", s);
  },
  mastery(set) { /* % elemente cu mai multe corecte decât greșite */
    const s = this.stats(); let tot = 0, good = 0; const pre = set + "|";
    for (const k in s) if (k.startsWith(pre)) { tot++; if (s[k].o > s[k].b) good++; }
    return { tot, good };
  },
  weak(limit = 12) {
    const s = this.stats(); const arr = [];
    for (const k in s) { const e = s[k]; if (e.b > e.o || (e.b > 0 && e.b >= e.o)) arr.push([k, e.b - e.o, e]); }
    return arr.sort((a, b) => b[1] - a[1]).slice(0, limit).map(x => x[0]);
  },
  hist() { return this._g("hist", []); },
  addHist(r) { const h = this.hist(); h.unshift(r); this._s("hist", h.slice(0, 30)); },
  best(k) { return this._g("best_" + k, 0); },
  setBest(k, v) { if (v > this.best(k)) this._s("best_" + k, v); },
  opts() { return Object.assign({ n: 10 }, this._g("opts", {})); },
  setOpts(o) { this._s("opts", Object.assign(this.opts(), o)); },
  get(k, d) { return this._g(k, d); }, set(k, v) { this._s(k, v); },
  reset() { Object.keys(localStorage).filter(k => k.startsWith("geo_")).forEach(k => localStorage.removeItem(k)); }
};

function confetti() {
  const c = document.createElement("div"); c.className = "confetti";
  const cols = ["#e5432c", "#ffc21a", "#0d3350", "#2a7fc1", "#2f9e5a", "#f3c98b"];
  for (let i = 0; i < 70; i++) { const p = document.createElement("i"); p.style.left = Math.random() * 100 + "%"; p.style.background = cols[i % cols.length]; p.style.animationDuration = 2 + Math.random() * 2.2 + "s"; p.style.animationDelay = Math.random() * .5 + "s"; p.style.transform = `rotate(${Math.random() * 360}deg)`; c.appendChild(p); }
  document.body.appendChild(c); setTimeout(() => c.remove(), 5200);
}

/* Iconițe SVG (linie, culoarea textului) */
const ICON = {
  invata: '<path d="M2.5 5.5c3-1.3 6.2-1.3 9.5.8 3.3-2.1 6.5-2.1 9.5-.8v13.5c-3-1.3-6.2-1.3-9.5.8-3.3-2.1-6.5-2.1-9.5-.8zM12 6.3v13.5"/>',
  arata: '<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4"/>',
  marcat: '<path d="M3.5 3.5h7v7h-7zM13.5 3.5h7v7h-7zM3.5 13.5h7v7h-7z"/><path d="M13.5 13.5h7v7h-7z" fill="currentColor"/>',
  oarba: '<path d="M4 20h4L19.5 8.5l-4-4L4 16zM14 6l4 4"/>',
  infinit: '<path d="M12 12c-2.2-2.9-3.9-4.3-6-4.3a4.3 4.3 0 0 0 0 8.6c2.1 0 3.8-1.4 6-4.3zm0 0c2.2 2.9 3.9 4.3 6 4.3a4.3 4.3 0 0 0 0-8.6c-2.1 0-3.8 1.4-6 4.3z"/>',
  match: '<path d="M2.5 6h5M2.5 12h5M2.5 18h5M16.5 6h5M16.5 12h5M16.5 18h5M8.5 6l7 12M8.5 18l7-12"/>',
  hint: '<path d="M9 18h6M10 21.5h4M12 2.5a6.5 6.5 0 0 0-4.2 11.4c.8.7 1.2 1.6 1.2 2.6h6c0-1 .4-1.9 1.2-2.6A6.5 6.5 0 0 0 12 2.5z"/>',
  skip: '<path d="M5 12h13M12.5 6l6 6-6 6"/>',
  back: '<path d="M19 12H6M11.5 6l-6 6 6 6"/>',
  check: '<path d="M4.5 12.5l5 5L20 7"/>',
  cross: '<path d="M6 6l12 12M18 6 6 18"/>',
  zoomin: '<path d="M12 5v14M5 12h14"/>',
  zoomout: '<path d="M5 12h14"/>',
  fit: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
  test: '<path d="M5 3.5h14v17H5zM8.5 8h7M8.5 12h7M8.5 16h4"/>',
  map: '<path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20zM9 4v13.5M15 6.5V20"/>',
  settings: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/>'
};
const icon = (k, cls = "") => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON[k] || ""}</svg>`;

const plainInfo = h => { let t = h.replace(/<h3>[\s\S]*?<\/h3>/, "").replace(/<\/(div|p|li)>/g, " · ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").replace(/(\s*·\s*)+/g, " · ").replace(/^[\s·]+|[\s·]+$/g, ""); if (t.length > 230) t = t.slice(0, t.lastIndexOf(" ", 225)) + "…"; return t; };
