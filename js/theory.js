/* Teorie interactivă */
const Theory = {};

/* normalizează id-ul cu care vine click-ul din hartă */
function normId(id) { if (!id) return null; if (id.startsWith("cap:")) return id.slice(4); return id; }

Theory.render = function (root, sub) {
  sub = sub || "eu";
  const tabs = [["eu", "Europa politică"], ["ro", "România administrativă"], ["ape", "Ape"], ["fizic", "Insule, peninsule, mări"], ["curio", "Curiozități"]];
  root.innerHTML = `<div class="page"><h1>Teorie</h1><p class="muted">Apasă pe hartă ca să afli despre fiecare element. Tot ce e aici e din caietele tale; ce am adăugat eu e marcat <span class="pill">+ adăugat</span>.</p>
  <div class="tabs">${tabs.map(t => `<button data-t="${t[0]}" class="${t[0] === sub ? "on" : ""}">${t[1]}</button>`).join("")}</div><div id="tbody"></div></div>`;
  $$(".tabs button", root).forEach(b => b.onclick = () => { location.hash = "#/teorie/" + b.dataset.t; });
  const body = $("#tbody", root);
  ({ eu: Theory.eu, ro: Theory.ro, ape: Theory.ape, fizic: Theory.fizic, curio: Theory.curio }[sub] || Theory.eu)(body);
};

