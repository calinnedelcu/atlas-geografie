/* Teste grilă: bancă generată + scrisă de mână */
const Quiz = {};

Quiz.CATS = [
  ["mix", "Mixt (tot ce intră la test)", ""],
  ["eu", "Europa politică", "țări, capitale, vecini, guvernământ, teritorii"],
  ["ro", "România administrativă", "reședințe, regiuni, vecini, județe"],
  ["ape", "Ape", "râuri, fluvii, Dunărea, lacuri"],
  ["ins", "Insule, peninsule, mări", "(din cunoștințele mele)"]
];

/* ---------- generare ---------- */
Quiz.bank = function () {
  const Q = []; const C = GEO.COUNTRIES;
  const mk = (c, key, q, correct, wrong, e) => { const w = [...new Set(wrong.filter(x => x !== correct))]; if (w.length < 3) return; Q.push({ c, key, q, a: [correct, ...shuffle(w).slice(0, 3)], e }); };
  const gv = c => c.gov === "M" ? "monarhie" : "republică";
  const nbs = c => c.nb.length ? "vecini: " + c.nb.map(n => GEO.CMAP[n].n).join(", ") : "fără vecini pe uscat";
  const ctxC = c => `${c.n} · Europa ${GEO.REG_EU[c.reg] ? GEO.REG_EU[c.reg].n : ""} · capitala ${c.cap} · ${gv(c)} · ${nbs(c)}.`;
  const ctxK = k => `Județul ${k.n} (${k.id}) · reședința ${k.seat} · ${GEO.HIST[k.hist].n} · regiunea ${GEO.DEV[k.dev].n}.${k.x ? " " + k.x : ""}`;
  /* Europa */
  C.forEach(c => {
    mk("eu", "eu-cap|cap:" + c.id, `Care este capitala statului ${c.n}?`, c.cap, C.map(x => x.cap), ctxC(c));
    mk("eu", "eu-cap|cap:" + c.id, `${c.cap} este capitala…`, c.n, C.map(x => x.n), ctxC(c));
    if (c.nb.length >= 1) {
      const non = C.filter(x => x.id !== c.id && !c.nb.includes(x.id) && !x.nb.includes(c.id));
      const same = non.filter(x => x.reg !== c.reg);
      mk("eu", "eu-tari|" + c.id, `Care dintre aceste state se învecinează cu ${c.n}?`, GEO.CMAP[pick(c.nb, 1)[0]].n, non.map(x => x.n), `Vecinii statului ${c.n}: ${c.nb.map(n => GEO.CMAP[n].n).join(", ")}.`);
    }
    if (c.nb.length >= 3) {
      const non = C.filter(x => x.id !== c.id && !c.nb.includes(x.id) && !x.nb.includes(c.id));
      const nearNon = non.filter(x => x.reg === c.reg || ["vest", "centru", "sudest", "est"].includes(x.reg));
      const pickNon = (nearNon.length ? pick(nearNon, 1) : pick(non, 1))[0];
      if (pickNon) mk("eu", "eu-tari|" + c.id, `Cu care dintre aceste state NU se învecinează ${c.n}?`, pickNon.n, c.nb.map(n => GEO.CMAP[n].n), `Vecinii statului ${c.n}: ${c.nb.map(n => GEO.CMAP[n].n).join(", ")}.`);
    }
  });
  ["BEL", "NLD", "ESP", "NOR", "SWE", "DNK", "GBR", "LUX", "LIE", "MCO", "AND", "FRA", "DEU", "ITA", "POL", "PRT", "CHE", "GRC", "ROU", "VAT"].forEach(id => { const c = GEO.CMAP[id]; Q.push({ c: "eu", key: "gov|" + id, q: `${c.n} este…`, a: c.gov === "M" ? ["monarhie", "republică", "federație teocratică", "imperiu"] : ["republică", "monarhie", "principat", "regat"], e: ctxC(c) }); });
  GEO.TERRITORIES.filter(t => !["CYN", "ESB", "WSB", "JEY", "GGY"].includes(t.id)).forEach(t => {
    const owners = [...new Set(GEO.TERRITORIES.map(x => x.of))];
    mk("eu", "eu-terr|" + t.id, `Cui aparține ${t.n}?`, t.of, [...owners, "Islanda", "Germania", "Franța", "Suedia"], t.x);
  });
  /* România */
  GEO.COUNTIES.filter(k => k.id !== "IF" && k.id !== "B").forEach(k => {
    const seats = GEO.COUNTIES.filter(x => x.id !== "IF").map(x => x.seat);
    mk("ro", "ro-res|seat:" + k.id, `Care este reședința județului ${k.n}?`, k.seat, seats, ctxK(k));
    mk("ro", "ro-res|seat:" + k.id, `${k.seat} este reședința județului…`, k.n, GEO.COUNTIES.map(x => x.n), ctxK(k));
    if (!["AR", "SM", "SJ", "BN", "HD"].includes(k.id)) mk("ro", "ro-reg-i|" + k.hist, `Din ce regiune istorică face parte județul ${k.n}?`, GEO.HIST[k.hist].n, Object.values(GEO.HIST).map(x => x.n), ctxK(k));
    mk("ro", "ro-reg-d|" + k.dev, `În ce regiune de dezvoltare se află județul ${k.n}?`, GEO.DEV[k.dev].n, Object.values(GEO.DEV).map(x => x.n), ctxK(k));
  });
  Object.entries(GEO.DEV).forEach(([d, r]) => { const mem = GEO.COUNTIES.filter(k => k.dev === d); const out = GEO.COUNTIES.filter(k => k.dev !== d); mk("ro", "ro-reg-d|" + d, `Care județ face parte din regiunea ${r.n}?`, pick(mem, 1)[0].n, out.map(k => k.n), `Regiunea ${r.n}: ${mem.map(k => k.n).join(", ")}.`); });
  /* Ape: România */
  const intos = ["Dunăre", "Tisa", "Siret", "Timiș", "Argeș", "Crișul Repede", "Ialomița", "Marea Neagră", "Prut", "Mureș"];
  GEO.RO_RIVERS.filter(r => r.core).forEach(r => mk("ape", "ro-riv|r:" + r.id, `În ce se varsă râul ${r.n}?`, r.into, intos, `${r.n} se varsă în ${r.into}.`));
  /* Europa: fluvii */
  GEO.EU_RIVERS.forEach(r => mk("ape", "eu-fl|rv:" + r.id, `În ce mare / ocean se varsă ${r.n}?`, r.sea, GEO.EU_SEAS_OF_MOUTH, `${r.n} → ${r.sea}.`));
  const long = GEO.EU_RIVERS.filter(r => r.len).sort((a, b) => b.len - a.len);
  for (let i = 0; i < long.length; i++) for (let j = i + 2; j < long.length; j += 2) { const a = long[i], b = long[j]; Q.push({ c: "ape", key: "eu-fl|rv:" + a.id, q: `Care dintre aceste fluvii este mai lung: ${a.n} sau ${b.n}?`, a: [a.n, b.n, "Au aceeași lungime", "Nu se poate compara"], e: `${a.n} are ${a.len} km, ${b.n} are ${b.len} km (cifrele din caiet).` }); }
  const LT = { "Ladoga": "Glaciare", "Onega": "Glaciare", "Vänern": "Glaciare", "Vättern": "Glaciare", "Mälaren": "Glaciare", "Como": "Glaciare", "Maggiore": "Glaciare", "Garda": "Glaciare", "Geneva (Leman)": "Glaciare", "Boden (Constanța)": "Glaciare", "Bâlea": "Glaciare", "Bucura": "Glaciare", "Zănoaga": "Glaciare", "Ohrid": "Tectonice", "Prespa": "Tectonice", "Sfânta Ana": "Vulcanice", "Albano": "Vulcanice", "Bolsena": "Vulcanice", "Nemi": "Vulcanice", "Plitvice": "Carstice", "Zătonul": "Carstice", "Ochiul Beiului": "Carstice", "Iezerul Ighiel": "Carstice", "Vărășoaia": "Carstice", "Lacul Roșu": "De baraj natural", "Cuejdel": "De baraj natural", "Razim–Sinoe": "Litorale (lagune, limane)", "Laguna Veneției": "Litorale (lagune, limane)" };
  const allT = GEO.LAKE_TYPES.map(t => t.n);
  Object.entries(LT).forEach(([l, t]) => mk("ape", "lac|" + l, `Ce tip de lac este ${l}?`, t, allT, `${l}: lac ${t.toLowerCase()}.`));
  /* Dunărea: afluenții pe sectoare (din caiet) */
  const SN = ["superior", "mijlociu", "inferior"], afKey = n => GEO.DAFMAP[n] ? "dun-af|rv:" + n : "ro-riv|r:" + n;
  GEO.DAN_AF_ALL.forEach(([n, s]) => {
    Q.push({ c: "ape", key: afKey(n), q: `În ce sector al Dunării se varsă râul ${n}?`, a: ["sectorul " + SN[s], ...SN.filter((x, k) => k !== s).map(x => "sectorul " + x)], e: `${n}: afluent din sectorul ${SN[s]} (${GEO.DANUBE[s].f}).` });
    mk("ape", afKey(n), `Care dintre aceste râuri este afluent al Dunării în sectorul ${SN[s]}?`, n, GEO.DAN_AF_ALL.filter(x => x[1] !== s).map(x => x[0]), `Sectorul ${SN[s]}: ${GEO.DAN_AF_ALL.filter(x => x[1] === s).map(x => x[0]).join(", ")}.`);
  });
  /* Întrebări cu hartă: un element colorat, alegi numele */
  const MAPQ = { "eu-tari": "eu", "eu-terr": "eu", "ro-jud": "ro", "ro-reg-d": "ro", "ro-riv": "ape", "eu-fl": "ape", "dun-af": "ape", "eu-lac": "ape", "fz-mari": "ins", "fz-pen": "ins", "fz-ins": "ins", "fz-str": "ins" };
  Object.entries(MAPQ).forEach(([sk, c]) => { const set = Sets.ALL[sk]; set.items.forEach(it => { Q.push({ c, key: sk + "|" + it.id, q: set.q, map: { set: sk, id: it.id }, a: [it.label, ...shuffle(set.items.filter(x => x.id !== it.id && x.label !== it.label).map(x => x.label)).slice(0, 3)], e: plainInfo(it.info) }); }); });
  return Q.concat(GEO.HAND.map((h, i) => ({ c: h.c, key: "hand|" + h.q.slice(0, 40), q: h.q, a: h.a.slice(), e: h.e })));
};

