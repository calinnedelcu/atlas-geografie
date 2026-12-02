/* Motor de hărți SVG: zoom/pan, straturi, evidențiere, click */
const NS = "http://www.w3.org/2000/svg";
function el(tag, attrs, parent) {
  const e = document.createElementNS(NS, tag);
  if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}

class GeoMap {
  /* spec: {W,H,build(map)} ; opts: {onClick,onHover} */
  constructor(host, W, H, opts = {}) {
    this.host = host; this.W = W; this.H = H; this.opts = opts;
    this.k = 1; this.tx = 0; this.ty = 0; this.minK = 1; this.maxK = 14;
    this.items = new Map();      // id -> {paths:[], dots:[], kind}
    this.scaled = [];            // elemente a căror mărime se ajustează la zoom
    host.classList.add("mapwrap");
    host.innerHTML = "";
    this.svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "map", preserveAspectRatio: "xMidYMid meet" }, host);
    this.vp = el("g", { class: "vp" }, this.svg);
    this.layers = {};
    this.tip = document.createElement("div"); this.tip.className = "maptip"; host.appendChild(this.tip);
    const ctl = document.createElement("div"); ctl.className = "mapctl";
    ctl.innerHTML = `<button data-z="in" aria-label="Mărește">+</button><button data-z="out" aria-label="Micșorează">−</button><button data-z="reset" aria-label="Resetează">⟲</button>`;
    host.appendChild(ctl);
    ctl.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.z === "in") this.zoomAt(this.W / 2, this.H / 2, 1.6);
      else if (b.dataset.z === "out") this.zoomAt(this.W / 2, this.H / 2, 1 / 1.6);
      else this.reset(true);
    });
    this._bindPanZoom();
  }
  layer(name, cls) {
    if (!this.layers[name]) this.layers[name] = el("g", { class: "L-" + name + (cls ? " " + cls : "") }, this.vp);
    return this.layers[name];
  }
  /* --- adăugare elemente --- */
  addShape(id, d, layer, cls, extra) {
    const p = el("path", Object.assign({ d, class: "shp " + (cls || ""), "fill-rule": "evenodd", "data-id": id }, extra || {}), this.layer(layer));
    this._reg(id, "paths", p); return p;
  }
  addLine(id, d, layer, cls, width) {
    const g = el("g", { class: "lineg " + (cls || ""), "data-id": id }, this.layer(layer));
    const vis = el("path", { d, class: "ln", fill: "none" }, g);
    const hit = el("path", { d, class: "hit", fill: "none" }, g);
    this._reg(id, "paths", vis); this._reg(id, "hits", hit); this._reg(id, "groups", g);
    return g;
  }
  addDot(id, x, y, r, layer, cls, hitR) {
    const g = el("g", { class: "dotg " + (cls || ""), "data-id": id, transform: `translate(${x},${y})` }, this.layer(layer));
    const hit = el("circle", { r: hitR || r * 2.6, class: "hit", fill: "transparent" }, g);
    const c = el("circle", { r, class: "dt" }, g);
    g._base = r; g._hitBase = hitR || r * 2.6; g._c = c; g._h = hit;
    this.scaled.push(g);
    this._reg(id, "dots", g);
    return g;
  }
  addLabel(id, text, x, y, size, layer, cls) {
    const t = el("text", { x, y, class: "lbl " + (cls || ""), "data-for": id, "text-anchor": "middle", "dominant-baseline": "central" }, this.layer(layer));
    t.textContent = text; t._size = size; t.style.fontSize = size + "px";
    this.scaled.push(t); this._reg(id, "labels", t); return t;
  }
  _reg(id, key, node) {
    let it = this.items.get(id); if (!it) { it = { paths: [], dots: [], labels: [], hits: [], groups: [] }; this.items.set(id, it); }
    it[key].push(node);
  }
  /* --- stări --- */
  fill(id, color) { const it = this.items.get(id); if (it) it.paths.forEach(p => p.style.fill = color || ""); }
  fillAll(fn) { for (const [id, it] of this.items) { const c = fn(id); if (c !== undefined) it.paths.forEach(p => { if (p.classList.contains("shp")) p.style.fill = c; }); } }
  cls(id, name, on = true) {
    const it = this.items.get(id); if (!it) return;
    [...it.paths, ...it.dots, ...it.labels, ...it.groups].forEach(n => n.classList.toggle(name, on));
  }
  clearCls(name) { this.vp.querySelectorAll("." + name).forEach(n => n.classList.remove(name)); }
  show(layer, on) { if (this.layers[layer]) this.layers[layer].style.display = on ? "" : "none"; }
  /* --- transformare --- */
  _apply() {
    this.vp.setAttribute("transform", `translate(${this.tx},${this.ty}) scale(${this.k})`);
    this.svg.style.setProperty("--k", this.k);
    const s = Math.pow(this.k, -0.82);
    for (const n of this.scaled) {
      if (n.tagName === "text") n.style.fontSize = (n._size * s) + "px";
      else { n._c.setAttribute("r", n._base * s); n._h.setAttribute("r", n._hitBase * s); }
    }
  }
  _clamp() {
    const k = this.k, W = this.W, H = this.H;
    this.tx = Math.min(0, Math.max(W - W * k, this.tx));
    this.ty = Math.min(0, Math.max(H - H * k, this.ty));
  }
  zoomAt(x, y, f, animate) {
    const nk = Math.min(this.maxK, Math.max(this.minK, this.k * f)); f = nk / this.k;
    this.tx = x - (x - this.tx) * f; this.ty = y - (y - this.ty) * f; this.k = nk; this._clamp(); this._apply();
  }
  reset(anim) {
    if (anim) { this._tween(1, 0, 0); } else { this.k = 1; this.tx = 0; this.ty = 0; this._apply(); }
  }
  _tween(k, tx, ty) {
    const s = { k: this.k, tx: this.tx, ty: this.ty }; const t0 = performance.now(); const D = 420;
    const ease = t => 1 - Math.pow(1 - t, 3);
    const step = now => {
      const t = Math.min(1, (now - t0) / D), e = ease(t);
      this.k = s.k + (k - s.k) * e; this.tx = s.tx + (tx - s.tx) * e; this.ty = s.ty + (ty - s.ty) * e;
      this._clamp(); this._apply(); if (t < 1) this._raf = requestAnimationFrame(step);
    };
    cancelAnimationFrame(this._raf); this._raf = requestAnimationFrame(step);
  }
  focusBox(x, y, w, h, pad = 1.6) {
    const k = Math.min(this.maxK, Math.max(1, Math.min(this.W / (w * pad), this.H / (h * pad))));
    this._tween(k, this.W / 2 - x * k, this.H / 2 - y * k);
  }
  focusId(id, minBox = 90) {
    const it = this.items.get(id); if (!it) return;
    let b = null;
    const nodes = it.paths.length ? it.paths : it.dots;
    nodes.forEach(n => { const bb = n.getBBox ? n.getBBox() : null; if (!bb) return; const gt = n.getAttribute && n.getAttribute("transform");
      let x = bb.x, y = bb.y; if (gt && /translate/.test(gt)) { const m = gt.match(/translate\(([-\d.]+),([-\d.]+)\)/); x += +m[1]; y += +m[2]; }
      if (!b) b = { x0: x, y0: y, x1: x + bb.width, y1: y + bb.height }; else { b.x0 = Math.min(b.x0, x); b.y0 = Math.min(b.y0, y); b.x1 = Math.max(b.x1, x + bb.width); b.y1 = Math.max(b.y1, y + bb.height); } });
    if (!b) return;
    const w = Math.max(minBox, b.x1 - b.x0), h = Math.max(minBox * this.H / this.W, b.y1 - b.y0);
    this.focusBox((b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, w, h, 2.2);
  }
  pulse(x, y, color) {
    const g = el("g", { transform: `translate(${x},${y})`, class: "pulse", style: "pointer-events:none" }, this.layer("fx"));
    const s = Math.pow(this.k, -0.82);
    for (let i = 0; i < 2; i++) el("circle", { r: 8 * s, class: "pr", style: `animation-delay:${i * .5}s;` + (color ? `stroke:${color}` : "") }, g);
    return g;
  }
  clearFx() { if (this.layers.fx) this.layers.fx.innerHTML = ""; }
  /* --- coordonate client -> hartă --- */
  toMap(cx, cy) {
    const pt = this.svg.createSVGPoint(); pt.x = cx; pt.y = cy;
    const m = this.vp.getScreenCTM().inverse(); const p = pt.matrixTransform(m); return [p.x, p.y];
  }
  /* --- interacțiune --- */
  _bindPanZoom() {
    const svg = this.svg; const ptrs = new Map(); let moved = 0, startDist = 0, startK = 1, down = null;
    const toView = (cx, cy) => { const r = svg.getBoundingClientRect(); const sc = Math.min(r.width / this.W, r.height / this.H); const ox = (r.width - this.W * sc) / 2, oy = (r.height - this.H * sc) / 2; return [(cx - r.left - ox) / sc, (cy - r.top - oy) / sc]; };
    svg.addEventListener("wheel", e => { e.preventDefault(); const [x, y] = toView(e.clientX, e.clientY); this.zoomAt(x, y, e.deltaY < 0 ? 1.25 : 0.8); }, { passive: false });
    svg.addEventListener("pointerdown", e => { ptrs.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; down = { t: e.target, x: e.clientX, y: e.clientY }; if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; startDist = Math.hypot(a[0] - b[0], a[1] - b[1]); startK = this.k; } });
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
      const wasOne = ptrs.size === 1; ptrs.delete(e.pointerId); svg.classList.remove("dragging");
      if (wasOne && moved <= 6 && down) {
        const t = document.elementFromPoint(e.clientX, e.clientY);
        const n = t && t.closest && t.closest("[data-id]");
        const id = n ? n.getAttribute("data-id") : null;
        if (this.opts.onClick) this.opts.onClick(id, n, e, this.toMap(e.clientX, e.clientY));
      }
    };
    svg.addEventListener("pointerup", up); svg.addEventListener("pointercancel", e => { ptrs.delete(e.pointerId); });
    svg.addEventListener("pointerleave", () => this._hideTip());
  }
  _hover(e) {
    if (!this.opts.tip) return;
    const t = e.target.closest && e.target.closest("[data-id]"); const id = t ? t.getAttribute("data-id") : null;
    if (id !== this._hid) { this._hid = id; this.clearCls("hov"); if (id) this.cls(id, "hov"); }
    const txt = id ? this.opts.tip(id) : null;
    if (!txt) { this._hideTip(); return; }
    const r = this.host.getBoundingClientRect();
    this.tip.textContent = txt; this.tip.style.display = "block";
    this.tip.style.left = Math.min(r.width - 8, Math.max(8, e.clientX - r.left + 14)) + "px"; this.tip.style.top = (e.clientY - r.top + 16) + "px";
  }
  _hideTip() { this.tip.style.display = "none"; if (this._hid) { this.clearCls("hov"); this._hid = null; } }
}

