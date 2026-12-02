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
  /* Europa */
  C.forEach(c => {
    mk("eu", "eu-cap|cap:" + c.id, `Care este capitala statului ${c.n}?`, c.cap, C.map(x => x.cap), `Capitala: ${c.cap}.`);
    mk("eu", "eu-cap|cap:" + c.id, `${c.cap} este capitala…`, c.n, C.map(x => x.n), `${c.cap} este capitala statului ${c.n}.`);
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
  ["BEL", "NLD", "ESP", "NOR", "SWE", "DNK", "GBR", "LUX", "LIE", "MCO", "AND", "FRA", "DEU", "ITA", "POL", "PRT", "CHE", "GRC", "ROU", "VAT"].forEach(id => { const c = GEO.CMAP[id]; Q.push({ c: "eu", key: "gov|" + id, q: `${c.n} este…`, a: c.gov === "M" ? ["monarhie", "republică", "federație teocratică", "imperiu"] : ["republică", "monarhie", "principat", "regat"], e: `${c.n}: ${c.gov === "M" ? "monarhie" : "republică"}.` }); });
  GEO.TERRITORIES.filter(t => !["CYN", "ESB", "WSB", "JEY", "GGY"].includes(t.id)).forEach(t => {
    const owners = [...new Set(GEO.TERRITORIES.map(x => x.of))];
    mk("eu", "eu-terr|" + t.id, `Cui aparține ${t.n}?`, t.of, [...owners, "Islanda", "Germania", "Franța", "Suedia"], t.x);
  });
  /* România */
  GEO.COUNTIES.filter(k => k.id !== "IF" && k.id !== "B").forEach(k => {
    const seats = GEO.COUNTIES.filter(x => x.id !== "IF").map(x => x.seat);
    mk("ro", "ro-res|seat:" + k.id, `Care este reședința județului ${k.n}?`, k.seat, seats, `Reședința județului ${k.n}: ${k.seat}.`);
    mk("ro", "ro-res|seat:" + k.id, `${k.seat} este reședința județului…`, k.n, GEO.COUNTIES.map(x => x.n), `${k.seat} – reședința județului ${k.n}.`);
    if (!["AR", "SM", "SJ", "BN", "HD"].includes(k.id)) mk("ro", "ro-reg-i|" + k.hist, `Din ce regiune istorică face parte județul ${k.n}?`, GEO.HIST[k.hist].n, Object.values(GEO.HIST).map(x => x.n), `Județul ${k.n}: ${GEO.HIST[k.hist].n}.`);
    mk("ro", "ro-reg-d|" + k.dev, `În ce regiune de dezvoltare se află județul ${k.n}?`, GEO.DEV[k.dev].n, Object.values(GEO.DEV).map(x => x.n), `Județul ${k.n}: regiunea ${GEO.DEV[k.dev].n}.`);
  });
  Object.entries(GEO.DEV).forEach(([d, r]) => { const mem = GEO.COUNTIES.filter(k => k.dev === d); const out = GEO.COUNTIES.filter(k => k.dev !== d); mk("ro", "ro-reg-d|" + d, `Care județ face parte din regiunea ${r.n}?`, pick(mem, 1)[0].n, out.map(k => k.n), `Regiunea ${r.n}: ${mem.map(k => k.n).join(", ")}.`); });
  /* Ape: România */
  const intos = ["Dunăre", "Tisa", "Siret", "Timiș", "Argeș", "Crișul Repede", "Ialomița", "Marea Neagră", "Prut", "Mureș"];
  GEO.RO_RIVERS.filter(r => r.core).forEach(r => mk("ape", "ro-riv|r:" + r.id, `În ce se varsă râul ${r.n}?`, r.into, intos, `${r.n} se varsă în ${r.into}.`));
  /* Europa: fluvii */
  GEO.EU_RIVERS.forEach(r => mk("ape", "eu-fl|rv:" + r.id, `În ce mare / ocean se varsă ${r.n}?`, r.sea, GEO.EU_SEAS_OF_MOUTH, `${r.n} → ${r.sea}.`));
  const long = GEO.EU_RIVERS.filter(r => r.len).sort((a, b) => b.len - a.len);
  for (let i = 0; i < long.length; i++) for (let j = i + 2; j < long.length; j += 2) { const a = long[i], b = long[j]; Q.push({ c: "ape", key: "eu-fl|rv:" + a.id, q: `Care dintre aceste fluvii este mai lung: ${a.n} sau ${b.n}?`, a: [a.n, b.n, "Au aceeași lungime", "Nu se poate compara"], e: `${a.n} are ${a.len} km, ${b.n} are ${b.len} km (cifrele din caiet).` }); }
  const LT = { "Ladoga": "Glaciare", "Onega": "Glaciare", "Vänern": "Glaciare", "Vättern": "Glaciare", "Mälaren": "Glaciare", "Como": "Glaciare", "Maggiore": "Glaciare", "Garda": "Glaciare", "Bâlea": "Glaciare", "Bucura": "Glaciare", "Zănoaga": "Glaciare", "Ohrid": "Tectonice", "Prespa": "Tectonice", "Sfânta Ana": "Vulcanice", "Albano": "Vulcanice", "Bolsena": "Vulcanice", "Nemi": "Vulcanice", "Plitvice": "Carstice", "Zătonul": "Carstice", "Iezerul Ighiel": "Carstice", "Vărășoaia": "Carstice", "Lacul Roșu": "De baraj natural", "Cuejdel": "De baraj natural", "Razim–Sinoe": "Litorale (lagune, limane)", "Laguna Veneției": "Litorale (lagune, limane)" };
  const allT = GEO.LAKE_TYPES.map(t => t.n);
  Object.entries(LT).forEach(([l, t]) => mk("ape", "lac|" + l, `Ce tip de lac este ${l}?`, t, allT, `${l}: lac ${t.toLowerCase()}.`));
  /* Insule, peninsule, mări (adăugat) */
  const W = window.MAP_WATER.points; const labelCat = { seas: "mare / golf", oceans: "ocean", straits: "strâmtoare", peninsulas: "peninsulă", islands: "insulă" };
  ["straits", "peninsulas", "islands"].forEach(cat => W[cat].filter(p => !p.off).forEach(p => {
    if (cat === "seas" && /Golf|Skagerrak|Kara/.test(p.n)) { }
    Q.push({ c: "ins", key: "fz-" + { seas: "mari", straits: "str", peninsulas: "pen", islands: "ins" }[cat] + "|pt:" + cat + ":" + p.n, q: `${p.n} este o…`, a: [labelCat[cat], ...["mare / golf", "strâmtoare", "peninsulă", "insulă"].filter(x => x !== labelCat[cat]).slice(0, 3)], e: `${p.n}: ${labelCat[cat]}.` });
  }));
  return Q.concat(GEO.HAND.map((h, i) => ({ c: h.c, key: "hand|" + h.q.slice(0, 40), q: h.q, a: h.a.slice(), e: h.e })));
};

/* ---------- ecran principal ---------- */
Quiz.menu = function (root) {
  const hist = Store.hist().filter(h => h.kind === "test").slice(0, 6);
  root.innerHTML = `<div class="page"><h1>Teste grilă</h1><p class="muted">Întrebări cu 4 variante, cu corectură și explicații. Alege domeniul, numărul de întrebări și (dacă vrei) cronometrul.</p>
  <div class="grid g2"><div class="card"><h3>1. Domeniul</h3><div class="menu-grid" id="cats">${Quiz.CATS.map((c, i) => `<button class="choice ${i === 0 ? "on" : ""}" data-c="${c[0]}" style="${i === 0 ? "border-color:var(--teal);background:#e6f4f4" : ""}"><b>${c[1]}</b><span>${c[2]}</span></button>`).join("")}</div></div>
  <div class="card"><h3>2. Setările</h3><p class="small muted">Număr de întrebări</p><div class="seg" id="num"><button data-n="10" class="on">10</button><button data-n="20">20</button><button data-n="30">30</button><button data-n="50">50</button></div>
  <p class="small muted" style="margin-top:12px">Cronometru</p><div class="seg" id="tmr"><button data-t="0" class="on">Fără</button><button data-t="25">25 s / întrebare</button><button data-t="15">15 s / întrebare</button></div>
  <p class="small muted" style="margin-top:12px">Repetare</p><div class="seg" id="wk"><button data-w="0" class="on">Întrebări noi</button><button data-w="1">Din greșelile mele</button></div>
  <div style="margin-top:18px"><button class="btn teal" id="go">Începe testul →</button></div></div></div>
  ${hist.length ? `<div class="card" style="margin-top:16px"><h3>Ultimele rezultate</h3><div class="grid g3">${hist.map(h => `<div class="card stat"><b>${h.pct}%</b><span>${h.name} · ${h.n} întrebări<br>${new Date(h.t).toLocaleDateString("ro-RO")}</span></div>`).join("")}</div></div>` : ""}</div>`;
  let cat = "mix", n = 10, tm = 0, wk = 0;
  const wire = (sel, fn) => $$(sel + " button", root).forEach(b => b.onclick = () => { $$(sel + " button", root).forEach(x => x.classList.toggle("on", x === b)); fn(b); });
  $$("#cats .choice", root).forEach(b => b.onclick = () => { cat = b.dataset.c; $$("#cats .choice", root).forEach(x => { x.style.borderColor = x === b ? "var(--teal)" : ""; x.style.background = x === b ? "#e6f4f4" : ""; }); });
  wire("#num", b => n = +b.dataset.n); wire("#tmr", b => tm = +b.dataset.t); wire("#wk", b => wk = +b.dataset.w);
  $("#go", root).onclick = () => Quiz.run(root, { cat, n, tm, wk });
};

Quiz.run = function (root, o) {
  let bank = Quiz.bank();
  if (o.cat !== "mix") bank = bank.filter(q => q.c === o.cat);
  if (o.wk) { const weak = new Set(Store.weak(80).map(k => k.split("|").slice(0, 1).join("") + "|" + k.split("|").slice(1).join("|"))); const w = bank.filter(q => weak.has(q.key)); if (w.length >= 4) bank = w; }
  /* evită dublurile aceleiași chei */
  const byKey = {}; shuffle(bank).forEach(q => { (byKey[q.key] = byKey[q.key] || []).push(q); });
  let pool = []; const lists = Object.values(byKey); let more = true;
  while (more && pool.length < o.n * 3) { more = false; for (const l of shuffle(lists)) if (l.length) { pool.push(l.pop()); more = true; } }
  const qs = shuffle(pool).slice(0, o.n).map(q => { const correct = q.a[0]; const opts = shuffle(q.a); return { ...q, opts, correct }; });
  if (qs.length < 4) { root.innerHTML = `<div class="page card"><p>Prea puține întrebări pentru această alegere.</p><button class="btn" onclick="location.hash='#/teste'">Înapoi</button></div>`; return; }
  let i = 0, right = 0, timer = null, left = 0; const ans = [];
  const cname = c => (Quiz.CATS.find(x => x[0] === c) || [0, c])[1].split(" (")[0];
  const draw = () => {
    clearInterval(timer);
    if (i >= qs.length) return end();
    const q = qs[i];
    root.innerHTML = `<div class="page"><div class="gamebar"><button class="btn ghost sm" id="quit">✕ Renunță</button><span class="sp"></span><div class="score"><span class="muted">${i + 1} / ${qs.length}</span><span>Corecte <span class="n">${right}</span></span>${o.tm ? `<span class="timer" id="tmv">${o.tm}</span>` : ""}</div></div>
      <div class="bar" style="margin-bottom:14px"><i style="width:${i / qs.length * 100}%"></i></div>
      <div class="card qcard"><div class="qmeta"><span class="pill">${cname(q.c)}</span></div><div class="q">${q.q}</div><div class="opts">${q.opts.map(x => `<button class="opt" data-a="${esc(x)}">${x}</button>`).join("")}</div><div id="fb"></div></div></div>`;
    $("#quit", root).onclick = () => { clearInterval(timer); location.hash = "#/teste"; };
    $$(".opt", root).forEach(b => b.onclick = () => pickA(b.dataset.a, b));
    if (o.tm) { left = o.tm; timer = setInterval(() => { left--; const t = $("#tmv", root); if (!t) { clearInterval(timer); return; } t.textContent = left; t.classList.toggle("low", left <= 5); if (left <= 0) { clearInterval(timer); pickA(null); } }, 1000); }
  };
  let locked = false;
  function pickA(a, btn) {
    if (locked) return; locked = true; clearInterval(timer); const q = qs[i]; const ok = a === q.correct; if (ok) right++;
    ans.push({ q, a, ok }); Store.rec(q.key.split("|")[0], q.key.split("|").slice(1).join("|"), ok);
    $$(".opt", root).forEach(b => { b.disabled = true; if (b.dataset.a === q.correct) b.classList.add("ok"); });
    if (btn && !ok) btn.classList.add("bad");
    $("#fb", root).innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}">${ok ? "✓ Corect" : (a === null ? "⏱ Timpul a expirat" : "✗ Greșit")}<span class="ex">${q.e || ""}</span></div><button class="btn teal" id="nx" style="margin-top:12px">${i + 1 >= qs.length ? "Vezi rezultatul" : "Următoarea →"}</button>`;
    $("#nx", root).onclick = () => { i++; locked = false; draw(); };
  }
  function end() {
    const pct = Math.round(right / qs.length * 100); if (pct >= 80) confetti();
    Store.addHist({ t: Date.now(), kind: "test", name: cname(o.cat), pct, n: qs.length });
    const by = {}; ans.forEach(x => { const c = x.q.c; by[c] = by[c] || [0, 0]; by[c][1]++; if (x.ok) by[c][0]++; });
    const bad = ans.filter(x => !x.ok);
    root.innerHTML = `<div class="page"><div class="card result"><div class="big">${pct}%</div><h2>${right} din ${qs.length} corecte</h2><p class="muted">${pct >= 90 ? "Excelent!" : pct >= 70 ? "Bine, mai ai puțin de repetat." : "Mai exersează: vezi greșelile mai jos."}</p>
      <div class="grid g4" style="margin:16px 0">${Object.entries(by).map(([c, v]) => `<div class="card stat"><b>${Math.round(v[0] / v[1] * 100)}%</b><span>${cname(c)} (${v[0]}/${v[1]})</span></div>`).join("")}</div>
      <div class="row" style="justify-content:center"><button class="btn teal" id="again">Alt test</button><button class="btn ghost" id="wr">Repetă doar greșelile mele</button></div></div>
      ${bad.length ? `<h2 style="margin-top:24px">Greșelile tale</h2><div class="review">${bad.map(x => `<div class="item bad"><b>${x.q.q}</b><div class="small">Răspunsul tău: <span style="color:var(--red)">${x.a === null ? "— (timp expirat)" : x.a}</span><br>Corect: <b style="color:var(--green)">${x.q.correct}</b></div><div class="small muted">${x.q.e || ""}</div></div>`).join("")}</div>` : ""}</div>`;
    $("#again", root).onclick = () => location.hash = "#/teste";
    $("#wr", root).onclick = () => Quiz.run(root, { ...o, wk: 1 });
  }
  draw();
};
Quiz.render = Quiz.menu;
