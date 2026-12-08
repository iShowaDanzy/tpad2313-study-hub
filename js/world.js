/* The story layer: sail the archipelago, uncover islands, collect the six Charter pages, then return home to Pulau Rumah.
   Home view = sailing map. Finale = a life-skill quest that uses one idea from each topic on a real-life town problem.
   Everything here is fictional; it reuses island art from app.js (window.HUBART) and progress from window.HUBP. */
(function () {
  "use strict";
  const { sprite } = window.SPR;
  const E = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const HOME = { x: 72, y: 98, rx: 15, ry: 6 };
  const W = 160, Hh = 112;
  let raf = null, keys = {}, boat, target = null, mapEl, svg, ctx;

  const pageOf = (c) => ctx.notesPct(c) === 100 && !!ctx.P.game[c.id];
  const pages = () => ctx.CH.filter(pageOf).length;
  const world = () => (ctx.P.world = ctx.P.world || { x: 82, y: 90, disc: [], intro: false, finale: false });

  function islands() {
    return ctx.CH.map((c, k) => { const p = ctx.HUBART.POS[k] || [20 + k * 25, 50, 12, 7, null]; return { c, x: p[0], y: p[1], rx: p[2], ry: p[3], b: p[4] }; });
  }
  function drawWorld() {
    const A = ctx.HUBART, w = world(), all = pages() === ctx.CH.length;
    let waves = ""; for (let i = 0; i < 34; i++) { const x = (i * 37) % W, y = (i * 23) % Hh; waves += `<rect class="wv" style="animation-delay:${(i % 7) * .4}s" x="${x}" y="${y}" width="5" height="1" fill="rgba(255,255,255,.22)"/>`; }
    let isl = "";
    islands().forEach((I) => {
      const seen = w.disc.includes(I.c.id), got = pageOf(I.c);
      isl += `<g class="isl ${seen ? "" : "fogged"}" data-id="${I.c.id}">${A.island(I.x, I.y, I.rx, I.ry, I.c.num * 7)}${I.b ? I.b(I.x, I.y - 2) : ""}
        ${seen ? A.plate(I.x, I.y + I.ry + 4, `Topic ${I.c.num}`, I.c.short || I.c.title, I.c.color) + (got ? `<g transform="translate(${I.x + I.rx - 4} ${I.y - I.ry - 10}) ">${sprite("page", "", 8)}</g>` : "") : `<g class="fogc">${[[-14, -8, 18], [-6, -12, 22], [0, -4, 18], [-18, 0, 14], [-4, 2, 20]].map(([dx, dy, wd]) => `<rect x="${I.x + dx}" y="${I.y + dy}" width="${wd}" height="6" fill="rgba(246,239,217,.92)"/>`).join("")}<text x="${I.x + 2}" y="${I.y + 1}" text-anchor="middle" font-family="Pixelify Sans,sans-serif" font-size="7" fill="#4a3f5c">?</text></g>`}</g>`;
    });
    const home = `<g class="isl home ${all ? "open" : ""}">${A.island(HOME.x, HOME.y, HOME.rx, HOME.ry, 99)}<g transform="translate(${HOME.x - 14} ${HOME.y - 13}) ">${sprite("house", "", 11)}</g><g transform="translate(${HOME.x + 1} ${HOME.y - 13})">${sprite("house", "", 11)}</g>
      ${all ? "" : `<g>${[-16, -8, 0, 8].map((dx) => `<rect x="${HOME.x + dx}" y="${HOME.y - 4}" width="7" height="5" fill="rgba(90,90,110,.55)"/>`).join("")}</g>`}${A.plate(HOME.x, HOME.y + HOME.ry + 2, "Pulau Rumah", all ? "Home · go ashore" : `Home · ${pages()}/${ctx.CH.length} pages`, "#f2c14e")}</g>`;
    svg.innerHTML = `${waves}${isl}${home}<g id="boat" transform="translate(${w.x - 5} ${w.y - 8}) ">${sprite("boat", "", 11)}</g>`;
    svg.querySelectorAll(".isl").forEach((g) => g.addEventListener("click", (e) => { e.stopPropagation(); const id = g.dataset.id; const I = id ? islands().find((x) => x.c.id === id) : HOME; target = { x: I.x, y: I.y + I.ry + 1 }; go(); }));
    hud();
  }
  function hud() {
    const n = pages();
    mapEl.querySelector(".w-hud").innerHTML = `<span class="w-pages" aria-label="${n} of ${ctx.CH.length} Charter pages">${ctx.CH.map((c) => `<i class="${pageOf(c) ? "on" : ""}" title="Topic ${c.num}">${sprite("page")}</i>`).join("")}</span><span>${n}/${ctx.CH.length} pages</span>`;
  }
  function near() {
    const w = world();
    let best = null, bd = 1e9;
    islands().forEach((I) => { const d = Math.hypot(w.x - I.x, w.y - I.y); if (d < bd) { bd = d; best = I; } });
    const dh = Math.hypot(w.x - HOME.x, w.y - HOME.y);
    if (dh < 18 && dh < bd) return { home: true };
    return bd < 20 ? best : null;
  }
  function discover() {
    const w = world(); let ch = false;
    islands().forEach((I) => { if (!w.disc.includes(I.c.id) && Math.hypot(w.x - I.x, w.y - I.y) < 30) { w.disc.push(I.c.id); ch = true; } });
    if (ch) { ctx.persist(); drawWorld(); window.KIT && window.KIT.sfx.ok(); }
  }
  let lastDock = null;
  function dock() {
    const n = near(), card = mapEl.querySelector(".w-dock"), key = n ? (n.home ? "home" : n.c.id) : null;
    if (key === lastDock) return; lastDock = key;
    if (!n) { card.hidden = true; return; }
    card.hidden = false;
    if (n.home) {
      const all = pages() === ctx.CH.length;
      card.innerHTML = `<div class="w-who">${sprite("elder")}</div><div><b>Pulau Rumah</b><p>${all ? "Tok Wan: “You found every page. The town needs you.”" : `Tok Wan: “Bring all ${ctx.CH.length} Charter pages home.” (${pages()}/${ctx.CH.length})`}</p>${all ? `<a class="btn" href="#finale">Go ashore</a>` : ""}</div>`;
      return;
    }
    const c = n.c, got = pageOf(c), np = ctx.notesPct(c), gp = !!ctx.P.game[c.id];
    card.innerHTML = `<div class="w-who" style="background:${c.color}33">${sprite("elder")}</div><div><b>Topic ${c.num} · ${E(c.title)}</b>
      <p>${got ? "Page earned ✓" : `Page: notes ${np === 100 ? "✓" : np + "%"} · game ${gp ? "✓" : "—"}`}</p>
      <div class="w-acts"><a class="btn" href="#${c.id}-notes">Learn</a><a class="btn ghost" href="#${c.id}-play">Play</a></div></div>`;
  }
  function step(dt) {
    const w = world(); let dx = 0, dy = 0;
    if (keys.ArrowLeft || keys.a) dx -= 1; if (keys.ArrowRight || keys.d) dx += 1; if (keys.ArrowUp || keys.w) dy -= 1; if (keys.ArrowDown || keys.s) dy += 1;
    if (dx || dy) { target = null; const l = Math.hypot(dx, dy); w.x += dx / l * 38 * dt; w.y += dy / l * 38 * dt; }
    else if (target) { const vx = target.x - w.x, vy = target.y - w.y, d = Math.hypot(vx, vy); if (d < 1) target = null; else { const s = Math.min(d, 46 * dt); w.x += vx / d * s; w.y += vy / d * s; } }
    else return false;
    w.x = Math.max(4, Math.min(W - 6, w.x)); w.y = Math.max(8, Math.min(Hh - 3, w.y));
    const b = svg.querySelector("#boat"); if (b) b.setAttribute("transform", `translate(${w.x - 5} ${w.y - 8})`);
    discover(); dock(); return true;
  }
  function go() { if (raf) return; let t0 = performance.now(), moved = false; const loop = (t) => { const dt = Math.min(.05, (t - t0) / 1000); t0 = t; const m = step(dt); if (m) moved = true; if (!mapEl.isConnected || (!m && !Object.values(keys).some(Boolean))) { raf = null; if (moved) ctx.persist(); return; } raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); }

  function renderHome(el, c) {
    ctx = c; mapEl = el;
    el.innerHTML = `<svg class="w-svg" viewBox="0 0 ${W} ${Hh}" shape-rendering="crispEdges" preserveAspectRatio="xMidYMid meet" tabindex="0" aria-label="Sailing map. Tap the sea or an island to sail there, or use the arrow keys."></svg>
      <div class="w-hud"></div><div class="w-dock card" hidden></div><div class="w-help">Tap to sail · arrow keys</div><div class="w-intro" hidden></div>`;
    svg = el.querySelector(".w-svg");
    drawWorld(); discover(); lastDock = undefined; dock();
    svg.addEventListener("click", (e) => { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const p = pt.matrixTransform(svg.getScreenCTM().inverse()); target = { x: p.x, y: p.y }; go(); });
    svg.addEventListener("keydown", (e) => { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "w", "a", "s", "d"].includes(k)) { e.preventDefault(); keys[k] = true; go(); } if (e.key === "Enter") { const a = el.querySelector(".w-dock .btn"); if (a) a.click(); } });
    svg.addEventListener("keyup", (e) => { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; keys[k] = false; });
    svg.addEventListener("blur", () => { keys = {}; });
    const w = world();
    if (!w.intro) {
      const box = el.querySelector(".w-intro"); box.hidden = false;
      const lines = [["sailor", "You are Nadi, a young navigator from Pulau Rumah."], ["page", "A storm tore the town's Charter into six pages."], ["elder", "Each island's elder keeps one. Learn the notes and play the game to earn it."], ["house", "Bring all six home. Your town will need them."]];
      let i = 0;
      const show = () => { box.innerHTML = `<div class="w-story card"><div class="w-sp">${sprite(lines[i][0])}</div><p>${E(lines[i][1])}</p><div class="w-dots">${lines.map((_, k) => `<i class="${k === i ? "on" : ""}"></i>`).join("")}</div><button class="btn">${i < lines.length - 1 ? "Next" : "Set sail"}</button></div>`; const b = box.querySelector(".btn"); b.focus({ preventScroll: true }); b.onclick = () => { i++; if (i < lines.length) show(); else { box.hidden = true; w.intro = true; ctx.persist(); svg.focus({ preventScroll: true }); } }; };
      show();
    }
  }

  // ---------- finale: life-skill quest ----------
  const STEPS = [
    { page: 1, sk: "Map who gets what", h: "Who is affected?", t: "Bus fares just doubled. Tap everyone with a stake.", kind: "multi",
      opts: [["student", "Students", 1], ["family", "Parents", 1], ["bus", "Bus company", 1], ["capitol", "Town council", 1], ["globe", "A football club abroad", 0], ["chart", "A random pop star", 0]],
      ok: "Politics is who gets what. Start by mapping everyone with a stake." },
    { page: 2, sk: "Read the system", h: "How does a decision get made?", t: "Tap in order: input → conversion → output → feedback.", kind: "order",
      opts: [["megaphone", "Riders complain"], ["capitol", "Council debates"], ["scroll", "New fare rule"], ["crowd", "People react"]],
      ok: "Systems theory: inputs → conversion → outputs → feedback. Now you know where to push." },
    { page: 3, sk: "Know your values", h: "What matters most to you?", t: "Pick a value. There's no wrong answer.", kind: "value",
      opts: [["scales", "Fairness", "Cheaper fares for students"], ["coins", "Freedom", "Let more bus firms compete"], ["house", "Tradition", "Trial a fix on one route first"], ["leaf", "Sustainability", "Cheap buses, fewer cars"]],
      ok: "Every ideology starts from a value. Knowing yours, and your neighbour's, lets you argue fairly." },
    { page: 4, sk: "Find the right authority", h: "Who can actually change the fare?", t: "Pick the legitimate route.", kind: "one",
      opts: [["capitol", "The town council, through its normal process", 1], ["bolt", "A gang blocking the bus depot", 0], ["eye", "Spreading angry rumours online", 0]],
      ok: "Power isn't authority. Change that lasts goes through legitimate institutions." },
    { page: 5, sk: "Act democratically", h: "Build your plan", t: "Choose three good steps.", kind: "multi3",
      opts: [["chart", "Gather facts on who pays", 1], ["contract", "Start a petition", 1], ["podium", "Speak at the town hall meeting", 1], ["ballot", "Vote in the next council election", 1], ["megaphone", "Threaten the bus drivers", 0], ["news", "Post a fake story", 0]],
      ok: "Evidence, petitions, hearings and votes: the democratic toolkit works when citizens use it." }
  ];
  function renderFinale(el, c) {
    ctx = c;
    if (pages() < ctx.CH.length) { el.innerHTML = `<div class="fin-wrap"><div class="fin-card card"><div class="w-sp">${sprite("elder")}</div><h2>Not yet</h2><p>Bring all ${ctx.CH.length} Charter pages home first (${pages()}/${ctx.CH.length}).</p><a class="btn" href="#home">Back to the sea</a></div></div>`; return; }
    let i = -1, val = null;
    const frame = (inner) => { el.innerHTML = `<div class="fin-wrap"><div class="fin-prog">${STEPS.map((s, k) => `<i class="${k < i ? "done" : k === i ? "on" : ""}">${sprite("page")}</i>`).join("")}</div>${inner}</div>`; };
    const intro = () => frame(`<div class="fin-card card"><div class="fin-scene">${sprite("elder")}${sprite("bus")}${sprite("student")}</div><h2>Pulau Rumah needs you</h2><p>Bus fares doubled overnight. Students can't get to school. Use the six pages to fix it the right way.</p><button class="btn go">Start</button></div>`, el.querySelector(".go") || null);
    function next() { i++; if (i >= STEPS.length) return cert(); const s = STEPS[i]; render(s); }
    function render(s) {
      frame(`<div class="fin-card card"><div class="fin-tag">Page ${s.page} · ${E(s.sk)}</div><h2>${E(s.h)}</h2><p>${E(s.t)}</p>
        <div class="fin-opts ${s.kind}">${s.opts.map((o, k) => `<button data-k="${k}">${sprite(o[0])}<span>${E(o[1])}</span><em></em></button>`).join("")}</div><p class="fin-msg" aria-live="polite"></p><button class="btn fin-next" hidden>Next</button></div>`);
      const btns = [...el.querySelectorAll(".fin-opts button")], msg = el.querySelector(".fin-msg"), nx = el.querySelector(".fin-next");
      nx.onclick = next;
      const finish = () => { msg.textContent = s.ok; msg.className = "fin-msg ok"; nx.hidden = false; btns.forEach((b) => b.disabled = true); nx.focus({ preventScroll: true }); window.KIT.sfx.ok(); };
      if (s.kind === "multi" || s.kind === "multi3") {
        const need = s.kind === "multi" ? s.opts.filter((o) => o[2]).length : 3; let got = 0;
        btns.forEach((b) => b.onclick = () => { const o = s.opts[+b.dataset.k]; if (o[2]) { b.classList.add("right"); b.disabled = true; got++; window.KIT.sfx.tap(); if (got >= need) finish(); } else { b.classList.add("wrong"); b.disabled = true; msg.textContent = s.kind === "multi" ? "Not really a stakeholder here." : "That uses fear or lies, not democracy."; msg.className = "fin-msg no"; window.KIT.sfx.no(); } });
      } else if (s.kind === "order") {
        let n = 0; btns.forEach((b) => b.onclick = () => { if (+b.dataset.k === n) { b.classList.add("right"); b.disabled = true; b.querySelector("em").textContent = n + 1; n++; window.KIT.sfx.tap(); if (n === btns.length) finish(); } else { b.classList.add("shake"); setTimeout(() => b.classList.remove("shake"), 300); msg.textContent = "Not that one yet. What comes first?"; msg.className = "fin-msg no"; window.KIT.sfx.no(); } });
      } else if (s.kind === "value") {
        btns.forEach((b) => b.onclick = () => { const o = s.opts[+b.dataset.k]; val = o; b.classList.add("right"); btns.forEach((x) => { if (x !== b) x.classList.add("dim"); }); b.querySelector("em").textContent = o[2]; finish(); });
      } else {
        btns.forEach((b) => b.onclick = () => { const o = s.opts[+b.dataset.k]; if (o[2]) { b.classList.add("right"); finish(); } else { b.classList.add("wrong"); b.disabled = true; msg.textContent = o[0] === "bolt" ? "That's power by force, not authority." : "Rumours erode trust and fix nothing."; msg.className = "fin-msg no"; window.KIT.sfx.no(); } });
      }
    }
    function cert() {
      const w = world(); w.finale = true; ctx.persist();
      frame(`<div class="fin-card card cert"><div class="fin-scene">${sprite("bus")}${sprite("student")}${sprite("family")}</div><div class="fin-tag">The council votes</div><h2>Student fares capped. The buses are full again.</h2>
        <p>You chose <b>${E(val ? val[1] : "fairness")}</b> and argued for “${E(val ? val[2] : "")}”. Others chose differently, and the council heard everyone.</p>
        <div class="cert-box"><b>Civic Navigator</b><ul>${STEPS.map((s) => `<li>${sprite("page")}<span>${E(s.sk)}</span></li>`).join("")}</ul><small>Life skills earned on Pulau Rumah</small></div>
        <div class="gd-row"><a class="btn" href="#home">Back to the sea</a><button class="btn ghost again">Replay</button></div></div>`);
      el.querySelector(".again").onclick = () => renderFinale(el, c);
    }
    intro(); el.querySelector(".go").onclick = next;
  }
  window.WORLD = { renderHome, renderFinale, pageOf: (c, x) => { ctx = x; return pageOf(c); } };
})();
