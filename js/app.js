/* Study Hub · router, dashboard, notes and progress. */
{
  const H = window.HUB, CH = H.CHAPTERS.slice().sort((a, b) => a.num - b.num);
  const maxStars = (c) => { const g = window.GAMES && window.GAMES[c.id]; return g ? (g.maxStars || g.rounds.length * 3) : 18; };
  const E = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = (s, r) => (r || document).querySelector(s);

  // ---------- progress (this browser only) ----------
  const KEY = "tpad2313-hub-v1";
  let P = { read: {}, game: {} };
  try { const s = JSON.parse(localStorage.getItem(KEY) || "null"); if (s && s.read && s.game) P = s; } catch (e) { /* storage off */ }
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { /* storage off */ } };
  const readOf = (c) => (P.read[c.id] = P.read[c.id] || {});
  const notesPct = (c) => Math.round(100 * c.sections.filter((s) => readOf(c)[s.id]).length / c.sections.length);
  const gameLine = (c) => {
    const g = P.game[c.id];
    if (c.game.kind === "link") return g ? "Opened" : "Opens in a new tab";
    return g ? `Best ${g.score} pts · ${g.stars}/${maxStars(c)} ★` : "Not played yet";
  };

  function overall() {
    const tot = CH.reduce((n, c) => n + c.sections.length, 0), done = CH.reduce((n, c) => n + c.sections.filter((s) => readOf(c)[s.id]).length, 0);
    $("#overall").innerHTML = `Notes <b>${done}/${tot}</b> · Games <b>${CH.filter((c) => P.game[c.id]).length}/${CH.length}</b>`;
  }

  // ---------- pixel art ----------
  function island(cx, cy, rx, ry, seed) {
    let out = "", cell = 3;
    for (let y = -ry - 3; y <= ry + 3; y += cell) for (let x = -rx - 3; x <= rx + 3; x += cell) {
      const n = Math.sin((x + seed) * 12.9898 + (y - seed) * 78.233) * 43758.5453 % 1;
      const d = (x * x) / (rx * rx) + (y * y) / (ry * ry) + Math.abs(n) * 0.18;
      if (d < 0.78) out += `<rect x="${cx + x}" y="${cy + y}" width="${cell}" height="${cell}" fill="${(x + y) % 2 ? "#5fae4e" : "#56a346"}"/>`;
      else if (d < 1.05) out += `<rect x="${cx + x}" y="${cy + y}" width="${cell}" height="${cell}" fill="#e8d39a"/>`;
      else if (d < 1.32) out += `<rect x="${cx + x}" y="${cy + y}" width="${cell}" height="${cell}" fill="rgba(255,255,255,.28)"/>`;
    }
    return out;
  }
  const capitol = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-13" y="2" width="26" height="4" fill="#d9caa2"/><rect x="-11" y="-6" width="22" height="9" fill="#f6efd9"/>${[-9, -5, -1, 3, 7].map((c) => `<rect x="${c}" y="-5" width="2" height="7" fill="#c9b78a"/>`).join("")}<rect x="-12" y="-8" width="24" height="3" fill="#8e2440"/><rect x="-6" y="-13" width="12" height="5" fill="#2f9c95"/><rect x="-4" y="-16" width="8" height="3" fill="#2f9c95"/><rect x="-1" y="-24" width="1" height="8" fill="#1b1424"/><rect class="flagwave" x="0" y="-24" width="6" height="4" fill="#f2c14e"/><rect x="-13" y="6" width="26" height="1" fill="rgba(0,0,0,.25)"/></g>`;
  const town = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-14" y="-4" width="9" height="8" fill="#f6efd9"/><rect x="-15" y="-7" width="11" height="3" fill="#c8403a"/><rect x="-11" y="0" width="3" height="4" fill="#4a3f5c"/><rect x="-2" y="-2" width="8" height="6" fill="#f6efd9"/><rect x="-3" y="-5" width="10" height="3" fill="#e08a3c"/><rect x="9" y="-14" width="5" height="18" fill="#f6efd9"/><rect x="9" y="-10" width="5" height="2" fill="#c8403a"/><rect x="9" y="-4" width="5" height="2" fill="#c8403a"/><rect x="8" y="-17" width="7" height="3" fill="#1b1424"/><rect x="10" y="-16" width="3" height="2" fill="#f2c14e"/><rect x="-15" y="4" width="30" height="1" fill="rgba(0,0,0,.25)"/></g>`;
  const village = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-13" y="-5" width="8" height="7" fill="#e8c98a"/><path d="M-14 -5h10v-1h-1v-1h-1v-1h-4v1h-1v1h-1v1h-2z" fill="#8e5a2b"/><rect x="-10" y="-1" width="2" height="3" fill="#4a3f5c"/><rect x="-2" y="-3" width="9" height="5" fill="#f6efd9"/><rect x="-3" y="-6" width="11" height="3" fill="#c8403a"/><rect x="-3" y="-6" width="2" height="3" fill="#f6efd9"/><rect x="1" y="-6" width="2" height="3" fill="#f6efd9"/><rect x="5" y="-6" width="2" height="3" fill="#f6efd9"/><rect x="10" y="-2" width="2" height="4" fill="#1b1424"/><rect x="10" y="-4" width="2" height="2" fill="#c98a5e"/><rect x="13" y="-2" width="2" height="4" fill="#3b5ba5"/><rect x="13" y="-4" width="2" height="2" fill="#e9b48a"/><rect x="-14" y="2" width="30" height="1" fill="rgba(0,0,0,.25)"/></g>`;
  const tower = (x, y) => `<g transform="translate(${x} ${y})">${["#c8403a", "#6fae4e", "#7a5bb5", "#2a9fc9", "#e08a3c"].map((col, k) => `<rect x="${-6 + (k % 2)}" y="${2 - k * 4}" width="12" height="4" fill="${col}"/><rect x="${-6 + (k % 2)}" y="${2 - k * 4}" width="12" height="1" fill="rgba(255,255,255,.35)"/>`).join("")}<rect x="0" y="-26" width="1" height="8" fill="#1b1424"/><rect class="flagwave" x="1" y="-26" width="6" height="4" fill="#f6efd9"/><rect x="-13" y="-1" width="5" height="4" fill="#f6efd9"/><rect x="-14" y="-3" width="7" height="2" fill="#6b4fa0"/><rect x="9" y="-1" width="5" height="4" fill="#f6efd9"/><rect x="8" y="-3" width="7" height="2" fill="#6b4fa0"/><rect x="-14" y="6" width="29" height="1" fill="rgba(0,0,0,.25)"/></g>`;
  const fort = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-11" y="-8" width="22" height="12" fill="#9aa0a8"/>${[-11, -6, -1, 4, 9].map((c) => `<rect x="${c}" y="-11" width="3" height="3" fill="#9aa0a8"/>`).join("")}<rect x="-3" y="-3" width="6" height="7" fill="#2b2238"/><rect x="-9" y="-5" width="3" height="3" fill="#1b1424"/><rect x="6" y="-5" width="3" height="3" fill="#1b1424"/><rect x="-1" y="-20" width="1" height="9" fill="#1b1424"/><rect class="flagwave" x="0" y="-20" width="6" height="4" fill="#3b5ba5"/><rect x="-11" y="4" width="22" height="1" fill="rgba(0,0,0,.25)"/></g>`;
  const parl = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-13" y="-5" width="20" height="9" fill="#e8d39a"/>${[-11, -7, -3, 1, 5].map((c) => `<rect x="${c}" y="-3" width="2" height="5" fill="#2e7d5b"/>`).join("")}<rect x="7" y="-17" width="6" height="21" fill="#e8d39a"/><rect x="8" y="-14" width="4" height="4" fill="#f6efd9"/><rect x="9" y="-13" width="1" height="2" fill="#1b1424"/><rect x="6" y="-20" width="8" height="3" fill="#2e7d5b"/><rect x="9" y="-22" width="2" height="2" fill="#2e7d5b"/><rect x="-14" y="-7" width="22" height="2" fill="#2e7d5b"/><rect x="-13" y="4" width="27" height="1" fill="rgba(0,0,0,.25)"/></g>`;
  const plate = (x, y, t, s, c) => { const w = Math.max(t.length * 3.1, (s || "").length * 1.75) + 8; return `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="0" width="${w}" height="${s ? 10 : 7}" fill="#1b1424"/><rect x="${-w / 2}" y="0" width="2" height="${s ? 10 : 7}" fill="${c}"/><text x="1" y="4.8" text-anchor="middle" font-family="Pixelify Sans,sans-serif" font-size="4.6" fill="#f6efd9">${E(t)}</text>${s ? `<text x="1" y="8.4" text-anchor="middle" font-family="Inter,sans-serif" font-size="2.8" fill="#c9bda4">${E(s)}</text>` : ""}</g>`; };

  const POS = [[26, 22, 17, 9, village], [26, 64, 17, 9, town], [70, 46, 17, 9, tower], [114, 24, 19, 10, capitol], [118, 70, 16, 8, fort], [146, 48, 11, 8, parl]];
  function drawMap() {
    let waves = "";
    for (let i = 0; i < 26; i++) { const x = (i * 37) % 160, y = (i * 23) % 100; waves += `<rect x="${x}" y="${y}" width="5" height="1" fill="rgba(255,255,255,.22)"/>`; }
    let isl = "";
    CH.forEach((c, k) => {
      const [x, y, rx, ry, b] = POS[k] || [20 + k * 30, 80, 14, 8, null];
      const pct = notesPct(c);
      isl += `<a href="#${c.id}" aria-label="Topic ${c.num}: ${E(c.title)}"><g class="isl">${island(x, y, rx, ry, k * 7)}${b ? b(x, y - 2) : ""}${plate(x, y + ry + 4, `Topic ${c.num}`, pct ? `${c.short || c.title} · ${pct}%` : (c.short || c.title), c.color)}</g></a>`;
    });
    const f = POS[CH.length];
    if (f) isl += `<g opacity=".9">${island(f[0], f[1], f[2], f[3], 99)}${[[-14, -6, 16], [-4, -10, 20], [2, -2, 18], [-18, 1, 12]].map(([dx, dy, w]) => `<rect x="${f[0] + dx}" y="${f[1] + dy}" width="${w}" height="5" fill="rgba(246,239,217,.85)"/>`).join("")}${plate(f[0], f[1] + f[3] + 5, "Next chapter", "add slides to build it", "#c9bda4")}</g>`;
    $("#map").innerHTML = `<svg viewBox="0 0 160 100" shape-rendering="crispEdges" preserveAspectRatio="xMidYMid slice">${waves}${isl}<g class="ship" transform="translate(-4 4)"><rect x="66" y="78" width="12" height="3" fill="#8e2440"/><rect x="68" y="81" width="8" height="1" fill="#1b1424"/><rect x="71" y="70" width="1" height="8" fill="#1b1424"/><rect x="72" y="71" width="5" height="6" fill="#f6efd9"/></g></svg>`;
  }

  const ICON = {
    book: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path d="M3 1h9v14H3z" fill="#8e2440"/><path d="M5 3h5v3H5z" fill="#f6efd9"/><path d="M2 3h2v1H2zM2 6h2v1H2zM2 9h2v1H2zM2 12h2v1H2z" fill="#1b1424"/></svg>`,
    pad: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path d="M2 5h12v7H2z" fill="#2f9c95"/><path d="M4 7h1v3H4zM3 8h3v1H3z" fill="#f6efd9"/><path d="M10 7h2v2h-2zM12 9h1v1h-1z" fill="#f2c14e"/><path d="M2 12h12v1H2z" fill="#1b1424"/></svg>`
  };

  const pageOf = (c) => notesPct(c) === 100 && !!P.game[c.id];
  function renderHome() {
    window.WORLD.renderHome($("#map"), { CH, P, persist, notesPct, HUBART: { island, plate, POS } });
    const nxt = CH.find((c) => notesPct(c) < 100) || CH[CH.length - 1];
    $("#heroCta").innerHTML = `<a class="btn" href="#${nxt.id}">${notesPct(nxt) ? "Continue" : "Start"} Topic ${nxt.num}</a>`;
    $("#chapList").innerHTML = CH.map((c) => `<article class="chap" style="--c:${c.color}"><div class="num">${c.num}</div>
      <div><h3>${E(c.title)}</h3><div class="sub">${E(c.sub)}</div><p class="pg ${pageOf(c) ? "on" : ""}">${window.SPR.sprite("page")}<span>${pageOf(c) ? "Charter page earned" : "Earn the page: read all notes + play the game"}</span></p></div>
      <div class="acts"><a class="act" href="#${c.id}-notes"><span class="k">${ICON.book}Read notes</span><span class="s">${c.sections.length} sections · ${notesPct(c)}% read</span><span class="bar"><b style="width:${notesPct(c)}%"></b></span></a>
      <a class="act" href="#${c.id}-play"><span class="k">${ICON.pad}${E(c.game.name)}</span><span class="s">${E(gameLine(c))}</span><span class="bar"><b style="width:${P.game[c.id] ? (c.game.kind === "link" ? 100 : Math.round(100 * P.game[c.id].stars / maxStars(c))) : 0}%;background:var(--gold)"></b></span></a></div></article>`).join("")
      + `<a class="chap fin ${CH.every(pageOf) ? "" : "locked"}" href="#finale"><div class="num">${window.SPR.sprite("house")}</div><div><h3>Pulau Rumah · Finale</h3><p class="bl">${CH.every(pageOf) ? "All pages found. Go home and use them." : `Collect all ${CH.length} pages to unlock (${CH.filter(pageOf).length}/${CH.length}).`}</p></div></a>`;
    $("#extras").innerHTML = H.EXTRAS.map((x) => `<a href="${x.href}" target="_blank" rel="noopener"><b>${E(x.name)}</b><span>${E(x.t)}</span><i>Open game ↗</i></a>`).join("");
  }

  // ---------- notes ----------
  function quizHTML(c, s) {
    if (!s.quiz || !s.quiz.length) return "";
    return `<div class="cy"><h4>Check yourself</h4>${s.quiz.map((q, n) => `<div class="cyq" data-n="${n}"><p>${E(q.q)}</p><div class="cyo">${q.a.map((a, k) => `<button data-k="${k}">${E(a)}</button>`).join("")}</div><div class="cyw" hidden></div></div>`).join("")}</div>`;
  }

  const SETS = {};
  function cards(key, title, items) {
    SETS[key] = items;
    return `<h3 style="font-size:20px;margin-top:14px">${E(title)}</h3><div class="flip" data-set="${key}">${items.map((n, k) => `<button data-k="${k}"><b>${E(n.k)}</b><span class="t">${E(n.t)}</span><span class="h">${n.eg ? "Tap for more" : ""}</span></button>`).join("")}</div>`;
  }
  function widget(c, s) {
    const w = s.widget;
    if (w === "nature") return cards(c.id + "-nature", "Nature of the state · tap each card", c.nature);
    if (w === "elements") return `<p style="max-width:68ch;margin:0 0 12px">Four pillars hold up a state. Knock one out and the roof falls. Tap a pillar to open it.</p><div class="el"><div><div class="temple" id="temple"></div><div class="elbtns">${c.elements.map((e, k) => `<button data-k="${k}">${E(e.k)}</button>`).join("")}</div></div><div class="eldet" id="eldet"></div></div>`;
    if (w === "monarchy") return `<div class="mon">${c.monarchy.map((m) => `<div><b>${E(m.k)}</b><p>${E(m.t)}</p><div class="chips">${m.list.map((x) => `<span>${E(x)}</span>`).join("")}</div></div>`).join("")}</div>`;
    if (w === "spectrum") return `<div class="spec"><div class="track">${c.spectrum.map((p, k) => `<button style="--c:${p.c}" data-k="${k}">${E(p.k)}</button>`).join("")}</div><div class="pane" id="specPane"></div></div>`;
    if (!w || typeof w !== "object") return "";
    if (w.type === "cards") return cards(c.id + "-" + s.id, w.title, w.items);
    if (w.type === "formula") return `<h3 style="font-size:20px;margin-top:14px">What political science studies · tap a part</h3><div class="formula">${c.formula.map((f, k) => `<button data-k="${k}">${E(f.k)}</button>${k < c.formula.length - 1 ? "<i>+</i>" : "<i>=</i>"}`).join("")}<span class="res">Political science</span></div><p class="fdet" id="fdet">Tap a part of the equation. Together they produce political knowledge.</p>`;
    if (w.type === "concepts") return cards(c.id + "-concepts", "Three concepts · tap each card for the lecture's take", c.concepts) + `<div class="erode"><b>Watch them erode together:</b> <span>${c.concepts.map((x, k) => `<button data-k="${k}">Erode ${E(x.k.toLowerCase())}</button>`).join("")}</span><div class="chain" id="chain">${c.concepts.map((x) => `<em>${E(x.k)}</em>`).join("<i>⇄</i>")}</div><p id="chainTxt">Pick one to erode.</p></div>`;
    if (w.type === "compare") { const cm = w.cols ? w : c.compare; return `<div class="scroll"><table class="cmp ${cm.cls || ""}"><thead><tr>${cm.cols.map((x) => `<th>${E(x)}</th>`).join("")}</tr></thead><tbody>${cm.rows.map((r) => `<tr>${r.map((x) => `<td>${E(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`; }
    if (w.type === "lens") return `<div class="lensw"><div class="iss"><span>The issue</span><b>${E(c.lens.issue)}</b></div><div class="lopts">${c.lens.options.map((o, k) => `<button data-k="${k}">${E(o.k)}</button>`).join("")}</div><div class="lpane" id="lpane"></div><p class="note">Hypothetical, built from the four policy options on the UROX page. Real parties and people mix these lenses.</p></div>`;
    if (w.type === "tree") return `<div class="tree" id="tree">${c.tree.map((t, k) => `<button data-k="${k}"><span class="yr">${E(t.y)}</span><b>${E(t.k)}</b><span class="who">${E(t.who || "\u00a0")}</span></button>`).join("")}</div><div class="tnav"><button class="btn ghost" data-d="-1" aria-label="Earlier">←</button><p id="trel">Tap an ideology to see where it comes from on Figure 1. Swipe for later dates.</p><button class="btn ghost" data-d="1" aria-label="Later">→</button></div>`;
    if (w.type === "video") return `<a class="vid" href="${E(w.href)}" target="_blank" rel="noopener"><span class="vplay" aria-hidden="true"><svg viewBox="0 0 16 12" shape-rendering="crispEdges"><rect width="16" height="12" fill="#c8403a"/><path d="M6 3h1v6H6zM7 4h1v4H7zM8 5h1v2H8z" fill="#fff"/></svg></span><span><b>${E(w.title)}</b><small>${E(w.meta)} · ${E(w.len)}</small><i>Watch on YouTube ↗</i></span></a>`;
    if (w.type === "regime") return `<div class="regw"><div class="lopts">${c.regimes.cols.map((x, k) => `<button data-k="${k}">${E(x)}<small>${E(c.regimes.eg[k])}</small></button>`).join("")}</div><dl class="regpane" id="regpane"></dl><details class="alltab"><summary>Show the full Table 1</summary><div class="scroll"><table class="cmp"><thead><tr><th></th>${c.regimes.cols.map((x) => `<th>${E(x)}</th>`).join("")}</tr></thead><tbody>${c.regimes.rows.map((r) => `<tr>${r.map((x) => `<td>${E(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></details></div>`;
    if (w.type === "fh") { const band = (s) => s <= 2.5 ? 0 : s <= 5 ? 1 : 2; return `<div class="fh">${[["Free", "1 – 2.5", "#3a9a4a"], ["Partly free", "3 – 5", "#d9a21b"], ["Not free", "5.5 – 7", "#c8403a"]].map(([l, r, col], b) => `<div style="--c:${col}"><b>${l}</b><span>${r}</span><ul>${c.fh.filter((x) => band(x[1]) === b).map((x) => `<li>${E(x[0])}<i>${x[1]}</i></li>`).join("")}</ul></div>`).join("")}</div><p class="note">Freedom House 2015, as listed on the slides. 1 = most free, 7 = least free.</p>`; }
    if (w.type === "flow") return `<div class="flow2"><div class="lopts">${Object.keys(c.flow).map((k, n) => `<button data-k="${E(k)}">${E(k)}</button>`).join("")}</div><ol class="chain2" id="chain2"></ol></div>`;
    if (w.type === "quad") return `<h3 style="font-size:20px;margin-top:14px">Who wants which freedom? (slide 23)</h3><div class="quad"><span></span><span class="ax">Economy free</span><span class="ax">Economy controlled</span><span class="ax">Personal life free</span><div class="q on">Libertarians<small>freedom in both areas</small></div><div class="q">Liberals<small>personal freedom, controlled economy</small></div><span class="ax">Personal life constrained</span><div class="q">Conservatives<small>constraints on personal life, free economy</small></div><div class="q empty">Not covered in the slides</div></div>`;
    return "";
  }

  function temple(on, c) {
    const xs = [22, 52, 82, 112];
    $("#temple").innerHTML = `<svg viewBox="0 0 150 124" shape-rendering="crispEdges">
      <rect x="8" y="104" width="134" height="10" fill="#c9b78a"/><rect x="4" y="112" width="142" height="6" fill="#a8956a"/>
      <path d="M75 8L140 38H10z" fill="#8e2440"/><rect x="10" y="38" width="130" height="8" fill="#6d1b31"/>
      <text x="75" y="33" text-anchor="middle" font-family="Pixelify Sans,sans-serif" font-size="11" fill="#f6efd9">STATE</text>
      ${c.elements.map((e, k) => `<g class="pil${on === k ? " on" : ""}" data-k="${k}" tabindex="0" role="button" aria-label="${E(e.k)}"><rect class="col" x="${xs[k]}" y="46" width="16" height="58" fill="#f6efd9" stroke="#1b1424"/><rect x="${xs[k] - 3}" y="46" width="22" height="4" fill="#d9caa2"/><rect x="${xs[k] - 3}" y="100" width="22" height="4" fill="#d9caa2"/><rect x="${xs[k] + 4}" y="54" width="2" height="44" fill="rgba(0,0,0,.1)"/><text x="${xs[k] + 8}" y="78" text-anchor="middle" font-family="Pixelify Sans,sans-serif" font-size="7" fill="#1b1424" transform="rotate(-90 ${xs[k] + 8} 78)">${E(e.k)}</text></g>`).join("")}
    </svg>`;
  }

  function renderNotes(c, body) {
    const r = readOf(c);
    body.innerHTML = `<div class="notes"><nav class="rail" id="rail">${c.sections.map((s) => `<a href="#${c.id}-notes" data-s="${s.id}" class="${r[s.id] ? "done" : ""}"><i></i>${E(s.h)}</a>`).join("")}<a class="btn play" href="#${c.id}-play">Play ${E(c.game.name)}</a></nav>
      <div>${c.sections.map((s) => { const v = (window.VIS[c.id] || {})[s.id]; const w = widget(c, s); return `<section class="sec" id="s-${s.id}" data-s="${s.id}"><div class="lo">${E(s.lo === "Intro" ? "Introduction" : s.lo === "Class" ? "From the class recordings" : "Learning outcome " + s.lo)}</div><h2>${E(s.h)}</h2>
        ${v ? `${window.SPR.strip(v.pic)}<ul class="key">${v.key.map((k) => `<li>${window.SPR.rich(k)}</li>`).join("")}</ul>` : ""}
        ${w}${s.extra === "manif" ? cards(c.id + "-manif", "Manifestations of politics · tap each card", c.manif) : ""}${s.extra === "functions" ? cards(c.id + "-func", "Four functions of ideology", c.functions) : ""}
        ${s.cls && s.cls.length ? `<div class="ex cls"><h4>From the class discussion</h4><ul>${s.cls.map((p) => `<li>${E(p)}</li>`).join("")}</ul></div>` : ""}
        ${s.points.length || (s.ex && s.ex.length) ? `<details class="full" ${v ? "" : "open"}><summary>Full notes from the slides</summary>${s.points.length ? `<ul>${s.points.map((p) => `<li>${E(p)}</li>`).join("")}</ul>` : ""}
        ${s.ex && s.ex.length ? `<div class="ex"><h4>${E(s.exh || "Examples from class")}</h4><ul>${s.ex.map((p) => `<li>${E(p)}</li>`).join("")}</ul></div>` : ""}
        ${s.widget === "elements" && c.malaysia ? `<p class="myn">${E(c.malaysia)}</p>` : ""}</details>` : ""}
        ${quizHTML(c, s)}<div class="done"><button class="btn ghost mk">${r[s.id] ? "✓ Read" : "Mark as read"}</button></div></section>`; }).join("")}
      <div class="sec" style="display:flex;gap:16px;align-items:center;justify-content:space-between;flex-wrap:wrap"><h2 style="margin:0">Notes done. Time to play.</h2><a class="btn" href="#${c.id}-play">Play ${E(c.game.name)}</a></div></div></div>`;

    const mark = (sid) => { readOf(c)[sid] = true; persist(); overall(); const sec = $(`#s-${sid}`); sec.querySelector(".mk").textContent = "✓ Read"; $(`#rail a[data-s="${sid}"]`).classList.add("done"); };
    body.querySelectorAll("#rail a[data-s]").forEach((a) => a.onclick = (e) => { e.preventDefault(); $(`#s-${a.dataset.s}`).scrollIntoView({ behavior: "smooth", block: "start" }); });
    body.querySelectorAll(".sec[data-s]").forEach((sec) => {
      const s = c.sections.find((x) => x.id === sec.dataset.s);
      sec.querySelector(".mk").onclick = () => mark(s.id);
      sec.querySelectorAll(".cyq").forEach((qd) => {
        const q = s.quiz[+qd.dataset.n];
        qd.querySelectorAll("button").forEach((b) => b.onclick = () => {
          const k = +b.dataset.k; qd.querySelectorAll("button").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.c) x.classList.add("right"); });
          if (k !== q.c) b.classList.add("wrong");
          const w = qd.querySelector(".cyw"); w.hidden = false; w.textContent = (k === q.c ? "Right. " : "Not quite. ") + q.why;
          if ([...sec.querySelectorAll(".cyw")].every((x) => !x.hidden)) mark(s.id);
        });
      });
    });
    // widgets
    body.querySelectorAll(".flip button").forEach((b) => b.onclick = () => { const n = SETS[b.closest(".flip").dataset.set][+b.dataset.k]; if (!n.eg) return; const o = b.classList.toggle("open"); b.querySelector(".t").textContent = o ? n.eg : n.t; b.querySelector(".h").textContent = o ? "Tap for the definition" : "Tap for more"; });
    body.querySelectorAll(".lensw .lopts button").forEach((b) => b.onclick = () => { const o = c.lens.options[+b.dataset.k]; body.querySelectorAll(".lensw .lopts button").forEach((x) => x.classList.toggle("on", x === b)); $("#lpane").innerHTML = `<div><span>Value put first</span><b>${E(o.v)}</b></div><div><span>What causes it?</span><b>${E(o.why)}</b></div><div><span>Policy</span><b>${E(o.policy)}</b></div>`; });
    if ($(".lensw .lopts button")) $(".lensw .lopts button").click();
    body.querySelectorAll("#tree button").forEach((b) => b.onclick = () => { const t = c.tree[+b.dataset.k]; body.querySelectorAll("#tree button").forEach((x) => x.classList.toggle("on", x === b)); $("#trel").textContent = `${t.k} (${t.y}${t.who ? ", " + t.who : ""}): ${t.rel}`; });
    body.querySelectorAll(".tnav button").forEach((b) => b.onclick = () => { const tr = $("#tree"); tr.scrollBy({ left: +b.dataset.d * tr.clientWidth * 0.8, behavior: "smooth" }); });
    body.querySelectorAll(".regw .lopts button").forEach((b) => b.onclick = () => { const k = +b.dataset.k; body.querySelectorAll(".regw .lopts button").forEach((x) => x.classList.toggle("on", x === b)); $("#regpane").innerHTML = c.regimes.rows.map((r) => `<div><dt>${E(r[0])}</dt><dd>${E(r[k + 1])}</dd></div>`).join(""); });
    if ($(".regw .lopts button")) $(".regw .lopts button").click();
    body.querySelectorAll(".flow2 .lopts button").forEach((b) => b.onclick = () => { body.querySelectorAll(".flow2 .lopts button").forEach((x) => x.classList.toggle("on", x === b)); $("#chain2").innerHTML = c.flow[b.dataset.k].map(([n, arrow]) => `<li><b>${E(n)}</b>${arrow ? `<span>↓ ${E(arrow)}</span>` : ""}</li>`).join(""); });
    if ($(".flow2 .lopts button")) $(".flow2 .lopts button").click();
    body.querySelectorAll(".formula button").forEach((b) => b.onclick = () => { body.querySelectorAll(".formula button").forEach((x) => x.classList.toggle("on", x === b)); $("#fdet").textContent = c.formula[+b.dataset.k].t; });
    body.querySelectorAll(".erode button").forEach((b) => b.onclick = () => { const k = +b.dataset.k, ch = $("#chain"); ch.className = "chain gone"; ch.querySelectorAll("em").forEach((e, j) => { e.style.animationDelay = (j === k ? 0 : 0.5 + 0.3 * j) + "s"; }); void ch.offsetWidth; ch.classList.add("go"); $("#chainTxt").textContent = `${c.concepts[k].k} erodes first, and the other two follow. Not automatic, must be earned, and when one goes the others do too. The lecture's example is Iraq after 2003: doubts about sovereignty, then legitimacy, then authority.`; });
    if ($("#temple")) {
      const seen = new Set();
      const show = (k) => {
        seen.add(k); temple(k, c);
        const e = c.elements[k];
        $("#eldet").innerHTML = `<div class="lo" style="font:600 13px var(--tx);color:var(--maroon)">Element ${k + 1} of 4</div><h3>${E(e.k)}</h3><p class="hd">${E(e.head)}</p><ul>${e.points.map((p) => `<li>${E(p)}</li>`).join("")}</ul>`;
        body.querySelectorAll(".elbtns button").forEach((b) => { b.classList.toggle("on", +b.dataset.k === k); b.classList.toggle("seen", seen.has(+b.dataset.k)); });
        $("#temple").querySelectorAll(".pil").forEach((g) => { g.onclick = () => show(+g.dataset.k); g.onkeydown = (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); show(+g.dataset.k); } }; });
      };
      body.querySelectorAll(".elbtns button").forEach((b) => b.onclick = () => show(+b.dataset.k));
      show(0);
    }
    if ($("#specPane")) {
      const show = (k) => { const p = c.spectrum[k]; body.querySelectorAll(".spec .track button").forEach((b) => b.classList.toggle("on", +b.dataset.k === k)); $("#specPane").innerHTML = `<ul>${p.traits.map((t) => `<li>${E(t)}</li>`).join("")}</ul><div class="eg"><b>Examples in the slides</b>${E(p.eg)}</div>`; };
      body.querySelectorAll(".spec .track button").forEach((b) => b.onclick = () => show(+b.dataset.k));
      show(0);
    }
  }

  // ---------- game tab ----------
  function renderGame(c, body) {
    if (c.game.kind === "inline") {
      body.innerHTML = `<div id="gameRoot"></div>`;
      const g0 = P.game[c.id] && P.game[c.id].score != null ? P.game[c.id] : null;
      const gc = window.GAMES[c.id], mnt = gc.custom ? (gc.mount || window.DESK4.mount) : window.DeskGame.mount;
      mnt($("#gameRoot"), (r) => { const g = P.game[c.id]; if (!g || g.score == null || r.isBest) P.game[c.id] = { score: r.score, stars: r.stars }; persist(); overall(); renderMini(); }, g0, window.GAMES[c.id]);
      return;
    }
    body.innerHTML = `<div class="glink"><div><h2>${E(c.game.name)}</h2><p>${E(c.game.pitch)}</p><ul>${c.game.bullets.map((b) => `<li>${E(b)}</li>`).join("")}</ul>
      <a class="btn" id="goGame" href="${c.game.href}" target="_blank" rel="noopener">Open ${E(c.game.name)} ↗</a><p style="font-size:14px;color:var(--ink2)">Opens as its own page. Your progress inside the game is saved there.</p></div>
      <div class="shot"><svg viewBox="0 0 80 60" shape-rendering="crispEdges"><rect width="80" height="60" fill="#3f86b8"/>${island(40, 34, 30, 18, 3)}${town(32, 32)}${["#e08a3c", "#d64545", "#3b5ba5", "#2f9c95", "#f2c14e"].map((col, k) => `<rect x="${12 + k * 12}" y="52" width="8" height="5" fill="${col}" stroke="#1b1424" stroke-width=".6"/>`).join("")}</svg></div></div>`;
    $("#goGame").onclick = () => { P.game[c.id] = { opened: true }; persist(); overall(); };
  }

  function renderMini() { }
  // ---------- router ----------
  function route() {
    const h = (location.hash || "#home").slice(1);
    const m = h.match(/^(topic-\d+)(?:-(notes|play))?$/);
    const c = m && CH.find((x) => x.id === m[1]);
    const fin = h === "finale";
    $("#home").hidden = !!c || fin; $("#chapter").hidden = !c; $("#finale").hidden = !fin;
    overall();
    if (fin) { window.MUSIC.play("finale"); document.title = "Pulau Rumah"; window.WORLD.renderFinale($("#finBody"), { CH, P, persist, notesPct }); window.scrollTo(0, 0); return; }
    if (!c) { window.MUSIC.play("sea"); renderHome(); document.title = "TPAD 2313 Study Hub"; return; }
    window.MUSIC.play(c.id);
    const tab = m[2] || "notes";
    document.title = `Topic ${c.num} · ${c.title}`;
    $("#chapter").style.setProperty("--c", c.color);
    $("#cEye").textContent = `${H.course.code} · Topic ${c.num}`;
    $("#cTitle").textContent = c.title;
    $("#cBlurb").textContent = c.blurb;
    $("#cTabs").innerHTML = `<a href="#home">← Sea map</a><a href="#${c.id}-notes" class="${tab === "notes" ? "on" : ""}">${ICON.book}Notes</a><a href="#${c.id}-play" class="${tab === "play" ? "on" : ""}">${ICON.pad}${E(c.game.name)}</a>`;
    $("#cTabs").querySelectorAll("svg").forEach((s) => { s.style.width = "20px"; s.style.height = "20px"; });
    const body = $("#cBody");
    if (tab === "play") renderGame(c, body); else renderNotes(c, body);
    window.scrollTo(0, 0);
  }
  document.querySelectorAll(".mus-btn").forEach((b) => b.onclick = () => window.MUSIC.toggle()); window.MUSIC.render();
  window.addEventListener("hashchange", route);
  route();
}