/* ======== EUROPA POLITICĂ ======== */
Theory.eu = function (body) {
  body.innerHTML = `
  <div class="split">
    <div>
      <div class="row" style="margin-bottom:10px">
        <div class="seg" id="mode"><button data-m="reg" class="on">Regiuni</button><button data-m="gov">Guvernământ</button><button data-m="nb">Vecini</button></div>
        <label class="small row"><input type="checkbox" id="lbl"> Nume</label>
        <label class="small row"><input type="checkbox" id="cap" checked> Capitale</label>
      </div>
      <div id="map"></div><div class="legend" id="legend"></div>
    </div>
    <div class="card info sticky" id="info"></div>
  </div>
  <div class="accord" style="margin-top:22px">
    <details open><summary>Forme de guvernământ</summary><div class="body" id="gov"></div></details>
    <details><summary>Enclave, exclave și teritorii speciale</summary><div class="body" id="terr"></div></details>
    <details><summary>Cum s-a schimbat harta politică</summary><div class="body" id="tl"></div></details>
    <details><summary>Toate țările: capitale și vecini</summary><div class="body" id="tbl"></div></details>
  </div>`;
  let mode = "reg", sel = null;
  const map = buildEuropeMap($("#map", body), { tip: id => { id = normId(id); const c = GEO.CMAP[id]; if (c) return c.n; const t = GEO.TMAP[id]; return t ? t.n : null; }, onClick: (id) => select(normId(id)) });
  window._eu = map;
  const colorize = () => {
    map.fillAll(id => {
      const c = GEO.CMAP[id]; if (!c) return undefined;
      if (mode === "reg") return GEO.REG_EU[c.reg].c;
      if (mode === "gov") return c.gov === "M" ? "#e8a838" : "#79b87a";
      if (mode === "nb") { if (!sel || !GEO.CMAP[sel]) return "#efe9dc"; if (id === sel) return "#e4604f"; if (GEO.CMAP[sel].nb.includes(id)) return "#e8a838"; return "#efe9dc"; }
    });
    $("#legend", body).innerHTML = mode === "reg" ? Object.values(GEO.REG_EU).map(r => `<span><i style="background:${r.c}"></i>${r.n}</span>`).join("")
      : mode === "gov" ? `<span><i style="background:#79b87a"></i>Republică</span><span><i style="background:#e8a838"></i>Monarhie</span>`
        : `<span><i style="background:#e4604f"></i>Țara aleasă</span><span><i style="background:#e8a838"></i>Vecinii ei</span>`;
  };
  const labels = () => {
    map.clearCls("x"); $$(".lbl", map.svg).forEach(n => n.remove()); map.scaled = map.scaled.filter(n => n.tagName !== "text");
    if ($("#lbl", body).checked) map.labelsOf(GEO.COUNTRIES.filter(c => map.data.units.find(u => u.id === c.id && u.area > 900)).map(c => c.id), id => GEO.CMAP[id].n.replace("Republica ", "Rep. ").replace("Federația Rusă", "Rusia").replace("Bosnia și Herțegovina", "Bosnia-H.").replace("Macedonia de Nord", "Maced. de N."), 15);
    map._apply();
  };
  const select = id => {
    map.clearCls("sel"); const info = $("#info", body);
    if (!id) return;
    const c = GEO.CMAP[id];
    if (c) {
      sel = id; map.cls(id, "sel"); map.cls("cap:" + id, "sel");
      if (mode === "nb") colorize();
      info.innerHTML = `<span class="pill">${GEO.REG_EU[c.reg].n}</span><h3 style="margin-top:8px">${c.n}</h3>
      <dl class="kv"><dt>Capitala</dt><dd><b>${c.cap}</b></dd><dt>Guvernământ</dt><dd>${c.gov === "M" ? "Monarhie" : "Republică"}</dd>
      <dt>Vecini</dt><dd>${c.nb.length ? `<div class="chips">${c.nb.map(n => `<span class="chip" data-go="${n}">${GEO.CMAP[n].n}</span>`).join("")}</div>` : "<span class='muted'>— (insulă / fără vecini pe uscat)</span>"}</dd></dl>
      <ul class="factlist">${c.ex.map(x => `<li>${x}</li>`).join("")}</ul>`;
      map.focusId(id, 120);
    } else if (GEO.TMAP[id]) {
      const t = GEO.TMAP[id]; sel = null; map.cls(id, "sel");
      info.innerHTML = `<span class="pill">Teritoriu special</span><h3 style="margin-top:8px">${t.n}</h3><dl class="kv"><dt>Aparține</dt><dd><b>${t.of}</b></dd><dt>Capitală</dt><dd>${t.cap}</dd></dl><p>${t.x}</p>`;
      if (id !== "GRL" && id !== "NSV" && id !== "NJM") map.focusId(id, 70);
    }
    $$("[data-go]", info).forEach(ch => ch.onclick = () => select(ch.dataset.go));
  };
  $$("#mode button", body).forEach(b => b.onclick = () => { mode = b.dataset.m; $$("#mode button", body).forEach(x => x.classList.toggle("on", x === b)); colorize(); if (mode === "nb" && !sel) $("#info", body).innerHTML = `<h3>Vecini</h3><p>Apasă pe o țară ca să vezi cu cine se învecinează.</p>`; });
  $("#lbl", body).onchange = labels;
  $("#cap", body).onchange = e => map.show("caps", e.target.checked);
  colorize(); labels();
  $("#info", body).innerHTML = `<h3>Alege o țară</h3><p class="muted">Apasă pe o țară sau pe un punct mic (state mici, marcate cu roșu). Poți mări harta cu rotița, cu două degete sau cu butoanele + / −.</p>
    <p class="small muted">Punctele negre sunt capitalele. Punctul albastru e Muntele Athos; zonele roșii: Crimeea și Kaliningrad.</p>`;

  $("#gov", body).innerHTML = `<div class="grid g2"><div class="card"><h3>Monarhii</h3><div class="chips">${GEO.COUNTRIES.filter(c => c.gov === "M").map(c => `<span class="chip" data-go="${c.id}">${c.n}</span>`).join("")}</div></div>
    <div class="card"><h3>Republici</h3><p>Toate celelalte state din Europa. Se cere să știi că există doar două forme: <b>republică</b> și <b>monarhie</b>.</p></div></div>`;
  $("#terr", body).innerHTML = `<div class="grid g2">
    <div class="card"><h3>Enclave („stat în stat”)</h3><p><b>Vatican</b> și <b>San Marino</b>, înconjurate de Italia.</p><h3 style="margin-top:14px">Exclavă</h3><p><b>Kaliningrad</b>: teritoriu al Rusiei, între Polonia și Lituania.</p></div>
    <div class="card"><h3>Apasă un teritoriu</h3><div class="chips">${GEO.TERRITORIES.map(t => `<span class="chip" data-go="${t.id}">${t.n}</span>`).join("")}</div></div></div>`;
  $("#tl", body).innerHTML = `<div class="timeline">${GEO.TIMELINE.map((e, i) => `<div class="ev" style="animation-delay:${i * .12}s"><b>${e.y}</b><div>${e.t}</div></div>`).join("")}</div>`;
  $("#tbl", body).innerHTML = `<input class="search" placeholder="Caută țară sau capitală…" id="q"><div class="scroll"><table class="t"><thead><tr><th>Țara</th><th>Capitala</th><th>Vecini</th></tr></thead><tbody id="tb"></tbody></table></div>`;
  const fillTbl = f => { $("#tb", body).innerHTML = GEO.COUNTRIES.filter(c => !f || (c.n + " " + c.cap).toLowerCase().includes(f)).map(c => `<tr style="cursor:pointer" data-go="${c.id}"><td><b>${c.n}</b></td><td>${c.cap}</td><td class="small muted">${c.nb.map(n => GEO.CMAP[n].n).join(", ") || "—"}</td></tr>`).join(""); $$("#tb [data-go]", body).forEach(r => r.onclick = () => { select(r.dataset.go); window.scrollTo({ top: 0, behavior: "smooth" }); }); };
  fillTbl(""); $("#q", body).oninput = e => fillTbl(e.target.value.toLowerCase());
  $$(".accord [data-go]", body).forEach(ch => ch.onclick = () => { select(ch.dataset.go); window.scrollTo({ top: 0, behavior: "smooth" }); });
};

