/* Jocuri pe hartă: Învață · Arată pe hartă · Ce e colorat? · Harta oarbă · Potrivește */
const Games = {};
Games.MODES = [
  ["invata", "invata", "Învață", "Îți arăt fiecare element pe hartă, cu ce trebuie să știi despre el."],
  ["arata", "arata", "Arată pe hartă", "Primești un nume și apeși unde e. Ai 2 încercări și un indiciu."],
  ["marcat", "marcat", "Ce e colorat?", "Un element se aprinde pe hartă; alegi numele dintre variante (de la 2 la 8)."],
  ["oarba", "oarba", "Harta oarbă", "Ca la test: pe hartă sunt numere, tu scrii numele fiecăruia."],
  ["infinit", "infinit", "Infinit", "Joci cât vrei, fără final, cu „Arată pe hartă”, „Ce e colorat?” sau amândouă. Ce greșești revine des, ce știi apare tot mai rar."]
];
const modeName = m => (Games.MODES.find(x => x[0] === m) || [0, 0, m])[2];
const SHORT = { invata: "Învață", arata: "Arată", marcat: "Colorat", oarba: "Oarbă", infinit: "Infinit" };
let _keyHandler = null;
function setKeys(fn) { if (_keyHandler) document.removeEventListener("keydown", _keyHandler); _keyHandler = fn; if (fn) document.addEventListener("keydown", fn); }

/* ---------- Hub ---------- */
Games.hub = function (root) {
  setKeys(null);
  const o = Store.opts();
  root.innerHTML = `<div class="page"><div class="phead"><div><h1>Jocuri pe hartă</h1><p>Fiecare temă are 4 moduri, de la ușor la ca-n test, plus „Infinit”, care se adaptează la ce greșești. Apasă direct pe mod ca să începi (${o.n ? o.n + " întrebări" : "toate elementele"}; schimbi din numele temei).</p></div></div>
  <div class="modekey">${Games.MODES.map(([k, ic, n, d]) => `<div>${icon(ic)}<b>${n}</b><span>${d}</span></div>`).join("")}</div>
  ${Sets.GROUPS.map(([g, gn]) => `<section class="hubsec" id="g-${g}"><div class="hubh"><h2>${gn}</h2><span>${App.groupMastery(g)}% știut</span></div>${Object.values(Sets.ALL).filter(s => s.grp === g).map(s => {
    const pct = Games.masteryPct(s);
    return `<div class="trow"><a class="tname" href="#/jocuri/s/${s.key}"><b>${s.label}</b><small>${s.items.length} elemente</small></a><div class="tmeter"><div class="meter"><i style="width:${pct}%"></i></div><span>${pct}%</span></div>
      <div class="tmodes">${Games.MODES.map(([k, ic]) => `<a href="#/jocuri/s/${s.key}/${k}" class="${k === "arata" ? "pri" : ""}">${icon(ic)}${SHORT[k]}</a>`).join("")}</div></div>`;
  }).join("")}${Object.entries(Sets.MATCH).filter(([k, m]) => m.grp === g).map(([k, m]) => `<div class="trow"><a class="tname" href="#/jocuri/p/${k}"><b>Potrivește: ${m.label}</b><small>${m.pairs.length} perechi, fără hartă</small></a><div class="tmeter"></div><div class="tmodes one"><a href="#/jocuri/p/${k}">${icon("match")}Joacă</a></div></div>`).join("")}</section>`).join("")}</div>`;
};

/* ---------- alegerea modului ---------- */
Games.setPage = function (root, key) {
  const full = Sets.ALL[key]; if (!full) return Games.hub(root);
  setKeys(null);
  const o = Store.opts(), set = Games.subset(full), cnt = set.items.length, tot = full.items.length;
  const weak = Games.weakItems(set);
  root.innerHTML = `<div class="page"><a class="back" href="#/jocuri">${icon("back")}Toate jocurile</a>
  <div class="setcard"><div class="setprev" id="prev"></div><div class="setinfo"><span class="pill">${Sets.GROUPS.find(g => g[0] === set.grp)[1]}</span><h1 style="margin:.3em 0 .2em">${set.label}</h1><p class="muted">${tot} elemente. Dacă e prima dată, începe cu „Învață”.</p>
    <div class="optrow"><span class="small muted">Ce intră în joc</span><div class="pickrow"><b>${cnt === tot ? `Toate cele ${tot}` : `${cnt} din ${tot}`}</b> ${pl(set)}<a class="btn sm line" href="#/jocuri/s/${key}/alege">${icon("settings")}Alege ${pl(set, true)}</a>${cnt < tot ? `<button class="btn sm ghost" id="pall">Pune-le pe toate</button>` : ""}</div></div>
    ${full.presets ? `<div class="presetrow">${full.presets.map(([l, ids], k) => { const on = ids.length === cnt && ids.every(id => set.items.some(i => i.id === id)); return `<button class="chip pchip ${on ? "on" : ""}" data-p="${k}">${on ? icon("check") : ""}${l} <small>${ids.length}</small></button>`; }).join("")}</div>` : ""}
    <div class="optrow"><span class="small muted">Câte întrebări</span><div class="seg" id="n">${[10, 20, 0].map(n => `<button data-n="${n}" class="${o.n === n ? "on" : ""}">${n || "Toate (" + cnt + ")"}</button>`).join("")}</div></div>
    <div class="optrow"><label class="chk"><input type="checkbox" id="wk" ${weak.length ? "" : "disabled"}> Doar ce am greșit${weak.length ? ` (${weak.length})` : " (încă nimic)"}</label></div>
    <div class="modegrid">${Games.MODES.map(([k, ic, n, d]) => `<button class="mode${k === "infinit" ? " wide" : ""}" data-m="${k}">${icon(ic)}<b>${n}</b><span>${d}</span></button>`).join("")}</div>
  </div></div></div>`;
  const pm = buildMap(set.map, $("#prev", root), { static: true }); set.setup(pm); Games.tint(pm, set); Games.markOff(pm, set);
  const pa = $("#pall", root); if (pa) pa.onclick = () => { Games.setOff(full, new Set()); Games.setPage(root, key); };
  $$(".pchip", root).forEach(b => b.onclick = () => { const keep = new Set(full.presets[+b.dataset.p][1]); Games.setOff(full, new Set(full.items.filter(i => !keep.has(i.id)).map(i => i.id))); Games.setPage(root, key); });
  $$("#n button", root).forEach(b => b.onclick = () => { $$("#n button", root).forEach(x => x.classList.toggle("on", x === b)); Store.setOpts({ n: +b.dataset.n }); });
  $$(".mode", root).forEach(b => b.onclick = () => { Games._weak = $("#wk", root).checked; location.hash = `#/jocuri/s/${key}/${b.dataset.m}`; });
};
Games.weakItems = set => { const st = Store.stats(); return set.items.filter(i => { const e = st[(i.src || set.key) + "|" + i.id]; return e && e.b > 0 && e.b >= e.o; }); };
/* % elemente știute (la temele amestecate progresul vine din temele de bază) */
Games.masteryPct = set => { const st = Store.stats(); return Math.round(set.items.filter(i => { const e = st[(i.src || set.key) + "|" + i.id]; return e && e.o > e.b; }).length / set.items.length * 100); };
/* felul în care e desenat un element (la temele amestecate diferă de la element la element) */
const kindOf = (set, it) => it.k || set.kind;
const nameIn = (set, id) => { const it = (set.all || set.items).find(i => i.id === id); return it ? it.nm || it.label : Sets.nameOf(id); };
/* colorează ușor elementele setului ca să se vadă ce e „de apăsat” */
Games.tint = function (m, set) {
  if (set.kind === "shape") set.items.forEach(i => m.cls(i.id, "cand"));
  if (set.kind === "region") set.items.forEach(i => i.ids.forEach(id => m.cls(id, "cand")));
  if (set.kind === "line") set.items.forEach(i => m.cls(i.id, "cand"));
};

