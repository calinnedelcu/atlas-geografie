/* Seturile de exersat: ce element, pe ce hartă, cum îl arătăm */
const Sets = {};
(function () {
  const P = window.MAP_WATER;
  const S = {};
  const cInfo = c => `<div class="ihead"><span class="flag">${GEO.flag(c.id)}</span><div><h3>${c.n}</h3><div class="muted">Capitala: <b>${c.cap}</b> · ${c.gov === "M" ? "monarhie" : "republică"}</div></div></div>
    <p class="small"><b>Vecini:</b> ${c.nb.length ? c.nb.map(n => GEO.CMAP[n].n).join(", ") : "niciunul pe uscat"}</p>${c.ex.length ? `<ul class="factlist small">${c.ex.slice(0, 3).map(x => `<li>${x}</li>`).join("")}</ul>` : ""}`;
  const kInfo = k => `<h3>${k.id === "B" ? "Municipiul București" : "Județul " + k.n}</h3><div class="muted">Reședința: <b>${k.seat}</b></div><p class="small">${GEO.HIST[k.hist].n} · regiunea ${GEO.DEV[k.dev].n}</p>${k.x ? `<p class="small">${k.x}</p>` : ""}`;
  const physNote = n => GEO.PHYS_NOTE[n] ? `<p class="small">${GEO.PHYS_NOTE[n]}</p>` : "";

  S["eu-tari"] = { grp: "eu", label: "Țările Europei", icon: "🗺️", map: "eu", kind: "shape", noun: "țara",
    items: GEO.COUNTRIES.map(c => ({ id: c.id, label: c.n, reg: c.reg, info: cInfo(c) })),
    ask: i => `Unde este <b>${i.label}</b>?`, q: "Ce țară este colorată?",
    setup: m => { m.show("caps", false); m.show("ovl", false); } };
  S["eu-cap"] = { grp: "eu", label: "Capitalele Europei", icon: "🏛️", map: "eu", kind: "dot", noun: "capitala",
    items: GEO.COUNTRIES.map(c => ({ id: "cap:" + c.id, label: c.cap, reg: c.reg, info: cInfo(c) })),
    ask: i => `Unde este capitala <b>${i.label}</b>?`, q: "Ce capitală este marcată?",
    setup: m => { m.show("micro", false); m.show("ovl", false); m.countryLabels(); } };
  S["eu-terr"] = { grp: "eu", label: "Teritorii speciale", icon: "🏳️", map: "eu", kind: "shape", noun: "teritoriul",
    items: GEO.TERRITORIES.filter(t => t.id !== "CYN").map(t => ({ id: t.id, label: t.n, info: `<h3>${t.n}</h3><div class="muted">${t.k} · aparține: <b>${t.of}</b></div><p class="small">${t.x}</p>` })),
    ask: i => `Unde este <b>${i.label}</b>?`, q: "Ce teritoriu special este marcat?",
    setup: m => { m.show("caps", false); m.host.classList.add("terr-mode"); } };
  S["ro-jud"] = { grp: "ro", label: "Județele", icon: "🧩", map: "ro", kind: "shape", noun: "județul",
    items: GEO.COUNTIES.map(k => ({ id: k.id, label: k.id === "B" ? "București" : k.n, info: kInfo(k) })),
    ask: i => i.id === "B" ? `Unde este <b>Municipiul București</b>?` : `Unde este județul <b>${i.label}</b>?`, q: "Ce județ este colorat?",
    setup: m => { m.show("caps", false); m.show("rivers", false); } };
  S["ro-res"] = { grp: "ro", label: "Reședințele de județ", icon: "📍", map: "ro", kind: "dot", noun: "reședința",
    items: GEO.COUNTIES.filter(k => k.id !== "IF").map(k => ({ id: "seat:" + k.id, label: k.seat, info: kInfo(k) })),
    ask: i => `Unde este orașul <b>${i.label}</b>?`, q: "Ce reședință este marcată?",
    setup: m => { m.show("rivers", false); m.countyLabels(id => GEO.KMAP[id].n, 11); m.host.classList.add("labels-faint"); } };
  S["ro-reg-i"] = { grp: "ro", label: "Regiuni istorice", icon: "🏰", map: "ro", kind: "region", noun: "regiunea",
    items: Object.entries(GEO.HIST).map(([k, r]) => ({ id: "hist:" + k, label: r.n, ids: GEO.COUNTIES.filter(c => c.hist === k).map(c => c.id), info: `<h3>${r.n}</h3><p class="small">Județe: ${GEO.COUNTIES.filter(c => c.hist === k).map(c => c.n).join(", ")}</p>` })),
    ask: i => `Apasă pe un județ din <b>${i.label}</b>`, q: "Ce regiune istorică este colorată?",
    setup: m => { m.show("caps", false); m.show("rivers", false); } };
  S["ro-reg-d"] = { grp: "ro", label: "Regiuni de dezvoltare", icon: "🧭", map: "ro", kind: "region", noun: "regiunea",
    items: Object.entries(GEO.DEV).map(([k, r]) => ({ id: "dev:" + k, label: r.n, ids: GEO.COUNTIES.filter(c => c.dev === k).map(c => c.id), info: `<h3>Regiunea ${r.n}</h3><p class="small">Județe: ${GEO.COUNTIES.filter(c => c.dev === k).map(c => c.n).join(", ")}</p>` })),
    ask: i => `Apasă pe un județ din regiunea <b>${i.label}</b>`, q: "Ce regiune de dezvoltare este colorată?",
    setup: m => { m.show("caps", false); m.show("rivers", false); } };
  S["ro-riv"] = { grp: "ape", label: "Râurile României", icon: "〰️", map: "ro", kind: "line", noun: "râul",
    items: GEO.RO_RIVERS.filter(r => r.core).map(r => ({ id: "r:" + r.id, label: r.n, info: `<h3>Râul ${r.n}</h3><div class="muted">Se varsă în: <b>${r.into}</b></div><p class="small">Grupa: ${r.grp}</p>` })),
    ask: i => `Unde este râul <b>${i.label}</b>?`, q: "Ce râu este marcat?",
    setup: m => { m.show("caps", false); m.host.classList.add("rivers-mode"); const core = new Set(GEO.RO_RIVERS.filter(r => r.core).map(r => "r:" + r.id)); m.items.forEach((it, id) => { if (id.startsWith("r:") && !core.has(id) && id !== "r:Dunăre" && id !== "r:Tisa") it.groups.forEach(g => g.style.display = "none"); }); } };
  S["eu-fl"] = { grp: "ape", label: "Fluviile Europei", icon: "🌊", map: "phys", kind: "line", noun: "fluviul",
    items: GEO.EU_RIVERS.filter(r => P.rivers.find(x => x.id === r.id)).map(r => { const bz = GEO.FL_BAZ_OF[r.id], b = GEO.FL_BAZ[bz.k], mates = b.ids.filter(x => x !== r.id).map(x => GEO.ERMAP[x].n);
      return { id: "rv:" + r.id, label: r.n, info: `<h3>${r.n}</h3><div class="muted">Se varsă în: <b>${r.sea}</b></div><p class="small">${r.note}</p><p class="small bzline">Grupa <b>${b.n}</b>, împreună cu ${mates.join(", ")}. ${b.w}.</p>` }; }),
    ask: i => `Unde este fluviul <b>${i.label}</b>?`, q: "Ce fluviu este marcat?",
    /* învățate pe grupe: bazinul în care se varsă */
    grpOf: id => (GEO.FL_BAZ_OF[id.replace(/^rv:/, "")] || { k: 99 }).k, grpPos: id => (GEO.FL_BAZ_OF[id.replace(/^rv:/, "")] || { j: 0 }).j,
    grpName: k => GEO.FL_BAZ[k] && GEO.FL_BAZ[k].n, grpIds: k => GEO.FL_BAZ[k].ids.map(x => "rv:" + x),
    setup: m => m.mode(["rivers"]) };
  S["eu-fl"].presets = GEO.FL_BAZ.map(b => [b.n, b.ids.map(x => "rv:" + x)]);
  S["eu-lac"] = { grp: "ape", label: "Lacurile mari", icon: "💧", map: "phys", kind: "shape", noun: "lacul",
    items: GEO.LAKES.filter(l => P.lakes.find(x => x.id === l.id)).map(l => ({ id: "l:" + l.id, label: l.n, info: `<h3>Lacul ${l.n}</h3><div class="muted">Tip: <b>${l.type}</b></div><p class="small">${l.x}</p>` })),
    ask: i => `Unde este lacul <b>${i.label}</b>?`, q: "Ce lac este marcat?",
    setup: m => m.mode(["lakes"]) };
  S["fz-mari"] = { grp: "fizic", label: "Mări, golfuri, oceane", icon: "⛵", map: "phys", kind: "shape", noun: "marea",
    items: P.seas.map(s => ({ id: s.id, label: s.n, info: `<h3>${s.n}</h3>${physNote(s.n)}` })).concat(P.oceans.filter(o => o.x != null).map(o => ({ id: o.id, label: o.n, info: `<h3>${o.n}</h3>` }))),
    ask: i => `Unde este <b>${i.label}</b>?`, q: "Ce mare / golf / ocean este colorat?",
    setup: m => m.mode(["seas", "oceans"]) };
  S["fz-pen"] = { grp: "fizic", label: "Peninsule", icon: "🏞️", map: "phys", kind: "shape", noun: "peninsula",
    items: P.pens.map(p => ({ id: p.id, label: p.n, info: `<h3>${p.n}</h3>${physNote(p.n)}` })),
    ask: i => `Unde este <b>${i.label}</b>?`, q: "Ce peninsulă este colorată?",
    setup: m => m.mode(["pens"]) };
  S["fz-ins"] = { grp: "fizic", label: "Insule", icon: "🏝️", map: "phys", kind: "shape", noun: "insula",
    items: P.isls.map(p => ({ id: p.id, label: p.n, info: `<h3>${p.n}</h3>${physNote(p.n)}` })),
    ask: i => `Unde este <b>${i.label}</b>?`, q: "Ce insulă este colorată?",
    setup: m => m.mode(["isls"]) };
  S["fz-str"] = { grp: "fizic", label: "Strâmtori", icon: "⚓", map: "phys", kind: "line", noun: "strâmtoarea",
    items: P.straits.map(p => ({ id: p.id, label: p.n, info: `<h3>${p.n}</h3>${physNote(p.n)}` })),
    ask: i => `Unde este <b>${i.label}</b>?`, q: "Ce strâmtoare este marcată?",
    setup: m => { m.mode(["straits"]); m.physLabels(["seas"]); m.host.classList.add("labels-faint"); } };
  /* ---------- jocuri amestecate: întrebarea nu spune ce tip e elementul ----------
     fiecare element are: k = cum e desenat (shape/dot/line), t = tipul, nm = numele cu tipul,
     src = tema din care vine (progresul se adună acolo), pair = perechea (județ ↔ reședință, țară ↔ capitală) */
  const mixFix = items => { const c = {}; items.forEach(i => c[i.label.toLowerCase()] = (c[i.label.toLowerCase()] || 0) + 1); items.forEach(i => { i.sk = i.label; if (c[i.label.toLowerCase()] > 1) i.label = i.nm; }); return items; };
  const sInfo = k => `<h3>${k.seat}</h3><div class="muted">Oraș, reședința județului <b>${k.n}</b></div><p class="small">${GEO.HIST[k.hist].n} · regiunea ${GEO.DEV[k.dev].n}</p>`;
  const capInfo = c => `<div class="ihead"><span class="flag">${GEO.flag(c.id)}</span><div><h3>${c.cap}</h3><div class="muted">Capitala țării <b>${c.n}</b></div></div></div>`;
  const hideDots = (m, keep, test) => m.items.forEach((it, id) => { if (test(id) && !keep.has(id)) it.dots.forEach(d => d.style.display = "none"); });

  const roMix = mixFix(GEO.COUNTIES.flatMap(k => {
    const out = [{ id: k.id, label: k.id === "B" ? "București" : k.n, nm: k.id === "B" ? "Municipiul București" : "județul " + k.n, k: "shape", t: "jud", src: "ro-jud", pair: "seat:" + k.id, info: kInfo(k) }];
    if (k.id !== "IF" && k.id !== "B") out.push({ id: "seat:" + k.id, label: k.seat, nm: "orașul " + k.seat, k: "dot", t: "res", src: "ro-res", pair: k.id, info: sInfo(k) });
    return out;
  }));
  S["ro-mix"] = { grp: "ro", mix: true, label: "Amestecat: județe + reședințe", map: "ro", kind: "mix", noun: "numele", items: roMix,
    types: [["jud", "Județe"], ["res", "Reședințe (orașe)"]], tn: { jud: "un județ", res: "un oraș" },
    ask: i => `Unde este <b>${i.label}</b>?`, q: "Ce e marcat pe hartă?",
    setup: m => { m.show("rivers", false); hideDots(m, new Set(roMix.map(i => i.id)), id => id.startsWith("seat:")); } };

  /* la statele foarte mici capitala e în același punct cu țara: rămâne doar țara */
  const TINY = new Set(["AND", "LIE", "MLT", "MCO", "SMR", "VAT"]);
  const euMix = mixFix(GEO.COUNTRIES.flatMap(c => {
    const out = [{ id: c.id, label: c.n, nm: "țara " + c.n, k: "shape", t: "tara", src: "eu-tari", reg: c.reg, pair: "cap:" + c.id, info: cInfo(c) }];
    if (!TINY.has(c.id)) out.push({ id: "cap:" + c.id, label: c.cap, nm: "capitala " + c.cap, k: "dot", t: "cap", src: "eu-cap", reg: c.reg, pair: c.id, info: capInfo(c) });
    return out;
  }));
  S["eu-mix"] = { grp: "eu", mix: true, label: "Amestecat: țări + capitale", map: "eu", kind: "mix", noun: "numele", items: euMix,
    types: [["tara", "Țări"], ["cap", "Capitale"]], tn: { tara: "o țară", cap: "o capitală" },
    ask: i => `Unde este <b>${i.label}</b>?`, q: "Ce e marcat pe hartă?",
    setup: m => { m.show("ovl", false); m.host.classList.add("mix-eu"); const keep = new Set(euMix.map(i => i.id)); hideDots(m, keep, id => id.startsWith("cap:")); hideDots(m, new Set([...TINY].filter(id => keep.has(id))), id => !id.startsWith("cap:")); } };

  S["ape-mix"] = { grp: "ape", mix: true, label: "Amestecat: fluvii + lacuri", map: "phys", kind: "mix", noun: "numele",
    items: mixFix([...S["eu-fl"].items.map(i => ({ ...i, nm: "fluviul " + i.label, k: "line", t: "fl", src: "eu-fl" })), ...S["eu-lac"].items.map(i => ({ ...i, nm: "lacul " + i.label, k: "shape", t: "lac", src: "eu-lac" }))]),
    types: [["fl", "Fluvii"], ["lac", "Lacuri"]], tn: { fl: "un fluviu", lac: "un lac" },
    ask: i => `Unde este <b>${i.label}</b>?`, q: "Ce e marcat pe hartă?",
    setup: m => { m.mode(["rivers", "lakes"]); if (m.layers.lakes && m.layers.rivers) m.vp.insertBefore(m.layers.lakes, m.layers.rivers.nextSibling); } };

  const named = (i, w) => i.label.toLowerCase().startsWith(w.slice(0, 5).toLowerCase()) ? i.label : w + " " + i.label;
  S["fz-mix"] = { grp: "fizic", mix: true, label: "Amestecat: mări, peninsule, insule, strâmtori", map: "phys", kind: "mix", noun: "numele",
    items: mixFix([...S["fz-mari"].items.map(i => ({ ...i, nm: i.label, k: "shape", t: "mare", src: "fz-mari" })), ...S["fz-pen"].items.map(i => ({ ...i, nm: named(i, "peninsula"), k: "shape", t: "pen", src: "fz-pen" })),
      ...S["fz-ins"].items.map(i => ({ ...i, nm: named(i, "insula"), k: "shape", t: "ins", src: "fz-ins" })), ...S["fz-str"].items.map(i => ({ ...i, nm: named(i, "strâmtoarea"), k: "line", t: "str", src: "fz-str" }))]),
    types: [["mare", "Mări, golfuri, oceane"], ["pen", "Peninsule"], ["ins", "Insule"], ["str", "Strâmtori"]], tn: { mare: "o mare", pen: "o peninsulă", ins: "o insulă", str: "o strâmtoare" },
    ask: i => `Unde este <b>${i.label}</b>?`, q: "Ce e marcat pe hartă?",
    setup: m => m.mode(["seas", "oceans", "pens", "isls", "straits"]) };

  /* alegeri rapide: reședințele care NU au același nume ca județul (Argeș → Pitești) */
  GEO.sameSeat = id => { const k = GEO.KMAP[id]; return !!k && k.seat === k.n; };
  const diffSeat = i => !GEO.sameSeat(i.id.replace(/^seat:/, ""));
  S["ro-res"].presets = [["Doar cele cu alt nume decât județul", S["ro-res"].items.filter(diffSeat).map(i => i.id)], ["Doar cele cu același nume ca județul", S["ro-res"].items.filter(i => !diffSeat(i)).map(i => i.id)]];
  S["ro-mix"].presets = [["Doar reședințele cu alt nume decât județul", roMix.filter(i => i.t === "res" && diffSeat(i)).map(i => i.id)], ["Județe + reședințe cu nume diferite", roMix.filter(i => diffSeat(i) && roMix.some(x => x.id === i.pair)).map(i => i.id)]];

  Object.entries(S).forEach(([k, s]) => s.key = k);
  Sets.ALL = S;
  Sets.GROUPS = [["eu", "Europa politică"], ["ro", "România administrativă"], ["ape", "Ape"], ["fizic", "Insule, peninsule, mări"]];

  /* potriviri */
  Sets.MATCH = {
    "tari-cap": { label: "Țară ↔ capitală", grp: "eu", pairs: GEO.COUNTRIES.map(c => [GEO.flag(c.id) + " " + c.n, c.cap]) },
    "terr": { label: "Teritoriu ↔ cui aparține", grp: "eu", pairs: GEO.TERRITORIES.filter(t => t.id !== "CYN").map(t => [t.n, t.of]) },
    "gov": { label: "Stat ↔ formă de guvernământ", grp: "eu", pairs: GEO.COUNTRIES.filter(c => ["BEL", "NLD", "ESP", "NOR", "SWE", "DNK", "GBR", "LUX", "FRA", "DEU", "ITA", "ROU", "POL", "PRT", "CHE", "GRC", "AND", "MCO", "LIE", "VAT"].includes(c.id)).map(c => [c.n, c.gov === "M" ? "monarhie" : "republică"]) },
    "jud-res": { label: "Județ ↔ reședință", grp: "ro", pairs: GEO.COUNTIES.filter(k => k.id !== "IF" && k.id !== "B").map(k => [k.n, k.seat]) },
    "jud-res-d": { label: "Județ ↔ reședință (doar nume diferite)", grp: "ro", pairs: GEO.COUNTIES.filter(k => k.id !== "IF" && k.id !== "B" && k.seat !== k.n).map(k => [k.n, k.seat]) },
    "jud-dev": { label: "Județ ↔ regiune de dezvoltare", grp: "ro", pairs: GEO.COUNTIES.filter(k => k.id !== "B").map(k => [k.n, GEO.DEV[k.dev].n]) },
    "riu-ro": { label: "Râu ↔ în ce se varsă", grp: "ape", pairs: GEO.RO_RIVERS.filter(r => r.core).map(r => [r.n, r.into]) },
    "riu-eu": { label: "Fluviu ↔ mare de vărsare", grp: "ape", pairs: GEO.EU_RIVERS.map(r => [r.n, r.sea]) },
    "lac": { label: "Lac ↔ tip de lac", grp: "ape", pairs: [["Ladoga", "glaciar"], ["Vänern", "glaciar"], ["Bâlea", "glaciar"], ["Como", "glaciar"], ["Ohrid", "tectonic"], ["Prespa", "tectonic"], ["Sfânta Ana", "vulcanic"], ["Bolsena", "vulcanic"], ["Plitvice", "carstic"], ["Iezerul Ighiel", "carstic"], ["Lacul Roșu", "de baraj natural"], ["Cuejdel", "de baraj natural"], ["Razim–Sinoe", "litoral"], ["Laguna Veneției", "litoral"]] },
    "ins-tara": { label: "Insulă ↔ țara căreia îi aparține", grp: "fizic", pairs: [["Sicilia", "Italia"], ["Sardinia", "Italia"], ["Corsica", "Franța"], ["Creta", "Grecia"], ["Rodos", "Grecia"], ["Corfu", "Grecia"], ["Mallorca", "Spania"], ["Ibiza", "Spania"], ["Gotland", "Suedia"], ["Öland", "Suedia"], ["Bornholm", "Danemarca"], ["Zealand", "Danemarca"], ["Saaremaa", "Estonia"], ["Rügen", "Germania"], ["Madeira", "Portugalia"], ["Azore", "Portugalia"], ["Lofoten", "Norvegia"], ["Svalbard", "Norvegia"], ["Åland", "Finlanda"], ["Insula Man", "Regatul Unit"]] },
    "str-mari": { label: "Strâmtoare ↔ ce leagă", grp: "fizic", pairs: [["Gibraltar", "Atlantic – Mediterana"], ["Bosfor", "M. Neagră – M. Marmara"], ["Dardanele", "M. Marmara – M. Egee"], ["Kerci", "M. Azov – M. Neagră"], ["Messina", "Sicilia – Italia"], ["Bonifacio", "Corsica – Sardinia"], ["Öresund", "Danemarca – Suedia"], ["Pas-de-Calais", "Marea Britanie – Franța"], ["Otranto", "M. Adriatică – M. Ionică"]] }
  };

  /* nume normalizat pentru „harta oarbă” */
  Sets.norm = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[ßẞ]/g, "ss")
    .replace(/^(judetul|orasul|tara|capitala|municipiul|marea|peninsula|insula|insulele|stramtoarea|str\.|lacul|golful|oceanul|raul|fluviul|p\.|m\.|bratul)\s+/, "").replace(/[^a-z]/g, "");
  const ALT = { "Ron (Rhône)": ["ron", "rhone"], "Bug (de Sud)": ["bug"], "Geneva (Leman)": ["geneva", "leman"], "Boden (Constanța)": ["boden", "constanta"], "Marea Mânecii": ["manecii", "manecii", "canalulmanecii"], "Federația Rusă": ["rusia", "federatiarusa"], "Regatul Unit": ["regatulunit", "mareabritanie", "anglia"], "Republica Moldova": ["moldova", "republicamoldova"], "Vatican (Sfântul Scaun)": ["vatican", "sfantulscaun"], "Bosnia și Herțegovina": ["bosnia", "bosniasiherzegovina", "bosniaherzegovina", "bosniasihertegovina", "bosniahertegovina"], "Cehia": ["cehia", "republicaceha"], "Macedonia de Nord": ["macedonia", "macedoniadenord"], "Olanda": ["olanda", "tarilede jos", "nederland"], "Peninsula Italică": ["italica", "apenina"], "Dunărea": ["dunare", "dunarea"] };
  Sets.accept = (input, label) => {
    const a = Sets.norm(input); if (!a) return false;
    const opts = [Sets.norm(label), Sets.norm(label.replace(/\s*\(.*\)/, "")), ...(ALT[label] || []).map(x => x.replace(/\s/g, ""))];
    if (opts.includes(a)) return true;
    const lev = (x, y) => { const d = Array.from({ length: x.length + 1 }, (_, i) => [i]); for (let j = 1; j <= y.length; j++) d[0][j] = j; for (let i = 1; i <= x.length; i++) for (let j = 1; j <= y.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1)); return d[x.length][y.length]; };
    return opts.some(o => o.length >= 5 && lev(a, o) <= (o.length >= 9 ? 2 : 1));
  };
  /* numele unui id oarecare (pentru „ai apăsat pe…”) */
  Sets.nameOf = id => {
    if (!id) return null;
    if (id === "land") return "uscat"; if (id === "ctx") return "o țară din afara listei";
    for (const s of Object.values(S)) { const it = s.items.find(i => i.id === id); if (it) return it.label; }
    const n = id.replace(/^(cap:|seat:)/, ""); if (GEO.CMAP[n]) return GEO.CMAP[n].n; if (GEO.KMAP[n]) return "județul " + GEO.KMAP[n].n; if (GEO.TMAP[n]) return GEO.TMAP[n].n;
    if (id.startsWith("r:") && GEO.RRMAP[id.slice(2)]) return GEO.RRMAP[id.slice(2)].n;
    if (id.startsWith("rv:") && GEO.ERMAP[id.slice(3)]) return GEO.ERMAP[id.slice(3)].n;
    return null;
  };
})();