/* ======== ROMÂNIA ======== */
Theory.ro = function (body) {
  body.innerHTML = `
  <div class="split">
    <div>
      <div class="row" style="margin-bottom:10px">
        <div class="seg" id="mode"><button data-m="hist" class="on">Regiuni istorice</button><button data-m="dev">Regiuni de dezvoltare</button><button data-m="plain">Fără culori</button></div>
        <label class="small row"><input type="checkbox" id="lbl" checked> Nume</label>
        <label class="small row"><input type="checkbox" id="cap"> Reședințe</label>
        <label class="small row"><input type="checkbox" id="riv"> Râuri</label>
      </div>
      <div id="map"></div><div class="legend" id="legend"></div>
    </div>
    <div class="card info sticky" id="info"></div>
  </div>
  <div class="accord" style="margin-top:22px">
    <details open><summary>Vecinii României</summary><div class="body" id="nb"></div></details>
    <details><summary>Cele 8 regiuni de dezvoltare <span class="pill">+ adăugat</span></summary><div class="body" id="dev"></div></details>
    <details><summary>Regiunile istorice <span class="pill">+ adăugat</span></summary><div class="body" id="hist"></div></details>
    <details><summary>Toate județele: reședințe și regiuni</summary><div class="body" id="tbl"></div></details>
  </div>`;
  let mode = "hist", sel = null;
  const map = buildRomaniaMap($("#map", body), { tip: id => { id = (id || "").replace("seat:", ""); const k = GEO.KMAP[id]; if (k) return k.n; if (id.startsWith("r:")) { const r = GEO.RRMAP[id.slice(2)]; return r ? r.n : null; } return null; }, onClick: id => select(id) });
  map.labelCounties(id => id, 18); map.show("rivers", false); map.show("caps", false);
  const colorize = () => {
    map.fillAll(id => { const k = GEO.KMAP[id]; if (!k) return undefined; if (mode === "hist") return GEO.HIST[k.hist].c; if (mode === "dev") return GEO.DEV[k.dev].c; return "#efe9dc"; });
    const src = mode === "hist" ? GEO.HIST : mode === "dev" ? GEO.DEV : null;
    $("#legend", body).innerHTML = src ? Object.entries(src).map(([k, r]) => `<span class="chip" data-reg="${k}" style="padding:2px 9px"><i style="background:${r.c};display:inline-block;width:11px;height:11px;border-radius:4px;margin-right:5px"></i>${r.n}</span>`).join("") : "";
    $$("#legend [data-reg]", body).forEach(c => c.onclick = () => { map.clearCls("hl"); GEO.COUNTIES.filter(k => k[mode] === c.dataset.reg).forEach(k => map.cls(k.id, "hl")); setTimeout(() => map.clearCls("hl"), 2600); });
  };
  const select = id => {
    id = (id || "").replace("seat:", ""); map.clearCls("sel"); const info = $("#info", body);
    if (id.startsWith("r:")) { const r = GEO.RRMAP[id.slice(2)]; if (!r) return; map.cls(id, "sel"); info.innerHTML = `<span class="pill">Râu</span><h3 style="margin-top:8px">${r.n}</h3><dl class="kv"><dt>Se varsă în</dt><dd><b>${r.into}</b></dd><dt>Grupă</dt><dd>${r.grp}</dd></dl>`; return; }
    const k = GEO.KMAP[id]; if (!k) return; sel = id; map.cls(id, "sel"); map.cls("seat:" + id, "sel");
    info.innerHTML = `<span class="pill" style="background:${GEO.HIST[k.hist].c}33">${GEO.HIST[k.hist].n}</span> <span class="pill" style="background:${GEO.DEV[k.dev].c}33">${GEO.DEV[k.dev].n}</span>
    <h3 style="margin-top:8px">Județul ${k.n}</h3><dl class="kv"><dt>Reședința</dt><dd><b>${k.seat}</b></dd><dt>Cod</dt><dd>${k.id}</dd><dt>Regiune istorică</dt><dd>${GEO.HIST[k.hist].n}</dd><dt>Regiune de dezvoltare</dt><dd>${GEO.DEV[k.dev].n}</dd></dl>${k.x ? `<p>${k.x}</p>` : ""}`;
    map.focusId(id, 120);
  };
  $$("#mode button", body).forEach(b => b.onclick = () => { mode = b.dataset.m; $$("#mode button", body).forEach(x => x.classList.toggle("on", x === b)); colorize(); });
  $("#lbl", body).onchange = e => map.show("labels", e.target.checked);
  $("#cap", body).onchange = e => map.show("caps", e.target.checked);
  $("#riv", body).onchange = e => map.show("rivers", e.target.checked);
  colorize();
  $("#info", body).innerHTML = `<h3>Alege un județ</h3><p class="muted">Apasă pe un județ ca să vezi reședința și regiunile lui. Bifează „Reședințe” ca să vezi punctele, sau „Râuri”. Pe legendă, apasă o regiune ca să-i clipească județele.</p><p class="small muted">Codurile sunt cele de pe numerele de înmatriculare (B = București, CJ = Cluj etc.).</p>`;
  $("#nb", body).innerHTML = `<div class="grid g3">${GEO.RO_NB.map(n => `<div class="card"><h3>${n.n}</h3><p class="muted">${n.w}</p></div>`).join("")}</div><p class="note" style="margin-top:12px">Dunărea intră în România la <b>Baziaș</b> (Caraș-Severin) și se varsă în Marea Neagră prin <b>Delta Dunării</b> (Tulcea).</p>`;
  $("#dev", body).innerHTML = `<div class="grid g2">${Object.entries(GEO.DEV).map(([k, r]) => `<div class="card" style="border-left:6px solid ${r.c}"><b>${r.n}</b><div class="small muted">${GEO.COUNTIES.filter(c => c.dev === k).map(c => c.n).join(", ")}</div></div>`).join("")}</div>`;
  $("#hist", body).innerHTML = `<div class="grid g2">${Object.entries(GEO.HIST).map(([k, r]) => `<div class="card" style="border-left:6px solid ${r.c}"><b>${r.n}</b><div class="small muted">${GEO.COUNTIES.filter(c => c.hist === k).map(c => c.n).join(", ")}</div></div>`).join("")}</div><p class="note" style="margin-top:12px">Granițele județelor nu coincid mereu cu cele istorice (Satu Mare, Arad, Sălaj). Dacă profa pune o regiune istorică la test, întreab-o cum le consideră.</p>`;
  $("#tbl", body).innerHTML = `<input class="search" placeholder="Caută județ sau reședință…" id="q"><div class="scroll"><table class="t"><thead><tr><th>Județ</th><th>Reședința</th><th>Istorică</th><th>Dezvoltare</th></tr></thead><tbody id="tb"></tbody></table></div>`;
  const fill = f => { $("#tb", body).innerHTML = GEO.COUNTIES.filter(c => !f || (c.n + " " + c.seat).toLowerCase().includes(f)).map(c => `<tr style="cursor:pointer" data-go="${c.id}"><td><b>${c.n}</b></td><td>${c.seat}</td><td>${GEO.HIST[c.hist].n}</td><td>${GEO.DEV[c.dev].n}</td></tr>`).join(""); $$("#tb [data-go]", body).forEach(r => r.onclick = () => { select(r.dataset.go); window.scrollTo({ top: 0, behavior: "smooth" }); }); };
  fill(""); $("#q", body).oninput = e => fill(e.target.value.toLowerCase());
};

