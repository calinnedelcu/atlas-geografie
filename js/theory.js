/* Teorie: capitole cu hartă-explorator, trucuri de memorare, grafice */
const Theory = {};
const CHAPTERS = [["eu", "#f3c98b", "Europa politică"], ["ro", "#b9d98f", "România administrativă"], ["ape", "#8ec5ea", "Ape"], ["fizic", "#e9b3c8", "Insule, peninsule, mări"], ["curio", "#d6bde6", "Curiozități"]];

Theory.render = function (root, sub) {
  sub = CHAPTERS.find(c => c[0] === sub) ? sub : "eu";
  root.innerHTML = `<div class="page"><div class="phead"><div><h1>Teorie</h1><p>Apasă pe hartă ca să afli despre fiecare element. Ce nu e în caiet are eticheta <span class="pill plus">+ adăugat</span></p></div></div>
  <nav class="chaptabs">${CHAPTERS.map(c => `<a href="#/teorie/${c[0]}" class="${c[0] === sub ? "on" : ""}"><i style="background:${c[1]}"></i>${c[2]}</a>`).join("")}</nav><div id="tbody"></div></div>`;
  const tabs = $(".chaptabs", root), on = $("a.on", tabs); if (on) tabs.scrollLeft = on.offsetLeft - tabs.offsetLeft - 16;
  ({ eu: Theory.eu, ro: Theory.ro, ape: Theory.ape, fizic: Theory.fizic, curio: Theory.curio })[sub]($("#tbody", root));
};

/* componente comune */
function tipsHtml(k) { return `<div class="tips">${GEO.TIPS[k].map(t => `<div class="tip"><div class="tipt">${t.t}</div><div class="tipd">${t.d}</div></div>`).join("")}</div>`; }
function practiceHtml(keys) { return `<div class="practice"><b>Exersează pe hartă</b><div class="chips">${keys.map(k => { const s = Sets.ALL[k]; return s ? `<a class="chip big" href="#/jocuri/s/${k}">${s.label}</a>` : ""; }).join("")}</div></div>`; }
function stationsHtml() {
  const ev = GEO.TIMELINE; let h = ""; ev.forEach((e, i) => { if (i && parseInt(e.y) - parseInt(ev[i - 1].y) > 5) h += `<div class="st gap"><b></b><i></i><span>${parseInt(e.y) - parseInt(ev[i - 1].y)} ani mai târziu</span></div>`; h += `<div class="st"><b>${e.y}</b><i></i><span>${e.t}</span></div>`; });
  return `<div class="stations">${h}</div>`;
}
function explorer(box, o) {
  box.innerHTML = `<div class="explore"><div class="exmap"><div class="extools">${o.tools || ""}</div><div id="xm"></div><div class="legend" id="xl"></div></div><aside class="expanel" id="xp">${o.intro}</aside></div>`;
  const m = buildMap(o.type, $("#xm", box), { tip: o.tip, hoverable: o.hoverable, onClick: (id, n, e, pt) => { const h = id && o.pick(id); if (h) { $("#xp", box).innerHTML = h; $("#xp", box).classList.remove("pop"); void $("#xp", box).offsetWidth; $("#xp", box).classList.add("pop"); if (o.after) o.after(id); } } });
  return m;
}
function donut(parts, size = 140) {
  const tot = parts.reduce((a, p) => a + p.v, 0); let a0 = -Math.PI / 2; const r = size / 2 - 10, cx = size / 2;
  const arcs = parts.map(p => { const a1 = a0 + p.v / tot * Math.PI * 2; const large = a1 - a0 > Math.PI ? 1 : 0; const d = `M${cx + r * Math.cos(a0)},${cx + r * Math.sin(a0)} A${r},${r} 0 ${large} 1 ${cx + r * Math.cos(a1)},${cx + r * Math.sin(a1)}`; a0 = a1; return `<path d="${d}" stroke="${p.c}" stroke-width="20" fill="none"/>`; }).join("");
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" class="donut">${arcs}<text x="${cx}" y="${cx}" text-anchor="middle" dominant-baseline="central">${tot}</text></svg>`;
}

