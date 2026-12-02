/* Jocuri pe hartă: „Arată pe hartă”, „Ce e marcat?”, „Potrivește” */
const Games = {};

/* ---------- seturile ---------- */
(function () {
  const W = window.MAP_WATER.points;
  const ptItems = (cats) => cats.flatMap(c => W[c].filter(p => !p.off).map(p => ({ id: "pt:" + c + ":" + p.n, label: p.n, x: p.x, y: p.y, cat: c })));
  const S = {};
  S["eu-tari"] = { grp: "Europa politică", label: "Țările Europei", mapType: "eu", kind: "shape", noun: "țară", key: "eu-tari", hide: ["caps", "labels"],
    items: GEO.COUNTRIES.map(c => ({ id: c.id, label: c.n, reg: c.reg })), ask: i => `Arată pe hartă: <b>${i.label}</b>`, q: "Ce țară este marcată?" };
  S["eu-cap"] = { grp: "Europa politică", label: "Capitalele Europei", mapType: "eu", kind: "dot", noun: "capitală", key: "eu-cap", hide: ["labels"],
    items: GEO.COUNTRIES.map(c => ({ id: "cap:" + c.id, label: c.cap, reg: c.reg })), ask: i => `Arată capitala: <b>${i.label}</b>`, q: "Ce capitală este marcată?" };
  S["eu-terr"] = { grp: "Europa politică", label: "Teritorii speciale", mapType: "eu", kind: "shape", noun: "teritoriu", key: "eu-terr", hide: ["caps", "labels"],
    items: GEO.TERRITORIES.filter(t => t.id !== "CYN").map(t => ({ id: t.id, label: t.n })), ask: i => `Arată pe hartă: <b>${i.label}</b>`, q: "Ce teritoriu este marcat?" };
  S["ro-jud"] = { grp: "România administrativă", label: "Județele", mapType: "ro", kind: "shape", noun: "județ", key: "ro-jud", hide: ["labels", "rivers", "caps"],
    items: GEO.COUNTIES.map(k => ({ id: k.id, label: k.id === "B" ? "București" : "Județul " + k.n, short: k.n })), ask: i => `Arată pe hartă: <b>${i.label}</b>`, q: "Ce județ este marcat?" };
  S["ro-res"] = { grp: "România administrativă", label: "Reședințele de județ", mapType: "ro", kind: "dot", noun: "reședință", key: "ro-res", hide: ["labels", "rivers"],
    items: GEO.COUNTIES.filter(k => k.id !== "IF").map(k => ({ id: "seat:" + k.id, label: k.seat })), ask: i => `Arată reședința: <b>${i.label}</b>`, q: "Ce reședință este marcată?" };
  S["ro-reg-i"] = { grp: "România administrativă", label: "Regiuni istorice", mapType: "ro", kind: "region", noun: "regiune", key: "ro-reg-i", hide: ["labels", "rivers", "caps"],
    items: Object.entries(GEO.HIST).map(([k, r]) => ({ id: k, label: r.n, ids: GEO.COUNTIES.filter(c => c.hist === k).map(c => c.id) })), ask: i => `Arată un județ din: <b>${i.label}</b>`, q: "Ce regiune istorică este colorată?" };
  S["ro-reg-d"] = { grp: "România administrativă", label: "Regiuni de dezvoltare", mapType: "ro", kind: "region", noun: "regiune", key: "ro-reg-d", hide: ["labels", "rivers", "caps"],
    items: Object.entries(GEO.DEV).map(([k, r]) => ({ id: k, label: r.n, ids: GEO.COUNTIES.filter(c => c.dev === k).map(c => c.id) })), ask: i => `Arată un județ din regiunea: <b>${i.label}</b>`, q: "Ce regiune de dezvoltare este colorată?" };
  S["ro-riv"] = { grp: "Ape", label: "Râurile României", mapType: "ro", kind: "river", noun: "râu", key: "ro-riv", hide: ["labels", "caps"], onlyCoreRivers: true,
    items: GEO.RO_RIVERS.filter(r => r.core).map(r => ({ id: "r:" + r.id, label: r.n })), ask: i => `Arată râul: <b>${i.label}</b>`, q: "Ce râu este marcat?" };
  S["eu-fl"] = { grp: "Ape", label: "Fluviile Europei", mapType: "water", kind: "river", noun: "fluviu", key: "eu-fl", hide: ["pts"],
    items: GEO.EU_RIVERS.map(r => ({ id: "rv:" + r.id, label: r.n })), ask: i => `Arată fluviul: <b>${i.label}</b>`, q: "Ce fluviu este marcat?" };
  S["eu-lac"] = { grp: "Ape", label: "Lacurile mari", mapType: "water", kind: "shape", noun: "lac", key: "eu-lac", hide: ["pts", "rivers"],
    items: GEO.LAKES.map(l => ({ id: "l:" + l.id, label: l.n })), ask: i => `Arată lacul: <b>${i.label}</b>`, q: "Ce lac este marcat?" };
  S["fz-mari"] = { grp: "Insule, peninsule, mări", label: "Mări, golfuri, oceane", mapType: "water", kind: "point", noun: "mare", key: "fz-mari", hide: ["pts", "rivers"], tol: 42,
    items: ptItems(["seas", "oceans"]), ask: i => `Arată: <b>${i.label}</b>`, q: "Ce mare / golf / ocean este marcat?" };
  S["fz-pen"] = { grp: "Insule, peninsule, mări", label: "Peninsule", mapType: "water", kind: "point", noun: "peninsulă", key: "fz-pen", hide: ["pts", "rivers"], tol: 34,
    items: ptItems(["peninsulas"]), ask: i => `Arată: <b>${i.label}</b>`, q: "Ce peninsulă este marcată?" };
  S["fz-ins"] = { grp: "Insule, peninsule, mări", label: "Insule", mapType: "water", kind: "point", noun: "insulă", key: "fz-ins", hide: ["pts", "rivers"], tol: 22,
    items: ptItems(["islands"]), ask: i => `Arată: <b>${i.label}</b>`, q: "Ce insulă este marcată?" };
  S["fz-str"] = { grp: "Insule, peninsule, mări", label: "Strâmtori", mapType: "water", kind: "point", noun: "strâmtoare", key: "fz-str", hide: ["pts", "rivers"], tol: 20,
    items: ptItems(["straits"]), ask: i => `Arată: <b>${i.label}</b>`, q: "Ce strâmtoare este marcată?" };
  Games.SETS = S;

  /* seturi de potrivire */
  const M = {};
  M["tari-cap"] = { label: "Țară ↔ capitală", pairs: GEO.COUNTRIES.map(c => [c.n, c.cap]) };
  M["jud-res"] = { label: "Județ ↔ reședință", pairs: GEO.COUNTIES.filter(k => k.id !== "IF").map(k => [k.n, k.seat]) };
  M["riu-ro"] = { label: "Râu din România ↔ în ce se varsă", pairs: GEO.RO_RIVERS.filter(r => r.core).map(r => [r.n, r.into]) };
  M["riu-eu"] = { label: "Fluviu european ↔ mare de vărsare", pairs: GEO.EU_RIVERS.map(r => [r.n, r.sea]) };
  M["terr"] = { label: "Teritoriu ↔ cui aparține", pairs: GEO.TERRITORIES.filter(t => !["CYN"].includes(t.id)).map(t => [t.n, t.of]) };
  M["lac"] = { label: "Lac ↔ tip de lac", pairs: [["Ladoga", "glaciar de calotă"], ["Vänern", "glaciar de calotă"], ["Mälaren", "glaciar de calotă"], ["Como", "glaciar montan"], ["Garda", "glaciar montan"], ["Bâlea", "glaciar montan"], ["Ohrid", "tectonic"], ["Prespa", "tectonic"], ["Sfânta Ana", "vulcanic"], ["Nemi", "vulcanic"], ["Plitvice", "carstic"], ["Lacul Roșu", "de baraj natural"], ["Cuejdel", "de baraj natural"], ["Razim–Sinoe", "litoral (lagună)"], ["Laguna Veneției", "litoral (lagună)"]] };
  M["gov"] = { label: "Stat ↔ formă de guvernământ", pairs: GEO.COUNTRIES.filter(c => ["BEL", "NLD", "ESP", "NOR", "SWE", "DNK", "GBR", "LUX", "FRA", "DEU", "ITA", "ROU", "POL", "PRT", "CHE", "GRC"].includes(c.id)).map(c => [c.n, c.gov === "M" ? "monarhie" : "republică"]) };
  Games.MATCH = M;
})();