/* ---------- carcasa unui joc ---------- */
Games.shell = function (root, set, mode) {
  const ic = (Games.MODES.find(x => x[0] === mode) || [0, "map"])[1];
  root.innerHTML = `<div class="page game"><div class="gbar"><a class="back" href="#/jocuri/s/${set.key}">${icon("back")}${set.label}</a><span class="gmode">${icon(ic)}${modeName(mode)}</span><div class="segs" id="segs"></div><div class="gscore" id="gsc"><span>Scor</span><b id="gscore">0</b></div><span class="gcount" id="gprog"></span></div>
    <div class="glayout"><div class="gmain"><div class="gq hide" id="gprompt"></div><div class="gmapbox"><div id="gmap"></div><div class="gtoast" id="gtoast"></div></div></div><aside class="gpanel" id="gpanel"></aside></div></div>`;
  const S = { root, set, mode, prompt: $("#gprompt", root), panel: $("#gpanel", root), toastEl: $("#gtoast", root) };
  S.toast = (html, type = "") => { const t = S.toastEl; t.innerHTML = html; t.className = "gtoast show " + type; clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove("show"), html.replace(/<[^>]+>/g, "").length > 70 ? 4000 : 2200); };
  S.prog = (i, n) => {
    const sg = $("#segs", root); if (sg.children.length !== n) sg.innerHTML = "<i></i>".repeat(n);
    [...sg.children].forEach((x, k) => x.classList.toggle("cur", k === i));
    $("#gprog", root).textContent = `${Math.min(i + 1, n)}/${n}`;
  };
  S.mark = (i, ok) => { const x = $("#segs", root).children[i]; if (x) { x.classList.remove("cur"); x.classList.add(ok ? "ok" : "bad"); } };
  S.score = v => $("#gscore", root).textContent = v;
  S.ask = (k, q, extra = "") => { S.prompt.classList.remove("hide"); S.prompt.innerHTML = `<div><span class="qk">${k}</span><div class="qq">${q}</div></div>${extra}`; };
  return S;
};
Games.pick = function (set, all) {
  const o = Store.opts(); let items = Games._weak ? Games.weakItems(set) : set.items.slice(); Games._weak = false;
  if (!items.length) items = set.items.slice();
  items = shuffle(items).map(x => ({ ...x })); if (!all && o.n) items = items.slice(0, o.n); return items;
};
/* ---------- ce elemente intră în joc (alese de el, ținute minte pe fiecare temă) ---------- */
const PL = { "eu-tari": ["țări", "țările"], "eu-cap": ["capitale", "capitalele"], "eu-terr": ["teritorii", "teritoriile"], "ro-jud": ["județe", "județele"], "ro-res": ["reședințe", "reședințele"], "ro-reg-i": ["regiuni", "regiunile"], "ro-reg-d": ["regiuni", "regiunile"], "ro-riv": ["râuri", "râurile"], "eu-fl": ["fluvii", "fluviile"], "eu-lac": ["lacuri", "lacurile"], "fz-mari": ["ape", "apele"], "fz-pen": ["peninsule", "peninsulele"], "fz-ins": ["insule", "insulele"], "fz-str": ["strâmtori", "strâmtorile"] };
const pl = (set, art) => (PL[set.key] || ["elemente", "elementele"])[art ? 1 : 0];
Games.off = set => new Set(Store.get("off_" + set.key, []));
Games.setOff = (set, ex) => Store.set("off_" + set.key, [...ex]);
/* tema cu doar elementele alese; `all` = toate, `offIds` = cele scoase */
Games.subset = function (set) {
  const ex = Games.off(set); if (!ex.size) return set;
  const items = set.items.filter(i => !ex.has(i.id)); if (!items.length) return set;
  return { ...set, items, all: set.items, offIds: ex };
};
function offCls(m, set, it, on = true) {
  if (set.kind === "region") return it.ids.forEach(id => m.cls(id, "off", on));
  m.cls(it.id, "off", on); if (set.kind === "dot") m.cls(it.id.replace(/^(cap|seat):/, ""), "off", on);
}
Games.markOff = (m, set) => { if (set.all) set.all.forEach(it => { if (set.offIds.has(it.id)) offCls(m, set, it); }); };
/* grupe pentru alegere rapidă */
Games.groups = function (set) {
  const its = set.items, cid = i => i.id.replace(/^seat:/, "");
  const byType = set.types ? [["Ce fel de elemente", set.types.map(([t, n]) => [n, its.filter(i => i.t === t).map(i => i.id)])]] : [];
  if (set.key === "ro-mix") return byType.concat([
    ["Regiuni istorice", Object.entries(GEO.HIST).map(([k, r]) => [r.n, its.filter(i => GEO.KMAP[cid(i)].hist === k).map(i => i.id)])],
    ["Regiuni de dezvoltare", Object.entries(GEO.DEV).map(([k, r]) => [r.n, its.filter(i => GEO.KMAP[cid(i)].dev === k).map(i => i.id)])]]);
  if (set.key === "eu-mix") return byType.concat([["Regiuni ale Europei", Object.entries(GEO.REG_EU).map(([k, r]) => [r.n, its.filter(i => i.reg === k).map(i => i.id)])]]);
  if (byType.length) return byType;
  if (set.key === "ro-jud" || set.key === "ro-res") return [
    ["Regiuni istorice", Object.entries(GEO.HIST).map(([k, r]) => [r.n, its.filter(i => GEO.KMAP[cid(i)].hist === k).map(i => i.id)])],
    ["Regiuni de dezvoltare", Object.entries(GEO.DEV).map(([k, r]) => [r.n, its.filter(i => GEO.KMAP[cid(i)].dev === k).map(i => i.id)])]];
  if (set.key === "eu-tari" || set.key === "eu-cap") return [
    ["Regiuni ale Europei", Object.entries(GEO.REG_EU).map(([k, r]) => [r.n, its.filter(i => i.reg === k).map(i => i.id)])]];
  if (set.grpOf) { const ks = [...new Set(set.items.map(i => set.grpOf(i.id)))].sort((a, b) => a - b); return [[set.grpTitle || "Grupe", ks.map(k => [set.grpName(k), set.grpIds(k).filter(id => its.some(i => i.id === id))])]]; }
  if (set.key === "ro-riv") { const g =[...new Set(GEO.RO_RIVERS.filter(r => r.core && r.grp !== "—").map(r => r.grp))];
    return [["Grupe de râuri", g.map(n => [n, its.filter(i => (GEO.RRMAP[i.id.slice(2)] || {}).grp === n).map(i => i.id)])]]; }
  return [];
};
/* pe hartă, jos în stânga: „Alege județele 12/42” și bifa „Relief” (doar România; se ține minte) */
Games.overlay = function (m, set, mode) {
  const box = m.host.closest(".gmapbox") || m.host.parentElement;
  const wrap = document.createElement("div"); wrap.className = "mapopts"; box.appendChild(wrap);
  if (mode) {
    const all = set.all || set.items, ex = set.offIds || new Set(), n = all.filter(i => !ex.has(i.id)).length;
    const a = document.createElement("a"); a.className = "mopt" + (n < all.length ? " some" : ""); a.href = `#/jocuri/s/${set.key}/alege`;
    a.innerHTML = `${icon("settings")}<span>Alege ${pl(set, true)}</span><em>${n}/${all.length}</em>`;
    a.onclick = () => { Games._from = mode; }; wrap.appendChild(a);
  }
  /* bifa pentru numele de pe hartă (județe la reședințe, țări la capitale, mări la strâmtori); ținută minte pe temă */
  const LB = { "ro-res": ["cl", "Nume județe"], "eu-cap": ["cl", "Nume țări"], "fz-str": ["seal", "Nume mări"] }[set.key];
  if (LB && mode !== "oarba") {
    const k = "nolbl_" + set.key, lb = document.createElement("label"); lb.className = "mopt relchk";
    lb.innerHTML = `<input type="checkbox"${Store.get(k, false) ? "" : " checked"}> ${LB[1]}`; wrap.appendChild(lb);
    const ci = lb.querySelector("input"), apply = () => m.host.classList.toggle("hide-" + LB[0], !ci.checked);
    ci.onchange = () => { Store.set(k, !ci.checked); apply(); }; apply();
  }
  if (set.map !== "ro" || !m.relief) return;
  const lab = document.createElement("label"); lab.className = "mopt relchk";
  lab.innerHTML = `<input type="checkbox"${Store.opts().rel ? " checked" : ""}> Relief`;
  wrap.appendChild(lab);
  const inp = lab.querySelector("input");
  inp.onchange = () => { m.relief(inp.checked); Store.setOpts({ rel: inp.checked }); };
  if (inp.checked) m.relief(true);
};
const isCand = (set, id) => !!id && (set.kind === "region" ? set.items.some(i => i.ids.includes(id)) : set.items.some(i => i.id === id));

