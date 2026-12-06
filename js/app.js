/* Acasă, plan pe 7 zile, note despre caiete, router */
const App = {};

App.PLAN = [
  { t: "Europa: țările", tasks: [["Citește teoria: Europa politică", "#/teorie/eu", null], ["Învață țările", "#/jocuri/s/eu-tari/invata", ["eu-tari", "invata"]], ["Arată țările pe hartă", "#/jocuri/s/eu-tari/arata", ["eu-tari", "arata"]], ["Ce țară e colorată?", "#/jocuri/s/eu-tari/marcat", ["eu-tari", "marcat"]]] },
  { t: "Europa: capitale și teritorii", tasks: [["Învață capitalele", "#/jocuri/s/eu-cap/invata", ["eu-cap", "invata"]], ["Arată capitalele pe hartă", "#/jocuri/s/eu-cap/arata", ["eu-cap", "arata"]], ["Potrivește țară ↔ capitală", "#/jocuri/p/tari-cap", null], ["Teritorii speciale: Ce e colorat?", "#/jocuri/s/eu-terr/marcat", ["eu-terr", "marcat"]]] },
  { t: "România: județele", tasks: [["Citește teoria: România", "#/teorie/ro", null], ["Învață județele", "#/jocuri/s/ro-jud/invata", ["ro-jud", "invata"]], ["Arată județele pe hartă", "#/jocuri/s/ro-jud/arata", ["ro-jud", "arata"]], ["Harta oarbă: județe", "#/jocuri/s/ro-jud/oarba", ["ro-jud", "oarba"]]] },
  { t: "România: reședințe și regiuni", tasks: [["Arată reședințele pe hartă", "#/jocuri/s/ro-res/arata", ["ro-res", "arata"]], ["Potrivește județ ↔ reședință", "#/jocuri/p/jud-res", null], ["Regiuni de dezvoltare: Ce e colorat?", "#/jocuri/s/ro-reg-d/marcat", ["ro-reg-d", "marcat"]], ["Regiuni istorice: Ce e colorat?", "#/jocuri/s/ro-reg-i/marcat", ["ro-reg-i", "marcat"]]] },
  { t: "Ape", tasks: [["Citește teoria: Ape", "#/teorie/ape", null], ["Arată râurile României", "#/jocuri/s/ro-riv/arata", ["ro-riv", "arata"]], ["Arată fluviile Europei", "#/jocuri/s/eu-fl/arata", ["eu-fl", "arata"]], ["Afluenții Dunării: Învață", "#/jocuri/s/dun-af/invata", ["dun-af", "invata"]], ["Lacuri: Ce e colorat?", "#/jocuri/s/eu-lac/marcat", ["eu-lac", "marcat"]], ["Potrivește fluviu ↔ mare", "#/jocuri/p/riu-eu", null]] },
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
  const sets = Object.values(Sets.ALL).filter(s => s.grp === g && !s.mix); let tot = 0, good = 0;
  sets.forEach(s => { tot += s.items.length; good += Store.mastery(s.key).good; }); return tot ? Math.round(good / tot * 100) : 0;
};

