/* Router + acasă + note despre caiete */
const App = {};

App.home = function (root) {
  const sets = Object.keys(Games.SETS); let tot = 0, good = 0;
  sets.forEach(k => { const m = Store.mastery(k); tot += Games.SETS[k].items.length; good += m.good; });
  const pct = tot ? Math.round(good / tot * 100) : 0;
  const hist = Store.hist(); const weak = Store.weak(30).filter(k => !k.startsWith("hand|")).slice(0, 8);
  const label = k => { const [set, id] = k.split("|"); const s = Games.SETS[set]; if (s) { const it = s.items.find(x => x.id === id); return it ? it.label : id; } return id; };
  root.innerHTML = `<div class="page">
  <div class="hero"><div><span class="pill">Test de geografie</span><h1 style="margin-top:10px">Europa, România și apele lor</h1><p class="lead">Teorie cu hărți interactive, jocuri în care arăți pe hartă și teste grilă cu corectură. Tot ce intră la test, într-un singur loc.</p>
    <div class="row" style="margin-top:14px"><a class="btn teal" href="#/jocuri" style="text-decoration:none">Începe cu un joc →</a><a class="btn ghost" href="#/teorie" style="text-decoration:none">Citește teoria</a></div></div>
    <div class="heromap" id="hm"></div></div>
  <div class="grid g4" style="margin-top:18px">
    <a class="card tile" href="#/teorie/eu" style="text-decoration:none"><div class="ic">🗺️</div><h3>Europa politică</h3><p class="muted small">46 de țări, capitale, vecini, guvernământ, teritorii speciale</p></a>
    <a class="card tile" href="#/teorie/ro" style="text-decoration:none"><div class="ic">🇷🇴</div><h3>România administrativă</h3><p class="muted small">41 de județe + București, reședințe, regiuni</p></a>
    <a class="card tile" href="#/teorie/ape" style="text-decoration:none"><div class="ic">🌊</div><h3>Ape</h3><p class="muted small">Râurile României, fluviile Europei, Dunărea, lacurile</p></a>
    <a class="card tile" href="#/teorie/fizic" style="text-decoration:none"><div class="ic">🏝️</div><h3>Insule, peninsule, mări</h3><p class="muted small">Europa fizică: harta cu toate punctele</p></a></div>
  <div class="grid g2" style="margin-top:16px">
    <div class="card"><h3>Progresul tău</h3><div class="row" style="margin:6px 0 10px"><div class="stat"><b>${pct}%</b><span>elemente stăpânite</span></div><div class="stat"><b>${hist.length}</b><span>jocuri și teste făcute</span></div></div><div class="bar"><i style="width:${pct}%"></i></div>
      <p class="small muted" style="margin-top:8px">Un element e „stăpânit” când l-ai nimerit mai des decât l-ai greșit în jocuri.</p>
      ${hist.length ? `<p class="small"><b>Ultimul rezultat:</b> ${hist[0].name} – ${hist[0].pct}%</p>` : ""}</div>
    <div class="card"><h3>De repetat</h3>${weak.length ? `<div class="chips">${weak.map(k => `<span class="chip">${label(k)}</span>`).join("")}</div><p class="small muted">Acestea le-ai greșit cel mai des. Încearcă testul „Din greșelile mele”.</p><a class="btn sm teal" href="#/teste" style="text-decoration:none">Mergi la teste</a>` : `<p class="muted">Încă nu ai greșeli înregistrate. Joacă un joc și apar aici.</p>`}</div></div>
  <div class="note" style="margin-top:16px"><b>Cum folosești asta într-o săptămână:</b> 1) citește un capitol din Teorie, 2) joacă „Arată pe hartă” pe același set, 3) joacă „Ce e marcat?”, 4) la final fă un test grilă mixt. Repetă ce apare la „De repetat”.</div></div>`;
  const m = buildEuropeMap($("#hm", root), {}); m.svg.style.pointerEvents = "none"; $(".mapctl", $("#hm", root)).remove(); m.show("caps", false); m.show("micro", false); m.show("inset", false);
  const cols = Object.values(GEO.REG_EU).map(r => r.c); const ids = GEO.COUNTRIES.map(c => c.id);
  m.fillAll(id => GEO.CMAP[id] ? "#efe9dc" : undefined);
  ids.forEach((id, i) => setTimeout(() => m.fill(id, GEO.REG_EU[GEO.CMAP[id].reg].c), 120 + i * 35));
};

App.errata = function (root) {
  root.innerHTML = `<div class="page"><h1>Note despre caiete</h1><div class="note warn"><b>Atenție:</b> Aceasta nu e din caiete. Sunt verificările mele pe surse de pe net: ce pare greșit, depășit sau citit greșit. <b>La test, scrie ce a dictat profa</b> (ea corectează după barem). Folosește lista de mai jos ca să o întrebi.</div>
  <div style="margin-top:16px">${GEO.ERRATA.map(e => `<div class="card" style="margin-bottom:10px"><div class="row"><b>${e.w}</b><span class="sp"></span><span class="pill">${e.s === "sigur" ? "confirmat de mai multe surse" : "surse care diferă"}</span></div><p style="margin:6px 0 0">${e.r}</p></div>`).join("")}</div>
  <div class="card" style="margin-top:20px"><h3>Progres salvat</h3><p class="muted small">Scorurile și greșelile tale sunt păstrate doar pe acest dispozitiv.</p><button class="btn ghost sm" id="rs">Șterge progresul</button></div></div>`;
  $("#rs", root).onclick = () => { if (confirm("Ștergi tot progresul?")) { Store.reset(); location.reload(); } };
};

App.route = function () {
  const h = (location.hash || "#/").replace(/^#\/?/, "").split("/"); const r = h[0] || "";
  const root = $("#app"); window.scrollTo(0, 0);
  $$("#nav a").forEach(a => a.classList.toggle("on", a.dataset.r === r));
  try {
    if (r === "teorie") Theory.render(root, h[1]);
    else if (r === "jocuri") Games.render(root, h[1], h[2]);
    else if (r === "teste") Quiz.render(root);
    else if (r === "greseli") App.errata(root);
    else App.home(root);
  } catch (e) { root.innerHTML = `<div class="card"><h2>Ceva nu a mers</h2><pre>${esc(e.stack || e)}</pre></div>`; console.error(e); }
};
window.addEventListener("hashchange", App.route);
window.addEventListener("DOMContentLoaded", App.route);