/* ======== EUROPA POLITICĂ ======== */
Theory.eu = function (body) {
  body.innerHTML = `<section class="tsec"><div id="ex"></div></section>
  <section class="tsec"><h2>Ce trebuie să ții minte</h2>${tipsHtml("eu")}</section>
  <section class="tsec"><h2>Cum s-a schimbat harta, 1989–2008</h2>${stationsHtml()}</section>
  <section class="tsec grid g2">
    <div class="card"><h3>12 monarhii, 34 republici</h3><div class="units">${GEO.COUNTRIES.slice().sort((a, b) => (a.gov === "M" ? 0 : 1) - (b.gov === "M" ? 0 : 1)).map(c => `<i title="${esc(c.n)}" style="background:${c.gov === "M" ? "#e6a94f" : "#9fbfe0"}"></i>`).join("")}</div>
      <div class="lgline"><span><i class="sw" style="background:#e6a94f"></i>Monarhie</span><span><i class="sw" style="background:#9fbfe0"></i>Republică</span></div><p class="small muted">Doar două forme de guvernământ. Monarhiile sunt:</p>
      <div class="chips">${GEO.COUNTRIES.filter(c => c.gov === "M").map(c => `<span class="chip" data-go="${c.id}">${GEO.flag(c.id)} ${c.short}</span>`).join("")}</div></div>
    <div class="card"><h3>Enclave și exclave</h3><svg viewBox="0 0 300 120" class="diag"><rect x="10" y="10" width="130" height="100" rx="6" fill="#efe08a" stroke="#6f6274"/><circle cx="75" cy="56" r="17" fill="#d8361f"/><text x="75" y="102" text-anchor="middle">Italia</text><text x="75" y="56" text-anchor="middle" dominant-baseline="central" font-size="9" fill="#fff">Vatican</text>
      <rect x="160" y="10" width="80" height="100" rx="6" fill="#d6bde6" stroke="#6f6274"/><text x="200" y="102" text-anchor="middle">Rusia</text><rect x="252" y="38" width="40" height="34" rx="4" fill="#d6bde6" stroke="#6f6274" stroke-dasharray="4 3"/><text x="272" y="88" text-anchor="middle" font-size="9">Kaliningrad</text><line x1="240" y1="55" x2="252" y2="55" stroke="#6f6274" stroke-dasharray="3 3"/></svg>
      <p><b>Enclavă</b>: un stat întreg înconjurat de alt stat, ca <b>Vatican</b> și <b>San Marino</b> (în Italia). <b>Exclavă</b>: o bucată a unui stat, despărțită de el, ca <b>Kaliningrad</b> (Rusia).</p></div>
  </section>
  <section class="tsec"><h2>Teritorii speciale</h2><p class="muted" style="margin-top:-6px">Bucăți din Europa care nu sunt state obișnuite: insule cu guvern propriu, baze militare, teritorii disputate. Apasă pe un card ca să-l vezi pe hartă.</p><div class="grid g3 tcards">${GEO.TERRITORIES.map(t => `<button class="tcard" data-go="${t.id}"><span class="tk">${t.k}</span><b>${t.n}</b><span class="tof">Aparține: <em>${t.of}</em>${t.cap && t.cap !== "—" ? ` · capitala <em>${t.cap}</em>` : ""}</span><span class="tx">${t.x}</span></button>`).join("")}</div></section>
  <section class="tsec"><h2>Toate țările</h2><input class="search" id="q" placeholder="Caută țară sau capitală…"><div class="ctable" id="ct"></div></section>
  ${practiceHtml(["eu-tari", "eu-cap", "eu-terr"])}`;
  let mode = "reg", sel = null;
  const pick = id => {
    id = (id || "").replace("cap:", ""); const c = GEO.CMAP[id];
    if (c) { sel = id; mapSel(id); return `<div class="ihead"><span class="flag big">${GEO.flag(c.id)}</span><div><span class="pill"><i class="sw" style="background:${GEO.REG_EU[c.reg].c};margin:0"></i>Europa ${GEO.REG_EU[c.reg].n}</span><h3>${c.n}</h3></div></div>
      <div class="kvgrid"><div><small>Capitala</small><b>${c.cap}</b></div><div><small>Guvernământ</small><b>${c.gov === "M" ? "Monarhie" : "Republică"}</b></div><div><small>Vecini</small><b>${c.nb.length}</b></div></div>
      <p class="small muted" style="margin:10px 0 4px">Vecinii (apasă ca să sari la ei):</p><div class="chips">${c.nb.length ? c.nb.map(n => `<span class="chip" data-go="${n}">${GEO.flag(n)} ${GEO.CMAP[n].short}</span>`).join("") : "<span class='muted small'>niciunul pe uscat (insulă)</span>"}</div>
      ${c.ex.length ? `<ul class="factlist">${c.ex.map(x => `<li>${x}</li>`).join("")}</ul>` : ""}`; }
    const t = GEO.TMAP[id]; if (t) { sel = null; mapSel(id); $$(".tcard", body).forEach(x => x.classList.toggle("on", x.dataset.go === id)); return `<span class="pill">${t.k}</span><h3>${t.n}</h3><div class="kvgrid"><div><small>Aparține</small><b>${t.of}</b></div><div><small>Capitală</small><b>${t.cap}</b></div></div><p>${t.x}</p>`; }
    return null;
  };
  const m = explorer($("#ex", body), { type: "eu", tools: `<div class="seg" id="mode"><button data-m="reg" class="on">Regiuni</button><button data-m="gov">Guvernământ</button><button data-m="nb">Vecini</button></div><label class="chk small"><input type="checkbox" id="lb" checked> Nume</label><label class="chk small"><input type="checkbox" id="cp"> Capitale</label>`,
    intro: `<h3>Harta politică a Europei</h3><p class="muted">Apasă pe o țară ca să vezi capitala, vecinii și ce e de reținut. Statele foarte mici sunt puncte roșii; Groenlanda, Svalbard și Jan Mayen sunt în caseta Arctica, în stânga, lângă Irlanda.</p><p class="small muted">Mărești cu rotița, cu două degete sau cu dublu-click.</p>`,
    tip: id => { const n = id.replace("cap:", ""); const c = GEO.CMAP[n]; if (c) return `${GEO.flag(n)} ${c.n} · <span class="muted">${c.cap}</span>`; const t = GEO.TMAP[n]; return t ? t.n : null; }, pick, after: () => wireGo() });
  m.countryLabels();
  const mapSel = id => { m.clearCls("sel"); m.cls(id, "sel"); m.cls("cap:" + id, "sel"); if (mode === "nb") color(); m.focusId(id, 200); };
  const color = () => {
    m.fillAll(id => { const c = GEO.CMAP[id]; if (!c) return undefined; if (mode === "reg") return GEO.REG_EU[c.reg].c; if (mode === "gov") return c.gov === "M" ? "#e6a94f" : "#9fbfe0"; if (!sel) return "#ece9e2"; return id === sel ? "#d8361f" : GEO.CMAP[sel].nb.includes(id) ? "#ffc21a" : "#ece9e2"; });
    $("#xl", body).innerHTML = mode === "reg" ? Object.values(GEO.REG_EU).map(r => `<span><i style="background:${r.c}"></i>${r.n}</span>`).join("") : mode === "gov" ? `<span><i style="background:#9fbfe0"></i>Republică</span><span><i style="background:#e6a94f"></i>Monarhie</span>` : `<span><i style="background:#d8361f"></i>Țara aleasă</span><span><i style="background:#ffc21a"></i>Vecinii ei</span>`;
  };
  $$("#mode button", body).forEach(b => b.onclick = () => { mode = b.dataset.m; $$("#mode button", body).forEach(x => x.classList.toggle("on", x === b)); color(); });
  $("#lb", body).onchange = e => { m.labelsOff = !e.target.checked; m.relayout(); };
  $("#cp", body).onchange = e => { if (e.target.checked) m.capLabels(); else { m.labels.filter(L => L.id.startsWith("cap:")).forEach(L => L.t.remove()); m.labels = m.labels.filter(L => !L.id.startsWith("cap:")); } };
  color();
  const wireGo = () => $$("[data-go]", body).forEach(c => c.onclick = () => { const h = pick(c.dataset.go); if (h) { $("#xp", body).innerHTML = h; wireGo(); if (c.closest(".tsec") && !c.closest(".explore")) $("#ex", body).scrollIntoView({ behavior: "smooth", block: "start" }); } });
  const fill = f => { $("#ct", body).innerHTML = GEO.COUNTRIES.filter(c => !f || Sets.norm(c.n + c.cap).includes(f)).map(c => `<button class="crow" data-go="${c.id}"><span class="flag">${GEO.flag(c.id)}</span><b>${c.n}</b><span>${c.cap}</span></button>`).join(""); wireGo(); };
  fill(""); $("#q", body).oninput = e => fill(Sets.norm(e.target.value));
};

/* ======== ROMÂNIA ======== */
Theory.ro = function (body) {
  const same = GEO.COUNTIES.filter(k => k.seat === k.n), part = GEO.COUNTIES.filter(k => k.seat !== k.n && k.id !== "IF" && k.id !== "B" && (Sets.norm(k.seat).includes(Sets.norm(k.n)) || Sets.norm(k.n).includes(Sets.norm(k.seat)))), diff = GEO.COUNTIES.filter(k => k.id !== "IF" && k.id !== "B" && !same.includes(k) && !part.includes(k));
  body.innerHTML = `<section class="tsec"><div id="ex"></div></section>
  <section class="tsec"><h2>Ce trebuie să ții minte</h2>${tipsHtml("ro")}</section>
  <section class="tsec"><h2>Reședințele: pe care trebuie să le înveți cu adevărat?</h2>
    <div class="grid g3"><div class="rgroup g-ok"><b>${same.length} au același nume ca județul</b><small>pe acestea le știi deja</small><div class="chips">${same.map(k => `<span class="chip" data-go="${k.id}">${k.n}</span>`).join("")}</div></div>
    <div class="rgroup g-mid"><b>${part.length} conțin numele județului</b><small>doar o completare</small><div class="chips">${part.map(k => `<span class="chip" data-go="${k.id}">${k.n} → ${k.seat}</span>`).join("")}</div></div>
    <div class="rgroup g-hard"><b>${diff.length} au alt nume</b><small>acestea cer atenție</small><div class="chips">${diff.map(k => `<span class="chip" data-go="${k.id}">${k.n} → <b>${k.seat}</b></span>`).join("")}</div></div></div>
    <p class="small muted" style="margin-top:8px">Ilfov nu are reședință proprie; București e municipiu.</p></section>
  <section class="tsec grid g2"><div class="card"><h3>Cele 8 regiuni de dezvoltare <span class="pill plus">+ adăugat</span></h3>${Object.entries(GEO.DEV).map(([k, r]) => `<div class="regrow" data-reg="dev:${k}"><i style="background:${r.c}"></i><b>${r.n}</b><span>${GEO.COUNTIES.filter(c => c.dev === k).map(c => c.n).join(", ")}</span></div>`).join("")}</div>
    <div class="card"><h3>Regiunile istorice <span class="pill plus">+ adăugat</span></h3>${Object.entries(GEO.HIST).map(([k, r]) => `<div class="regrow" data-reg="hist:${k}"><i style="background:${r.c}"></i><b>${r.n}</b><span>${GEO.COUNTIES.filter(c => c.hist === k).map(c => c.n).join(", ")}</span></div>`).join("")}<p class="note small" style="margin-top:10px">Satu Mare, Arad, Sălaj, Bistrița-Năsăud și Hunedoara sunt la granița dintre regiuni istorice; dacă apar la test, întreab-o pe profă cum le încadrează.</p></div></section>
  <section class="tsec"><h2>Vecinii României</h2><div class="grid g3">${GEO.RO_NB.map(n => `<div class="nbcard"><b>${n.n}</b><span>${n.w}</span></div>`).join("")}</div><p class="small muted" style="margin-top:10px">Dunărea intră în țară la <b>Baziaș</b> (Caraș-Severin) și ajunge în Marea Neagră prin <b>Delta Dunării</b> (Tulcea).</p></section>
  <section class="tsec"><h2>Toate județele</h2><input class="search" id="q" placeholder="Caută județ sau reședință…"><div class="ctable" id="ct"></div></section>
  ${practiceHtml(["ro-jud", "ro-res", "ro-reg-d", "ro-reg-i"])}`;
  let mode = "hist";
  const pick = id => { id = (id || "").replace("seat:", ""); const k = GEO.KMAP[id]; if (!k) return null; m.clearCls("sel"); m.cls(id, "sel"); m.cls("seat:" + id, "sel"); m.focusId(id, 260);
    return `<div class="ihead"><span class="codeb">${k.id}</span><div><h3>${k.id === "B" ? "Municipiul București" : "Județul " + k.n}</h3><div class="muted">Reședința: <b>${k.seat}</b></div></div></div><div class="kvgrid"><div><small>Regiune istorică</small><b><i class="sw" style="background:${GEO.HIST[k.hist].c}"></i>${GEO.HIST[k.hist].n}</b></div><div><small>Regiune de dezvoltare</small><b><i class="sw" style="background:${GEO.DEV[k.dev].c}"></i>${GEO.DEV[k.dev].n}</b></div></div>${k.x ? `<p>${k.x}</p>` : ""}`; };
  const m = explorer($("#ex", body), { type: "ro", tools: `<div class="seg" id="mode"><button data-m="hist" class="on">Regiuni istorice</button><button data-m="dev">Regiuni de dezvoltare</button><button data-m="plain">Județe</button></div><label class="chk small"><input type="checkbox" id="cp" checked> Reședințe</label><label class="chk small"><input type="checkbox" id="rv"> Râuri</label><label class="chk small"><input type="checkbox" id="rf"> Relief</label>`,
    intro: `<h3>Harta administrativă</h3><p class="muted">41 de județe + municipiul București. Apasă pe un județ ca să vezi reședința și regiunile.</p><p class="small muted">Codurile sunt cele de pe numerele de înmatriculare (CJ = Cluj, B = București…).</p>`,
    tip: id => { const n = id.replace("seat:", ""); const k = GEO.KMAP[n]; return k ? `${k.n} · <span class="muted">${k.seat}</span>` : null; }, pick, after: () => wire() });
  m.countyLabels(id => GEO.KMAP[id].n, 12); m.show("rivers", false);
  const RLG = `<div class="rlg"><span class="rk"><span><i style="background:#9cc474"></i>Câmpii (până la ~200 m)</span><span><i style="background:#e8d797"></i>Dealuri și podișuri (~200–800 m)</span><span><i style="background:#c98a55"></i>Munți (peste ~800 m)</span></span></div>`;
  const color = () => { m.fillAll(id => { const k = GEO.KMAP[id]; if (!k) return undefined; return mode === "hist" ? GEO.HIST[k.hist].c : mode === "dev" ? GEO.DEV[k.dev].c : m.baseFill(id); });
    const src = mode === "hist" ? GEO.HIST : mode === "dev" ? GEO.DEV : null; $("#xl", body).innerHTML = $("#rf", body).checked ? RLG : src ? Object.entries(src).map(([k, r]) => `<span class="lg" data-reg="${mode}:${k}"><i style="background:${r.c}"></i>${r.n}</span>`).join("") : ""; wire(); };
  const flashReg = key => { const [t, k] = key.split(":"); m.clearCls("hl"); const ids = GEO.COUNTIES.filter(c => c[t] === k).map(c => c.id); ids.forEach(id => m.cls(id, "hl")); m.focusMany(ids); setTimeout(() => m.clearCls("hl"), 2600); };
  const wire = () => { $$("[data-go]", body).forEach(c => c.onclick = () => { const h = pick(c.dataset.go); if (h) { $("#xp", body).innerHTML = h; $("#ex", body).scrollIntoView({ behavior: "smooth", block: "start" }); } }); $$("[data-reg]", body).forEach(c => c.onclick = () => { if (c.closest(".regrow")) $("#ex", body).scrollIntoView({ behavior: "smooth", block: "start" }); flashReg(c.dataset.reg); }); };
  $$("#mode button", body).forEach(b => b.onclick = () => { mode = b.dataset.m; $$("#mode button", body).forEach(x => x.classList.toggle("on", x === b)); if ($("#rf", body).checked) { $("#rf", body).checked = false; m.relief(false); } color(); });
  $("#cp", body).onchange = e => m.show("caps", e.target.checked); $("#rv", body).onchange = e => m.show("rivers", e.target.checked);
  $("#rf", body).onchange = e => { m.relief(e.target.checked); color(); };
  color();
  const fill = f => { $("#ct", body).innerHTML = GEO.COUNTIES.filter(c => !f || Sets.norm(c.n + c.seat).includes(f)).map(c => `<button class="crow" data-go="${c.id}"><span class="codeb sm">${c.id}</span><b>${c.n}</b><span>${c.seat}</span></button>`).join(""); wire(); };
  fill(""); $("#q", body).oninput = e => fill(Sets.norm(e.target.value));
};

/* ======== APE ======== */
Theory.ape = function (body) {
  const tot = GEO.DANUBE.reduce((a, s) => a + s.km, 0);
  const lens = GEO.EU_RIVERS.filter(r => r.len).sort((a, b) => b.len - a.len); const mx = lens[0].len;
  body.innerHTML = `<section class="tsec"><h2>Râurile României</h2><div id="exro"></div></section>
  <section class="tsec"><h2>Ce trebuie să ții minte</h2>${tipsHtml("ape")}</section>
  <section class="tsec"><h2>Cine în cine se varsă</h2><div class="flow">
    ${[["Vest + Nord-Vest", "Tisa", ["Someș", "Crișul Repede (+ Barcău)", "Crișul Negru", "Crișul Alb", "Mureș"]], ["Banat", "Dunăre", ["Timiș (+ Bega)"]], ["Sud", "Dunăre", ["Jiu", "Olt", "Argeș (+ Dâmbovița)", "Ialomița (+ Prahova)"]], ["Est", "Siret → Dunăre", ["Bistrița", "Trotuș", "Buzău", "Bârlad"]], ["Est", "Dunăre", ["Siret", "Prut"]], ["Dobrogea", "Marea Neagră", ["Casimcea", "Telița"]]].map(([g, to, rs]) => `<div class="fl"><span class="fg">${g}</span><div class="fr">${rs.map(r => `<span>${r}</span>`).join("")}</div><span class="fa">${icon("skip")}</span><b class="ft">${to}</b></div>`).join("")}</div>
    <p class="small muted">Configurație <b>radiar-divergentă</b>: râurile pleacă din Carpați în toate părțile. <b>~98%</b> ajung în Dunăre.</p></section>
  <section class="tsec"><h2>Dunărea în trei sectoare</h2><div class="danube">${GEO.DANUBE.map(s => `<button data-s="${s.id}" style="background:${s.c};flex:${s.km}"><b>${s.n.replace("Sectorul ", "")}</b><span>${s.km} km</span></button>`).join("")}</div>
    <div class="dmarks"><span>Izvoare<br><small>Pădurea Neagră</small></span><span>Bratislava<br><small>Poarta Devín</small></span><span>Baziaș<br><small>intrarea în România</small></span><span>Marea Neagră<br><small>Delta Dunării</small></span></div><div id="dinfo" class="card soft"></div>
    <div class="grid g3" style="margin-top:12px"><div class="stat"><b>≈2850 km</b><span>lungime (locul 2 în Europa, 1 în UE)</span></div><div class="stat"><b>6500 m³/s</b><span>debit la vărsare</span></div><div class="stat"><b>98%</b><span>din râurile României ajung în ea</span></div></div></section>
  <section class="tsec"><h2>Fluviile Europei</h2><div id="exeu"></div></section>
  <section class="tsec grid g2"><div class="card"><h3>Cele mai lungi (cifrele din caiet)</h3>${lens.map(r => `<div class="barrow"><span class="n">${r.n}</span><div class="bt"><div class="b" data-w="${r.len / mx * 100}"></div></div><span>${r.len}</span></div>`).join("")}</div>
    <div class="card"><h3>Pe grupe: unde se varsă</h3><p class="small muted" style="margin-top:0">Un tur al Europei: din Spania pe Atlantic spre nord, apoi spre est și înapoi pe la Mediterana.</p>${GEO.FL_BAZ.map((b, k) => `<div class="regrow bzrow"><i style="background:#5aa9e6"></i><b>${k + 1}. ${b.n}</b><span>${b.ids.map(x => GEO.ERMAP[x].n).join(", ")}<small>${b.w}</small></span></div>`).join("")}</div></section>
  <section class="tsec"><h2>Lacuri: 6 tipuri</h2><div class="laketypes">${GEO.LAKE_TYPES.map((t, i) => `<div class="lt" style="--c:${t.c}"><div class="lth"><i></i><b>${t.n}</b></div><p class="small muted">${t.d}</p><ul class="factlist small">${t.l.map(x => `<li>${x}</li>`).join("")}</ul></div>`).join("")}</div></section>
  ${practiceHtml(["ro-riv", "eu-fl", "dun-af", "eu-lac"])}`;
  /* RO */
  const core = new Set(GEO.RO_RIVERS.filter(r => r.core).map(r => "r:" + r.id));
  const mr = explorer($("#exro", body), { type: "ro", intro: `<h3>Apasă pe un râu</h3><p class="muted">Râul ales se colorează, iar cel în care se varsă clipește.</p>`,
    hoverable: id => id.startsWith("r:"), tip: id => id.startsWith("r:") && GEO.RRMAP[id.slice(2)] ? GEO.RRMAP[id.slice(2)].n + " → " + GEO.RRMAP[id.slice(2)].into : null,
    pick: id => { if (!id.startsWith("r:")) return null; const r = GEO.RRMAP[id.slice(2)]; if (!r) return null; mr.clearCls("sel", "hl"); mr.cls(id, "sel"); if (GEO.RRMAP[r.into]) mr.cls("r:" + r.into, "hl");
      return `<span class="pill">${r.core ? "din caiet" : "+ extra"}</span><h3>${r.n}</h3><div class="kvgrid"><div><small>Se varsă în</small><b>${r.into}</b></div><div><small>Grupa</small><b>${r.grp}</b></div></div>`; } });
  mr.show("caps", false); mr.host.classList.add("rivers-mode", "rivers-theory"); mr.fillAll(id => GEO.KMAP[id] ? "#f4efe3" : undefined);
  mr.items.forEach((it, id) => { if (id.startsWith("r:")) { const r = GEO.RRMAP[id.slice(2)]; const c = mr.center(id); if (r && c && (r.core || id === "r:Dunăre" || id === "r:Tisa")) mr.addLabel(id, r.n, c[0], c[1] - 9, 11, r.core ? 10 : 20, "rivl"); } }); mr.relayout();
  /* Dunărea */
  const dshow = id => { const s = GEO.DANUBE.find(x => x.id === id); $("#dinfo", body).innerHTML = `<h3 style="color:${s.c};margin:0">${s.n} · ${s.km} km</h3><p style="margin:.3em 0"><b>${s.f}</b></p><p class="small">${s.t}</p><p class="small"><b>Afluenți:</b> ${s.af}</p>`; $$(".danube button", body).forEach(b => b.classList.toggle("on", b.dataset.s === id)); };
  $$(".danube button", body).forEach(b => b.onclick = () => dshow(b.dataset.s)); dshow("sup");
  /* EU */
  const me = explorer($("#exeu", body), { type: "phys", intro: `<h3>Apasă pe un fluviu sau lac</h3><p class="muted">Pe hartă: fluviile din caiet plus câteva mari care lipseau (Nipru, Don, Sena, Tibru…), afluenții Dunării din caiet și lacurile din caiet.</p>`,
    hoverable: id => id.startsWith("rv:") || id.startsWith("l:"), tip: id => id.startsWith("rv:") && GEO.ERMAP[id.slice(3)] ? GEO.ERMAP[id.slice(3)].n + " → " + GEO.ERMAP[id.slice(3)].sea : id.startsWith("rv:") && GEO.DAFMAP[id.slice(3)] ? GEO.DAFMAP[id.slice(3)].n + " → Dunăre (" + GEO.DANUBE[GEO.DAFMAP[id.slice(3)].s].n.toLowerCase() + ")" : id.startsWith("l:") ? "Lacul " + id.slice(2) : null,
    pick: id => { me.clearCls("sel"); const af = id.startsWith("rv:") && GEO.DAFMAP[id.slice(3)]; if (af) { const D = GEO.DANUBE[af.s]; me.cls(id, "sel"); return `<span class="pill">Afluent al Dunării</span><h3>${af.n}</h3><div class="kvgrid"><div><small>Sectorul</small><b>${D.n.replace("Sectorul ", "")}</b></div><div><small>Vine din</small><b>${af.from}</b></div></div><p>${af.x}</p>`; }
      if (id.startsWith("rv:")) { const r = GEO.ERMAP[id.slice(3)]; if (!r) return null; me.cls(id, "sel"); return `<span class="pill">Fluviu</span><h3>${r.n}</h3><div class="kvgrid"><div><small>Se varsă în</small><b>${r.sea}</b></div>${r.len ? `<div><small>Lungime (caiet)</small><b>${r.len} km</b></div>` : ""}</div><p>${r.note}</p>`; }
      if (id.startsWith("l:")) { const l = GEO.LAKES.find(x => x.id === id.slice(2)); if (!l) return null; me.cls(id, "sel"); return `<span class="pill">Lac</span><h3>Lacul ${l.n}</h3><div class="kvgrid"><div><small>Tip</small><b>${l.type}</b></div></div><p>${l.x}</p>`; } return null; } });
  me.mode(["rivers", "lakes"]); GEO.DAN_AF.forEach(r => { const c = me.center("rv:" + r.id); if (c) me.addLabel("rv:" + r.id, r.n, c[0], c[1] - 8, 10.5, 40, "rivl"); }); me.physLabels(["rivers", "seas", "lakes"]); me.host.classList.add("labels-faint-seas");
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { $$(".b", e.target).forEach(b => b.style.width = b.dataset.w + "%"); io.disconnect(); } }), { threshold: .3 });
  io.observe($(".barrow", body).parentElement);
};

/* ======== INSULE, PENINSULE, MĂRI ======== */
Theory.fizic = function (body) {
  const cats = [["seas", "Mări și oceane"], ["pens", "Peninsule"], ["isls", "Insule"], ["straits", "Strâmtori"]];
  body.innerHTML = `<div class="note" style="margin-bottom:14px"><span class="pill plus">+ adăugat</span> Paginile despre insule, peninsule și mări nu erau în pozele din caiet; le-am construit eu. Dacă profa a dictat altă listă, spune-mi și o aliniez.</div>
  <section class="tsec"><div id="ex"></div></section>
  <section class="tsec"><h2>Ce trebuie să ții minte</h2>${tipsHtml("fizic")}</section>
  <section class="tsec"><h2>Drumul de la Marea Neagră la Atlantic</h2><div class="route">${["Marea Neagră", "Bosfor", "Marea Marmara", "Dardanele", "Marea Egee", "Marea Mediterană", "Gibraltar", "Oceanul Atlantic"].map((x, i) => `<span class="${i % 2 ? "rs" : "rm"}">${x}</span>`).join(`<span class="ra">${icon("skip")}</span>`)}</div></section>
  <section class="tsec" id="lists"></section>
  ${practiceHtml(["fz-mari", "fz-pen", "fz-ins", "fz-str"])}`;
  let cat = ["seas"];
  const P = window.MAP_WATER;
  const nameById = id => { const all = [...P.seas, ...P.oceans, ...P.pens, ...P.isls, ...P.straits]; const f = all.find(x => x.id === id); return f ? f.n : null; };
  const kindOf = id => id.startsWith("sea:") ? "Mare / golf" : id.startsWith("oc:") ? "Ocean" : id.startsWith("pen:") ? "Peninsulă" : id.startsWith("isl:") ? "Insulă" : id.startsWith("str:") ? "Strâmtoare" : "";
  const m = explorer($("#ex", body), { type: "phys", tools: `<div class="seg" id="cat">${cats.map((c, i) => `<button data-c="${c[0]}" class="${i ? "" : "on"}">${c[1]}</button>`).join("")}</div>`,
    intro: `<h3>Europa fizică</h3><p class="muted">Alege sus ce vrei să vezi: mări, peninsule, insule sau strâmtori. Fiecare formă colorată se poate apăsa.</p>`,
    hoverable: id => /^(sea|oc|pen|isl|str):/.test(id), tip: id => nameById(id),
    pick: id => { const n = nameById(id); if (!n) return null; m.clearCls("sel"); m.cls(id, "sel"); return `<span class="pill">${kindOf(id)}</span><h3>${n}</h3>${GEO.PHYS_NOTE[n] ? `<p>${GEO.PHYS_NOTE[n]}</p>` : ""}`; } });
  const draw = () => {
    const c = cat[0]; m.mode(c === "seas" ? ["seas", "oceans"] : [c]); m.clearLabels(); m.physLabels(c === "seas" ? ["seas"] : [c, "seas"]); m.host.classList.toggle("labels-faint-seas", c !== "seas");
    const list = c === "seas" ? [...P.seas, ...P.oceans.filter(o => o.x != null)] : c === "pens" ? P.pens : c === "isls" ? P.isls : P.straits;
    $("#lists", body).innerHTML = `<h2>${cats.find(x => x[0] === c)[1]} (${list.length})</h2><div class="chips">${list.map(x => `<span class="chip" data-go="${esc(x.id)}">${x.n}</span>`).join("")}</div>`;
    $$("#lists [data-go]", body).forEach(ch => ch.onclick = () => { const h = m.opts.onClick(ch.dataset.go); $("#xp", body).innerHTML = (() => { const n = nameById(ch.dataset.go); m.clearCls("sel"); m.cls(ch.dataset.go, "sel"); m.focusId(ch.dataset.go, 220); return `<span class="pill">${kindOf(ch.dataset.go)}</span><h3>${n}</h3>${GEO.PHYS_NOTE[n] ? `<p>${GEO.PHYS_NOTE[n]}</p>` : ""}`; })(); $("#ex", body).scrollIntoView({ behavior: "smooth", block: "start" }); });
  };
  $$("#cat button", body).forEach(b => b.onclick = () => { cat = [b.dataset.c]; $$("#cat button", body).forEach(x => x.classList.toggle("on", x === b)); m.clearCls("sel"); draw(); });
  draw();
};

/* ======== CURIOZITĂȚI ======== */
Theory.curio = function (body) {
  body.innerHTML = `<div class="fliphead"><p class="muted">Superlativele și curiozitățile din caiet. Încearcă să răspunzi în gând, apoi întoarce cardul.</p><button class="btn line sm" id="flipall">Întoarce toate</button></div><div class="flipgrid">${GEO.SUPER.map((s, i) => `<button class="flip"><span class="fi"><span class="ff"><em>${String(i + 1).padStart(2, "0")}</em><b>${s.k}</b><small>${icon("skip")} Vezi răspunsul</small></span><span class="fb"><em>${s.k}</em>${s.v}</span></span></button>`).join("")}</div>
  <div class="card" style="margin-top:22px"><h3>Atenție la cifrele din caiete</h3><p class="muted">Am verificat câteva date și unele par greșite sau depășite. Vezi pagina <a href="#/greseli">Note despre caiete</a>.</p></div>`;
  $$(".flip", body).forEach(f => f.onclick = () => f.classList.toggle("on"));
  $("#flipall", body).onclick = e => { const all = $$(".flip", body), on = all.every(f => f.classList.contains("on")); all.forEach(f => f.classList.toggle("on", !on)); e.target.textContent = on ? "Întoarce toate" : "Ascunde răspunsurile"; };
};