App.CHAP = [["eu", "Europa politică", "46 de țări, capitalele, vecinii, guvernământul și teritoriile speciale"], ["ro", "România administrativă", "41 de județe și București, reședințele, regiunile istorice și de dezvoltare"], ["ape", "Ape", "Râurile României, fluviile Europei, Dunărea pe sectoare, lacurile"], ["fizic", "Insule, peninsule, mări", "Mările, golfurile, oceanele, peninsulele, insulele și strâmtorile Europei"]];
App.miniMap = function (g, host) {
  if (g === "eu") { const m = buildEuropeMap(host, { static: true, slice: true }); ["caps", "micro", "inset", "ovl"].forEach(l => m.show(l, false)); return m; }
  if (g === "ro") { const m = buildRomaniaMap(host, { static: true, slice: true }); m.show("caps", false); m.show("rivers", false); m.show("geo", false); return m; }
  if (g === "ape") { const m = buildRomaniaMap(host, { static: true, slice: true }); m.show("caps", false); m.show("geo", false); m.host.classList.add("rivers-mode"); return m; }
  const m = buildPhysMap(host, { static: true, slice: true }); m.mode(["seas", "oceans"]); return m;
};
App.home = function (root) {
  setKeys(null);
  const d = App.today(), day = App.PLAN[d]; const nextTask = day.tasks.findIndex((_, j) => !App.taskDone(d, j));
  const td = Store.get("testDate", ""); const days = td ? Math.ceil((new Date(td + "T00:00") - new Date(new Date().toDateString())) / 864e5) : null;
  const weak = Store.weak(40).filter(k => Sets.ALL[k.split("|")[0]]).slice(0, 12);
  const label = k => { const [s, ...r] = k.split("|"); const id = r.join("|"); const it = Sets.ALL[s].items.find(x => x.id === id); return it ? it.label : id; };
  const hist = Store.hist();
  const cta = nextTask >= 0 ? day.tasks[nextTask] : ["Vezi tot planul", "#/plan"];
  root.innerHTML = `<div class="home">
  <section class="hero"><div class="heromap" id="hm"></div>
    <div class="cartouche"><h1>Europa, România și apele lor</h1>
      <p class="lead">Hărți de explorat, jocuri în care arăți pe hartă, harta oarbă ca la test și teste grilă cu explicații.</p>
      <div class="countdown">${days !== null ? `<b>${Math.max(0, days)}</b><span>${days === 1 ? "zi" : "zile"} până la test</span><button class="linkbtn" id="chd">schimbă data</button>` : `<label for="td">Când e testul?</label><input type="date" id="td"><button class="btn sm line" id="svd">Salvează</button>`}</div>
      <a class="btn red big" href="${cta[1]}"><span>${nextTask >= 0 ? "Continuă: " + cta[0] : cta[0]}</span>${icon("skip")}</a>
      <div class="ct-day">Ziua ${d + 1} din ${App.PLAN.length}: <a href="#/plan">${day.t}</a></div></div></section>
  <div class="page">
  <section><div class="sech"><h2>Capitolele testului</h2><a href="#/teste">Test grilă din toate →</a></div>
    <div class="plates">${App.CHAP.map(([g, n, d2]) => { const p = App.groupMastery(g); return `<div class="plate"><div class="pmap" id="pm-${g}"></div><div class="pbody"><h3>${n}</h3><p>${d2}</p>
      <div class="mrow"><div class="meter"><i style="width:${p}%"></i></div><span>${p}% știut</span></div>
      <div class="pacts"><a href="#/teorie/${g}">Teorie</a><a class="main" href="#/jocuri#${g}">Jocuri</a><a href="#/teste" data-cat="${g === "fizic" ? "ins" : g}">Test</a></div></div></div>`; }).join("")}</div></section>
  <section class="homegrid">
    <div class="card"><div class="sech"><h3 style="margin:0">Azi: ${day.t}</h3><a href="#/plan">Tot planul</a></div>
      <ul class="tasks">${day.tasks.map((t, j) => { const ok = App.taskDone(d, j); return `<li class="task ${ok ? "ok" : ""} ${j === nextTask ? "next" : ""}"><span class="tick">${ok ? icon("check") : ""}</span><a href="${t[1]}">${t[0]}</a></li>`; }).join("")}</ul></div>
    <div class="card"><h3>De repetat</h3>${weak.length ? `<div class="chips">${weak.map(k => `<a class="chip" href="#/jocuri/s/${k.split("|")[0]}">${label(k)}</a>`).join("")}</div><a class="btn sm red" href="#/teste" id="wkq" style="margin-top:10px">Test din greșelile mele</a>` : `<p class="muted">Încă nimic. Ce greșești în jocuri și teste apare aici, ca să le repeți.</p>`}
      ${hist.length ? `<h3 style="margin-top:18px">Ultima activitate</h3>${hist.slice(0, 3).map(h => `<div class="hchip"><div class="ring sm" style="--p:${h.pct}"><span>${h.pct}</span></div><div><b>${h.name}</b><small>${new Date(h.t).toLocaleDateString("ro-RO", { day: "numeric", month: "short" })} · ${h.n} întrebări</small></div></div>`).join("")}` : ""}</div></section>
  <p class="footnote">Profa a cerut și <b>harta administrativ-teritorială</b> a României: e în capitolul România (hartă, jocuri, harta oarbă). Câteva cifre din caiete par greșite; le-am adunat la <a href="#/greseli">Note despre caiete</a>.</p></div></div>`;
  const sv = $("#svd", root); if (sv) sv.onclick = () => { const v = $("#td", root).value; if (v) { Store.set("testDate", v); App.home(root); } };
  const ch = $("#chd", root); if (ch) ch.onclick = () => { Store.set("testDate", ""); App.home(root); };
  $$("[data-cat]", root).forEach(a => a.onclick = () => { const o = Store.get("qopts", {}); o.cat = a.dataset.cat; o.wk = 0; Store.set("qopts", o); });
  const wq = $("#wkq", root); if (wq) wq.onclick = () => { const o = Store.get("qopts", {}); o.cat = "mix"; o.wk = 1; Store.set("qopts", o); };
  /* harta mare: Europa politică, mutată spre dreapta ca titlul să stea pe Atlantic */
  const m = buildEuropeMap($("#hm", root), { static: true, slice: true }); ["caps", "micro", "inset", "ovl"].forEach(l => m.show(l, false));
  m.countryLabels(); App.heroFrame(m);
  App.CHAP.forEach(([g]) => { const mm = App.miniMap(g, $("#pm-" + g, root)); if (g === "eu") App.frame(mm, { x0: 300, x1: 950, y0: 180, y1: 640 }); if (g === "fizic") App.frame(mm, { x0: 260, x1: 1000, y0: 200, y1: 660 }); });
  window.removeEventListener("resize", App._hr); App._hr = () => { if (document.body.contains(m.svg)) App.heroFrame(m); }; window.addEventListener("resize", App._hr);
};
/* încadrează o zonă a hărții într-o hartă „slice” (opțional lasă liber un spațiu în stânga) */
App.frame = function (m, target, freePx = 0) {
  const r = m.svg.getBoundingClientRect(); if (!r.width) return;
  const s = Math.max(r.width / m.W, r.height / m.H); const vw = r.width / s, vh = r.height / s; const freeL = freePx / s;
  const k = Math.max(1, Math.min((vw - freeL) / (target.x1 - target.x0), vh / (target.y1 - target.y0)));
  const ox = (m.W - vw) / 2, oy = (m.H - vh) / 2;
  m.k = k; m.tx = ox + freeL + ((vw - freeL) - (target.x1 - target.x0) * k) / 2 - target.x0 * k; m.ty = oy + (vh - (target.y1 - target.y0) * k) / 2 - target.y0 * k; m._apply();
};
App.heroFrame = function (m) {
  const r = m.svg.getBoundingClientRect(); if (!r.width) return; const narrow = r.width < 760;
  const ct = m.host.closest(".hero") && m.host.closest(".hero").querySelector(".cartouche"); const cr = ct ? ct.getBoundingClientRect() : null;
  App.frame(m, narrow ? { x0: 280, x1: 900, y0: 180, y1: 640 } : { x0: 250, x1: 1000, y0: 90, y1: 650 }, narrow || !cr ? 0 : cr.right - r.left + 30);
};