/* ---------- meniu ---------- */
Games.menu = function (root) {
  const groups = {}; Object.entries(Games.SETS).forEach(([k, s]) => (groups[s.grp] = groups[s.grp] || []).push([k, s]));
  root.innerHTML = `<div class="page"><h1>Jocuri pe hartă</h1><p class="muted">Trei feluri de joc. Alege un fel, apoi ce vrei să exersezi.</p>
  <div class="grid g3" style="margin:16px 0 22px">
    <div class="card tile"><div class="ic">👆</div><h3>Arată pe hartă</h3><p class="muted">Primești un nume și apeși pe hartă unde se află.</p></div>
    <div class="card tile"><div class="ic">🔦</div><h3>Ce e marcat?</h3><p class="muted">Un element luminează pe hartă; alegi numele lui din 4 variante. Exact ca la test.</p></div>
    <div class="card tile"><div class="ic">🧩</div><h3>Potrivește</h3><p class="muted">Unești perechi: țară–capitală, județ–reședință, râu–mare…</p></div></div>
  <div class="seg" id="gt"><button data-t="arata" class="on">👆 Arată pe hartă</button><button data-t="marcat">🔦 Ce e marcat?</button><button data-t="potriv">🧩 Potrivește</button></div>
  <div id="gm" style="margin-top:16px"></div></div>`;
  let type = "arata";
  const draw = () => {
    const gm = $("#gm", root);
    if (type === "potriv") {
      gm.innerHTML = `<h3>Alege ce unim</h3><div class="menu-grid">${Object.entries(Games.MATCH).map(([k, m]) => `<button class="choice" data-k="${k}"><b>${m.label}</b><span>${m.pairs.length} perechi · ${Math.min(3, Math.ceil(m.pairs.length / 6))} runde</span></button>`).join("")}</div>`;
      $$("[data-k]", gm).forEach(b => b.onclick = () => location.hash = "#/jocuri/potriv/" + b.dataset.k);
      return;
    }
    gm.innerHTML = Object.entries(groups).map(([g, arr]) => `<h3 style="margin:18px 0 8px">${g}</h3><div class="menu-grid">${arr.map(([k, s]) => {
      const m = Store.mastery(k); return `<button class="choice" data-k="${k}"><b>${s.label}</b><span>${s.items.length} elemente${m.tot ? ` · ${m.good}/${m.tot} stăpânite` : ""}</span></button>`;
    }).join("")}</div>`).join("");
    $$("[data-k]", gm).forEach(b => b.onclick = () => location.hash = "#/jocuri/" + type + "/" + b.dataset.k);
  };
  $$("#gt button", root).forEach(b => b.onclick = () => { type = b.dataset.t; $$("#gt button", root).forEach(x => x.classList.toggle("on", x === b)); draw(); });
  draw();
};