/* evidențiază un element (sau o regiune) */
function hl(m, set, it, cls = "hl") {
  if (set.kind === "region") it.ids.forEach(id => m.cls(id, cls)); else m.cls(it.id, cls);
}
function itemCenter(m, set, it) {
  if (set.kind === "region") { const cs = it.ids.map(id => m.center(id)).filter(Boolean); return [cs.reduce((a, c) => a + c[0], 0) / cs.length, cs.reduce((a, c) => a + c[1], 0) / cs.length]; }
  return m.center(it.id);
}
function focusItem(m, set, it, ctx = 1) {
  if (set.kind === "region") return m.focusMany(it.ids);
  const b = m.bbox(it.id); if (!b) return; const w = b.x1 - b.x0, h = b.y1 - b.y0;
  const minW = set.map === "ro" ? 320 : 260;
  m.focusBox((b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, Math.max(minW * ctx, w * 1.7), Math.max(minW * ctx * m.H / m.W, h * 1.7));
}

/* ---------- Învață ---------- */
Games.learn = function (root, set) {
  const S = Games.shell(root, set, "invata"); let items = Games.pick(set, true), i = 0; $("#gsc", root).classList.add("hide");
  /* temele cu grupe (fluviile) se învață grupă cu grupă, în ordinea turului */
  if (set.grpOf) items.sort((a, b) => set.grpOf(a.id) - set.grpOf(b.id) || set.grpPos(a.id) - set.grpPos(b.id));
  const m = buildMap(set.map, $("#gmap", root), { tip: id => isCand(set, id) ? (set.kind === "region" ? null : nameIn(set, id)) : null, onClick: id => { const j = items.findIndex(x => x.id === id || (x.ids && x.ids.includes(id))); if (j >= 0) { i = j; show(); } } });
  set.setup(m); Games.tint(m, set); Games.markOff(m, set); Games.overlay(m, set, "invata");
  const show = () => {
    const it = items[i]; m.clearCls("hl", "sel", "grp"); m.clearFx(); hl(m, set, it, "hl");
    m.labels.filter(L => L.force).forEach(L => { L.force = false; }); m.clearLabels(); if (set.key === "eu-cap") m.countryLabels(); if (set.key === "ro-res") m.countyLabels(id => GEO.KMAP[id].n, 11);
    /* la temele cu grupe: restul grupei se vede pe hartă, cu albastru și cu nume, ca să le legi între ele */
    const g = set.grpOf ? set.grpOf(it.id) : -1, inG = g < 0 ? [] : items.filter(x => set.grpOf(x.id) === g), mates = inG.filter(x => x !== it);
    mates.forEach(x => { m.cls(x.id, "grp"); const q = itemCenter(m, set, x); if (q) { const L = m.addLabel("_g" + x.id, x.label, q[0], q[1], 13, 500, "grplbl"); L.force = true; } });
    const c = itemCenter(m, set, it); if (c) { const L = m.addLabel("_lbl", it.label, c[0], c[1] - (kindOf(set, it) === "dot" ? 16 : 0), 16, 999, "biglbl"); L.force = true; const bb = kindOf(set, it) === "shape" && m.bbox(it.id); if (bb && bb.x1 - bb.x0 < 40 && bb.y1 - bb.y0 < 40) L.top = bb.y0; }
    m.relayout();
    if (kindOf(set, it) === "dot" && c) m.pulse(c[0], c[1]);
    if (mates.length) m.focusMany(inG.map(x => x.id)); else focusItem(m, set, it, 1.6);
    S.prog(i, items.length); S.ask(`Învață · ${i + 1} din ${items.length}`, `<b>${it.label}</b>${g >= 0 ? `<small class="qgrp">${set.grpName(g)} · ${inG.indexOf(it) + 1} din ${inG.length}</small>` : ""}`);
    const gs = g < 0 ? [] : [...new Set(items.map(x => set.grpOf(x.id)))];
    const grpCard = g < 0 ? "" : `<div class="pcard grpcard"><div class="lh">${set.grpTitle || "Grupe"}</div><div class="chips">${gs.map(k => `<button class="chip gjump${k === g ? " on" : ""}" data-g="${k}">${set.grpName(k)}<small>${items.filter(x => set.grpOf(x.id) === k).length}</small></button>`).join("")}</div>
      <button class="btn sm red" id="pracg" style="margin-top:12px">Exersează doar grupa „${set.grpName(g)}”</button></div>`;
    S.panel.innerHTML = `<div class="pcard infocard">${it.info}</div>
      <div class="pcard"><div class="navrow"><button class="btn line" id="pv" ${i ? "" : "disabled"}>${icon("back")}Înapoi</button><span>${i + 1} din ${items.length}</span><button class="btn blue" id="nx">${i + 1 < items.length ? "Următorul" : "Gata"}${icon("skip")}</button></div>
      <p class="help">Poți apăsa și direct pe hartă. Taste: săgeată stânga / dreapta.</p></div>${grpCard}
      <div class="pcard panelc"><b>Te-ai uitat la toate?</b><p class="small muted" style="margin:.2em 0 .7em">Verifică-te imediat cu „Ce e colorat?”.</p><a class="btn sm red" href="#/jocuri/s/${set.key}/marcat">Testează-mă</a></div>`;
    $$(".gjump", S.panel).forEach(b => b.onclick = () => { i = items.findIndex(x => set.grpOf(x.id) === +b.dataset.g); show(); });
    const pg = $("#pracg", S.panel); if (pg) pg.onclick = () => { const full = Sets.ALL[set.key], keep = new Set(inG.map(x => x.id)); Games.setOff(full, new Set(full.items.filter(x => !keep.has(x.id)).map(x => x.id))); location.hash = `#/jocuri/s/${set.key}/infinit`; };
    $("#pv", S.panel).onclick = () => { if (i) { i--; show(); } };
    $("#nx", S.panel).onclick = () => { if (i + 1 < items.length) { i++; show(); } else location.hash = `#/jocuri/s/${set.key}/marcat`; };
  };
  setKeys(e => { if (e.key === "ArrowRight") $("#nx", S.panel).click(); if (e.key === "ArrowLeft") $("#pv", S.panel).click(); });
  show();
};

/* ---------- Infinit: repetare spațiată (cutiile lui Leitner), cu pauzele numărate în întrebări, nu în zile ----------
   Fiecare element are un nivel b (0–6). Greșit → nivelul 0 și revine după 3 întrebări.
   Corect → urcă un nivel și revine după tot mai multe întrebări (GAP). Corect cu indiciu sau a doua încercare → rămâne pe loc.
   La fiecare pas: ce a ajuns la termen (întâi cele greșite, apoi cele mai întârziate); cât mai sunt elemente neîntâlnite, cel puțin
   o întrebare din 3 e una nouă, dar doar dacă ai puține elemente încă în lucru (un sfert din temă, minimum 5).
   Dacă nimic nu e la termen: unul nou sau cel mai apropiat de termen. Ultimele 2 întrebate nu se repetă imediat.
   Se ține minte pe temă (geo_srs_<temă>), deci data viitoare continui de unde ai rămas. */
const GAP = [3, 6, 11, 20, 36, 64, 110];
Games.srs = function (set) {
  const key = "srs_" + set.key, D = Store.get(key, { n: 0, s: {} }), ids = set.items.map(i => i.id), LEARN = Math.max(5, Math.round(ids.length / 4));
  const jit = v => Math.max(2, Math.round(v * (0.85 + Math.random() * 0.3)));
  /* prima dată: pornește de la ce știe deja din celelalte jocuri (greșitele primele, cele știute împrăștiate) */
  if (!D.n && !D.z && !Object.keys(D.s).length) {
    const st = Store.stats();
    set.items.forEach(it => { const e = st[(it.src || set.key) + "|" + it.id]; if (!e) return;
      if (e.b > 0 && e.b >= e.o) D.s[it.id] = { b: 0, d: Math.floor(Math.random() * 5), w: e.b, r: e.o };
      else if (e.o > e.b) { const b = e.o - e.b >= 3 ? 3 : 2; D.s[it.id] = { b, d: 2 + Math.floor(Math.random() * GAP[b]), w: e.b, r: e.o }; } });
  }
  let recent = [], sinceNew = 0;
  const R = {
    get: id => D.s[id],
    next() {
      const n = D.n, pool = ids.filter(id => !recent.includes(id)), seen = pool.filter(id => D.s[id]), fresh = pool.filter(id => !D.s[id]);
      const due = seen.filter(id => D.s[id].d <= n).sort((a, b) => D.s[a].b - D.s[b].b || D.s[a].d - D.s[b].d);
      const canNew = fresh.length && ids.filter(x => D.s[x] && D.s[x].b < 2).length < LEARN;
      /* la temele cu grupe (fluviile), cele noi vin grupă cu grupă, în ordinea turului */
      let fr = fresh; if (set.grpOf && fr.length) { const g0 = Math.min(...fr.map(set.grpOf)); fr = fr.filter(x => set.grpOf(x) === g0); }
      let id = canNew && (sinceNew >= 2 || !due.length) ? fr[Math.floor(Math.random() * fr.length)] : due[0];
      if (!id) id = (seen.length ? seen.sort((a, b) => D.s[a].d - D.s[b].d) : pool)[0] || ids[0];
      sinceNew = D.s[id] ? sinceNew + 1 : 0; recent.push(id); recent = recent.slice(-Math.min(2, ids.length - 1));
      return set.items.find(i => i.id === id);
    },
    /* g: 0 greșit, 1 corect cu ajutor, 2 corect */
    answer(id, g) {
      const isNew = !D.s[id], e = D.s[id] || { b: 0, w: 0, r: 0 }; D.n++;
      if (!g) { e.b = 0; e.w++; e.d = D.n + GAP[0]; }
      else { e.r++; e.b = g === 1 ? Math.max(1, e.b) : isNew ? 2 : Math.min(GAP.length - 1, e.b + 1); e.d = D.n + jit(GAP[e.b]); }
      e.t = Date.now(); D.s[id] = e; Store.set(key, D);
    },
    counts() {
      const c = { ok: 0, mid: 0, bad: 0, fresh: 0, tot: ids.length };
      ids.forEach(id => { const e = D.s[id]; if (!e) c.fresh++; else if (e.b === 0) c.bad++; else if (e.b < 3) c.mid++; else c.ok++; }); return c;
    },
    reset() { Store.set(key, { n: 0, s: {}, z: 1 }); }
  };
  return R;
};

/* ---------- Arată pe hartă + Ce e colorat? ---------- */
Games.play = function (root, set, mode) {
  const INF = mode === "infinit", srs = INF ? Games.srs(set) : null;
  const S = Games.shell(root, set, mode); let items = INF ? [] : Games.pick(set), i = INF ? -1 : 0, score = 0, tries = 0, hintUsed = false, locked = false, last = null, stopped = false; const log = []; const t0 = Date.now();
  /* la „Infinit” alegi felul întrebărilor (ținut minte): Arată, Colorat sau Ambele = „Ce e colorat?” cât încă înveți elementul, „Arată pe hartă” după ce îl știi */
  const iq = () => ({ arata: 1, marcat: 1 })[Store.opts().iq] ? Store.opts().iq : "mix";
  let qm = INF ? "marcat" : mode;
  const m = buildMap(set.map, $("#gmap", root), {
    hoverable: id => qm === "arata" && !stopped && isCand(set, id),
    onClick: (id) => { if (qm === "arata" && !stopped) clickArata(id); }
  });
  set.setup(m); Games.tint(m, set); Games.markOff(m, set); Games.overlay(m, set, mode); m.host.classList.add("playing");
  const cur = () => items[i];
  const next = () => { if (stopped) return; i++; if (INF) items.push({ ...srs.next() }); else if (i >= items.length) return finish(); ask(); };
  const triesHtml = n => `<div class="tries" id="ptries">${"<i></i>".repeat(n)}${"<i class='used'></i>".repeat(2 - n)}<span>${n === 2 ? "2 încercări" : "ultima încercare"}</span></div>`;
  function ask() {
    tries = 0; hintUsed = false; locked = false; const it = cur();
    m.clearCls("hl", "ok", "bad", "rev", "sel", "flash"); m.clearFx(); m.labels.filter(L => L.id === "_lbl" || L.id === "_bad").forEach(L => L.t.remove()); m.labels = m.labels.filter(L => L.id !== "_lbl" && L.id !== "_bad");
    let tag = "";
    if (INF) { const e = srs.get(it.id); qm = iq() !== "mix" ? iq() : e && e.b >= 2 ? "arata" : "marcat"; srsBar(); tag = srsTag(e); }
    else S.prog(i, items.length);
    if (qm === "arata") {
      S.ask("Arată pe hartă", set.ask(it), tag + triesHtml(2));
      S.panel.innerHTML = `<div class="pcard"><div class="acts"><button class="btn line" id="hint">${icon("hint")}Indiciu</button><button class="btn line" id="skip">Nu știu</button></div><p class="help">Apasă pe hartă. Mărești cu rotița, cu două degete sau cu +. Tasta H dă indiciul.</p></div>${srsCard()}${lastHtml()}${logHtml()}`;
      $("#hint", S.panel).onclick = hint; $("#skip", S.panel).onclick = () => reveal(false, "Nicio problemă, uite unde este.");
      if (m.k > 1.01 && set.map !== "phys") m.reset(true);
    } else {
      S.ask("Ce e colorat?", it.src && Sets.ALL[it.src] ? Sets.ALL[it.src].q : set.q, tag);
      hl(m, set, it, "hl"); const c = itemCenter(m, set, it);
      if (kindOf(set, it) === "dot" && c) m.pulse(c[0], c[1]);
      const b = set.kind === "region" ? null : m.bbox(it.id);
      if (m.home) m.reset(true); else if (b && (b.x1 - b.x0) * (b.y1 - b.y0) < 900) focusItem(m, set, it, 2.2); else if (m.k > 1.01) m.reset(true);
      renderOpts(it);
    }
  }
  /* câte variante de răspuns (2–8), ținut minte; se schimbă pe loc dacă n-ai răspuns încă */
  const nv = () => Math.min(8, Math.max(2, Store.opts().nv || 4));
  function renderOpts(it) {
    const opts = distract(it), k = nv();
    S.panel.innerHTML = `<div class="pcard"><div class="nvrow"><span>Variante</span><div class="seg nvseg">${[2, 3, 4, 5, 6, 7, 8].map(x => `<button data-v="${x}" class="${x === k ? "on" : ""}">${x}</button>`).join("")}</div></div>
      <div class="opts">${opts.map((o, n) => `<button class="opt" data-l="${esc(o.label)}"><kbd>${n + 1}</kbd>${o.sk || o.label}</button>`).join("")}</div><div id="fb"></div></div>${srsCard()}${logHtml()}`;
    $$(".opt", S.panel).forEach(bt => bt.onclick = () => answerB(bt));
    $$(".nvseg button", S.panel).forEach(b => b.onclick = () => { Store.setOpts({ nv: +b.dataset.v }); if (!locked) renderOpts(it); else $$(".nvseg button", S.panel).forEach(x => x.classList.toggle("on", x === b)); });
  }
  /* ---- Infinit: bara cu nivelurile, eticheta „de ce apare”, cardul cu „Oprește” ---- */
  function srsBar() {
    const c = srs.counts(), sg = $("#segs", root); sg.classList.add("srs");
    sg.innerHTML = [["ok", c.ok], ["mid", c.mid], ["bad", c.bad], ["", c.fresh]].filter(x => x[1]).map(([k, v]) => `<i class="${k}" style="flex:${v}"></i>`).join("");
    $("#gprog", root).innerHTML = `<small>știi</small> ${c.ok}/${c.tot}`;
  }
  function srsTag(e) {
    const [cls, t] = !e ? ["new", "Nou"] : e.b === 0 ? ["bad", e.w > 1 ? `Greșit de ${e.w} ori` : "Ai greșit-o"] : e.b < 3 ? ["mid", "În lucru"] : ["ok", "Recapitulare"];
    return `<span class="srstag ${cls}">${t}</span>`;
  }
  function srsCard() {
    if (!INF) return ""; const c = srs.counts(), n = log.length, ok = log.filter(l => l.ok).length;
    const t = iq();
    return `<div class="pcard srscard"><div class="nvrow iqrow"><span>Întrebări</span><div class="seg iqseg">${[["arata", "Arată"], ["marcat", "Colorat"], ["mix", "Ambele"]].map(([k, l]) => `<button data-q="${k}" class="${k === t ? "on" : ""}">${l}</button>`).join("")}</div></div>
      ${t === "mix" ? `<p class="small muted iqhelp">„Ce e colorat?” cât încă înveți un element, „Arată pe hartă” după ce îl știi.</p>` : ""}<div class="srsleg"><span><i class="ok"></i>Știute <b>${c.ok}</b></span><span><i class="mid"></i>În lucru <b>${c.mid}</b></span><span><i class="bad"></i>De reluat <b>${c.bad}</b></span>${c.fresh ? `<span><i></i>Noi <b>${c.fresh}</b></span>` : ""}</div>
      <div class="srsfoot"><span>${n ? `Azi: ${ok} din ${n} corecte` : "Ce greșești revine după 3 întrebări."}</span><button class="btn sm line" id="stop">Oprește</button></div></div>`;
  }
  S.panel.addEventListener("click", e => {
    if (e.target.closest("#stop")) return stop();
    const qb = e.target.closest(".iqseg button"); if (!qb || stopped) return;
    Store.setOpts({ iq: qb.dataset.q });
    if (!locked) ask(); /* întrebarea de acum se pune din nou, în felul ales */
    else { $$(".iqseg button", S.panel).forEach(x => x.classList.toggle("on", x === qb)); S.toast("Se schimbă de la următoarea întrebare.", "info"); }
  });
  function stop() {
    if (stopped) return; stopped = true; setKeys(null); m.host.classList.remove("playing");
    const n = log.length, ok = log.filter(l => l.ok).length, pct = n ? Math.round(ok / n * 100) : 0, c = srs.counts();
    if (n) Store.addHist({ t: Date.now(), kind: "joc", name: `${set.label} · Infinit`, pct, n, key: set.key, mode: "infinit" });
    const bad = {}; items.filter(x => x._done && !x._ok).forEach(x => { bad[x.id] = (bad[x.id] || 0) + 1; });
    const worst = Object.entries(bad).sort((a, b) => b[1] - a[1]).map(([id, k]) => [set.items.find(x => x.id === id), k]).filter(x => x[0]);
    m.clearCls("hl", "ok", "bad", "rev", "flash"); m.clearFx(); m.clearLabels();
    worst.forEach(([it]) => { hl(m, set, it, "badx"); const cc = itemCenter(m, set, it); if (cc) m.addLabel(it.id, it.label, cc[0], cc[1], 13, 50, "badlbl"); });
    m.relayout(); m.reset(true); srsBar();
    S.ask("Pauză", worst.length ? `Cu roșu: cele <b>${worst.length}</b> greșite azi` : n ? "Nimic greșit azi" : "Nicio întrebare încă");
    S.panel.innerHTML = `<div class="pcard result">${n ? `<div class="bigpct ${pctCls(pct)}">${pct}%</div>` : ""}<h2>${n} ${n === 1 ? "întrebare" : "întrebări"}</h2><p class="sub">Acum știi <b>${c.ok}</b> din ${c.tot}. Progresul rămâne: data viitoare continui de unde ai rămas.</p>
      ${worst.length ? `<div class="note warn"><b>Greșite azi</b> (apasă ca să le vezi pe hartă):<div class="chips" style="margin-top:6px">${worst.map(([it, k]) => `<span class="chip" data-id="${esc(it.id)}">${it.label}${k > 1 ? ` ×${k}` : ""}</span>`).join("")}</div></div>` : ""}
      <div class="col" style="margin-top:14px"><button class="btn blue wide" id="again">Continuă</button><a class="btn line wide" href="#/jocuri/s/${set.key}">Alt mod de joc</a><button class="btn ghost sm" id="rst">Ia-o de la zero în Infinit</button></div></div>`;
    $$(".chip[data-id]", S.panel).forEach(ch => ch.onclick = () => { const it = set.items.find(x => x.id === ch.dataset.id); if (it) focusItem(m, set, it, 1.6); });
    $("#again", S.panel).onclick = () => Games.start(root, set.key, "infinit");
    $("#rst", S.panel).onclick = () => { if (confirm("Ștergi ce a învățat modul Infinit la această temă? Scorurile din celelalte jocuri rămân.")) { srs.reset(); Games.start(root, set.key, "infinit"); } };
  }
  function lastHtml() { return last ?`<div class="pcard infocard"><span class="pill ${last.ok ? "green" : "red"}">${last.ok ? "Corect" : "De reținut"}</span>${last.it.info}</div>` : ""; }
  function logHtml() { return log.length ? `<div class="pcard log"><div class="lh">Răspunsurile tale</div>${log.slice(-6).reverse().map(l => `<div class="logi ${l.ok ? "ok" : "bad"}">${icon(l.ok ? "check" : "cross")}${l.label}</div>`).join("")}</div>` : ""; }
  function distract(it) {
    /* la temele amestecate se vede deja dacă e punct sau zonă: variantele sunt doar de același tip */
    const same = x => !it.t || x.t === it.t; let base = set.items.filter(same); const want = nv() - 1; if (base.length <= want) base = (set.all || set.items).filter(same);
    let pool = base.filter(x => x.id !== it.id);
    if (it.reg) { const same = pool.filter(x => x.reg === it.reg); pool = shuffle(same).slice(0, Math.max(2, Math.ceil(want / 2))).concat(shuffle(pool.filter(x => !same.includes(x)))); }
    else { const c = itemCenter(m, set, it); if (c) pool = pool.map(x => ({ x, d: (() => { const q = itemCenter(m, set, x); return q ? Math.hypot(q[0] - c[0], q[1] - c[1]) : 1e9; })() })).sort((a, b) => a.d - b.d).map(o => o.x); const near = Math.max(5, want + 2); pool = shuffle(pool.slice(0, near)).concat(shuffle(pool.slice(near))); }
    const seen = new Set([it.label]), out = []; for (const p of pool) { if (!seen.has(p.label)) { seen.add(p.label); out.push(p); } if (out.length === want) break; }
    return shuffle([it, ...out]);
  }
  function clickArata(id) {
    if (locked) return; const it = cur();
    const ok = set.kind === "region" ? !!id && it.ids.includes(id) : id === it.id || !!(it.members && it.members.includes(id));
    const offIt = !ok && set.all ? set.all.find(x => set.offIds.has(x.id) && (set.kind === "region" ? x.ids.includes(id) : x.id === id)) : null;
    if (offIt) { S.toast(`Ai scos <b>${offIt.label}</b> din joc. Apasă pe una dintre zonele colorate.`, "info"); return; }
    if (!ok && !isCand(set, id)) { S.toast(set.map === "phys" ? "Apasă pe una dintre formele colorate de pe hartă." : "Apasă pe una dintre zonele din joc.", "info"); return; }
    if (ok) { const pts = (tries ? 5 : 10) - (hintUsed ? 3 : 0); score += pts; S.score(score); hl(m, set, it, "ok"); const c = itemCenter(m, set, it); if (c) m.pulse(c[0], c[1], "#1d8a4b"); S.toast(`Corect! +${pts}`, "ok"); done(true); setTimeout(next, 950); return; }
    tries++;
    const nm = set.kind === "region" ? (GEO.KMAP[id] ? "județul " + GEO.KMAP[id].n : "altă zonă") : nameIn(set, id) || "altă zonă";
    const why = it.pair && id === it.pair && set.tn ? ` Dar <b>${it.sk || it.label}</b> e ${set.tn[it.t]}: ${kindOf(set, it) === "dot" ? "apasă pe punctul lui" : "apasă pe zona lui, nu pe punct"}.` : "";
    m.cls(id, "flash"); setTimeout(() => m.cls(id, "flash", false), 1300);
    const c = set.kind === "region" ? m.center(id) : itemCenter(m, set, { id }); if (c) { const L = m.addLabel("_bad", nm, c[0], c[1], 14, 998, "badlbl"); L.force = true; m.relayout(); setTimeout(() => { L.t.remove(); m.labels = m.labels.filter(x => x !== L); }, 1500); }
    if (tries === 1) { S.toast(`Acolo e <b>${nm}</b>.${why} Mai ai o încercare.`, "bad"); const pt = $("#ptries", root); if (pt) pt.outerHTML = triesHtml(1); }
    else reveal(false, `Acolo e <b>${nm}</b>.${why}`);
  }
  function hint() { if (hintUsed || locked) return; hintUsed = true; const it = cur(); const c = itemCenter(m, set, it); if (!c) return; const off = 60; m.focusBox(c[0] + (Math.random() - .5) * off, c[1] + (Math.random() - .5) * off, set.map === "ro" ? 420 : 380, (set.map === "ro" ? 420 : 380) * m.H / m.W); S.toast("Am mărit harta în jurul răspunsului (−3 puncte).", "info"); const h = $("#hint", S.panel); if (h) h.disabled = true; }
  function reveal(ok, msg) {
    locked = true; const it = cur(); S.toastEl.classList.remove("show"); S.ask("Răspunsul", `Aici este <b>${it.label}</b>`); hl(m, set, it, "rev"); const c = itemCenter(m, set, it); if (c) { m.pulse(c[0], c[1]); const L = m.addLabel("_lbl", it.label, c[0], c[1] - (kindOf(set, it) === "dot" ? 16 : 0), 16, 999, "biglbl"); L.force = true; m.relayout(); }
    focusItem(m, set, it, 1.4); done(false); last = null;
    S.panel.innerHTML = `<div class="pcard"><div class="feedback bad">${msg} Răspunsul corect e marcat cu galben pe hartă.</div><button class="btn blue wide" id="nx" style="margin-top:12px">Următoarea <kbd>Enter</kbd></button></div><div class="pcard infocard">${it.info}</div>${logHtml()}`;
    $("#nx", S.panel).onclick = next;
  }
  function answerB(btn) {
    if (locked) return; locked = true; const it = cur(); const ok = btn.dataset.l === it.label;
    $$(".opt", S.panel).forEach(b => { b.disabled = true; if (b.dataset.l === it.label) b.classList.add("ok"); }); if (!ok) btn.classList.add("bad");
    if (ok) { score += 10; S.score(score); m.clearCls("hl"); hl(m, set, it, "ok"); }
    done(ok);
    $("#fb", S.panel).innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}" style="margin-top:12px">${ok ? "Corect!" : `Este <b>${it.label}</b>.`}</div>${ok ? "" : `<div class="infocard" style="margin-top:10px">${it.info}</div>`}<button class="btn blue wide" id="nx" style="margin-top:12px">Următoarea <kbd>Enter</kbd></button>`;
    $("#nx", S.panel).onclick = next; if (ok) setTimeout(() => { if (cur() === it && locked) next(); }, 1100);
  }
  function done(ok) {
    const it = cur(); if (it._done) return; it._done = true; it._ok = ok; log.push({ ok, label: it.label }); last = { ok, it }; Store.rec(it.src || set.key, it.id, ok);
    if (INF) { srs.answer(it.id, !ok ? 0 : qm === "arata" && (tries || hintUsed) ? 1 : 2); srsBar(); } else S.mark(i, ok);
  }
  function finish() { setKeys(null); Games.results(S, m, items, score, mode, Date.now() - t0); }
  setKeys(e => {
    if (e.key === "Enter") { const nx = $("#nx", S.panel); if (nx) { e.preventDefault(); nx.click(); } }
    if (qm === "marcat" && /^[1-8]$/.test(e.key)) { const b = $$(".opt", S.panel)[+e.key - 1]; if (b && !b.disabled) b.click(); }
    if (qm === "arata" && (e.key === "h" || e.key === "H")) hint();
  });
  if (INF) next(); else ask();
};

