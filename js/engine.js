/* Desk game engine shared by every chapter. Each chapter supplies its rounds in its own file (window.GAMES[id]). */
(function () {
  "use strict";

  const E = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- Pixel art ----------
  const PALS = [["#c8403a", "#f6efd9", "#1b1424"], ["#2f9c95", "#f2c14e", "#1b1424"], ["#3b5ba5", "#f6efd9", "#c8403a"], ["#3a9a4a", "#f6efd9", "#f2c14e"], ["#8e2440", "#f2c14e", "#f6efd9"], ["#e08a3c", "#1b1424", "#f6efd9"]];
  function flag(name) {
    let h = 0; for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const p = PALS[h % PALS.length], v = (h >> 4) % 3;
    const star = `<path d="M9 3h2v2h2v2h-2v2H9V7H7V5h2z" fill="${p[1]}"/>`;
    const body = v === 0 ? `<rect width="30" height="7" fill="${p[0]}"/><rect y="7" width="30" height="6" fill="${p[1]}"/><rect y="13" width="30" height="7" fill="${p[0]}"/><path d="M13 8h4v4h-4z" fill="${p[2]}"/>`
      : v === 1 ? `<rect width="30" height="20" fill="${p[1]}"/><rect width="10" height="20" fill="${p[0]}"/><rect x="20" width="10" height="20" fill="${p[2]}"/>`
      : `<rect width="30" height="20" fill="${p[0]}"/><rect width="14" height="11" fill="${p[2]}"/>${star}<rect y="14" width="30" height="3" fill="${p[1]}"/>`;
    return `<svg viewBox="0 0 30 20" shape-rendering="crispEdges" aria-hidden="true">${body}</svg>`;
  }
  const BOSS = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M4 2h8v1h1v5h-1v2H4V8H3V3h1z" fill="#2b2238"/><path d="M5 4h6v5H5z" fill="#e9b48a"/><path d="M6 5h1v1H6zM9 5h1v1H9z" fill="#1b1424"/><path d="M7 7h2v1H7z" fill="#8e2440"/><path d="M4 10h8v5H4z" fill="#2f9c95"/><path d="M7 10h2v3H7z" fill="#f2c14e"/><path d="M3 11h1v4H3zM12 11h1v4h-1z" fill="#2f9c95"/></svg>`;

  // ---------- Audio ----------
  let ac = null, muted = false;
  function beep(f, d, type) {
    if (muted) return;
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(); o.type = type || "square"; o.frequency.value = f; g.gain.value = .05; g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + d); o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + d); } catch (e) { /* no audio */ }
  }
  const sfx = { ok: () => { beep(660, .08); setTimeout(() => beep(990, .12), 80); }, no: () => beep(140, .25, "sawtooth"), stamp: () => beep(90, .1, "triangle") };

  // ---------- Game ----------
  function mount(root, save, best, cfg) {
    const ROUNDS = cfg.rounds, MAXS = ROUNDS.length * 3, HOST = cfg.host || {};
    let ri = 0, ii = 0, deck = [], score = 0, streak = 0, right = 0, hearts = 3, results = [], locked = false, keyFn = null;

    root.innerHTML = `<div class="gd ${cfg.theme || ""}"><div class="gd-hud"><span class="gd-round"></span><span class="gd-meter"><b></b></span><span class="gd-score">0</span><button class="gd-mute" aria-label="Sound">♪</button></div><div class="gd-stage"></div></div>`;
    const stage = root.querySelector(".gd-stage"), hud = root.querySelector(".gd-hud");
    hud.querySelector(".gd-mute").onclick = (e) => { muted = !muted; e.currentTarget.classList.toggle("off", muted); };
    document.addEventListener("keydown", onKey);
    function onKey(e) { if (!root.isConnected) { document.removeEventListener("keydown", onKey); return; } if (keyFn) keyFn(e); }

    function setHud() {
      const R = ROUNDS[ri];
      hud.querySelector(".gd-round").textContent = R ? `${R.tag} · ${R.title}` : "Results";
      hud.querySelector(".gd-score").textContent = score;
      hud.querySelector(".gd-meter b").style.width = R ? (100 * ii / deck.length || 0) + "%" : "100%";
    }
    function talk(text, btn, extra) {
      stage.innerHTML = `<div class="gd-talk"><div class="gd-boss">${HOST.svg || BOSS}</div><div class="gd-bubble"><div class="gd-who">${E(HOST.name || "Puan Daulat · Head of Recognition")}</div><p>${text}</p>${extra || ""}<button class="btn gd-go">${btn}</button></div></div>`;
      const go = stage.querySelector(".gd-go"); go.focus({ preventScroll: true });
      return go;
    }

    function title() {
      ri = 0; score = 0; results = [];
      hud.hidden = true;
      const b = best ? `<p class="gd-best">Your best: ${best.score} points · ${"★".repeat(best.stars)}${"☆".repeat(MAXS - best.stars)}</p>` : "";
      talk(E(cfg.intro), E(cfg.start || "Start"), b).onclick = () => { hud.hidden = false; startRound(); };
      keyFn = (e) => { if (e.key === "Enter") stage.querySelector(".gd-go").click(); };
    }

    function startRound() {
      const R = ROUNDS[ri];
      deck = R.kind === "dossier" || R.kind === "exam" ? R.items.slice() : shuffle(R.items).slice(0, R.kind === "sort" && R.items.length > 10 ? 10 : R.items.length);
      if (R.kind === "dossier") deck = shuffle(deck);
      ii = 0; right = 0; streak = 0; hearts = 3;
      setHud();
      talk(`<b>${E(R.tag)}: ${E(R.title)}.</b> ${E(R.brief)}`, E(cfg.first || "Begin")).onclick = next;
    }

    function next() {
      setHud();
      if (ii >= deck.length || (ROUNDS[ri].kind === "exam" && hearts <= 0)) return endRound();
      const R = ROUNDS[ri], it = deck[ii];
      locked = false;
      if (R.kind === "dossier") dossier(R, it);
      else if (R.kind === "sort") sorter(R, it);
      else exam(R, it);
    }

    function award(ok) {
      if (ok) { streak++; right++; const pts = 100 + Math.min(streak - 1, 5) * 20; score += pts; sfx.ok(); return pts; }
      streak = 0; sfx.no(); return 0;
    }
    function feedback(ok, pts, why, correctLabel) {
      const fb = document.createElement("div");
      fb.className = "gd-fb " + (ok ? "yes" : "no");
      fb.innerHTML = `<b>${ok ? `Correct · +${pts}${streak > 1 ? ` · streak ×${streak}` : ""}` : `Not quite. Answer: ${E(correctLabel)}`}</b><p>${E(why)}</p><button class="btn gd-next">${E(cfg.next || "Next")}</button>`;
      stage.querySelector(".gd-work").appendChild(fb);
      const n = fb.querySelector(".gd-next"); n.focus({ preventScroll: true });
      n.onclick = () => { ii++; next(); };
      keyFn = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); n.click(); } };
      hud.querySelector(".gd-score").textContent = score;
      fb.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }

    function dossier(R, it) {
      stage.innerHTML = `<div class="gd-work gd-desk">
        <article class="gd-file"><div class="gd-filehead"><div class="gd-flag">${flag(it.n)}</div><div><div class="gd-lbl">Application ${ii + 1} of ${deck.length}</div><h3>${E(it.n)}</h3></div></div>
        <dl>${R.fields.map((f, k) => `<dt>${E(f)}</dt><dd>${E(it.f[k])}</dd>`).join("")}</dl><div class="gd-mark" hidden></div></article>
        <div class="gd-stamps">${R.opts.map(([k, l], n) => `<button class="gd-stamp ${k === "state" || k === "eff" ? "g" : ""}" data-k="${k}"><kbd>${n + 1}</kbd>${E(l)}</button>`).join("")}</div></div>`;
      const pick = (k) => {
        if (locked) return; locked = true; sfx.stamp();
        const ok = k === it.a, lab = R.opts.find((o) => o[0] === it.a)[1];
        stage.querySelectorAll(".gd-stamp").forEach((b) => { b.disabled = true; if (b.dataset.k === it.a) b.classList.add("right"); else if (b.dataset.k === k) b.classList.add("wrong"); });
        const m = stage.querySelector(".gd-mark"); m.hidden = false; m.className = "gd-mark " + (ok ? "yes" : "no");
        const o = R.opts.find((x) => x[0] === k); m.textContent = o[2] || o[1];
        setTimeout(() => feedback(ok, award(ok), it.why, lab), 380);
      };
      stage.querySelectorAll(".gd-stamp").forEach((b) => b.onclick = () => pick(b.dataset.k));
      keyFn = (e) => { const n = +e.key; if (n >= 1 && n <= R.opts.length) pick(R.opts[n - 1][0]); };
    }

    function sorter(R, it) {
      stage.innerHTML = `<div class="gd-work gd-sort">
        <div class="gd-lbl">Card ${ii + 1} of ${deck.length} · file it in the right drawer</div>
        <div class="gd-card ${it.n.length > 24 ? "long" : ""}">${it.n.length < 24 && cfg.flags !== false ? `<span class="gd-mini">${flag(it.n)}</span>` : ""}<span>${E(it.n)}</span></div>
        <div class="gd-bins b${Math.min(R.bins.length, 5)}">${R.bins.map(([k, l], n) => `<button class="gd-bin" data-k="${k}"><kbd>${n + 1}</kbd><span>${E(l)}</span></button>`).join("")}</div></div>`;
      const pick = (k) => {
        if (locked) return; locked = true;
        const ok = k === it.a, card = stage.querySelector(".gd-card");
        card.classList.add(ok ? "fly" : "shake");
        stage.querySelectorAll(".gd-bin").forEach((b) => { b.disabled = true; if (b.dataset.k === it.a) b.classList.add("right"); else if (b.dataset.k === k) b.classList.add("wrong"); });
        const why = it.why || (R.why && R.why[it.a]) || "";
        setTimeout(() => feedback(ok, award(ok), why, R.bins.find((b) => b[0] === it.a)[1]), 300);
      };
      stage.querySelectorAll(".gd-bin").forEach((b) => b.onclick = () => pick(b.dataset.k));
      keyFn = (e) => { const n = +e.key; if (n >= 1 && n <= R.bins.length) pick(R.bins[n - 1][0]); };
    }

    function exam(R, it) {
      const order = shuffle(it.a.map((t, k) => k));
      stage.innerHTML = `<div class="gd-work gd-exam"><div class="gd-hearts" aria-label="${hearts} hearts left">${"♥".repeat(hearts)}<s>${"♥".repeat(3 - hearts)}</s></div>
        <div class="gd-lbl">Question ${ii + 1} of ${deck.length}</div><h3 class="gd-q">${E(it.q)}</h3>
        <div class="gd-opts">${order.map((k, n) => `<button class="gd-opt" data-k="${k}"><kbd>${n + 1}</kbd>${E(it.a[k])}</button>`).join("")}</div></div>`;
      const pick = (k) => {
        if (locked) return; locked = true;
        const ok = k === it.c; if (!ok) hearts--;
        stage.querySelectorAll(".gd-opt").forEach((b) => { b.disabled = true; if (+b.dataset.k === it.c) b.classList.add("right"); else if (+b.dataset.k === k) b.classList.add("wrong"); });
        stage.querySelector(".gd-hearts").innerHTML = "♥".repeat(Math.max(hearts, 0)) + `<s>${"♥".repeat(3 - Math.max(hearts, 0))}</s>`;
        feedback(ok, award(ok), it.why, it.a[it.c]);
      };
      stage.querySelectorAll(".gd-opt").forEach((b) => b.onclick = () => pick(+b.dataset.k));
      keyFn = (e) => { const n = +e.key; if (n >= 1 && n <= order.length) pick(order[n - 1]); };
    }

    function endRound() {
      const R = ROUNDS[ri], total = deck.length, pct = right / total;
      const stars = pct >= .9 ? 3 : pct >= .7 ? 2 : pct >= .4 ? 1 : 0;
      const failedExam = R.kind === "exam" && hearts <= 0;
      results[ri] = { right, total: failedExam ? R.items.length : total, stars: failedExam ? Math.min(stars, 1) : stars };
      ii = deck.length; setHud();
      const st = results[ri].stars;
      const line = failedExam ? "Out of hearts. Read the notes for the questions you missed, then come back for the exam." : st === 3 ? "Flawless filing. The minister will hear about this." : st === 2 ? "Solid work. A few files went to the wrong drawer." : "We'll need to review that one. The notes will help.";
      const last = ri === ROUNDS.length - 1;
      talk(`<b>${E(R.title)} done.</b> ${right} of ${results[ri].total} correct. ${line}`, last ? "See my shift report" : "Next round", `<div class="gd-stars">${"★".repeat(st)}<s>${"☆".repeat(3 - st)}</s></div>`).onclick = () => { if (last) report(); else { ri++; startRound(); } };
      keyFn = (e) => { if (e.key === "Enter") stage.querySelector(".gd-go").click(); };
    }

    function report() {
      ri = ROUNDS.length; setHud();
      const stars = results.reduce((s, r) => s + (r ? r.stars : 0), 0);
      const isBest = !best || score > best.score;
      if (isBest) best = { score, stars };
      save({ score, stars, isBest });
      const rows = ROUNDS.map((R, k) => `<tr><td>${E(R.tag)} · ${E(R.title)}</td><td class="n">${results[k].right}/${results[k].total}</td><td class="n st">${"★".repeat(results[k].stars)}<s>${"☆".repeat(3 - results[k].stars)}</s></td></tr>`).join("");
      stage.innerHTML = `<div class="gd-work gd-report"><div class="gd-lbl">Shift report</div><h3>${score} points · ${stars} of ${MAXS} stars${isBest ? " · new best" : ""}</h3>
        <table><tbody>${rows}</tbody></table><div class="gd-row"><button class="btn gd-again">${E(cfg.again || "Play again")}</button><a class="btn ghost" href="#${cfg.chapter}-notes">Back to the notes</a></div></div>`;
      stage.querySelector(".gd-again").onclick = title;
      keyFn = null;
    }

    title();
  }

  window.DeskGame = { mount };
  window.GAMES = window.GAMES || {};
})();
