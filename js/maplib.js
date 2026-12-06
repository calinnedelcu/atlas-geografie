/* Motor de hărți SVG: zoom/pan, straturi, etichete fără suprapuneri, evidențiere, click */
const NS = "http://www.w3.org/2000/svg";
function el(tag, attrs, parent) {
  const e = document.createElementNS(NS, tag);
  if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}

class GeoMap {
  constructor(host, W, H, opts = {}) {
    this.host = host; this.W = W; this.H = H; this.opts = opts;
    this.k = 1; this.tx = 0; this.ty = 0; this.minK = 1; this.maxK = 16;
    this.items = new Map(); this.scaled = []; this.labels = []; this.pos = {};
    host.classList.add("mapwrap"); if (opts.static) host.classList.add("static");
    host.innerHTML = ""; host.style.setProperty("--ar", (W / H).toFixed(4));
    this.svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "map", preserveAspectRatio: opts.slice ? "xMidYMid slice" : "xMidYMid meet" }, host);
    const defs = el("defs", {}, this.svg);
    defs.innerHTML = `<linearGradient id="seaG" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#b4d9f0"/><stop offset="1" stop-color="#93c4e6"/></linearGradient>
      <pattern id="relH" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="5" height="5" fill="#dcc497"/><line x1="0" y1="0" x2="0" y2="5" stroke="#c9ab78" stroke-width="1.6"/></pattern>`;
    el("rect", { x: -W, y: -H, width: W * 3, height: H * 3, fill: "url(#seaG)", class: "seabg" }, this.svg);
    this.vp = el("g", { class: "vp" }, this.svg);
    this.layers = {};
    if (!opts.static) {
      this.tip = document.createElement("div"); this.tip.className = "maptip"; host.appendChild(this.tip);
      const ctl = document.createElement("div"); ctl.className = "mapctl";
      ctl.innerHTML = `<button data-z="in" title="Mărește" aria-label="Mărește">${icon("zoomin")}</button><button data-z="out" title="Micșorează" aria-label="Micșorează">${icon("zoomout")}</button><button data-z="reset" title="Toată harta" aria-label="Toată harta">${icon("fit")}</button>`;
      host.appendChild(ctl);
      ctl.addEventListener("click", e => {
        const b = e.target.closest("button"); if (!b) return;
        if (b.dataset.z === "in") this.zoomAt(this.W / 2, this.H / 2, 1.7, true);
        else if (b.dataset.z === "out") this.zoomAt(this.W / 2, this.H / 2, 1 / 1.7, true);
        else this.reset(true);
      });
      this._bind();
    }
  }
  layer(name) { if (!this.layers[name]) this.layers[name] = el("g", { class: "L-" + name }, this.vp); return this.layers[name]; }
  /* linii de apă de-a lungul coastei (ca în atlase): 3 contururi albe, tot mai late, sub uscat */
  coast(ds) {
    const d = ds.join(""); const g = el("g", { class: "L-coast" }); this.vp.insertBefore(g, this.vp.firstChild);
    [[16, .16], [9.5, .26], [4, .5]].forEach(([w, o]) => el("path", { d, fill: "none", stroke: "#fff", "stroke-opacity": o, "stroke-width": w, "stroke-linejoin": "round", "vector-effect": "non-scaling-stroke" }, g));
  }
  _reg(id, key, node) {
    let it = this.items.get(id); if (!it) { it = { paths: [], dots: [], labels: [], groups: [] }; this.items.set(id, it); }
    it[key].push(node);
  }
  /* --- elemente --- */
  addShape(id, d, layer, cls) { const p = el("path", { d, class: "shp " + (cls || ""), "fill-rule": "evenodd", "data-id": id }, this.layer(layer)); this._reg(id, "paths", p); return p; }
  addLine(id, d, layer, cls) {
    const g = el("g", { class: "lineg " + (cls || ""), "data-id": id }, this.layer(layer));
    el("path", { d, class: "halo", fill: "none" }, g);
    const vis = el("path", { d, class: "ln", fill: "none" }, g);
    el("path", { d, class: "hit", fill: "none" }, g);
    this._reg(id, "paths", vis); this._reg(id, "groups", g); return g;
  }
  addSeg(id, x1, y1, x2, y2, layer, cls) {
    const d = `M${x1},${y1}L${x2},${y2}`;
    const g = this.addLine(id, d, layer, "seg " + (cls || "")); this.pos[id] = [(x1 + x2) / 2, (y1 + y2) / 2]; return g;
  }
  addDot(id, x, y, r, layer, cls, hitR) {
    const g = el("g", { class: "dotg " + (cls || ""), "data-id": id, transform: `translate(${x},${y})` }, this.layer(layer));
    const hit = el("circle", { r: hitR || r * 2.6, class: "hit" }, g);
    const c = el("circle", { r, class: "dt" }, g);
    g._base = r; g._hitBase = hitR || r * 2.6; g._c = c; g._h = hit; g._x = x; g._y = y;
    this.scaled.push(g); this._reg(id, "dots", g); this.pos[id] = this.pos[id] || [x, y];
    return g;
  }
  /* etichetă cu prioritate; se ascunde dacă se suprapune */
  addLabel(id, text, x, y, size, prio = 0, cls = "") {
    const t = el("text", { x, y, class: "lbl " + cls, "data-for": id, "text-anchor": "middle", "dominant-baseline": "central" }, this.layer("labels"));
    t.textContent = text; const L = { t, id, text, x, y, size, prio, on: true, cw: /\bup\b/.test(cls) ? .64 : .5 }; this.labels.push(L); this._reg(id, "labels", t);
    return L;
  }
  /* etichetele cu keep (repere, ex. „Dunărea” la afluenți) rămân și când jocul șterge etichetele */
  clearLabels() { this.labels.forEach(l => { if (!l.keep) l.t.remove(); }); this.labels = this.labels.filter(l => l.keep); this.items.forEach(it => it.labels = it.labels.filter(t => this.labels.some(l => l.t === t))); }
  relayout() {
    const s = Math.pow(this.k, -0.85); const placed = [];
    const sorted = this.labels.slice().sort((a, b) => b.prio - a.prio);
    for (const L of sorted) {
      const fs = L.size * s; L.t.style.fontSize = fs + "px";
      /* etichetă deasupra unei forme mici (insule mici), ca să nu o acopere */
      if (L.top != null) { L.y = L.top - fs * 0.75; L.t.setAttribute("y", L.y); }
      if (L.force) { L.t.style.display = ""; continue; }
      const w = L.text.length * fs * L.cw + 5 * s, h = fs * 1.15;
      const b = [L.x - w / 2, L.y - h / 2, L.x + w / 2, L.y + h / 2];
      const hit = placed.some(p => !(b[2] < p[0] || b[0] > p[2] || b[3] < p[1] || b[1] > p[3]));
      L.t.style.display = hit || this.labelsOff ? "none" : ""; if (!hit) placed.push(b);
    }
  }
  /* --- stări --- */
  fill(id, color) { const it = this.items.get(id); if (it) it.paths.forEach(p => p.style.fill = color || ""); }
  fillAll(fn) { for (const [id, it] of this.items) { const c = fn(id); if (c !== undefined) it.paths.forEach(p => { if (p.classList.contains("shp")) p.style.fill = c; }); } }
  cls(id, name, on = true) { const it = this.items.get(id); if (!it) return; [...it.paths, ...it.dots, ...it.labels, ...it.groups].forEach(n => n.classList.toggle(name, on)); }
  clearCls(...names) { names.forEach(name => this.vp.querySelectorAll("." + name).forEach(n => n.classList.remove(name))); }
  show(layer, on) { if (this.layers[layer]) this.layers[layer].style.display = on ? "" : "none"; }
  center(id) {
    if (this.pos[id]) return this.pos[id];
    const it = this.items.get(id); if (!it) return null;
    const n = it.groups[0] || it.paths[0] || it.dots[0]; if (!n) return null;
    if (it.groups[0]) { const p = it.groups[0].querySelector(".ln"); try { const L = p.getTotalLength(); const q = p.getPointAtLength(L / 2); return (this.pos[id] = [q.x, q.y]); } catch (e) { } }
    const b = n.getBBox(); return [b.x + b.width / 2, b.y + b.height / 2];
  }
  bbox(id) {
    const it = this.items.get(id); if (!it) return null; let b = null;
    [...it.paths, ...it.dots].forEach(n => { let bb; try { bb = n.getBBox(); } catch (e) { return; } let x = bb.x, y = bb.y; if (n._x !== undefined) { x += n._x; y += n._y; } const r = { x0: x, y0: y, x1: x + bb.width, y1: y + bb.height }; b = b ? { x0: Math.min(b.x0, r.x0), y0: Math.min(b.y0, r.y0), x1: Math.max(b.x1, r.x1), y1: Math.max(b.y1, r.y1) } : r; });
    return b;
  }
  /* --- transformare --- */
  _apply() {
    this.vp.setAttribute("transform", `translate(${this.tx},${this.ty}) scale(${this.k})`);
    const s = Math.pow(this.k, -0.85);
    for (const n of this.scaled) { n._c.setAttribute("r", n._base * s); n._h.setAttribute("r", n._hitBase * s); }
    clearTimeout(this._rl); if (this.labels.length) { this.labels.forEach(L => L.t.style.fontSize = (L.size * s) + "px"); this._rl = setTimeout(() => this.relayout(), 90); }
    if (this.layers.fx) this.layers.fx.querySelectorAll(".pulse").forEach(g => g.querySelectorAll("circle").forEach(c => c.setAttribute("r", 9 * s)));
  }
  _clamp() { const k = this.k; this.tx = Math.min(0, Math.max(this.W - this.W * k, this.tx)); this.ty = Math.min(0, Math.max(this.H - this.H * k, this.ty)); }
  zoomAt(x, y, f, anim) {
    const nk = Math.min(this.maxK, Math.max(this.minK, this.k * f)); const ff = nk / this.k;
    const tx = x - (x - this.tx) * ff, ty = y - (y - this.ty) * ff;
    if (anim) this._tween(nk, tx, ty); else { this.k = nk; this.tx = tx; this.ty = ty; this._clamp(); this._apply(); }
  }
  reset(anim) { if (anim) this._tween(1, 0, 0); else { this.k = 1; this.tx = 0; this.ty = 0; this._apply(); } }
  _tween(k, tx, ty, D = 450) {
    const s = { k: this.k, tx: this.tx, ty: this.ty }; const t0 = performance.now();
    const fin = { k, tx, ty }; const tmp = { k: this.k, tx: this.tx, ty: this.ty }; this.k = k; this.tx = tx; this.ty = ty; this._clamp(); fin.tx = this.tx; fin.ty = this.ty; Object.assign(this, tmp);
    const ease = t => 1 - Math.pow(1 - t, 3);
    const step = now => { const t = Math.min(1, (now - t0) / D), e = ease(t); this.k = s.k + (fin.k - s.k) * e; this.tx = s.tx + (fin.tx - s.tx) * e; this.ty = s.ty + (fin.ty - s.ty) * e; this._apply(); if (t < 1) this._raf = requestAnimationFrame(step); };
    cancelAnimationFrame(this._raf); this._raf = requestAnimationFrame(step);
  }
  focusBox(x, y, w, h, instant) {
    const k = Math.min(this.maxK, Math.max(1, Math.min(this.W / w, this.H / h)));
    const tx = this.W / 2 - x * k, ty = this.H / 2 - y * k;
    if (instant) { this.k = k; this.tx = tx; this.ty = ty; this._clamp(); this._apply(); } else this._tween(k, tx, ty);
  }
  focusId(id, minW = 160, instant) {
    const b = this.bbox(id); if (!b) return;
    const w = Math.max(minW, (b.x1 - b.x0) * 1.8), h = Math.max(minW * this.H / this.W, (b.y1 - b.y0) * 1.8);
    this.focusBox((b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, w, h, instant);
  }
  focusMany(ids, instant) {
    let b = null; ids.forEach(id => { const r = this.bbox(id); if (!r) return; b = b ? { x0: Math.min(b.x0, r.x0), y0: Math.min(b.y0, r.y0), x1: Math.max(b.x1, r.x1), y1: Math.max(b.y1, r.y1) } : r; });
    if (b) this.focusBox((b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, Math.max(160, (b.x1 - b.x0) * 1.3), Math.max(110, (b.y1 - b.y0) * 1.3), instant);
  }
  pulse(x, y, color) {
    const g = el("g", { transform: `translate(${x},${y})`, class: "pulse" }, this.layer("fx")); const s = Math.pow(this.k, -0.85);
    for (let i = 0; i < 3; i++) el("circle", { r: 9 * s, class: "pr", style: `animation-delay:${i * .45}s;` + (color ? `stroke:${color}` : "") }, g);
    return g;
  }
  badge(x, y, text, cls = "") {
    const g = el("g", { class: "badge " + cls, transform: `translate(${x},${y})` }, this.layer("fx"));
    const c = el("circle", { r: 11, class: "bd" }, g); const t = el("text", { class: "bt", "text-anchor": "middle", "dominant-baseline": "central" }, g); t.textContent = text;
    g._base = 11; g._hitBase = 11; g._c = c; g._h = c; this.scaled.push(g); this._apply();
    const upd = () => { const s = Math.pow(this.k, -0.85); t.style.fontSize = (12 * s) + "px"; }; upd(); g._upd = upd; return g;
  }
  clearFx() { if (this.layers.fx) { this.scaled = this.scaled.filter(n => !n.closest || !n.closest(".L-fx")); this.layers.fx.innerHTML = ""; } }
  toMap(cx, cy) { const pt = this.svg.createSVGPoint(); pt.x = cx; pt.y = cy; const p = pt.matrixTransform(this.vp.getScreenCTM().inverse()); return [p.x, p.y]; }
  /* --- interacțiune --- */
  _bind() {
    const svg = this.svg; const ptrs = new Map(); let moved = 0, startDist = 0, startK = 1, down = false;
    const toView = (cx, cy) => { const r = svg.getBoundingClientRect(); const sc = Math.min(r.width / this.W, r.height / this.H); const ox = (r.width - this.W * sc) / 2, oy = (r.height - this.H * sc) / 2; return [(cx - r.left - ox) / sc, (cy - r.top - oy) / sc]; };
    svg.addEventListener("wheel", e => { e.preventDefault(); const [x, y] = toView(e.clientX, e.clientY); this.zoomAt(x, y, Math.exp(-e.deltaY * 0.0022)); }, { passive: false });
    svg.addEventListener("dblclick", e => { const [x, y] = toView(e.clientX, e.clientY); this.zoomAt(x, y, 2, true); });
    svg.addEventListener("pointerdown", e => { ptrs.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; down = true; if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; startDist = Math.hypot(a[0] - b[0], a[1] - b[1]); startK = this.k; } });
    svg.addEventListener("pointermove", e => {
      const prev = ptrs.get(e.pointerId);
      if (!prev) { this._hover(e); return; }
      if (ptrs.size === 1) {
        const dx = e.clientX - prev[0], dy = e.clientY - prev[1]; moved += Math.abs(dx) + Math.abs(dy);
        if (moved > 6) { const r = svg.getBoundingClientRect(); const sc = Math.min(r.width / this.W, r.height / this.H); this.tx += dx / sc; this.ty += dy / sc; this._clamp(); this._apply(); svg.classList.add("dragging"); this._hideTip(); }
        ptrs.set(e.pointerId, [e.clientX, e.clientY]);
      } else if (ptrs.size === 2) {
        ptrs.set(e.pointerId, [e.clientX, e.clientY]); const [a, b] = [...ptrs.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        const [x, y] = toView((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); moved = 99; this.zoomAt(x, y, (startK * d / startDist) / this.k);
      }
    });
    const up = e => {
      const one = ptrs.size === 1; ptrs.delete(e.pointerId); svg.classList.remove("dragging");
      if (one && moved <= 6 && down) {
        const t = document.elementFromPoint(e.clientX, e.clientY); let n = t && t.closest && t.closest("[data-id]");
        /* în zona de apăsare a unui lac: dacă se suprapun mai multe, alege lacul cel mai apropiat */
        n = this._near(n, e.clientX, e.clientY);
        const id = n ? n.getAttribute("data-id") : null;
        if (this.opts.onClick) this.opts.onClick(id, n, e, this.toMap(e.clientX, e.clientY));
      }
      if (!ptrs.size) down = false;
    };
    svg.addEventListener("pointerup", up); svg.addEventListener("pointercancel", e => ptrs.delete(e.pointerId));
    svg.addEventListener("pointerleave", () => this._hideTip());
  }
  _near(n, cx, cy) {
    if (!n || !n.classList.contains("lakehit")) return n;
    const [mx, my] = this.toMap(cx, cy); let best = 1e9;
    document.elementsFromPoint(cx, cy).filter(x => x.classList && x.classList.contains("lakehit")).forEach(x => {
      const p = this.pos[x.getAttribute("data-id")]; if (!p) return; const d = Math.hypot(p[0] - mx, p[1] - my); if (d < best) { best = d; n = x; }
    });
    return n;
  }
  _hover(e) {
    const t = this._near(e.target.closest && e.target.closest("[data-id]"), e.clientX, e.clientY); const id = t ? t.getAttribute("data-id") : null;
    if (id !== this._hid) { if (this._hid) this.cls(this._hid, "hov", false); this._hid = id; if (id && (!this.opts.hoverable || this.opts.hoverable(id))) this.cls(id, "hov"); }
    const txt = id && this.opts.tip ? this.opts.tip(id) : null;
    if (!txt) { this.tip.style.display = "none"; return; }
    const r = this.host.getBoundingClientRect();
    this.tip.innerHTML = txt; this.tip.style.display = "block";
    const x = e.clientX - r.left + 14, y = e.clientY - r.top + 16;
    this.tip.style.left = Math.min(r.width - this.tip.offsetWidth - 6, x) + "px"; this.tip.style.top = Math.min(r.height - 30, y) + "px";
  }
  _hideTip() { if (this.tip) this.tip.style.display = "none"; if (this._hid) { this.cls(this._hid, "hov", false); this._hid = null; } }
}

/* ---------- Culori de atlas: vecinii nu au aceeași culoare ---------- */
const ATLAS = ["#f3c98b", "#efe08a", "#b9d98f", "#e9b3c8", "#b8c6ea", "#f0a98f", "#a9d8cf", "#d6bde6"];
function atlasColors(ids, nbOf, n = 6) {
  const order = ids.slice().sort((a, b) => nbOf(b).length - nbOf(a).length); const col = {}; const used = new Array(n).fill(0);
  order.forEach(id => { const taken = new Set(nbOf(id).map(x => col[x]).filter(x => x != null)); let best = -1; for (let c = 0; c < n; c++) if (!taken.has(c) && (best < 0 || used[c] < used[best])) best = c; if (best < 0) best = 0; col[id] = best; used[best]++; });
  const out = {}; ids.forEach(id => out[id] = ATLAS[col[id]]); return out;
}
/* vecinătăți din geometrie (vârfuri apropiate), pentru județe */
function adjFromPaths(list, eps = 2.2) {
  const pts = list.map(x => { const a = x.d.match(/-?\d+(\.\d+)?/g).map(Number); const r = []; for (let i = 0; i + 1 < a.length; i += 2) r.push([a[i], a[i + 1]]); return r; });
  const grid = new Map(); const key = (x, y) => Math.floor(x / eps) + "," + Math.floor(y / eps);
  pts.forEach((ps, k) => ps.forEach(([x, y]) => { const kk = key(x, y); if (!grid.has(kk)) grid.set(kk, new Set()); grid.get(kk).add(k); }));
  const cnt = list.map(() => new Map());
  pts.forEach((ps, k) => ps.forEach(([x, y]) => { const gx = Math.floor(x / eps), gy = Math.floor(y / eps); const seen = new Set(); for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { const c = grid.get((gx + dx) + "," + (gy + dy)); if (c) c.forEach(o => { if (o !== k && !seen.has(o)) { seen.add(o); cnt[k].set(o, (cnt[k].get(o) || 0) + 1); } }); } }));
  const adj = {}; list.forEach((x, k) => adj[x.id] = [...cnt[k]].filter(([o, c]) => c >= 3).map(([o]) => list[o].id)); return adj;
}

/* ---------- Constructori ---------- */
let _euCol = null, _roCol = null;
function buildEuropeMap(host, opts = {}) {
  const M = window.MAP_EU; const m = new GeoMap(host, M.W, M.H, opts);
  m.host.classList.add("m-eu");
  M.context.forEach(d => m.addShape("ctx", d, "ctx", "ctx"));
  if (!_euCol) _euCol = atlasColors(M.units.map(u => u.id), id => (GEO.CMAP[id] ? GEO.CMAP[id].nb : []).filter(x => M.units.some(u => u.id === x)), 5);
  M.units.forEach(u => { const p = m.addShape(u.id, u.d, "units", "country"); p.style.fill = _euCol[u.id]; m.pos[u.id] = [u.cx, u.cy]; });
  M.territories.forEach(u => { m.addShape(u.id, u.d, "terr", "terr"); m.pos[u.id] = [u.cx, u.cy]; });
  m.coast([...M.context, ...M.units.map(u => u.d), ...M.territories.map(u => u.d)]);
  if (M.overlays.Crimea) m.addShape("Crimea", M.overlays.Crimea, "ovl", "ovl");
  if (M.overlays.Kaliningrad) m.addShape("Kaliningrad", M.overlays.Kaliningrad, "ovl", "ovl");
  m.addDot("athos", M.overlays.athos[0], M.overlays.athos[1], 4.4, "ovl", "mk", 11);
  M.micro.forEach(mc => m.addDot(mc.id, mc.x, mc.y, 4.6, "micro", "micro", 12));
  M.caps.forEach(c => m.addDot("cap:" + c.id, c.x, c.y, 3.4, "caps", "cap", 10));
  /* caseta Arctica stă în oceanul gol de la vest de Irlanda (x < 282, y 268–458), unde nu acoperă nimic;
     în colțul de jos acoperea Portugalia și Lisabona */
  const I = M.inset, ix = 8, iy = 268;
  const g = el("g", { transform: `translate(${ix},${iy})`, class: "inset" }, m.layer("inset"));
  el("rect", { width: I.w, height: I.h, class: "insetbg" }, g);
  I.context.forEach(d => el("path", { d, class: "shp ctx", "fill-rule": "evenodd" }, g));
  I.territories.forEach(t => { const p = el("path", { d: t.d, class: "shp terr", "data-id": t.id, "fill-rule": "evenodd" }, g); m._reg(t.id, "paths", p); m.pos[t.id] = [t.cx + ix, t.cy + iy]; });
  el("text", { x: 9, y: 17, class: "insetlbl" }, g).textContent = "Arctica";
  m.data = M; m.baseFill = id => _euCol[id];
  m.countryLabels = (fn = id => GEO.CMAP[id].short || GEO.CMAP[id].n) => {
    M.units.forEach(u => { if (!GEO.CMAP[u.id]) return; const big = u.area > 600; m.addLabel(u.id, fn(u.id), u.cx, u.cy, big ? 14 : 11.5, u.area, "cl up"); });
    m.relayout();
  };
  m.capLabels = () => { M.caps.forEach(c => { const C = GEO.CMAP[c.id]; m.addLabel("cap:" + c.id, C.cap, c.x, c.y - 9, 10, 0.5, "capl"); }); m.relayout(); };
  return m;
}
function buildRomaniaMap(host, opts = {}) {
  const M = window.MAP_RO; const m = new GeoMap(host, M.W, M.H, opts);
  m.host.classList.add("m-ro");
  M.context.forEach(d => m.addShape("ctx", d, "ctx", "ctx"));
  if (!_roCol) { const adj = adjFromPaths(M.counties); _roCol = atlasColors(M.counties.map(c => c.id), id => adj[id] || [], 5); }
  M.counties.forEach(c => { const p = m.addShape(c.id, c.d, "units", "county"); p.style.fill = _roCol[c.id]; m.pos[c.id] = [c.cx, c.cy]; });
  m.coast([...M.context, ...M.counties.map(c => c.d)]);
  M.rivers.forEach(r => m.addLine("r:" + r.id, r.d, "rivers", "river" + (r.id === "Dunăre" ? " dunare" : "")));
  M.caps.forEach(c => m.addDot("seat:" + c.id, c.x, c.y, 4.4, "caps", "cap", 12));
  [["UCRAINA", 560, 40], ["REP. MOLDOVA", 872, 250], ["UNGARIA", 95, 210], ["SERBIA", 120, 560], ["BULGARIA", 600, 690], ["Marea Neagră", 925, 610]].forEach(([n, x, y]) => { const t = el("text", { x, y, class: "geo-lbl" + (n === "Marea Neagră" ? " sea" : ""), "text-anchor": "middle" }, m.layer("geo")); t.textContent = n; });
  m.countyLabels = (fn, size = 13) => { M.counties.forEach(c => m.addLabel(c.id, fn(c.id), c.cx, c.cy, c.id === "B" || c.id === "IF" ? 9 : size, 10, "cl")); m.relayout(); };
  m.seatLabels = () => { M.caps.forEach(c => { const k = GEO.KMAP[c.id]; m.addLabel("seat:" + c.id, k.seat, c.x, c.y - 11, 10.5, 5, "capl"); }); m.relayout(); };
  m.data = M; m.baseFill = id => _roCol[id];
  /* relief (imagine sub județe, decupată după contur); județele rămân doar contururi */
  m.relief = on => {
    if (on && !m._rel) {
      const cid = "roclip" + (++_clipN), cp = el("clipPath", { id: cid }, m.svg.querySelector("defs"));
      el("path", { d: M.counties.map(c => c.d).join("") }, cp);
      m._rel = el("g", { class: "L-rrelief" }); m.vp.insertBefore(m._rel, m.layers.units);
      el("image", { href: "data/relief-ro.jpg?v=1", x: 0, y: 0, width: M.W, height: M.H, preserveAspectRatio: "none", "clip-path": `url(#${cid})` }, m._rel);
    }
    if (m._rel) m._rel.style.display = on ? "" : "none";
    m.host.classList.toggle("relief-on", !!on);
  };
  return m;
}
let _clipN = 0;
/* harta fizică: oceane, mări, uscat, lacuri, fluvii, peninsule, insule, strâmtori */
const SEA_TONES = ["#8ec5ea", "#a9d6f2", "#7fb8e3", "#b7def4", "#97c9ec", "#71b0df", "#a2cdee", "#86bfe6"];
function buildPhysMap(host, opts = {}) {
  const P = window.MAP_WATER; const E = window.MAP_EU; const m = new GeoMap(host, P.W, P.H, opts);
  m.host.classList.add("m-phys");
  P.oceans.forEach(o => { m.addShape(o.id, o.d, "oceans", "ocean"); if (o.x != null) m.pos[o.id] = [o.x, o.y]; });
  P.seas.forEach((s, i) => { const p = m.addShape(s.id, s.d, "seas", "sea" + (s.gulf ? " gulf" : "")); p.style.setProperty("--sf", SEA_TONES[i % SEA_TONES.length]); m.pos[s.id] = [s.x, s.y]; });
  const land = P.land.join(""); m.addShape("land", land, "land", "landp");
  m.coast([land]);
  P.relief.forEach(r => el("path", { d: r.d, class: "relief" }, m.layer("relief")));
  el("path", { d: E.units.map(u => u.d).join(""), class: "border", "fill-rule": "evenodd" }, m.layer("borders"));
  /* lacurile sunt mici: o zonă invizibilă de ~15 px în jurul fiecăruia, sub lac, ca să se poată apăsa ușor */
  P.lakes.forEach(l => el("path", { d: l.d, class: "lakehit", "data-id": "l:" + l.id }, m.layer("lakehit")));
  P.lakes.forEach(l => { m.addShape("l:" + l.id, l.d, "lakes", "lake"); m.pos["l:" + l.id] = [l.cx, l.cy]; });
  P.pens.forEach(p => { m.addShape(p.id, p.d, "pens", "pen"); m.pos[p.id] = [p.x, p.y]; });
  /* caseta Arctica (Svalbard, Novaia Zemlea) sub insule; grupurile (Britanice, Baleare) sub insulele lor,
     iar deasupra un strat transparent al grupului care se colorează doar când grupul e marcat */
  if (P.isinset) { const I = P.isinset, g = el("g", { class: "inset" }, m.layer("inset")); el("rect", { x: I.x, y: I.y, width: I.w, height: I.h, class: "insetbg" }, g); I.ctx.forEach(d => el("path", { d, class: "shp ctx landp", "fill-rule": "evenodd" }, g)); el("text", { x: I.x + 8, y: I.y + 15, class: "insetlbl" }, g).textContent = "Arctica"; }
  P.isls.filter(p => p.grp).forEach(p => { m.addShape(p.id, p.d, "isls", "isl islgrp"); m.pos[p.id] = [p.x, p.y]; });
  P.isls.filter(p => !p.grp).forEach(p => { m.addShape(p.id, p.d, "isls", "isl"); m.pos[p.id] = [p.x, p.y]; });
  P.isls.filter(p => p.grp).forEach(p => { const o = el("path", { d: p.d, class: "shp isl grpov", "fill-rule": "evenodd" }, m.layer("islov")); m._reg(p.id, "paths", o); });
  P.rivers.forEach(r => m.addLine("rv:" + r.id, r.d, "rivers", "river eur"));
  P.straits.forEach(s => m.addSeg(s.id, s.x1, s.y1, s.x2, s.y2, "straits", "strait"));
  m.data = P;
  m.physLabels = (cats) => {
    const add = (id, n, x, y, size, prio, cls) => m.addLabel(id, n, x, y, size, prio, cls);
    if (cats.includes("seas")) { P.seas.forEach(s => add(s.id, s.n, s.x, s.y, s.area > 0.02 ? 13.5 : 11, 100 + s.area * 1000, "seal")); P.oceans.forEach(o => o.x != null && add(o.id, o.n.toUpperCase(), o.x, o.y, 14, 200, "seal oc up")); }
    if (cats.includes("pens")) P.pens.forEach(p => add(p.id, p.n.replace("Peninsula ", "P. "), p.x, p.y, 12, 60, "penl"));
    if (cats.includes("isls")) P.isls.forEach(p => add(p.id, p.n, p.x, p.y - 10, 11, 40, "isll"));
    if (cats.includes("straits")) P.straits.forEach(s => add(s.id, s.n.replace("Strâmtoarea ", "Str. "), s.x, s.y - 12, 11, 50, "strl"));
    if (cats.includes("lakes")) P.lakes.forEach(l => { const L = GEO.LAKES.find(x => x.id === l.id); if (L) add("l:" + l.id, L.n, l.cx, l.cy - 10, 11, 30, "lakel"); });
    if (cats.includes("rivers")) P.rivers.forEach(r => { const R = GEO.ERMAP[r.id]; if (!R) return; const c = m.center("rv:" + r.id); if (c) add("rv:" + r.id, R.n, c[0], c[1] - 9, 11.5, 45, "rivl"); });
    m.relayout();
  };
  /* ce straturi sunt „active” (clicabile, vizibile) */
  m.mode = (list) => { ["seas", "oceans", "pens", "isls", "straits", "lakes", "rivers"].forEach(c => m.host.classList.toggle("on-" + c, list.includes(c))); };
  return m;
}
function buildMap(type, host, opts) { return type === "eu" ? buildEuropeMap(host, opts) : type === "ro" ? buildRomaniaMap(host, opts) : buildPhysMap(host, opts); }