/* ---------- hartă pentru joc ---------- */
Games.buildMap = function (host, set, opts) {
  const m = set.mapType === "eu" ? buildEuropeMap(host, opts) : set.mapType === "ro" ? buildRomaniaMap(host, opts) : buildWaterMap(host, opts);
  (set.hide || []).forEach(l => m.show(l, false));
  if (set.mapType === "eu") { m.show("caps", set.kind === "dot"); m.show("micro", set.key !== "eu-cap"); m.show("ovl", set.key === "eu-terr"); m.show("inset", set.key !== "eu-cap"); }
  if (set.mapType === "ro") { m.show("labels", false); m.show("caps", set.kind === "dot"); m.show("rivers", set.kind === "river"); }
  if (set.onlyCoreRivers) { const core = new Set(GEO.RO_RIVERS.filter(r => r.core).map(r => "r:" + r.id)); m.items.forEach((it, id) => { if (id.startsWith("r:") && !core.has(id)) it.groups.forEach(g => g.style.display = "none"); }); }
  m.show("pts", false);
  if (set.mapType === "water" && set.kind !== "river") m.show("rivers", false);
  return m;
};
Games.nameOf = function (set, id) {
  if (!id) return "nimic";
  const it = set.items.find(i => i.id === id); if (it) return it.label;
  if (set.mapType === "eu") { const n = id.startsWith("cap:") ? id.slice(4) : id; const c = GEO.CMAP[n]; if (c) return id.startsWith("cap:") ? c.cap : c.n; const t = GEO.TMAP[n]; if (t) return t.n; }
  if (set.mapType === "ro") { const n = id.replace("seat:", ""); const k = GEO.KMAP[n]; if (k) return id.startsWith("seat:") ? k.seat : "Județul " + k.n; if (id.startsWith("r:")) { const r = GEO.RRMAP[id.slice(2)]; if (r) return r.n; } }
  if (id.startsWith("rv:")) { const r = GEO.ERMAP[id.slice(3)]; if (r) return r.n; }
  if (id.startsWith("l:")) return "Lacul " + id.slice(2);
  return null;
};

