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
  const cols = ["#e4604f", "#e8a838", "#1c8a8c", "#2a7fc1", "#3a9d5d", "#b78bd0"];
  for (let i = 0; i < 70; i++) { const p = document.createElement("i"); p.style.left = Math.random() * 100 + "%"; p.style.background = cols[i % cols.length]; p.style.animationDuration = 2 + Math.random() * 2.2 + "s"; p.style.animationDelay = Math.random() * .5 + "s"; p.style.transform = `rotate(${Math.random() * 360}deg)`; c.appendChild(p); }
  document.body.appendChild(c); setTimeout(() => c.remove(), 5200);
}
