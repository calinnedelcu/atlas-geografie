/* Acasă, plan pe 7 zile, note despre caiete, router */
const App = {};

App.PLAN = [
  { t: "Europa: țările", tasks: [["Citește teoria: Europa politică", "#/teorie/eu", null], ["Învață țările", "#/jocuri/s/eu-tari/invata", ["eu-tari", "invata"]], ["Arată țările pe hartă", "#/jocuri/s/eu-tari/arata", ["eu-tari", "arata"]], ["Ce țară e colorată?", "#/jocuri/s/eu-tari/marcat", ["eu-tari", "marcat"]]] },
  { t: "Europa: capitale și teritorii", tasks: [["Învață capitalele", "#/jocuri/s/eu-cap/invata", ["eu-cap", "invata"]], ["Arată capitalele pe hartă", "#/jocuri/s/eu-cap/arata", ["eu-cap", "arata"]], ["Potrivește țară ↔ capitală", "#/jocuri/p/tari-cap", null], ["Teritorii speciale: Ce e colorat?", "#/jocuri/s/eu-terr/marcat", ["eu-terr", "marcat"]]] },
  { t: "România: județele", tasks: [["Citește teoria: România", "#/teorie/ro", null], ["Învață județele", "#/jocuri/s/ro-jud/invata", ["ro-jud", "invata"]], ["Arată județele pe hartă", "#/jocuri/s/ro-jud/arata", ["ro-jud", "arata"]], ["Harta oarbă: județe", "#/jocuri/s/ro-jud/oarba", ["ro-jud", "oarba"]]] },
  { t: "România: reședințe și regiuni", tasks: [["Arată reședințele pe hartă", "#/jocuri/s/ro-res/arata", ["ro-res", "arata"]], ["Potrivește județ ↔ reședință", "#/jocuri/p/jud-res", null], ["Regiuni de dezvoltare: Ce e colorat?", "#/jocuri/s/ro-reg-d/marcat", ["ro-reg-d", "marcat"]], ["Regiuni istorice: Ce e colorat?", "#/jocuri/s/ro-reg-i/marcat", ["ro-reg-i", "marcat"]]] },
  { t: "Ape", tasks: [["Citește teoria: Ape", "#/teorie/ape", null], ["Arată râurile României", "#/jocuri/s/ro-riv/arata", ["ro-riv", "arata"]], ["Arată fluviile Europei", "#/jocuri/s/eu-fl/arata", ["eu-fl", "arata"]], ["Lacuri: Ce e colorat?", "#/jocuri/s/eu-lac/marcat", ["eu-lac", "marcat"]], ["Potrivește fluviu ↔ mare", "#/jocuri/p/riu-eu", null]] },
  { t: "Insule, peninsule, mări", tasks: [["Citește teoria: Insule, peninsule, mări", "#/teorie/fizic", null], ["Arată mările", "#/jocuri/s/fz-mari/arata", ["fz-mari", "arata"]], ["Arată peninsulele", "#/jocuri/s/fz-pen/arata", ["fz-pen", "arata"]], ["Arată insulele", "#/jocuri/s/fz-ins/arata", ["fz-ins", "arata"]], ["Strâmtori: Ce e colorat?", "#/jocuri/s/fz-str/marcat", ["fz-str", "marcat"]]] },
  { t: "Recapitulare ca la test", tasks: [["Test grilă mixt (30 de întrebări)", "#/teste", ["test", "mix"]], ["Harta oarbă: țări", "#/jocuri/s/eu-tari/oarba", ["eu-tari", "oarba"]], ["Harta oarbă: mări", "#/jocuri/s/fz-mari/oarba", ["fz-mari", "oarba"]], ["Repetă ce ai greșit", "#/teste", null]] }
];
App.taskDone = function (d, j) {
  const man = Store.get("plan", {}); if (man[d + "-" + j]) return true;
  const a = App.PLAN[d].tasks[j][2]; if (!a) return false;
  const h = Store.hist();
  if (a[0] === "test") return h.some(x => x.kind === "test" && x.n >= 20 && x.pct >= 70);
  return h.some(x => x.key === a[0] && x.mode === a[1] && x.pct >= 70);
};
App.dayDone = d => App.PLAN[d].tasks.every((_, j) => App.taskDone(d, j));
App.today = () => { const i = App.PLAN.findIndex((_, d) => !App.dayDone(d)); return i < 0 ? App.PLAN.length - 1 : i; };