/* ---------- Arată pe hartă + Ce e marcat ---------- */
Games.play = function (root, type, setId) {
  const set = Games.SETS[setId]; if (!set) { location.hash = "#/jocuri"; return; }
  const N = Math.min(set.items.length, 15);
  root.innerHTML = `<div class="page"><div class="gamebar"><button class="btn ghost sm" id="back">← Înapoi</button><h2 style="margin:0">${type === "arata" ? "👆 Arată pe hartă" : "🔦 Ce e marcat?"} · ${set.label}</h2><span class="sp"></span>
    <div class="score"><span>Scor <span class="n" id="sc">0</span></span><span class="streak" id="st"></span><span class="muted" id="pg"></span></div></div>
  <div class="split"><div id="map"></div><div class="card" id="side"></div></div></div>`;
  $("#back", root).onclick = () => location.hash = "#/jocuri";
  let items = shuffle(set.items).slice(0, N), i = 0, score = 0, streak = 0, hist = [], answered = false, cur = null, map = null, chosen = [];
  const onClick = (id, node, ev, pt) => {
    if (type !== "arata" || answered || !cur) return;
    judge(id, pt);
  };
  map = Games.buildMap($("#map", root), set, { onClick });
  const tolFor = () => Math.max(9, (set.tol || 30) / Math.max(1, map.k * 0.75));
  const side = $("#side", root);
  const setStreakUI = () => { $("#st", root).innerHTML = hist.slice(-8).map(h => `<i class="${h ? "ok" : "bad"}"></i>`).join(""); };

  function nextQ() {
    if (i >= items.length) return finish();
    cur = items[i]; answered = false; chosen = []; map.clearCls("hl"); map.clearCls("ok"); map.clearCls("bad"); map.clearCls("sel"); map.clearFx();
    $("#pg", root).textContent = `${i + 1} / ${items.length}`;
    if (type === "arata") {
      side.innerHTML = `<div class="prompt">${set.ask(cur)}<small>Poți mări harta. O singură încercare.</small></div><div id="fb"></div>`;
    } else {
      mark(cur);
      const opts = distract(cur);
      side.innerHTML = `<div class="prompt">${set.q}<small>Alege varianta corectă.</small></div><div class="opts">${opts.map(o => `<button class="opt" data-l="${esc(o.label)}">${o.label}</button>`).join("")}</div><div id="fb"></div>`;
      $$(".opt", side).forEach(b => b.onclick = () => answerB(b));
    }
  }
  /* evidențiere element */
  function mark(it, cls = "hl") {
    if (set.kind === "region") { it.ids.forEach(id => { map.cls(id, cls); }); return; }
    if (set.kind === "point") { map.pulse(it.x, it.y); if (map.k < 1.2) map.focusBox(it.x, it.y, 300, 190, 1.3); return; }
    map.cls(it.id, cls);
    if (set.kind === "dot") { const d = map.items.get(it.id); if (d && d.dots[0]) { const t = d.dots[0].getAttribute("transform").match(/translate\(([-\d.]+),([-\d.]+)\)/); map.pulse(+t[1], +t[2]); } }
    if (set.kind === "shape" && cls === "hl" && set.mapType === "eu" && ["GRL", "NSV", "NJM"].includes(it.id)) { /* inset vizibil */ }
  }
  function distract(it) {
    let pool = set.items.filter(x => x.id !== it.id);
    if (it.reg) { const same = pool.filter(x => x.reg === it.reg); pool = shuffle(same).slice(0, 2).concat(shuffle(pool.filter(x => !same.includes(x)))); }
    else pool = shuffle(pool);
    const seen = new Set([it.label]); const out = [];
    for (const p of pool) { if (!seen.has(p.label)) { seen.add(p.label); out.push(p); } if (out.length === 3) break; }
    return shuffle([it, ...out]);
  }
  function judge(id, pt) {
    let ok = false;
    if (set.kind === "region") ok = !!id && cur.ids.includes(id);
    else if (set.kind === "point") { if (!pt) return; const d = Math.hypot(pt[0] - cur.x, pt[1] - cur.y); ok = d <= tolFor(); }
    else ok = id === cur.id || (set.mapType === "eu" && normId(id) === cur.id);
    if (!id && set.kind !== "point") return; // click în gol: ignoră
    answered = true;
    let msg;
    if (ok) { msg = "Corect!"; mark(cur, "ok"); }
    else {
      const nm = set.kind === "point" ? null : Games.nameOf(set, id);
      if (id && set.kind !== "point") map.cls(id, "bad");
      mark(cur, "ok");
      if (set.kind === "point") { map.clearFx(); map.pulse(cur.x, cur.y, "#3a9d5d"); }
      msg = set.kind === "point" ? `Nu chiar. Zona corectă pentru <b>${cur.label}</b> e marcată.` : `Ai apăsat: <b>${nm || "în afara țintei"}</b>. Era <b>${cur.label}</b>.`;
      if (set.kind === "region") msg = `Ai apăsat: <b>${nm || "—"}</b>. Județele regiunii <b>${cur.label}</b> sunt evidențiate.`;
    }
    record(ok, msg);
  }
  function answerB(btn) {
    if (answered) return; answered = true;
    const ok = btn.dataset.l === cur.label;
    $$(".opt", side).forEach(b => { b.disabled = true; if (b.dataset.l === cur.label) b.classList.add("ok"); });
    if (!ok) btn.classList.add("bad");
    record(ok, ok ? "Corect!" : `Era <b>${cur.label}</b>.`);
  }
  function record(ok, msg) {
    Store.rec(set.key, cur.id, ok);
    hist.push(ok); setStreakUI();
    if (ok) { streak++; score += 10 + Math.min(10, streak - 1) * 2; } else streak = 0;
    $("#sc", root).textContent = score;
    const fb = $("#fb", side);
    fb.innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}">${ok ? "✓" : "✗"} ${msg}</div>${ok ? "" : `<button class="btn teal" id="nx" style="margin-top:10px">Următoarea →</button>`}`;
    items[i]._ok = ok; i++;
    if (ok) setTimeout(nextQ, 950); else $("#nx", side).onclick = nextQ;
  }
  function finish() {
    const right = items.filter(x => x._ok).length; const pct = Math.round(right / items.length * 100);
    Store.setBest("g_" + type + "_" + set.key, score);
    Store.addHist({ t: Date.now(), kind: "joc", name: (type === "arata" ? "Arată: " : "Marcat: ") + set.label, pct, n: items.length });
    if (pct >= 80) confetti();
    const missed = items.filter(x => !x._ok);
    side.innerHTML = `<div class="result"><div class="big">${pct}%</div><h2>${right} din ${items.length} corecte</h2><p class="muted">Scor: ${score} · record: ${Store.best("g_" + type + "_" + set.key)}</p>
      ${missed.length ? `<div class="note warn" style="text-align:left"><b>De repetat:</b> ${missed.map(m => m.label).join(", ")}</div>` : `<div class="note" style="text-align:left">Fără nicio greșeală! 🎉</div>`}
      <div class="row" style="justify-content:center;margin-top:16px"><button class="btn teal" id="again">Din nou</button><button class="btn ghost" id="menu">Alt joc</button></div></div>`;
    $("#again", side).onclick = () => Games.play(root, type, setId); $("#menu", side).onclick = () => location.hash = "#/jocuri";
    $("#pg", root).textContent = "gata";
  }
  nextQ();
};