/* ---------- ecran principal ---------- */
Quiz.menu = function (root) {
  setKeys(null);
  const hist = Store.hist().filter(h => h.kind === "test").slice(0, 6); const o = Object.assign({ cat: "mix", n: 20, tm: 0, wk: 0, rd: 0 }, Store.get("qopts", {}));
  const bank = Quiz.bank(); const cnt = c => c === "mix" ? bank.length : bank.filter(q => q.c === c).length; const mapN = bank.filter(q => q.map).length;
  root.innerHTML = `<div class="page"><div class="phead"><div><h1>Teste grilă</h1><p>${bank.length} de întrebări, dintre care ${mapN} cu hartă. După fiecare răspuns vezi explicația; la final, ce să repeți.</p></div></div>
  <div class="quizsetup"><div><h3>Ce intră în test</h3><div class="catgrid" id="cats">${Quiz.CATS.map(c => `<button class="catb ${c[0] === o.cat ? "on" : ""}" data-c="${c[0]}"><b>${c[1]}</b><span>${c[2] || "toate capitolele, amestecate"}</span><em>${cnt(c[0])}</em></button>`).join("")}</div></div>
  <div class="card"><h3>Setări</h3><div class="setl">Număr de întrebări</div><div class="seg" id="num">${[10, 20, 30, 50].map(n => `<button data-n="${n}" class="${o.n === n ? "on" : ""}">${n}</button>`).join("")}</div>
  <div class="setl">Cronometru pe întrebare</div><div class="seg" id="tmr">${[[0, "Fără"], [30, "30 s"], [15, "15 s"]].map(([v, l]) => `<button data-t="${v}" class="${o.tm === v ? "on" : ""}">${l}</button>`).join("")}</div>
  <div class="setl">Ce întrebări</div><div class="seg" id="wk"><button data-w="0" class="${o.wk ? "" : "on"}">Amestecate</button><button data-w="1" class="${o.wk ? "on" : ""}">Doar din greșelile mele</button></div>
  <div class="setl">Întrebări despre reședințe</div><div class="seg" id="rd"><button data-r="0" class="${o.rd ? "" : "on"}">Toate</button><button data-r="1" class="${o.rd ? "on" : ""}">Doar cu alt nume decât județul</button></div>
  <button class="btn red wide big" id="go" style="margin-top:22px"><span>Începe testul</span>${icon("skip")}</button><p class="small muted" style="margin-top:8px">Taste: 1–4 pentru variante, Enter pentru următoarea.</p>
  ${hist.length ? `<h3 style="margin-top:22px">Ultimele teste</h3>${hist.map(h => `<div class="hchip"><div class="ring sm" style="--p:${h.pct}"><span>${h.pct}</span></div><div><b>${h.name}</b><small>${h.n} întrebări · ${new Date(h.t).toLocaleDateString("ro-RO", { day: "numeric", month: "short" })}</small></div></div>`).join("")}` : ""}</div></div></div>`;
  const save = () => Store.set("qopts", o);
  $$("#cats .catb", root).forEach(b => b.onclick = () => { o.cat = b.dataset.c; $$("#cats .catb", root).forEach(x => x.classList.toggle("on", x === b)); save(); });
  const wire = (sel, fn) => $$(sel + " button", root).forEach(b => b.onclick = () => { $$(sel + " button", root).forEach(x => x.classList.toggle("on", x === b)); fn(b); save(); });
  wire("#num", b => o.n = +b.dataset.n); wire("#tmr", b => o.tm = +b.dataset.t); wire("#wk", b => o.wk = +b.dataset.w); wire("#rd", b => o.rd = +b.dataset.r);
  $("#go", root).onclick = () => Quiz.run(root, { ...o });
};