/* ======== APE ======== */
Theory.ape = function (body) {
  body.innerHTML = `<div class="seg" id="sub" style="margin-bottom:14px"><button data-s="ro" class="on">Râurile României</button><button data-s="eu">Fluviile Europei</button><button data-s="dun">Dunărea</button><button data-s="lac">Lacuri</button></div><div id="ab"></div>`;
  const go = s => { $$("#sub button", body).forEach(b => b.classList.toggle("on", b.dataset.s === s)); ({ ro: apeRo, eu: apeEu, dun: apeDun, lac: apeLac })[s]($("#ab", body)); };
  $$("#sub button", body).forEach(b => b.onclick = () => go(b.dataset.s));
  go("ro");
};
function apeRo(ab) {
  ab.innerHTML = `<div class="split"><div><div class="row" style="margin-bottom:10px"><label class="small row"><input type="checkbox" id="cn"> Județe</label><label class="small row"><input type="checkbox" id="ex" checked> Și râurile extra (nu sunt în caiet)</label></div><div id="map"></div></div><div class="card info sticky" id="info"></div></div>
  <div class="grid g2" style="margin-top:18px"><div class="card"><h3>Cum e rețeaua hidrografică a României</h3><ul class="factlist"><li><b>Configurație radiar-divergentă:</b> majoritatea râurilor izvorăsc din Carpați și se îndreaptă divergent spre exteriorul sau interiorul arcului montan.</li><li><b>~98%</b> din rețea este colectată de <b>Dunăre</b> (direct sau prin afluenți).</li><li>Direct în Marea Neagră se varsă râurile mici dobrogene: <b>Casimcea</b> și <b>Telița</b>.</li></ul></div>
  <div class="card"><h3>Grupe de râuri</h3><div id="grp"></div></div></div>`;
  const map = buildRomaniaMap($("#map", ab), { tip: id => { id = id || ""; if (id.startsWith("r:")) { const r = GEO.RRMAP[id.slice(2)]; return r ? r.n : null; } const k = GEO.KMAP[id]; return k ? k.n : null; }, onClick: id => select(id) });
  map.show("caps", false); map.show("labels", false);
  const mid = new Set(GEO.RO_RIVERS.filter(r => r.core).map(r => "r:" + r.id));
  map.fillAll(id => GEO.KMAP[id] ? "#f1ede2" : undefined);
  const apply = () => { map.show("units", $("#cn", ab).checked); map.items.forEach((it, id) => { if (id.startsWith("r:")) { const core = mid.has(id) || id === "r:Dunăre" || id === "r:Tisa"; it.groups.forEach(g => g.style.display = (core || $("#ex", ab).checked) ? "" : "none"); } }); };
  const select = id => {
    map.clearCls("sel"); map.clearCls("hl"); if (!id || !id.startsWith("r:")) return; const r = GEO.RRMAP[id.slice(2)]; if (!r) return; map.cls(id, "sel");
    if (r.into && GEO.RRMAP[r.into]) map.cls("r:" + r.into, "hl");
    $("#info", ab).innerHTML = `<span class="pill">${r.core ? "Din caiet" : "Extra (+)"}</span><h3 style="margin-top:8px">${r.n}</h3><dl class="kv"><dt>Se varsă în</dt><dd><b>${r.into}</b>${GEO.RRMAP[r.into] ? ` <span class="chip" data-go="${r.into}">arată-l</span>` : ""}</dd><dt>Grupa</dt><dd>${r.grp}</dd></dl>`;
    $$("#info [data-go]", ab).forEach(c => c.onclick = () => select("r:" + c.dataset.go));
  };
  $("#cn", ab).onchange = apply; $("#ex", ab).onchange = apply;
  map.show("units", false); apply();
  $("#info", ab).innerHTML = `<h3>Apasă pe un râu</h3><p class="muted">Râul ales devine roșu, iar cel în care se varsă clipește. Râurile „extra” (Vedea, Moldova, brațele Deltei…) nu sunt în caiet.</p>`;
  const groups = ["V + NV", "Sud", "Est", "Dobrogea (direct în mare)"];
  $("#grp", ab).innerHTML = groups.map(g => `<p><b>${g}</b></p><div class="chips">${GEO.RO_RIVERS.filter(r => r.core && r.grp === g).map(r => `<span class="chip" data-r="${r.id}">${r.n} → ${r.into}</span>`).join("")}</div>`).join("");
  $$("#grp [data-r]", ab).forEach(c => c.onclick = () => select("r:" + c.dataset.r));
}
function apeEu(ab) {
  ab.innerHTML = `<div class="split"><div><div id="map"></div></div><div class="card info sticky" id="info"></div></div>
  <div class="grid g2" style="margin-top:18px"><div class="card"><h3>Cele mai lungi fluvii <span class="pill">din caiet</span></h3><div id="bars"></div><p class="small muted">Lungimile sunt cele din caiet; sursele de pe net dau uneori valori puțin diferite (vezi „Note despre caiete”).</p></div>
  <div class="card"><h3>Bazine de vărsare</h3><div id="seas"></div></div></div>`;
  const map = buildWaterMap($("#map", ab), { tip: id => { id = id || ""; if (id.startsWith("rv:")) { const r = GEO.ERMAP[id.slice(3)]; return r ? r.n : null; } if (id.startsWith("l:")) { const l = GEO.LAKES.find(x => x.id === id.slice(2)); return l ? "Lacul " + l.n : null; } return null; }, onClick: id => select(id) });
  map.show("pts", false);
  const label = (id) => { const l = GEO.LAKES.find(x => x.id === id); return l ? l.n : id; };
  const select = id => {
    map.clearCls("sel"); if (!id) return;
    if (id.startsWith("rv:")) { const r = GEO.ERMAP[id.slice(3)]; if (!r) return; map.cls(id, "sel"); $("#info", ab).innerHTML = `<span class="pill">Fluviu</span><h3 style="margin-top:8px">${r.n}</h3><dl class="kv"><dt>Se varsă în</dt><dd><b>${r.sea}</b></dd>${r.len ? `<dt>Lungime (caiet)</dt><dd>${r.len} km</dd>` : ""}</dl><p>${r.note}</p>`; }
    else if (id.startsWith("l:")) { const l = GEO.LAKES.find(x => x.id === id.slice(2)); if (!l) return; map.cls(id, "sel"); $("#info", ab).innerHTML = `<span class="pill">Lac</span><h3 style="margin-top:8px">Lacul ${l.n}</h3><dl class="kv"><dt>Tip</dt><dd><b>${l.type}</b></dd></dl><p>${l.x}</p>`; }
  };
  $("#info", ab).innerHTML = `<h3>Apasă pe un fluviu sau lac</h3><p class="muted">Poți mări harta. Fluviile de pe hartă sunt cele din caiet plus câteva mari care lipsesc (Nipru, Don, Sena, Tibru etc., marcate <span class="pill">+</span> în listă).</p>`;
  const bars = GEO.EU_RIVERS.filter(r => r.len).sort((a, b) => b.len - a.len); const mx = bars[0].len;
  $("#bars", ab).innerHTML = bars.map(r => `<div class="barrow"><span class="n">${r.n}</span><div><div class="b" data-w="${r.len / mx * 100}"></div></div><span>${r.len}</span></div>`).join("");
  requestAnimationFrame(() => setTimeout(() => $$(".b", ab).forEach(b => b.style.width = b.dataset.w + "%"), 60));
  const bySea = {}; GEO.EU_RIVERS.forEach(r => (bySea[r.sea] = bySea[r.sea] || []).push(r));
  $("#seas", ab).innerHTML = Object.entries(bySea).map(([s, rs]) => `<p style="margin:10px 0 2px"><b>${s}</b></p><div class="chips">${rs.map(r => `<span class="chip" data-r="${r.id}">${r.n}${r.len ? "" : " <small>+</small>"}</span>`).join("")}</div>`).join("");
  $$("#seas [data-r]", ab).forEach(c => c.onclick = () => select("rv:" + c.dataset.r));
}
function apeDun(ab) {
  const tot = GEO.DANUBE.reduce((a, s) => a + s.km, 0);
  ab.innerHTML = `<div class="card"><h2>Dunărea în trei sectoare</h2><p class="muted">Apasă pe un sector. Lățimea fiecărei porțiuni e proporțională cu lungimea.</p>
  <div class="danube" id="dan">${GEO.DANUBE.map(s => `<div data-s="${s.id}" style="background:${s.c};flex:${s.km}">${s.n.replace("Sectorul ", "")} · ${s.km} km</div>`).join("")}</div>
  <div class="row small muted" style="justify-content:space-between"><span>Izvoare (Pădurea Neagră)</span><span>Bratislava</span><span>Baziaș</span><span>Marea Neagră</span></div>
  <div id="dinfo" class="card" style="margin-top:12px;background:#fbf8ef"></div></div>
  <div class="grid g3" style="margin-top:16px"><div class="card stat"><b>≈2850 km</b><span>lungime totală</span></div><div class="card stat"><b>Locul 2</b><span>în Europa (după Volga)</span></div><div class="card stat"><b>6500 m³/s</b><span>debit la vărsare în Marea Neagră</span></div></div>
  <div class="card" style="margin-top:16px"><h3>De reținut</h3><ul class="factlist"><li>Intră în România la <b>Baziaș</b> (Caraș-Severin).</li><li>Debitul crește de la <b>5300</b> la <b>6500 m³/s</b> pe sectorul inferior.</li><li>Primul fluviu din <b>Uniunea Europeană</b> ca lungime.</li><li><b>98%</b> din rețeaua hidrografică a României se varsă în Dunăre.</li></ul></div>`;
  const show = id => { const s = GEO.DANUBE.find(x => x.id === id); $("#dinfo", ab).innerHTML = `<h3 style="color:${s.c}">${s.n}: ${s.km} km</h3><p><b>${s.f}</b></p><p>${s.t}</p><p><b>Afluenți:</b> ${s.af}</p>`; };
  $$("#dan div", ab).forEach(d => d.onclick = () => show(d.dataset.s)); show("sup");
}
function apeLac(ab) {
  ab.innerHTML = `<div class="grid g3">${GEO.LAKE_TYPES.map(t => `<div class="card" style="border-top:6px solid ${t.c}"><h3>${t.n}</h3><p class="muted small">${t.d}</p><ul class="factlist small">${t.l.map(x => `<li>${x}</li>`).join("")}</ul></div>`).join("")}</div>
  <div style="margin-top:18px"><div id="map"></div><p class="small muted" style="margin-top:6px">Pe hartă sunt lacurile mari din caiet. Apasă pe un lac.</p></div><div class="card info" id="info" style="margin-top:10px"><p class="muted">Apasă pe un lac din hartă.</p></div>`;
  const map = buildWaterMap($("#map", ab), { tip: id => { id = id || ""; if (id.startsWith("l:")) { const l = GEO.LAKES.find(x => x.id === id.slice(2)); return l ? l.n : null; } return null; }, onClick: id => { map.clearCls("sel"); if (!id || !id.startsWith("l:")) return; const l = GEO.LAKES.find(x => x.id === id.slice(2)); if (!l) return; map.cls(id, "sel"); $("#info", ab).innerHTML = `<h3>Lacul ${l.n}</h3><p><b>${l.type}</b>. ${l.x}</p>`; } });
  map.show("pts", false); map.show("rivers", false);
  window.MAP_WATER.lakes.forEach(l => { const lb = GEO.LAKES.find(x => x.id === l.id); if (lb) map.addLabel("l:" + l.id, lb.n, l.cx, l.cy - 12, 15, "fx", "cl"); });
  map._apply();
}