/* ---------- Potrivește ---------- */
Games.match = function (root, setId) {
  const m = Games.MATCH[setId]; if (!m) { location.hash = "#/jocuri"; return; }
  root.innerHTML = `<div class="page"><div class="gamebar"><button class="btn ghost sm" id="back">← Înapoi</button><h2 style="margin:0">🧩 Potrivește · ${m.label}</h2><span class="sp"></span><div class="score"><span class="timer" id="tm">0:00</span><span>Greșeli <span class="n" id="er">0</span></span><span class="muted" id="rd"></span></div></div><div class="card" id="arena"></div></div>`;
  $("#back", root).onclick = () => location.hash = "#/jocuri";
  const rounds = Math.min(3, Math.ceil(m.pairs.length / 6));
  let pool = shuffle(m.pairs); let round = 0, errors = 0, matched = 0, total = 0; const t0 = Date.now();
  const timer = setInterval(() => { if (!document.body.contains($("#tm", root))) { clearInterval(timer); return; } const s = Math.floor((Date.now() - t0) / 1000); $("#tm", root).textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }, 500);
  function nextRound() {
    if (round >= rounds) return finish();
    const batch = pool.slice(round * 6, round * 6 + 6); total += batch.length; round++;
    $("#rd", root).textContent = `runda ${round}/${rounds}`;
    const L = shuffle(batch.map((p, i) => ({ t: p[0], a: p[1], i }))), R = shuffle(batch.map((p, i) => ({ t: p[1], i })));
    $("#arena", root).innerHTML = `<p class="muted">Apasă un element din stânga, apoi perechea lui din dreapta.</p><div class="match"><div class="col" id="cl">${L.map(x => `<button class="mbtn" data-i="${x.i}" data-a="${esc(x.a)}">${x.t}</button>`).join("")}</div><div class="col" id="cr">${R.map(x => `<button class="mbtn" data-i="${x.i}" data-t="${esc(x.t)}">${x.t}</button>`).join("")}</div></div>`;
    let left = null, done = 0;
    $$("#cl .mbtn", root).forEach(b => b.onclick = () => { $$("#cl .mbtn", root).forEach(x => x.classList.remove("sel")); b.classList.add("sel"); left = b; });
    $$("#cr .mbtn", root).forEach(b => b.onclick = () => {
      if (!left) return;
      const ok = left.dataset.a === b.dataset.t;
      Store.rec("match-" + setId, left.textContent, ok);
      if (ok) { left.classList.remove("sel"); left.classList.add("done"); b.classList.add("done"); left = null; done++; matched++; if (done === batch.length) setTimeout(nextRound, 600); }
      else { errors++; $("#er", root).textContent = errors; b.classList.add("shake"); left.classList.add("shake"); setTimeout(() => { b.classList.remove("shake"); }, 400); setTimeout(() => left && left.classList.remove("shake"), 400); }
    });
  }
  function finish() {
    clearInterval(timer); const s = Math.round((Date.now() - t0) / 1000); const pct = Math.max(0, Math.round((total - errors) / total * 100));
    Store.addHist({ t: Date.now(), kind: "joc", name: "Potrivește: " + m.label, pct, n: total });
    if (pct >= 80) confetti();
    $("#arena", root).innerHTML = `<div class="result"><div class="big">${s}s</div><h2>${total} perechi, ${errors} ${errors === 1 ? "greșeală" : "greșeli"}</h2><div class="row" style="justify-content:center;margin-top:16px"><button class="btn teal" id="again">Din nou</button><button class="btn ghost" id="menu">Alt joc</button></div></div>`;
    $("#again", root).onclick = () => Games.match(root, setId); $("#menu", root).onclick = () => location.hash = "#/jocuri";
  }
  nextRound();
};

Games.render = function (root, a, b) {
  if (!a) return Games.menu(root);
  if (a === "potriv") return Games.match(root, b);
  return Games.play(root, a, b);
};
