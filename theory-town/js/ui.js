/* Theory Town · DOM UI: title, HUD, dialogue, media, panels, notebook, story map, ending. */
(function () {
  "use strict";
  const $ = s => document.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const UI = window.UI = { joyActive: false };
  let D, dlgOpen = false, panelOpen = false, awardOpen = false, dlgKey = null, panelKey = null, panelClosable = false, panelOnClose = null;
  const busy = () => { TT.uiOpen = dlgOpen || panelOpen || awardOpen; };
  UI.el = el; UI.esc = esc;

  // ---------- Portraits & photos ----------
  const photoCache = {};
  UI.photoCanvas = function (key, w) {
    const k = key + "@" + w; if (photoCache[k]) return photoCache[k];
    const img = TT.imgs[key]; if (!img) return PX.canvas(1, 1);
    return (photoCache[k] = PX.pixelPhoto(img, w, 9));
  };
  function cloneCanvas(c) { const n = PX.canvas(c.width, c.height); n.getContext("2d").drawImage(c, 0, 0); return n; }
  UI.portrait = function (sid) {
    const sp = D.SPEAKERS[sid];
    if (!sp) return null;
    if (sp.img && TT.imgs[sp.img]) {
      const src = UI.photoCanvas(sp.img, 40), s = Math.min(src.width, src.height);
      const c = PX.canvas(32, 32); c.getContext("2d").drawImage(src, (src.width - s) / 2 + s * 0.12, s * 0.04, s * 0.76, s * 0.76, 0, 0, 32, 32); return c;
    }
    if (sp.portrait === "monster") return PX.monster(0);
    if (sp.portrait === "radio") { const c = PX.canvas(14, 14), g = c.getContext("2d"); g.fillStyle = "#f6efd9"; g.fillRect(0, 0, 14, 14); g.fillStyle = "#1b1424"; g.fillRect(1, 4, 12, 8); g.fillStyle = "#8e2440"; g.fillRect(2, 5, 10, 6); g.fillStyle = "#f2c14e"; g.fillRect(3, 6, 4, 4); g.fillStyle = "#1b1424"; g.fillRect(9, 6, 2, 2); g.fillRect(10, 1, 1, 3); return c; }
    if (sp.portraitCanvas) return cloneCanvas(sp.portraitCanvas);
    return null;
  };

  // ---------- Figures (redrawn from the Topic 2 slides) ----------
  UI.fig = function (name) {
    const S = 'stroke="#1b1424" stroke-width="3"';
    const T = (x, y, t, s, a, c) => `<text x="${x}" y="${y}" font-size="${s || 13}" text-anchor="${a || "middle"}" fill="${c || "#1b1424"}">${t}</text>`;
    const arrowDefs = `<defs><marker id="ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#1b1424"/></marker><marker id="ahr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#8e2440"/></marker></defs>`;
    const up = (cx) => `<svg viewBox="0 0 300 250">${arrowDefs}<path d="M150 14 L284 236 L16 236 Z" fill="#fbe7b8" ${S}/><path d="M104 90 H196" stroke="#1b1424" stroke-dasharray="6 4" stroke-width="2"/><path d="M66 152 H234" ${S}/>
      ${T(150, 80, "Government", 11)}${T(150, 128, "Politics", 15)}${T(150, 196, "Social base", 15)}${T(70, 226, "Attitudes", 11)}${T(150, 226, "Culture", 11)}${T(230, 226, "Interests", 11)}
      <path d="M132 110 V94" stroke="#1b1424" stroke-width="3" marker-end="url(#ah)"/><path d="M168 110 V94" stroke="#1b1424" stroke-width="3" marker-end="url(#ah)"/>
      <path d="M110 176 V156" stroke="#1b1424" stroke-width="3" marker-end="url(#ah)"/><path d="M150 176 V156" stroke="#1b1424" stroke-width="3" marker-end="url(#ah)"/><path d="M190 176 V156" stroke="#1b1424" stroke-width="3" marker-end="url(#ah)"/>
      ${T(150, 248, "Figure 1: Bottom-up theories", 11, "middle", "#8e2440")}</svg>`;
    const down = () => `<svg viewBox="0 0 300 250">${arrowDefs}<path d="M16 14 L284 14 L150 236 Z" fill="#fbe7b8" ${S}/><path d="M86 126 H214" ${S}/>
      ${T(150, 40, "Politics and Government", 14)}${T(96, 72, "Institutions", 11)}${T(204, 72, "Policies", 11)}${T(150, 92, "Decisions", 11)}${T(150, 172, "Society", 15)}
      <path d="M110 104 V124" stroke="#1b1424" stroke-width="3" marker-end="url(#ah)"/><path d="M150 104 V124" stroke="#1b1424" stroke-width="3" marker-end="url(#ah)"/><path d="M190 104 V124" stroke="#1b1424" stroke-width="3" marker-end="url(#ah)"/>
      ${T(150, 248, "Figure 2: Top-down theories", 11, "middle", "#8e2440")}</svg>`;
    if (name === "bottomup") return up();
    if (name === "topdown") return down();
    if (name === "pyramids") return `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:460px;margin:0 auto">${up()}${down()}</div>`;
    if (name === "system") return `<svg viewBox="0 0 560 296">${arrowDefs}<ellipse cx="280" cy="142" rx="272" ry="128" fill="#eef4f8" stroke="#8e2440" stroke-width="3"/>
      ${T(280, 40, "Social, economic and political environment", 12, "middle", "#8e2440")}
      <rect x="200" y="78" width="170" height="96" fill="#2a6a8a" ${S}/>${T(285, 112, "Conversion process", 13, "middle", "#f6efd9")}${T(285, 132, "Government", 13, "middle", "#f6efd9")}${T(285, 152, "decision makers", 13, "middle", "#f6efd9")}
      ${T(130, 82, "Demands", 12, "start")}<path d="M110 92 H196" stroke="#1b1424" stroke-width="3" marker-end="url(#ah)"/>
      ${T(130, 120, "Apathy", 12, "start")}<path d="M110 130 H196" stroke="#1b1424" stroke-width="3" stroke-dasharray="6 5" marker-end="url(#ah)"/>
      ${T(130, 158, "Supports", 12, "start")}<path d="M110 168 H196" stroke="#1b1424" stroke-width="3" marker-end="url(#ah)"/>
      ${T(62, 134, "INPUTS", 13, "middle", "#8e2440")}${T(492, 134, "OUTPUTS", 13, "middle", "#8e2440")}
      <path d="M372 126 H452" stroke="#1b1424" stroke-width="3" marker-end="url(#ah)"/>${T(414, 104, "Decisions", 10)}${T(414, 116, "and actions", 10)}
      <path d="M492 150 C492 236 70 236 64 150" fill="none" stroke="#8e2440" stroke-width="3" marker-end="url(#ahr)"/>${T(280, 244, "FEEDBACK", 13, "middle", "#8e2440")}
      ${T(280, 290, "Figure 3: A model of a political system", 11, "middle", "#8e2440")}</svg>`;
    if (name === "modsystem") return `<svg viewBox="0 0 560 250">${arrowDefs}<rect x="14" y="40" width="150" height="100" fill="#2a6a8a" ${S}/>${T(89, 78, "Government", 13, "middle", "#f6efd9")}${T(89, 96, "decision makers", 12, "middle", "#f6efd9")}${T(89, 128, "withinputs", 12, "middle", "#f2c14e")}
      <path d="M30 52 L50 64 M140 52 L122 70 M36 116 L54 104 M140 120 L124 108" stroke="#f6efd9" stroke-width="2"/>
      <path d="M166 90 H226" stroke="#1b1424" stroke-width="3" marker-end="url(#ah)"/>${T(196, 74, "Decisions", 11)}${T(196, 110, "& actions", 11)}
      ${T(262, 94, "OUTPUTS", 13, "middle", "#8e2440")}<path d="M300 90 H340" stroke="#1b1424" stroke-width="3" marker-end="url(#ah)"/>
      ${T(390, 74, "Social, economic", 11)}${T(390, 90, "and political", 11)}${T(390, 106, "environment", 11)}
      <path d="M440 90 H476" stroke="#1b1424" stroke-width="3" marker-end="url(#ah)"/>${T(458, 76, "Results", 11)}
      ${T(514, 94, "INPUTS", 13, "middle", "#8e2440")}${T(514, 112, "Demands", 11)}${T(514, 126, "Apathy", 11)}${T(514, 140, "Supports", 11)}
      <path d="M514 150 C514 222 89 222 89 144" fill="none" stroke="#8e2440" stroke-width="3" marker-end="url(#ahr)"/>${T(300, 214, "FEEDBACK", 13, "middle", "#8e2440")}
      ${T(280, 244, "Figure 4: A modified model of a political system", 11, "middle", "#8e2440")}</svg>`;
    return "";
  };

  // ---------- Media card (photo / figure) ----------
  UI.media = function (o) {
    const m = $("#media");
    if (!o) { m.hidden = true; m.innerHTML = ""; return; }
    m.innerHTML = "";
    if (o.fig) { const f = el("div", "fig", UI.fig(o.fig)); m.appendChild(f); m.hidden = false; return; }
    const cr = TT.credits[o.img]; if (!cr) { m.hidden = true; return; }
    const pic = el("div", "pic"); const pc = cloneCanvas(UI.photoCanvas(o.img, 150)); pic.appendChild(pc);
    const orig = new Image(); orig.src = cr.file; orig.alt = cr.desc || cr.title; orig.hidden = true; pic.appendChild(orig);
    const cap = el("div", "cap"); const credit = el("div", "credit", `${esc(cr.desc || cr.title)}<br>Photo: ${esc(cr.author)} · ${esc(cr.license)}`);
    const b = el("button", "", "SEE REAL PHOTO"); b.onclick = (e) => { e.stopPropagation(); const show = orig.hidden; orig.hidden = !show; pc.hidden = show; b.textContent = show ? "PIXEL VIEW" : "SEE REAL PHOTO"; };
    cap.append(credit, b); m.append(pic, cap); m.hidden = false;
  };

  // ---------- Dialogue ----------
  function hideDlg() { $("#dlg").hidden = true; UI.media(null); }
  UI.dialog = async function (lines) {
    dlgOpen = true; busy();
    for (const L of lines) {
      if (L.fx) { hideDlg(); await TT.fx(L.fx); continue; }
      await showLine(L);
    }
    hideDlg(); dlgOpen = false; busy(); dlgKey = null;
  };
  function showLine(L) {
    if (TT.qa && TT.qa.fast) { if (L.choices) TT.mark(true); return Promise.resolve(); }
    return new Promise(resolve => {
      const box = $("#dlg"); box.innerHTML = ""; box.hidden = false;
      const sp = D.SPEAKERS[L.s] || { name: "" };
      const narr = L.s === "narr";
      const pc = narr ? null : (L.s === "you" ? cloneCanvas(TT.player.portrait) : UI.portrait(L.s));
      box.classList.toggle("noport", !pc);
      if (pc) {
        const port = el("div", "port"); port.appendChild(pc);
        if (sp.img && TT.imgs[sp.img]) { const r = el("div", "real", "REAL PORTRAIT"); r.onclick = e => { e.stopPropagation(); UI.media({ img: sp.img }); }; port.appendChild(r); }
        box.appendChild(port);
      }
      const col = el("div"); col.style.minWidth = "0";
      if (sp.name) { const n = el("div", "name", esc(sp.name) + (sp.years ? `<small>${sp.years}</small>` : "")); col.appendChild(n); }
      if (L.lensTag) { const n = el("div", "name"); n.style.background = L.lensTag.color; n.style.color = "#1b1424"; n.textContent = L.lensTag.name; col.appendChild(n); }
      const tx = el("div", "text" + (narr ? " narr" : "")); col.appendChild(tx);
      const choices = el("div", "choices"); col.appendChild(choices);
      const more = el("div", "more", "▼"); more.hidden = true;
      box.append(col, more);
      if (L.img) UI.media({ img: L.img }); else if (L.fig) UI.media({ fig: L.fig }); else if (!L.keepMedia) UI.media(null);
      const full = L.t; let i = 0, typing = true, done = false, waitingChoice = !!L.choices, firstTry = true;
      const timer = setInterval(() => {
        i += 2; tx.textContent = full.slice(0, i); if (i % 6 === 0) Sfx.play("blip");
        if (i >= full.length) finish();
      }, 22);
      function finish() {
        clearInterval(timer); typing = false; tx.textContent = full;
        if (L.choices) renderChoices(); else more.hidden = false;
      }
      function renderChoices() {
        choices.innerHTML = "";
        L.choices.forEach((c, k) => {
          const b = el("button", "", `<kbd>${k + 1}</kbd>${esc(c.t)}`);
          b.onclick = e => { e.stopPropagation(); pick(k, b); };
          choices.appendChild(b);
        });
      }
      function pick(k, b) {
        const c = L.choices[k]; if (!waitingChoice || b.disabled) return;
        const old = col.querySelector(".fb"); if (old) old.remove();
        const fb = el("div", "fb" + (c.ok ? "" : " no"), (c.ok ? "✓ " : "✗ ") + esc(c.r || ""));
        col.appendChild(fb);
        if (c.ok) { TT.mark(firstTry); Sfx.play("ok"); b.classList.add("right"); [...choices.children].forEach(x => x.disabled = true); waitingChoice = false; more.hidden = false; }
        else { firstTry = false; Sfx.play("no"); b.classList.add("wrong"); b.disabled = true; }
      }
      function advance() {
        if (typing) { finish(); return; }
        if (waitingChoice) return;
        if (done) return; done = true; dlgKey = null; resolve();
      }
      dlgKey = (k) => {
        if (k === "e" || k === " " || k === "enter") { advance(); return true; }
        if (/^[1-4]$/.test(k) && L.choices && !typing) { const b = choices.children[+k - 1]; if (b) pick(+k - 1, b); return true; }
        return true;
      };
      box.onclick = () => advance();
    });
  }

  // ---------- Panels ----------
  UI.openPanel = function (o) {
    const v = $("#veil"), p = $("#panel"); p.innerHTML = "";
    const h = el("header"); const h2 = el("h2", "", esc(o.title)); h.appendChild(h2);
    if (o.lo) h.appendChild(el("span", "chip maroon", "LO " + esc(o.lo)));
    if (o.closable) { const c = el("button", "close", "✕"); c.setAttribute("aria-label", "Close"); c.onclick = () => UI.closePanel(); h.appendChild(c); }
    const body = el("div", "body"); if (o.body) body.appendChild(o.body);
    const foot = el("footer"); if (o.footer) foot.appendChild(o.footer);
    p.append(h, body); if (o.footer) p.appendChild(foot);
    v.hidden = false; panelOpen = true; panelClosable = !!o.closable; panelOnClose = o.onClose || null; panelKey = o.onKey || null; busy();
    return { body, foot, header: h };
  };
  UI.closePanel = function () { $("#veil").hidden = true; $("#panel").innerHTML = ""; panelOpen = false; panelKey = null; busy(); const f = panelOnClose; panelOnClose = null; if (f) f(); };

  UI.onKey = function (k) {
    if (awardOpen) { if (k === "e" || k === " " || k === "enter") $("#award button") && $("#award button").click(); return true; }
    if (dlgKey) return dlgKey(k);
    if (panelOpen) { if (panelKey && panelKey(k)) return true; if (k === "escape" && panelClosable) { UI.closePanel(); return true; } return false; }
    if (TT.started && !TT.uiOpen) {
      if (k === "n") { UI.notebook(); return true; }
      if (k === "m") { UI.storyMap(); return true; }
    }
    return false;
  };

  // ---------- HUD ----------
  UI.hud = function (on) { $("#hud").hidden = !on; };
  UI.objective = function (ch, s) {
    if (!ch) return;
    $("#obj .chap").textContent = ch.title.toUpperCase();
    const fallback = { game: "Solve the challenge", act: "Follow the on-screen task", scene: "Listen in", lens: "New lens!", unlock: "A path opens", end: "The end" };
    $("#obj .what").textContent = s.obj || fallback[s.t] || "";
    $("#obj .lo").innerHTML = `<span class="chip gold">LO ${esc(ch.lo.split(" ")[0])}</span> <span style="font-size:13px">${esc(ch.lo.replace(/^[\d.–, to]+\s/, ""))}</span>`;
  };
  UI.showLensBar = function (on) { $("#lensBar").hidden = !on; renderLensBar(); };
  function renderLensBar() {
    const bar = $("#lensBar"); bar.innerHTML = "";
    D.LENSES.forEach((L, i) => {
      const has = TT.hasLens(L.id);
      const b = el("button", "lens" + (has ? "" : " locked") + (TT.lens === L.id ? " on" : ""), `<i style="--c:${L.color}"></i><span class="n kb-only">${i + 1}</span>`);
      b.title = has ? `${L.name} (${i + 1})` : "Locked lens";
      b.setAttribute("aria-label", has ? L.name : "Locked lens");
      b.onclick = () => { if (has) TT.setLens(L.id); };
      bar.appendChild(b);
    });
  }
  let lensNameT = 0;
  UI.lensChanged = function (L) { renderLensBar(); const n = $("#lensName"); n.textContent = L.name.toUpperCase(); n.hidden = false; n.style.opacity = 1; lensNameT = 2.2; };
  UI.toast = function (msg, ms) { const t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(UI._tt); UI._tt = setTimeout(() => t.hidden = true, ms || 2200); };
  UI.flash = function (msg) { UI.toast(msg, 1800); return TT.wait(1500); };
  UI.chapterCard = function (ch) {
    return new Promise(res => {
      if (!ch || (TT.qa && TT.qa.fast)) return res();
      const c = $("#chapter"); c.hidden = false;
      c.innerHTML = `<div class="band"><div class="k">${esc(ch.district.toUpperCase())}</div><h2>${esc(ch.title)}</h2><p>${esc(ch.summary)}</p></div>`;
      Sfx.play("gate");
      setTimeout(() => { c.hidden = true; res(); }, 2900);
    });
  };
  UI.lensAward = function (L, noteId) {
    return new Promise(res => {
      if (TT.qa && TT.qa.fast) return res();
      awardOpen = true; busy();
      const a = $("#award"); a.hidden = false;
      const note = noteId && D.NOTES[noteId];
      a.innerHTML = `<div class="card"><div class="chip gold">NEW LENS</div><div class="orb" style="--c:${L.color}"></div><h2>${esc(L.name)}</h2><p style="margin:0">${esc(L.desc)}</p>${note ? `<p style="margin:0;font-size:15px">Notebook page recovered: <b>${esc(note.title)}</b></p>` : ""}<button class="btn">Equip lens</button></div>`;
      a.querySelector("button").onclick = () => { a.hidden = true; awardOpen = false; busy(); res(); };
      a.querySelector("button").focus();
    });
  };

  // ---------- Activity HUD ----------
  UI.actbar = function (html) { const b = $("#actbar"); if (html === null) { b.hidden = true; $("#obj").hidden = false; return; } b.innerHTML = html; b.hidden = false; $("#obj").hidden = true; };
  UI.actBtn = function (label, fn) { const b = $("#actBtn"); if (!label) { b.hidden = true; b.onclick = null; return; } b.textContent = label; b.hidden = false; b.onclick = fn; };
  UI.loop = function (steps, cur) { const l = $("#loop"); if (!steps) { l.hidden = true; return; } l.hidden = false; l.innerHTML = `<div class="chip" style="margin-bottom:6px">THE LOOP</div><ol>${steps.map((s, i) => `<li class="${i < cur ? "done" : i === cur ? "on" : ""}">${esc(s)}</li>`).join("")}</ol>`; };

  // ---------- Per-frame labels ----------
  const pool = new Map();
  function tagFor(key, cls) { let e = pool.get(key); if (!e) { e = el("div", cls); $("#labels").appendChild(e); pool.set(key, e); } e.className = cls; e._seen = true; return e; }
  UI.frame = function (dt) {
    if (lensNameT > 0) { lensNameT -= dt; if (lensNameT <= 0) $("#lensName").style.opacity = 0; }
    pool.forEach(e => e._seen = false);
    if (TT.started) {
      const P = TT.player;
      // NPC names + lens readings
      for (const id in TT.ents) {
        const e = TT.ents[id]; if (!e.sprite.visible || e.auto) continue;
        const d = Math.hypot(e.x - P.x, e.z - P.z);
        const quest = TT.target === e;
        if (d < 6 || quest) {
          const p = TT.project(e.x, 1.75, e.z); if (!p.front) continue;
          const t = tagFor("n:" + id, "tag" + (quest ? " quest" : ""));
          t.textContent = (quest ? "! " : "") + D.SPEAKERS[id].name; t.style.left = p.x + "px"; t.style.top = p.y + "px";
          if (TT.lens !== "seeing" && e.def && e.def.lens && e.def.lens[TT.lens] && d < 5 && !TT.uiOpen) {
            const q = TT.project(e.x, 2.35, e.z); const lt = tagFor("l:" + id, "ltag"); lt.textContent = e.def.lens[TT.lens]; lt.style.left = q.x + "px"; lt.style.top = (q.y - 6) + "px";
          }
        }
      }
      for (const L of TT.labels) {
        const p = TT.project(L.x, L.y, L.z); if (!p.front) continue;
        const t = tagFor("a:" + L.key, L.cls || "ptag"); if (t._html !== L.html) { t.innerHTML = L.html; t._html = L.html; } t.style.left = p.x + "px"; t.style.top = p.y + "px";
      }
      // prompt
      const pr = $("#prompt");
      const n = !TT.uiOpen && !(TT.act && TT.act.noPrompt) ? TT.nearest() : null;
      const actPrompt = TT.act && TT.act.prompt ? TT.act.prompt() : null;
      if (actPrompt && !TT.uiOpen) { pr.innerHTML = `<kbd class="kb-only">E</kbd>${esc(actPrompt)}`; pr.hidden = false; }
      else if (n) { const q = TT.Quest.step(); const isQ = q && q.t === "talk" && q.npc === n.id; pr.innerHTML = `<kbd class="kb-only">E</kbd>${isQ ? "Talk to " : "Chat with "}${esc(D.SPEAKERS[n.id].name)}`; pr.hidden = false; }
      else pr.hidden = true;
      // off-screen arrow
      const ar = $("#arrow");
      if (TT.target && !TT.uiOpen) {
        const p = TT.project(TT.target.x, 0.8, TT.target.z), W = innerWidth, H = innerHeight, m = 46;
        if (p.x < m || p.x > W - m || p.y < m + 40 || p.y > H - m - 60 || !p.front) {
          const cx = W / 2, cy = H / 2; let dx = p.x - cx, dy = p.y - cy; if (!p.front) { dx = -dx; dy = -dy; }
          const s = Math.min((W / 2 - m) / Math.abs(dx || 1), (H / 2 - m - 50) / Math.abs(dy || 1));
          ar.style.left = (cx + dx * s) + "px"; ar.style.top = (cy + dy * s) + "px"; ar.style.transform = `rotate(${Math.atan2(dy, dx) + Math.PI / 2}rad)`; ar.hidden = false;
        } else ar.hidden = true;
      } else ar.hidden = true;
    }
    pool.forEach((e, k) => { if (!e._seen) { e.remove(); pool.delete(k); } });
  };

  // ---------- Notebook ----------
  UI.notebook = function (startId) {
    const ids = ["theory", "contract", "marx", "behavior", "systems", "modern", "rational", "finale"];
    const where = { theory: "the Crossroad", contract: "Contract Island", marx: "Bakery Street", behavior: "the Polling School", systems: "the Black Box", modern: "Tower Town", rational: "Calculator Market", finale: "the last battle" };
    const wrap = el("div");
    const tabs = el("div", "tabs"), page = el("div", "page");
    wrap.append(tabs, page);
    let cur = startId || ids.filter(i => TT.st.notes.includes(i)).pop() || "theory";
    function render() {
      tabs.innerHTML = "";
      ids.forEach((id, i) => {
        const has = TT.st.notes.includes(id), N = D.NOTES[id];
        const b = el("button", id === cur ? "on" : "", has ? esc(N.lo + " · " + N.title.split(" (")[0]) : "?? Missing page");
        b.disabled = !has; b.onclick = () => { cur = id; render(); }; tabs.appendChild(b);
      });
      const N = D.NOTES[cur];
      if (!TT.st.notes.includes(cur)) { page.innerHTML = `<p class="intro">This page is still with Si Serabut. Find it in ${where[cur]}.</p>`; return; }
      const media = N.fig ? `<div class="fig">${UI.fig(N.fig)}</div>` : N.img ? "" : "";
      page.innerHTML = `<h3>${esc(N.title)}</h3><span class="chip maroon">LO ${esc(N.lo)}</span>
        <div class="two"><div><h4>KEY POINTS FROM THE SLIDES</h4><ul>${N.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
        ${N.examples.length ? `<h4>EXAMPLES FROM CLASS</h4><ul>${N.examples.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}</div><div class="side">${media}</div></div>`;
      if (N.img && TT.imgs[N.img]) { const c = cloneCanvas(UI.photoCanvas(N.img, 120)); c.className = "photo"; page.querySelector(".side").appendChild(c); const cr = TT.credits[N.img]; page.querySelector(".side").appendChild(el("div", "why", `${esc(cr.title)} · ${esc(cr.author)} · ${esc(cr.license)}`)); }
    }
    render();
    UI.openPanel({ title: "Mr. Confuse's Notebook", body: wrap, closable: true });
  };

  // ---------- Story map ----------
  UI.storyMap = function (fromTitle) {
    const wrap = el("div");
    wrap.appendChild(el("p", "intro", "The story flow. Each district teaches one theory with its own mechanic and adds a lens to your Theory Lens. The finale asks you to pick the right lens for real situations."));
    const flow = el("div", "flow");
    const mechNames = { observers: "Spot it on a real KL photo", updown: "Sort: bottom-up or top-down", govgov: "Sort: government or governance", swamp: "Data Swamp (walk & collect)", assembly: "Island assembly vote", contract_order: "Order the 3 elements", thinkers: "Who said it?", tnc: "The terms & conditions trap", scramble: "State-of-nature scramble", zeitgeist: "Sort the Zeitgeist", classes: "Sort the classes", bakery: "Bake & find the surplus", france: "Order France's history", critics: "Spot Marx's weaknesses", observe: "Words vs actions counter", limits: "What counting can't see", blackbox: "Carry the feedback loop", modloop: "Order the modified model", nation: "Grow-the-nation sim", apply: "Apply it: GST, KLCC, Taiwan", calculus: "Voter calculus", coalition: "Coalition bargaining", evaluate: "Strengths vs weaknesses", boss: "Boss: pick the lens ×12" };
    D.CH.forEach((ch, i) => {
      if (i === 1) flow.appendChild(el("div", "group", "CLASSIC THEORIES"));
      if (i === 3) flow.appendChild(el("div", "group", "CONTEMPORARY THEORIES"));
      if (i === 7) flow.appendChild(el("div", "group", "PUT IT ALL TOGETHER"));
      const done = TT.st.ch > i, cur = TT.st.ch === i && TT.started, locked = !done && !cur && TT.started;
      const L = ch.lens && D.LENSES.find(l => l.id === ch.lens);
      const mech = ch.steps.filter(s => s.t === "game" || s.t === "act").map(s => mechNames[s.id] || s.id);
      const node = el("div", "node" + (cur ? " cur" : "") + (locked ? " locked" : ""));
      node.innerHTML = `<div class="rail"><div class="dot" style="--c:${L ? L.color : "#8e2440"}">${done ? "✓" : i === 0 ? "P" : i === 7 ? "F" : i}</div>${i < D.CH.length - 1 ? '<div class="line"></div>' : ""}</div>
        <div class="box"><h3>${esc(ch.title)}</h3><div class="meta">${esc(ch.district.toUpperCase())} · LO ${esc(ch.lo)}${L ? " · REWARD: " + esc(L.name.toUpperCase()) : ""}</div>
        <div>${esc(ch.summary)}</div><div class="mech">${mech.map(m => `<span>${esc(m)}</span>`).join("")}</div></div>`;
      flow.appendChild(node);
    });
    wrap.appendChild(flow);
    UI.openPanel({ title: "Story Map", body: wrap, closable: true });
  };

  UI.creditsPanel = function () {
    const ul = el("ul", "credits");
    for (const k in TT.credits) { const c = TT.credits[k]; ul.appendChild(el("li", "", `<b>${esc(c.title)}</b>: ${esc(c.author)} · ${esc(c.license)} · <a href="${esc(c.source)}" target="_blank" rel="noopener">Wikimedia Commons</a>`)); }
    const w = el("div"); w.appendChild(el("p", "intro", "Real pictures come from Wikimedia Commons and are shown pixelated in the game; tap “See real photo” to view the original. Content follows the TPAD 2313 Topic 2 slides (Political Theory: Ways of Looking at Politics) and examples from class. Fonts: Pixelify Sans and Silkscreen (Google Fonts). Everything else is drawn in code."));
    w.appendChild(ul);
    UI.openPanel({ title: "Credits", body: w, closable: true });
  };

  UI.menu = function () {
    const w = el("div"); w.style.display = "grid"; w.style.gap = "10px";
    const mk = (t, f, cls) => { const b = el("button", "btn " + (cls || "ghost"), t); b.onclick = f; w.appendChild(b); };
    w.appendChild(el("p", "intro", "Controls: WASD or arrow keys (or click/tap the ground) to walk. E or Space to talk and act. Q or 1–7 to switch lenses. N notebook, M story map."));
    mk("Resume", () => UI.closePanel(), "");
    mk("Story map", () => { UI.closePanel(); UI.storyMap(); });
    mk("Notebook", () => { UI.closePanel(); UI.notebook(); });
    mk("Picture credits", () => { UI.closePanel(); UI.creditsPanel(); });
    mk("Restart from the beginning", () => { w.innerHTML = ""; w.appendChild(el("p", "intro", "Start over? Your lenses and notebook pages will be reset.")); mk("Yes, start over", () => { TT.clearSave(); location.reload(); }, "dark"); mk("Keep playing", () => UI.closePanel()); });
    UI.openPanel({ title: "Menu", body: w, closable: true });
  };

  // ---------- Ending ----------
  UI.ending = function () {
    Sfx.play("win");
    const s = TT.st.score, pct = s.total ? Math.round(100 * s.right / s.total) : 100;
    const mins = Math.max(1, Math.round((Date.now() - (TT.st.started || Date.now())) / 60000));
    const w = el("div"); w.id = "ending";
    w.innerHTML = `<p class="intro">Si Serabut folded into a tidy notebook. Mr. Confuse is calm, and you can now look at politics through six theories, knowing each one explains only part of the story.</p>
      <div class="stats"><div class="stat"><b>${TT.st.lenses.length}/7</b>lenses</div><div class="stat"><b>${pct}%</b>first-try answers</div><div class="stat"><b>${TT.st.notes.length}/8</b>notebook pages</div><div class="stat"><b>${mins} min</b>played</div></div>
      <h4 style="font-family:var(--f-label);font-size:12px;color:var(--maroon);margin:12px 0 6px">LEARNING OUTCOMES COVERED</h4>
      <div class="lolist">${["2.1 Define the concept of political theories", "2.2 Contrast the Contractualists' state of nature", "2.3 Identify the weaknesses in Marx's theory", "2.4 Explain the philosophical basis of behavioralism", "2.5 Observe the relationships in system theory", "2.6 Apply modernization theory to current situations", "2.7 Evaluate the strengths and weaknesses of rational-choice theory"].map(t => `<div>${esc(t)}</div>`).join("")}</div>`;
    const f = el("div"); f.style.display = "flex"; f.style.gap = "10px"; f.style.flexWrap = "wrap";
    const b1 = el("button", "btn ghost", "Open notebook"); b1.onclick = () => { UI.closePanel(); UI.notebook("finale"); };
    const b2 = el("button", "btn ghost", "Story map"); b2.onclick = () => { UI.closePanel(); UI.storyMap(); };
    const b3 = el("button", "btn", "Keep exploring"); b3.onclick = () => UI.closePanel();
    f.append(b1, b2, b3);
    UI.openPanel({ title: "Theory Town is calm again", body: w, footer: f, closable: true });
  };

  // ---------- Title ----------
  function title() {
    const t = $("#title"); t.hidden = false;
    const save = TT.loadSave();
    let pick = 0;
    t.innerHTML = `<div class="inner"><div class="eyebrow">TPAD 2313 · TOPIC 2 · POLITICAL THEORY</div><h1>Theory<br>Town</h1>
      <div class="sub">Ways of looking at politics. Mr. Confuse is drowning in notes. Collect six theory lenses and beat Si Serabut.</div>
      <div><div class="eyebrow" style="margin-bottom:8px">CHOOSE YOUR STUDENT</div><div class="picker" id="picker"></div></div>
      <div class="row" id="trow"></div>
      <div class="note kb-only">WASD or arrows to walk, or click the ground. E to talk. Q to switch lens. N notebook, M story map.</div>
      <div class="note">About 25 to 35 minutes. Progress saves in this browser.</div></div>`;
    const picker = t.querySelector("#picker");
    const looks = [
      { skin: "#c68a5e", hair: "#8e2440", style: "short", shirt: "#f2c14e", pants: "#2e3550", acc: ["tudung"] },
      { skin: "#b97a4e", hair: "#1a1a1a", style: "short", shirt: "#8e2440", pants: "#2e3550", acc: ["cap"] }
    ];
    looks.forEach((lk, i) => {
      const b = el("button", i === pick ? "sel" : ""); const c = PX.character(lk).frames[0]; const cc = PX.canvas(16, 24); cc.getContext("2d").drawImage(c, 0, 0); b.appendChild(cc); b.appendChild(el("span", "", i ? "Student B" : "Student A"));
      b.setAttribute("aria-label", "Choose student " + (i ? "B" : "A"));
      b.onclick = () => { pick = i; [...picker.children].forEach((x, j) => x.classList.toggle("sel", j === i)); };
      picker.appendChild(b);
    });
    const row = t.querySelector("#trow");
    const go = (s) => { Sfx.unlock(); t.hidden = true; if (s) s.look = s.look || 0; TT.start(s); };
    if (save && save.ch > 0 || save && save.step > 0) {
      const c = el("button", "btn", "Continue"); c.onclick = () => go(save); row.appendChild(c);
      picker.parentElement.hidden = true;
    }
    const n = el("button", save ? "btn ghost" : "btn", "New game"); n.onclick = () => {
      if (save && !n.dataset.sure) { n.dataset.sure = "1"; n.textContent = "Start over? Tap again"; return; }
      TT.clearSave(); const s = TT.fresh(); s.look = pick; picker.parentElement.hidden = false; go(s);
    };
    row.appendChild(n);
    const m = el("button", "btn ghost", "Story map"); m.onclick = () => UI.storyMap(true); row.appendChild(m);
    const cr = el("button", "btn ghost", "Credits"); cr.onclick = () => UI.creditsPanel(); row.appendChild(cr);
    (row.querySelector(".btn") || n).focus();
  }

  // ---------- Init ----------
  UI.init = function () {
    D = TT.D;
    $("#loading").remove();
    $("#bNotes").onclick = () => { if (!TT.uiOpen) UI.notebook(); };
    $("#bMap").onclick = () => { if (!TT.uiOpen) UI.storyMap(); };
    $("#bMenu").onclick = () => { if (!TT.uiOpen) UI.menu(); };
    $("#bSound").onclick = () => { Sfx.unlock(); const on = Sfx.toggle(); $("#sw").style.display = on ? "" : "none"; };
    $("#aBtn").onclick = () => { if (dlgKey) dlgKey("e"); else if (!TT.uiOpen) TT.action(); };
    $("#veil").addEventListener("click", e => { if (e.target.id === "veil" && panelClosable) UI.closePanel(); });
    // joystick
    const joy = $("#joy"), knob = joy.querySelector("b");
    let jid = null;
    const setJ = (e) => { const r = joy.getBoundingClientRect(); let dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2); const m = Math.hypot(dx, dy), R = r.width / 2 - 10; if (m > R) { dx *= R / m; dy *= R / m; } knob.style.transform = `translate(${dx}px,${dy}px)`; TT.joy.x = dx / R; TT.joy.z = dy / R; };
    joy.addEventListener("pointerdown", e => { jid = e.pointerId; joy.setPointerCapture(jid); UI.joyActive = true; Sfx.unlock(); setJ(e); });
    joy.addEventListener("pointermove", e => { if (e.pointerId === jid) setJ(e); });
    const endJ = e => { if (e.pointerId !== jid) return; jid = null; UI.joyActive = false; TT.joy.x = TT.joy.z = 0; knob.style.transform = ""; };
    joy.addEventListener("pointerup", endJ); joy.addEventListener("pointercancel", endJ);
    document.addEventListener("pointerdown", () => Sfx.unlock(), { once: true });
    renderLensBar();
    title();
  };
})();