App.groupMastery = function (g) {
  const sets = Object.values(Sets.ALL).filter(s => s.grp === g); let tot = 0, good = 0;
  sets.forEach(s => { tot += s.items.length; good += Store.mastery(s.key).good; }); return tot ? Math.round(good / tot * 100) : 0;
};

App.home = function (root) {
  setKeys(null);
  const d = App.today(), day = App.PLAN[d]; const nextTask = day.tasks.findIndex((_, j) => !App.taskDone(d, j));
  const td = Store.get("testDate", ""); const days = td ? Math.ceil((new Date(td) - new Date(new Date().toDateString())) / 864e5) : null;
  const weak = Store.weak(40).filter(k => Sets.ALL[k.split("|")[0]]).slice(0, 10);
  const label = k => { const [s, ...r] = k.split("|"); const id = r.join("|"); const it = Sets.ALL[s].items.find(x => x.id === id); return it ? it.label : id; };
  const hist = Store.hist();
  root.innerHTML = `<div class="page home">
  <section class="hero"><div class="herotext"><span class="pill">Test de geografie</span><h1>Europa, România<br>și apele lor</h1>
    <p class="lead">Hărți pe care le explorezi, jocuri în care arăți pe hartă, harta oarbă ca la test și teste grilă cu explicații.</p>
    <div class="countdown">${days !== null ? `<b>${days > 0 ? days : 0}</b><span>${days === 1 ? "zi" : "zile"} până la test</span><button class="linkbtn" id="chd">schimbă</button>` : `<span>Când e testul?</span><input type="date" id="td"><button class="btn sm ghost" id="svd">Salvează</button>`}</div>
    <a class="btn coral big" href="${nextTask >= 0 ? day.tasks[nextTask][1] : "#/plan"}">▶ ${nextTask >= 0 ? `Continuă: ${day.tasks[nextTask][0]}` : "Vezi planul"}</a>
    <p class="small muted" style="margin-top:8px">Ziua ${d + 1} din plan: <a href="#/plan">${day.t}</a></p></div>
    <div class="heromap" id="hm"></div></section>
  <section class="tsec"><h2>Capitolele testului</h2><div class="chapgrid">${[["eu", "🗺️", "Europa politică", "46 de țări, capitale, vecini, teritorii speciale"], ["ro", "🇷🇴", "România administrativă", "41 de județe + București, reședințe, regiuni"], ["ape", "🌊", "Ape", "Râuri, fluvii, Dunărea, lacuri"], ["fizic", "🏝️", "Insule, peninsule, mări", "Europa fizică"]].map(([g, ic, n, d2]) => { const p = App.groupMastery(g); return `<div class="chap card"><div class="row"><span class="cic">${ic}</span><div class="ring sm" style="--p:${p}"><span>${p}</span></div></div><h3>${n}</h3><p class="small muted">${d2}</p><div class="row"><a class="btn sm ghost" href="#/teorie/${g}">Teorie</a><a class="btn sm teal" href="#/jocuri#${g}">Jocuri</a></div></div>`; }).join("")}</div></section>
  <section class="tsec grid g2">
    <div class="card"><h3>De repetat</h3>${weak.length ? `<div class="chips">${weak.map(k => `<a class="chip" href="#/jocuri/s/${k.split("|")[0]}">${label(k)}</a>`).join("")}</div><a class="btn sm coral" href="#/teste" style="margin-top:10px">Test din greșelile mele</a>` : `<p class="muted">Încă nimic. Ce greșești în jocuri și teste apare aici.</p>`}</div>
    <div class="card"><h3>Ultima activitate</h3>${hist.length ? hist.slice(0, 4).map(h => `<div class="hchip"><div class="ring sm" style="--p:${h.pct}"><span>${h.pct}</span></div><div><b>${h.name}</b><small>${new Date(h.t).toLocaleDateString("ro-RO", { day: "numeric", month: "short" })} · ${h.n} întrebări</small></div></div>`).join("") : `<p class="muted">Joacă un joc sau dă un test și rezultatele apar aici.</p>`}</div></section>
  <section class="tsec"><div class="note">📌 Profa a cerut și <b>harta administrativ-teritorială</b> a României – e în capitolul România (hartă, jocuri, harta oarbă). Câteva cifre din caiete par greșite: vezi <a href="#/greseli">Note despre caiete</a>.</div></section></div>`;
  const sv = $("#svd", root); if (sv) sv.onclick = () => { const v = $("#td", root).value; if (v) { Store.set("testDate", v); App.home(root); } };
  const ch = $("#chd", root); if (ch) ch.onclick = () => { Store.set("testDate", ""); App.home(root); };
  const m = buildEuropeMap($("#hm", root), { static: true }); m.show("caps", false); m.show("micro", false); m.show("inset", false);
  m.fillAll(id => GEO.CMAP[id] ? "#efe9dc" : undefined);
  GEO.COUNTRIES.forEach((c, i) => setTimeout(() => m.fill(c.id, GEO.REG_EU[c.reg].c), 200 + i * 30));
};