Quiz.run = function (root, o) {
  let bank = Quiz.bank();
  if (o.cat !== "mix") bank = bank.filter(q => q.c === o.cat);
  /* „Care e reședința județului Buzău?” nu învață nimic: la cerere, scoatem reședințele cu același nume ca județul */
  if (o.rd) bank = bank.filter(q => !q.key.startsWith("ro-res|seat:") || !GEO.sameSeat(q.key.slice(12)));
  if (o.wk) { const weak = new Set(Store.weak(200)); const w = bank.filter(q => weak.has(q.key)); if (w.length >= 4) bank = w; }
  const byKey = {}; shuffle(bank).forEach(q => { (byKey[q.key] = byKey[q.key] || []).push(q); });
  let pool = []; const lists = Object.values(byKey); let more = true;
  while (more && pool.length < o.n * 3) { more = false; for (const l of shuffle(lists)) if (l.length) { pool.push(l.pop()); more = true; } }
  const qs = shuffle(pool).slice(0, o.n).map(q => ({ ...q, opts: shuffle(q.a), correct: q.a[0] }));
  if (qs.length < 4) { root.innerHTML = `<div class="page card"><p>Prea puține întrebări pentru această alegere.</p><a class="btn" href="#/teste">Înapoi</a></div>`; return; }
  let i = 0, right = 0, timer = null, left = 0, locked = false; const ans = [];
  const cname = c => (Quiz.CATS.find(x => x[0] === c) || [0, c])[1].split(" (")[0];
  const draw = () => {
    clearInterval(timer); locked = false;
    if (i >= qs.length) return end();
    const q = qs[i];
    root.innerHTML = `<div class="page game quiz"><div class="gbar"><a class="back" href="#/teste" id="quit">${icon("cross")}Renunță</a><span class="gmode">${icon("test")}${cname(o.cat)}</span><div class="segs">${ans.map(x => `<i class="${x.ok ? "ok" : "bad"}"></i>`).join("")}<i class="cur"></i>${"<i></i>".repeat(qs.length - i - 1)}</div>${o.tm ? `<span class="timer" id="tmv">${o.tm}</span>` : ""}<div class="gscore"><span>Corecte</span><b>${right}</b></div><span class="gcount">${i + 1}/${qs.length}</span></div>
      <div class="qwrap ${q.map ? "withmap" : ""}">${q.map ? `<div class="qmap" id="qm"></div>` : ""}<div class="card qcard"><span class="pill">${cname(q.c)}</span><div class="q">${q.q}</div><div class="opts">${q.opts.map((x, n) => `<button class="opt" data-a="${esc(x)}"><kbd>${n + 1}</kbd>${x}</button>`).join("")}</div><div id="fb"></div></div></div></div>`;
    if (q.map) { const set = Sets.ALL[q.map.set]; const m = buildMap(set.map, $("#qm", root), {}); set.setup(m); Games.tint(m, set); const it = set.items.find(x => x.id === q.map.id); hl(m, set, it, "hl"); const b = set.kind === "region" ? null : m.bbox(it.id); if (b && (b.x1 - b.x0) * (b.y1 - b.y0) < 2500) focusItem(m, set, it, 2.4); if (set.kind === "line") { const c = itemCenter(m, set, it); if (c) m.pulse(c[0], c[1]); } }
    $$(".opt", root).forEach(b => b.onclick = () => pickA(b.dataset.a, b));
    if (o.tm) { left = o.tm; timer = setInterval(() => { left--; const t = $("#tmv", root); if (!t) { clearInterval(timer); return; } t.textContent = left; t.classList.toggle("low", left <= 5); if (left <= 0) { clearInterval(timer); pickA(null); } }, 1000); }
  };
  function pickA(a, btn) {
    const sg = $$(".segs i", root)[i];
    if (locked) return; locked = true; clearInterval(timer); const q = qs[i]; const ok = a === q.correct; if (ok) right++;
    ans.push({ q, a, ok }); const [k1, ...k2] = q.key.split("|"); Store.rec(k1, k2.join("|"), ok);
    $$(".opt", root).forEach(b => { b.disabled = true; if (b.dataset.a === q.correct) b.classList.add("ok"); }); if (btn && !ok) btn.classList.add("bad"); if (sg) sg.className = ok ? "ok" : "bad"; const sc = $(".gscore b", root); if (sc) sc.textContent = right;
    $("#fb", root).innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}">${ok ? "Corect" : (a === null ? "Timpul a expirat. Corect: <b>" + q.correct + "</b>" : "Greșit. Corect: <b>" + q.correct + "</b>")}${q.e ? `<span class="ex">${q.e}</span>` : ""}</div><button class="btn blue wide" id="nx" style="margin-top:12px">${i + 1 >= qs.length ? "Vezi rezultatul" : "Următoarea"} <kbd>Enter</kbd></button>`;
    $("#nx", root).onclick = () => { i++; draw(); };
  }
  setKeys(e => { if (/^[1-4]$/.test(e.key)) { const b = $$(".opt", root)[+e.key - 1]; if (b && !b.disabled) b.click(); } if (e.key === "Enter") { const nx = $("#nx", root); if (nx) { e.preventDefault(); nx.click(); } } });
  function end() {
    setKeys(null);
    const pct = Math.round(right / qs.length * 100); if (pct >= 80) confetti();
    Store.addHist({ t: Date.now(), kind: "test", name: cname(o.cat), pct, n: qs.length });
    const by = {}; ans.forEach(x => { const c = x.q.c; by[c] = by[c] || [0, 0]; by[c][1]++; if (x.ok) by[c][0]++; });
    const bad = ans.filter(x => !x.ok);
    const recSets = {}; bad.forEach(x => { const sk = x.q.key.split("|")[0]; if (Sets.ALL[sk]) recSets[sk] = (recSets[sk] || 0) + 1; });
    root.innerHTML = `<div class="page"><div class="card resultcard"><div><div class="bigpct ${pctCls(pct)}">${pct}%</div><p class="sub muted">${right} din ${qs.length} corecte</p></div><div><h2>${pct >= 90 ? "Excelent! Ești pregătit." : pct >= 70 ? "Bine, mai ai puțin de repetat." : "Mai exersează. Uite exact ce."}</h2>
      <div class="catbars">${Object.entries(by).map(([c, v]) => { const p = Math.round(v[0] / v[1] * 100); return `<div class="cbar"><span>${cname(c)}</span><div class="bar"><i style="width:${p}%;background:${p >= 80 ? "var(--ok)" : p >= 50 ? "#e0a200" : "var(--bad)"}"></i></div><b>${v[0]}/${v[1]}</b></div>`; }).join("")}</div>
      ${Object.keys(recSets).length ? `<div class="note" style="margin-top:16px"><b>Exersează pe hartă:</b><div class="chips" style="margin-top:6px">${Object.entries(recSets).sort((a, b) => b[1] - a[1]).map(([k, n]) => `<a class="chip big" href="#/jocuri/s/${k}">${Sets.ALL[k].label} (${n})</a>`).join("")}</div></div>` : ""}
      <div class="row" style="margin-top:16px">${bad.length ? `<button class="btn red" id="wr">Repetă greșelile (${bad.length})</button>` : ""}<a class="btn line" href="#/teste">Alt test</a></div></div></div>
      ${bad.length ? `<h2 style="margin-top:30px">Ce ai greșit</h2><div class="review">${bad.map(x => `<div class="item bad"><b>${x.q.map ? x.q.q + " <span class='pill'>hartă</span>" : x.q.q}</b><div class="small">Tu: <span style="color:var(--bad);font-weight:600">${x.a === null ? "nimic (timp expirat)" : x.a}</span> · Corect: <b style="color:var(--ok)">${x.q.correct}</b></div>${x.q.e ? `<div class="small muted">${x.q.e}</div>` : ""}</div>`).join("")}</div>` : ""}</div>`;
    const w = $("#wr", root); if (w) w.onclick = () => { const keys = new Set(bad.map(x => x.q.key)); const sub = { ...o, n: Math.max(4, bad.length) }; Quiz.runList(root, sub, qs.filter(q => keys.has(q.key))); };
  }
  Quiz._draw = draw; draw();
};
Quiz.runList = function (root, o, list) { const orig = Quiz.bank; Quiz.bank = () => list.map(q => ({ ...q, a: q.a })); try { Quiz.run(root, { ...o, cat: "mix", wk: 0, n: list.length }); } finally { Quiz.bank = orig; } };
Quiz.render = Quiz.menu;