/* ======== INSULE, PENINSULE, MĂRI ======== */
Theory.fizic = function (body) {
  const cats = [["seas", "Mări și golfuri"], ["oceans", "Oceane"], ["straits", "Strâmtori"], ["peninsulas", "Peninsule"], ["islands", "Insule"]];
  body.innerHTML = `<div class="note" style="margin-bottom:12px"><span class="pill">+ adăugat</span> Paginile despre insule, peninsule și mări nu erau în pozele din caiet; le-am construit eu din cunoștințele mele. Dacă profa a dictat altă listă, spune-mi și o aliniez.</div>
  <div class="split"><div><div class="row" style="margin-bottom:10px"><div class="seg" id="cat">${cats.map((c, i) => `<button data-c="${c[0]}" class="${i === 0 ? "on" : ""}">${c[1]}</button>`).join("")}</div><label class="small row"><input type="checkbox" id="lbl" checked> Nume</label></div><div id="map"></div></div><div class="card info sticky" id="info"></div></div><div id="lst" style="margin-top:18px"></div>`;
  let cat = "seas";
  const map = buildWaterMap($("#map", body), { tip: id => { if (!id || !id.startsWith("pt:")) return null; return id.split(":")[2]; }, onClick: id => { if (id && id.startsWith("pt:")) select(id.split(":")[2]); } });
  map.show("rivers", false); map.show("lakes", true);
  const data = window.MAP_WATER.points;
  const draw = () => {
    map.items.forEach((it, id) => { if (id.startsWith("pt:")) it.dots.forEach(d => { const c = id.split(":")[1]; d.style.display = c === cat ? "" : "none"; }); });
    $$(".lbl", map.svg).forEach(n => n.remove()); map.scaled = map.scaled.filter(n => n.tagName !== "text");
    if ($("#lbl", body).checked) data[cat].filter(p => !p.off).forEach(p => map.addLabel("pt:" + cat + ":" + p.n, p.n, p.x, p.y - 14, 15, "fx", "cl"));
    map._apply(); map.clearCls("sel");
    $("#lst", body).innerHTML = `<div class="card"><h3>${cats.find(c => c[0] === cat)[1]}</h3><div class="chips">${data[cat].map(p => `<span class="chip" data-n="${esc(p.n)}">${p.n}</span>`).join("")}</div></div>`;
    $$("#lst [data-n]", body).forEach(c => c.onclick = () => select(c.dataset.n));
    $("#info", body).innerHTML = `<h3>${cats.find(c => c[0] === cat)[1]}</h3><p class="muted">Apasă pe un punct sau pe un nume din listă.</p>`;
  };
  const select = n => {
    const p = data[cat].find(x => x.n === n); if (!p) return; map.clearCls("sel"); map.cls("pt:" + cat + ":" + n, "sel");
    $("#info", body).innerHTML = `<span class="pill">${cats.find(c => c[0] === cat)[1].replace(/s$/, "")}</span><h3 style="margin-top:8px">${p.n}</h3><p>${GEO.PHYS_NOTE[p.n] || ""}</p>${p.off ? "<p class='muted small'>În afara hărții principale.</p>" : ""}`;
    map.clearFx(); if (!p.off) { map.pulse(p.x, p.y); map.focusBox(p.x, p.y, 220, 140, 1.4); }
  };
  $$("#cat button", body).forEach(b => b.onclick = () => { cat = b.dataset.c; $$("#cat button", body).forEach(x => x.classList.toggle("on", x === b)); map.reset(true); map.clearFx(); draw(); });
  $("#lbl", body).onchange = draw; draw();
};

/* ======== CURIOZITĂȚI ======== */
Theory.curio = function (body) {
  body.innerHTML = `<p class="muted">Toate superlativele și curiozitățile din caiet, într-un singur loc. Apasă un card ca să-l întorci.</p><div class="grid g3" id="cards"></div>
  <div class="card" style="margin-top:20px"><h2>Cronologia hărții politice</h2><div class="timeline">${GEO.TIMELINE.map((e, i) => `<div class="ev" style="animation-delay:${i * .12}s"><b>${e.y}</b><div>${e.t}</div></div>`).join("")}</div></div>`;
  $("#cards", body).innerHTML = GEO.SUPER.map(s => `<div class="card tile" style="cursor:pointer;min-height:130px" data-f="0"><div class="ic">${s.i}</div><h3>${s.k}</h3><p class="v" style="display:none;font-weight:600;color:var(--teal2)">${s.v}</p></div>`).join("");
  $$("#cards .tile", body).forEach(t => t.onclick = () => { const v = $(".v", t); v.style.display = v.style.display === "none" ? "block" : "none"; });
};