/* ---------- rezultate (harta rămâne, cu ce ai greșit) ---------- */
const pctCls = p => p >= 80 ? "good" : p >= 50 ? "mid" : "low";
Games.results = function (S, m, items, score, mode, ms) {
  const set = S.set; const right = items.filter(x => x._ok).length; const pct = Math.round(right / items.length * 100);
  $("#gprog", S.root).textContent = "gata"; m.host.classList.remove("playing");
  Store.setBest(set.key + "_" + mode, pct); Store.addHist({ t: Date.now(), kind: "joc", name: `${set.label} · ${modeName(mode)}`, pct, n: items.length, key: set.key, mode });
  if (pct >= 80) confetti();
  m.clearCls("hl", "ok", "bad", "rev", "flash"); m.clearFx(); m.clearLabels();
  items.forEach(it => { hl(m, set, it, it._ok ? "ok" : "badx"); if (!it._ok) { const c = itemCenter(m, set, it); if (c) m.addLabel(it.id, it.label, c[0], c[1], 13, 50, "badlbl"); } });
  m.relayout(); m.reset(true);
  const missed = items.filter(x => !x._ok);
  S.ask("Rezultat", missed.length ? `Cu roșu pe hartă: cele <b>${missed.length}</b> greșite` : "Toate corecte");
  const msg = pct === 100 ? "Perfect!" : pct >= 80 ? "Foarte bine!" : pct >= 50 ? "Pe drumul cel bun." : "Mai exersează, merge tot mai bine.";
  S.panel.innerHTML = `<div class="pcard result"><div class="bigpct ${pctCls(pct)}">${pct}%</div><h2>${msg}</h2><p class="sub">${right} din ${items.length} corecte · scor ${score} · ${Math.round(ms / 1000)} s</p>
    ${missed.length ? `<div class="note warn"><b>De repetat</b> (apasă ca să le vezi pe hartă):<div class="chips" style="margin-top:6px">${missed.map(x => `<span class="chip" data-id="${esc(x.id)}">${x.label}</span>`).join("")}</div></div>` : ""}
    <div class="col" style="margin-top:14px">${missed.length ? `<button class="btn red wide" id="redo">Reia doar cele greșite (${missed.length})</button>` : ""}<button class="btn blue wide" id="again">Joacă din nou</button><a class="btn line wide" href="#/jocuri/s/${set.key}">Alt mod de joc</a></div></div>`;
  $$(".chip[data-id]", S.panel).forEach(c => c.onclick = () => { const it = items.find(x => x.id === c.dataset.id); focusItem(m, set, it, 1.6); });
  const r = $("#redo", S.panel); if (r) r.onclick = () => { Games._only = missed.map(x => x.id); Games.start(S.root, set.key, mode); };
  $("#again", S.panel).onclick = () => Games.start(S.root, set.key, mode);
};