App.plan = function (root) {
  setKeys(null); const today = App.today();
  root.innerHTML = `<div class="page"><div class="phead"><div><h1>Planul pe 7 zile</h1><p>O zi înseamnă cam 30–40 de minute. Sarcinile din jocuri se bifează singure când iei cel puțin 70%; pe celelalte le bifezi tu.</p></div></div>
  <div class="plan">${App.PLAN.map((d, i) => { const done = d.tasks.filter((_, j) => App.taskDone(i, j)).length; return `<div class="day ${i === today ? "today" : ""} ${done === d.tasks.length ? "done" : ""}"><div class="dayh"><span class="dn">Ziua ${i + 1}</span>${i === today ? `<span class="pill red">azi</span>` : ""}<span class="dc">${done} din ${d.tasks.length}</span></div><h3>${d.t}</h3>
    <ul class="tasks">${d.tasks.map((t, j) => { const ok = App.taskDone(i, j); return `<li class="task ${ok ? "ok" : ""}"><button class="tick" data-k="${i}-${j}" ${t[2] && ok ? "disabled" : ""} aria-label="Bifează">${ok ? icon("check") : ""}</button><a href="${t[1]}">${t[0]}</a></li>`; }).join("")}</ul></div>`; }).join("")}</div></div>`;
  $$(".tick", root).forEach(b => b.onclick = () => { const p = Store.get("plan", {}); p[b.dataset.k] = !p[b.dataset.k]; Store.set("plan", p); App.plan(root); });
};

App.errata = function (root) {
  setKeys(null);
  root.innerHTML = `<div class="page"><div class="phead"><div><h1>Note despre caiete</h1><p>Le-am verificat eu pe surse de pe net; <b>nu sunt din caiete</b>.</p></div></div><div class="note warn"><b>La test, scrie ce a dictat profa</b>, pentru că ea corectează după baremul ei. Folosește lista ca s-o întrebi.</div>
  <div class="errata">${GEO.ERRATA.map(e => `<div class="err"><div><span class="lab">În caiet</span><div class="ew">${e.w}</div></div><div><span class="lab">Verificat</span><div class="er">${e.r}</div></div><span><span class="pill ${e.s === "sigur" ? "green" : ""}">${e.s === "sigur" ? "confirmat de mai multe surse" : "sursele diferă"}</span></span></div>`).join("")}</div>
  <div class="card" style="margin-top:28px"><h3>Progresul tău</h3><p class="muted small">Scorurile sunt păstrate doar pe acest dispozitiv: laptopul și telefonul au progres separat.</p><button class="btn sm line" id="rs">Șterge tot progresul</button></div></div>`;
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