/* ---------- Constructori de hărți ---------- */
function buildEuropeMap(host, opts = {}) {
  const M = window.MAP_EU;
  const m = new GeoMap(host, M.W, M.H, opts);
  M.context.forEach(d => m.addShape("ctx", d, "ctx", "ctx"));
  M.units.forEach(u => m.addShape(u.id, u.d, "units", "country"));
  M.territories.forEach(u => m.addShape(u.id, u.d, "terr", "terr"));
  if (M.overlays.Crimea) m.addShape("Crimea", M.overlays.Crimea, "ovl", "ovl");
  if (M.overlays.Kaliningrad) m.addShape("Kaliningrad", M.overlays.Kaliningrad, "ovl", "ovl");
  m.addDot("athos", M.overlays.athos[0], M.overlays.athos[1], 4.6, "ovl", "mk", 11);
  // unități mici: marker mare, vizibil, clicabil
  M.micro.forEach(mc => { m.addDot(mc.id, mc.x, mc.y, 4.8, "micro", "micro", 11); });
  M.caps.forEach(c => { m.addDot("cap:" + c.id, c.x, c.y, 3.4, "caps", "cap", 9); });
  // inset arctic
  const I = M.inset, ix = 6, iy = M.H - I.h - 6;
  const g = el("g", { transform: `translate(${ix},${iy})`, class: "inset" }, m.layer("inset"));
  el("rect", { width: I.w, height: I.h, rx: 6, class: "insetbg" }, g);
  I.context.forEach(d => el("path", { d, class: "shp ctx", "fill-rule": "evenodd" }, g));
  I.territories.forEach(t => { const p = el("path", { d: t.d, class: "shp terr", "data-id": t.id, "fill-rule": "evenodd" }, g); m._reg(t.id, "paths", p); });
  const lab = el("text", { x: 10, y: I.h - 10, class: "insetlbl" }, g); lab.textContent = "Arctica: Groenlanda, Svalbard, Jan Mayen";
  m.insetRect = { x: ix, y: iy, w: I.w, h: I.h };
  m.labelsOf = (ids, fn, size = 15) => ids.forEach(id => { const u = M.units.find(x => x.id === id) || M.territories.find(x => x.id === id); if (u) m.addLabel(id, fn(id), u.cx, u.cy, size, "labels", "cl"); });
  m.data = M;
  return m;
}
function buildRomaniaMap(host, opts = {}) {
  const M = window.MAP_RO;
  const m = new GeoMap(host, M.W, M.H, opts);
  M.context.forEach(d => m.addShape("ctx", d, "ctx", "ctx"));
  M.counties.forEach(c => m.addShape(c.id, c.d, "units", "county"));
  M.rivers.forEach(r => m.addLine("r:" + r.id, r.d, "rivers", "river"));
  M.caps.forEach(c => m.addDot("seat:" + c.id, c.x, c.y, 3, "caps", "cap", 8));
  m.labelCounties = (fn, size = 18) => M.counties.forEach(c => m.addLabel(c.id, fn(c.id), c.cx, c.cy, size, "labels", "cl"));
  m.data = M;
  return m;
}
function buildWaterMap(host, opts = {}) {
  const E = window.MAP_EU, Wt = window.MAP_WATER;
  const m = new GeoMap(host, E.W, E.H, opts);
  E.context.forEach(d => m.addShape("ctx", d, "ctx", "ctx"));
  E.units.forEach(u => m.addShape("land:" + u.id, u.d, "land", "land"));
  E.territories.forEach(u => m.addShape("land:" + u.id, u.d, "land", "land"));
  Wt.lakes.forEach(l => m.addShape("l:" + l.id, l.d, "lakes", "lake"));
  Wt.rivers.forEach(r => m.addLine("rv:" + r.id, r.d, "rivers", "river eur"));
  const pts = {};
  for (const cat in Wt.points) Wt.points[cat].forEach(p => { if (p.off) return; pts[cat + ":" + p.n] = p; m.addDot("pt:" + cat + ":" + p.n, p.x, p.y, 6, "pts", "pt " + cat, 16); });
  m.points = pts; m.data = Wt;
  return m;
}