/* ---------- Harta oarbă ---------- */
Games.blind = function (root, set) {
  const S = Games.shell(root, set, "oarba"); const n = Math.min(Store.opts().n || 10, 12, set.items.length); $("#gsc", root).classList.add("hide");
  let items = Games.pick(set, true); const t0 = Date.now();
  if (set.mix) { const seen = new Set(); items = items.filter(i => { if (seen.has(i.id)) return false; seen.add(i.id); if (i.pair) seen.add(i.pair); return true; }); }
  items = items.slice(0, n);
  const m = buildMap(set.map, $("#gmap", root), {}); set.setup(m); m.clearLabels(); m.host.classList.add("blindmode"); Games.markOff(m, set); Games.overlay(m, set, "oarba");
  items.forEach((it, k) => { hl(m, set, it, "blind"); const c = itemCenter(m, set, it); if (c) m.badge(c[0], c[1], String(k + 1)); });
  if (set.map !== "phys" && set.map !== "ro") m.focusMany(items.map(i => i.ids ? i.ids[0] : i.id));
  S.prog(-1, n); $("#gprog", root).textContent = `${n} de numit`; S.ask("Harta oarbă, ca la test", `Scrie numele fiecărui număr`);
  const names = shuffle(set.items.map(i => i.label));
  S.panel.innerHTML = `<div class="pcard"><p class="small muted" style="margin-top:0">Diacriticele și literele mari nu contează.</p>
    <label class="chk small"><input type="checkbox" id="bank" checked> Arată lista de nume (mai ușor)</label>
    <datalist id="dl">${names.map(x => `<option value="${esc(x)}">`).join("")}</datalist>
    <div class="blindlist">${items.map((it, k) => `<label class="bl"><span class="num">${k + 1}</span><input type="text" data-k="${k}" list="dl" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${set.noun}…"><span class="res"></span></label>`).join("")}</div>
    <button class="btn blue wide" id="chk" style="margin-top:12px">Verifică</button></div>`;
  $("#bank", S.panel).onchange = e => $$(".bl input", S.panel).forEach(x => e.target.checked ? x.setAttribute("list", "dl") : x.removeAttribute("list"));
  $$(".bl input", S.panel).forEach(inp => { inp.onfocus = () => { const it = items[+inp.dataset.k]; m.clearCls("sel"); hl(m, set, it, "sel"); }; inp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); const nx = S.panel.querySelector(`.bl input[data-k="${+inp.dataset.k + 1}"]`); if (nx) nx.focus(); else $("#chk", S.panel).click(); } }; });
  $("#chk", S.panel).onclick = () => {
    let right = 0;
    $$(".bl", S.panel).forEach((row, k) => { const it = items[k], inp = $("input", row); const ok = Sets.accept(inp.value, it.label); it._ok = ok; if (ok) right++; inp.disabled = true; row.classList.add(ok ? "ok" : "bad"); $(".res", row).innerHTML = ok ? "Corect" : `Corect era: <b>${it.label}</b>`; Store.rec(it.src || set.key, it.id, ok); S.mark(k, ok); m.clearCls("sel", "blind"); hl(m, set, it, ok ? "ok" : "badx"); });
    const pct = Math.round(right / items.length * 100); if (pct >= 80) confetti();
    Store.addHist({ t: Date.now(), kind: "joc", name: `${set.label} · Harta oarbă`, pct, n: items.length, key: set.key, mode: "oarba" });
    S.ask("Rezultat", `<b>${right}</b> din ${items.length} corecte`);
    $("#chk", S.panel).outerHTML = `<div class="bigpct ${pctCls(pct)}" style="margin-top:14px">${pct}%</div><p class="sub muted">${right} din ${items.length} corecte · ${Math.round((Date.now() - t0) / 1000)} s</p><div class="col" style="margin-top:10px"><button class="btn blue wide" id="again">Altă hartă oarbă</button><a class="btn line wide" href="#/jocuri/s/${set.key}/invata">Învață-le din nou</a></div>`;
    $("#again", S.panel).onclick = () => Games.start(root, set.key, "oarba");
  };
  setKeys(null); setTimeout(() => { const f = $(".bl input", S.panel); if (f && window.innerWidth > 800) f.focus(); }, 300);
};

/* ---------- Potrivește ---------- */
Games.match = function (root, key) {
  const M = Sets.MATCH[key]; if (!M) return Games.hub(root); setKeys(null);
  const per = 6, rounds = Math.min(4, Math.ceil(M.pairs.length / per)); const pool = shuffle(M.pairs); let round = 0, errors = 0, total = 0; const t0 = Date.now();
  root.innerHTML = `<div class="page game"><div class="gbar"><a class="back" href="#/jocuri">${icon("back")}Toate jocurile</a><span class="gmode">${icon("match")}Potrivește: ${M.label}</span><div class="segs" id="segs">${"<i></i>".repeat(rounds)}</div><span class="timer" id="tm">0:00</span><div class="gscore"><span>Greșeli</span><b id="er">0</b></div></div><div class="card" id="arena"></div></div>`;
  const timer = setInterval(() => { const t = $("#tm", root); if (!t) return clearInterval(timer); const s = Math.floor((Date.now() - t0) / 1000); t.textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }, 500);
  const segs = () => [...$("#segs", root).children];
  function nextRound() {
    if (round >= rounds) return finish();
    const batch = pool.slice(round * per, round * per + per); if (!batch.length) return finish(); total += batch.length;
    segs().forEach((x, k) => { x.classList.toggle("ok", k < round); x.classList.toggle("cur", k === round); }); round++;
    const L = shuffle(batch.map((p, i) => ({ t: p[0], a: p[1] }))), R = shuffle([...new Set(batch.map(p => p[1]))]);
    $("#arena", root).innerHTML = `<p class="muted" style="margin-top:0">Runda ${round} din ${rounds}. Apasă un element din stânga, apoi perechea lui din dreapta.${R.length < batch.length ? " Unele variante din dreapta se folosesc de mai multe ori." : ""}</p><div class="match"><div class="col" id="cl">${L.map(x => `<button class="mbtn" data-a="${esc(x.a)}">${x.t}</button>`).join("")}</div><div class="col" id="cr">${R.map(x => `<button class="mbtn r" data-t="${esc(x)}">${x}</button>`).join("")}</div></div>`;
    let left = null, done = 0;
    $$("#cl .mbtn", root).forEach(b => b.onclick = () => { $$("#cl .mbtn", root).forEach(x => x.classList.remove("sel")); b.classList.add("sel"); left = b; });
    $$("#cr .mbtn", root).forEach(b => b.onclick = () => {
      if (!left) { b.classList.add("shake"); setTimeout(() => b.classList.remove("shake"), 400); return; }
      const ok = left.dataset.a === b.dataset.t; Store.rec("match-" + key, left.textContent, ok);
      if (ok) { left.classList.remove("sel"); left.classList.add("done"); left.innerHTML += ` <small>→ ${b.dataset.t}</small>`; b.classList.add("pulse-ok"); setTimeout(() => b.classList.remove("pulse-ok"), 500); left = null; done++;
        const remaining = $$("#cl .mbtn:not(.done)", root).map(x => x.dataset.a); $$("#cr .mbtn", root).forEach(r => { if (!remaining.includes(r.dataset.t)) r.classList.add("done"); });
        if (done === batch.length) setTimeout(nextRound, 650); }
      else { errors++; $("#er", root).textContent = errors; [b, left].forEach(x => { x.classList.add("shake"); setTimeout(() => x.classList.remove("shake"), 400); }); }
    });
  }
  function finish() {
    clearInterval(timer); const s = Math.round((Date.now() - t0) / 1000); const pct = Math.max(0, Math.round((total - errors) / total * 100)); segs().forEach(x => { x.classList.remove("cur"); x.classList.add("ok"); });
    Store.addHist({ t: Date.now(), kind: "joc", name: "Potrivește: " + M.label, pct, n: total }); if (pct >= 80) confetti();
    $("#arena", root).innerHTML = `<div class="result"><div class="bigpct ${pctCls(pct)}">${pct}%</div><h2>${total} perechi în ${s} s</h2><p class="sub">${errors} ${errors === 1 ? "greșeală" : "greșeli"}</p><div class="row"><button class="btn blue" id="again">Din nou</button><a class="btn line" href="#/jocuri">Alt joc</a></div></div>`;
    $("#again", root).onclick = () => Games.match(root, key);
  }
  nextRound();
};

/* ---------- Alege ce intră: apeși pe hartă sau pe nume; ce e gri nu intră ---------- */
Games.picker = function (root, set) {
  setKeys(null);
  const from = Games._from; Games._from = null;
  const back = from ? `#/jocuri/s/${set.key}/${from}` : `#/jocuri/s/${set.key}`;
  const all = set.items, ex = Games.off(set), groups = Games.groups(set);
  const sorted = all.slice().sort((a, b) => (a.sk || a.label).localeCompare(b.sk || b.label, "ro"));
  root.innerHTML = `<div class="page game pickpage"><div class="gbar"><a class="back" href="${back}">${icon("back")}${from ? "Înapoi la joc" : set.label}</a><span class="gmode">${icon("settings")}Alege ${pl(set, true)}</span><span class="gcount" id="pcnt"></span></div>
    <div class="glayout"><div class="gmain"><div class="gq"><div><span class="qk">${set.label}</span><div class="qq">Apasă ca să scoți din joc. Ce e <b>gri</b> nu intră.</div></div></div><div class="gmapbox"><div id="gmap"></div></div></div>
    <aside class="gpanel" id="gpanel">
      <div class="pcard"><div class="pickhead"><b id="pn"></b><span id="pt"></span></div>
        <div class="acts3"><button class="btn sm line" data-a="all">Toate</button><button class="btn sm line" data-a="none">Niciunul</button><button class="btn sm line" data-a="inv">Inversează</button></div>
        <button class="btn blue wide" id="go" style="margin-top:12px">${from ? "Joacă cu cele alese" : "Gata"}</button><p class="small pickwarn hide" id="pw">Alege cel puțin unul.</p></div>
      ${set.presets && !set.grpOf ? `<div class="pcard"><div class="lh">Alegere rapidă</div><div class="presets">${set.presets.map(([l, ids], k) => `<button class="btn sm line pre" data-p="${k}"><span>${l}</span><em>${ids.length}</em></button>`).join("")}</div></div>` : ""}
      ${groups.map(([t, gs], gi) => `<div class="pcard"><div class="lh">${t}</div><p class="help">Apeși o dată: le pui pe toate. Încă o dată: le scoți. Ca să rămână doar o regiune, apasă întâi „Niciunul”.</p><div class="chips">${gs.map(([gl, ids], k) => `<button class="chip gch" data-g="${gi}.${k}">${gl}<small></small></button>`).join("")}</div></div>`).join("")}
      <div class="pcard"><div class="lh">Toate ${pl(set, true)}</div><div class="chips">${sorted.map(i => `<button class="chip ich" data-id="${esc(i.id)}">${i.label}</button>`).join("")}</div></div>
    </aside></div></div>`;
  const byId = id => set.kind === "region" ? all.find(i => i.ids.includes(id)) : all.find(i => i.id === id) || (set.kind === "dot" ? all.find(i => i.id === "cap:" + id || i.id === "seat:" + id) : null);
  const m = buildMap(set.map, $("#gmap", root), { hoverable: id => !!byId(id), tip: id => { const it = byId(id); return it ? it.label + (ex.has(it.id) ? " (scos)" : "") : null; }, onClick: id => { const it = byId(id); if (it) flip([it.id]); } });
  set.setup(m); Games.tint(m, set); Games.overlay(m, set, null); m.host.classList.add("picking");
  const gIds = s => { const [a, b] = s.split(".").map(Number); return groups[a][1][b][1]; };
  function flip(ids, on) { ids.forEach(id => { const o = on == null ? ex.has(id) : on; if (o) ex.delete(id); else ex.add(id); }); Games.setOff(set, ex); refresh(); }
  function refresh() {
    const n = all.filter(i => !ex.has(i.id)).length;
    all.forEach(it => offCls(m, set, it, ex.has(it.id)));
    $("#pn", root).textContent = n; $("#pt", root).textContent = `din ${all.length} ${pl(set)} intră în joc`; $("#pcnt", root).textContent = `${n}/${all.length}`;
    $$(".ich", root).forEach(c => c.classList.toggle("on", !ex.has(c.dataset.id)));
    $$(".gch", root).forEach(c => { const ids = gIds(c.dataset.g), k = ids.filter(id => !ex.has(id)).length; c.classList.toggle("on", k === ids.length); c.classList.toggle("part", k > 0 && k < ids.length); $("small", c).textContent = `${k}/${ids.length}`; });
    $("#go", root).disabled = !n; $("#pw", root).classList.toggle("hide", !!n);
    $$(".pre", root).forEach(b => { const ids = set.presets[+b.dataset.p][1]; b.classList.toggle("on", ids.length === n && ids.every(id => !ex.has(id))); });
  }
  $$(".pre", root).forEach(b => b.onclick = () => { const keep = new Set(set.presets[+b.dataset.p][1]); ex.clear(); all.forEach(i => { if (!keep.has(i.id)) ex.add(i.id); }); Games.setOff(set, ex); refresh(); });
  $$(".ich", root).forEach(c => c.onclick = () => flip([c.dataset.id]));
  $$(".gch", root).forEach(c => c.onclick = () => { const ids = gIds(c.dataset.g); flip(ids, !ids.every(id => !ex.has(id))); });
  $$(".acts3 button", root).forEach(b => b.onclick = () => { const a = b.dataset.a; if (a === "all") flip(all.map(i => i.id), true); else if (a === "none") flip(all.map(i => i.id), false); else flip(all.map(i => i.id)); });
  $("#go", root).onclick = () => { location.hash = back; };
  refresh();
};

Games.start = function (root, key, mode) {
  let set = Sets.ALL[key]; if (!set) return Games.hub(root);
  if (mode === "alege") return Games.picker(root, set);
  set = Games.subset(set);
  if (Games._only) { const only = new Set(Games._only); Games._only = null; const sub = { ...set, items: set.items.filter(i => only.has(i.id)) }; return mode === "oarba" ? Games.blind(root, sub) : Games.play(root, sub, mode); }
  if (mode === "invata") return Games.learn(root, set);
  if (mode === "oarba") return Games.blind(root, set);
  return Games.play(root, set, mode);
};
Games.render = function (root, a, b, c) {
  if (a === "s" && b && c) return Games.start(root, b, c);
  if (a === "s" && b) return Games.setPage(root, b);
  if (a === "p" && b) return Games.match(root, b);
  return Games.hub(root);
};