App.plan = function (root) {
  setKeys(null); const today = App.today();
  root.innerHTML = `<div class="page"><div class="phead"><div><h1>Planul pe 7 zile</h1><p class="muted">O zi = cam 30–40 de minute. Sarcinile din jocuri se bifează singure când iei cel puțin 70%; pe celelalte le bifezi tu.</p></div></div>
  <div class="plan">${App.PLAN.map((d, i) => { const done = d.tasks.filter((_, j) => App.taskDone(i, j)).length; return `<div class="day card ${i === today ? "today" : ""} ${done === d.tasks.length ? "done" : ""}"><div class="dayh"><span class="dn">Ziua ${i + 1}</span>${i === today ? `<span class="pill coral">azi</span>` : ""}<span class="sp"></span><span class="small muted">${done}/${d.tasks.length}</span></div><h3>${d.t}</h3>
    ${d.tasks.map((t, j) => { const ok = App.taskDone(i, j); return `<div class="task ${ok ? "ok" : ""}"><button class="tick" data-k="${i}-${j}" ${t[2] && ok ? "disabled" : ""}>${ok ? "✓" : ""}</button><a href="${t[1]}">${t[0]}</a></div>`; }).join("")}</div>`; }).join("")}</div></div>`;
  $$(".tick", root).forEach(b => b.onclick = () => { const p = Store.get("plan", {}); p[b.dataset.k] = !p[b.dataset.k]; Store.set("plan", p); App.plan(root); });
};

App.errata = function (root) {
  setKeys(null);
  root.innerHTML = `<div class="page"><div class="phead"><div><h1>Note despre caiete</h1><p class="muted">Verificările mele pe surse de pe net – <b>nu sunt din caiete</b>.</p></div></div><div class="note warn"><b>La test, scrie ce a dictat profa</b> (ea corectează după barem). Folosește lista ca s-o întrebi.</div>
  <div class="errata">${GEO.ERRATA.map(e => `<div class="card err"><div class="ew">📒 ${e.w}</div><div class="er">🔎 ${e.r}</div><span class="pill ${e.s === "sigur" ? "green" : ""}">${e.s === "sigur" ? "confirmat de mai multe surse" : "surse care diferă"}</span></div>`).join("")}</div>
  <div class="card" style="margin-top:20px"><h3>Progresul tău</h3><p class="muted small">Scorurile sunt păstrate doar pe acest dispozitiv (laptopul și telefonul au progres separat).</p><button class="btn ghost sm" id="rs">Șterge tot progresul</button></div></div>`;
  $("#rs", root).onclick = () => { if (confirm("Ștergi tot progresul?")) { Store.reset(); location.hash = "#/"; } };
};

App.route = function () {
  const raw = (location.hash || "#/").replace(/^#\/?/, ""); const [path, anchor] = raw.split("#"); const h = path.split("/"); const r = h[0] || "";
  const root = $("#app"); window.scrollTo(0, 0); setKeys(null);
  $$("#nav a, #tabbar a").forEach(a => a.classList.toggle("on", a.dataset.r === r));
  try {
    if (r === "teorie") Theory.render(root, h[1]);
    else if (r === "jocuri") { Games.render(root, h[1], h[2], h[3]); if (anchor) { const s = $$(".hubsec", root)[Sets.GROUPS.findIndex(g => g[0] === anchor)]; if (s) setTimeout(() => s.scrollIntoView({ behavior: "smooth" }), 50); } }
    else if (r === "teste") Quiz.render(root);
    else if (r === "plan") App.plan(root);
    else if (r === "greseli") App.errata(root);
    else App.home(root);
  } catch (e) { root.innerHTML = `<div class="card"><h2>Ceva nu a mers</h2><pre>${esc(e.stack || e)}</pre></div>`; console.error(e); }
};
window.addEventListener("hashchange", App.route);
window.addEventListener("DOMContentLoaded", App.route);
