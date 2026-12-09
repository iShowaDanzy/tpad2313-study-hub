/* Theory Town · mini-game kit. Games.open(id) → Promise that resolves when the player finishes. */
(function () {
  "use strict";
  const el = (t, c, h) => UI.el(t, c, h), esc = s => UI.esc(s);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const Games = window.Games = {};
  const lo = () => { const c = TT.Quest.ch(); return c ? c.lo.split(" ")[0] : ""; };
  function finishFooter(text, label, done) {
    const f = el("div"); f.style.cssText = "display:flex;gap:10px;align-items:center;width:100%;flex-wrap:wrap";
    const g = el("div", "grow", esc(text || "")); const b = el("button", "btn", label || "Continue");
    b.onclick = done; f.append(g, b); setTimeout(() => b.focus(), 50); return { f, g, b };
  }
  function thinkerCanvas(key) { const src = UI.photoCanvas(key, 40), s = Math.min(src.width, src.height); const c = PX.canvas(24, 24); c.getContext("2d").drawImage(src, (src.width - s) / 2 + s * .12, s * .04, s * .76, s * .76, 0, 0, 24, 24); return c; }

  Games.open = function (id) {
    const G = TT.D.GAMES[id];
    if (TT.qa && TT.qa.autoGames) { TT.qa.log.push("game:" + id); return Promise.resolve(); }
    return new Promise(resolve => {
      const done = () => { UI.closePanel(); resolve(); };
      const fn = { spot, sort, order, multi, quiz, assembly, tnc, bakery, nation, calculus, coalition, boss }[G.type];
      fn(G, done);
    });
  };

  // ---------- spot: find what each observer notices on a real photo ----------
  function spot(G, done) {
    const cr = TT.credits[G.img];
    const body = el("div");
    body.appendChild(el("p", "intro", esc(G.intro)));
    const who = el("div", "who"); const pic = el("div", "spot"); const img = new Image(); img.src = cr.file; img.alt = cr.desc; img.draggable = false; pic.appendChild(img);
    const list = el("div", "spotlist");
    const credit = el("div", "why", `Photo: ${esc(cr.desc)} · ${esc(cr.author)} · ${esc(cr.license)}`);
    body.append(who, pic, list, credit);
    const { f, g, b } = finishFooter("", "Next observer", next); b.disabled = true;
    UI.openPanel({ title: G.title, lo: lo(), body, footer: f });
    let r = -1, found, misses;
    function next() {
      r++;
      if (r >= G.rounds.length) { g.textContent = G.outro; b.textContent = "Continue"; b.onclick = done; b.disabled = false; return; }
      const R = G.rounds[r]; found = new Set(); misses = 0;
      who.innerHTML = ""; const pc = UI.portrait(R.who); if (pc) who.appendChild(pc); who.appendChild(el("div", "", `<b>${esc(R.ask)}</b><div class="why">Tap each numbered circle on the photo to see what ${esc(TT.D.SPEAKERS[R.who].name)} notices. Round ${r + 1} of ${G.rounds.length}</div>`));
      pic.querySelectorAll(".ring").forEach(x => x.remove());
      list.innerHTML = R.spots.map((s, i) => `<div>Circle ${i + 1}: ???</div>`).join("");
      R.spots.forEach((s, i) => { const h = el("div", "ring hint", `<b>${i + 1}</b>`); h.style.left = s.x * 100 + "%"; h.style.top = s.y * 100 + "%"; h.dataset.i = i; pic.appendChild(h); });
      b.disabled = true; g.textContent = "";
    }
    pic.addEventListener("click", e => {
      if (r < 0 || r >= G.rounds.length) return;
      const R = G.rounds[r], rect = img.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width, y = (e.clientY - rect.top) / rect.height, asp = rect.height / rect.width;
      const near = (s) => Math.hypot(s.x - x, (s.y - y) * asp) < 0.075;
      const hitI = R.spots.findIndex((s, i) => !found.has(i) && near(s));
      if (hitI >= 0) {
        found.add(hitI); Sfx.play("ok");
        const hint = pic.querySelector(`.ring.hint[data-i="${hitI}"]`); if (hint) { hint.classList.remove("hint"); hint.innerHTML = "<b>✓</b>"; }
        list.children[hitI].textContent = `Circle ${hitI + 1}: ${R.spots[hitI].label}`; list.children[hitI].className = "got";
        if (found.size === R.spots.length) { TT.mark(misses <= 2); Sfx.play("pick"); b.disabled = false; g.textContent = "All three found."; }
        return;
      }
      for (const [k, O] of G.rounds.entries()) if (k !== r) for (const s of O.spots) if (near(s)) { misses++; Sfx.play("no"); g.textContent = `“${s.label}”: that's what ${TT.D.SPEAKERS[O.who].name} would notice. Look through ${TT.D.SPEAKERS[R.who].name}'s eyes.`; return; }
      misses++; const p = el("div", "ping"); p.style.left = x * 100 + "%"; p.style.top = y * 100 + "%"; pic.appendChild(p); setTimeout(() => p.remove(), 900);
    });
    next();
  }

  // ---------- sort: tap an item, then tap its bin ----------
  function sort(G, done) {
    const body = el("div", "sortwrap");
    body.appendChild(el("p", "intro", esc(G.intro)));
    if (G.fig) body.appendChild(el("div", "fig", UI.fig(G.fig)));
    const pool = el("div", "pool"), bins = el("div", "bins");
    const fb = el("div", "why", "Tap a card, then tap the box it belongs in.");
    body.append(pool, fb, bins);
    const { f, g, b } = finishFooter("", "Continue", done); b.disabled = true;
    UI.openPanel({ title: G.title, lo: lo(), body, footer: f });
    let sel = null, left = G.items.length;
    const binEls = {};
    G.bins.forEach(B => {
      const be = el("button", "bin");
      const h = el("h3"); if (B.img && TT.imgs[B.img]) h.appendChild(thinkerCanvas(B.img)); h.appendChild(document.createTextNode(B.label));
      be.appendChild(h); if (B.sub) be.appendChild(el("div", "sub", esc(B.sub.toUpperCase())));
      be.onclick = () => place(B.id); binEls[B.id] = be; bins.appendChild(be);
    });
    shuffle(G.items).forEach(it => {
      const ie = el("button", "item", esc(it.t)); ie._it = it; ie._first = true;
      ie.onclick = () => { if (ie.classList.contains("ok")) return; pool.querySelectorAll(".item").forEach(x => x.classList.remove("sel")); ie.classList.add("sel"); sel = ie; Sfx.play("tick"); };
      ie.draggable = true; ie.addEventListener("dragstart", () => { sel = ie; });
      pool.appendChild(ie);
    });
    Object.entries(binEls).forEach(([id, be]) => { be.addEventListener("dragover", e => e.preventDefault()); be.addEventListener("drop", e => { e.preventDefault(); place(id); }); });
    function place(binId) {
      if (!sel) { fb.textContent = "Pick a card first."; return; }
      const it = sel._it, ie = sel;
      if (it.bin === binId) {
        TT.mark(ie._first); Sfx.play("ok"); ie.classList.remove("sel"); ie.classList.add("ok"); ie.disabled = true; binEls[binId].appendChild(ie); sel = null; left--;
        fb.textContent = "✓ " + it.t;
        if (!left) { Sfx.play("pick"); g.textContent = "All sorted."; b.disabled = false; }
      } else {
        ie._first = false; Sfx.play("no"); ie.classList.add("no"); setTimeout(() => ie.classList.remove("no"), 350);
        const B = G.bins.find(x => x.id === binId);
        fb.textContent = `✗ Not “${B.label}”. ${it.why || "Think again about which side this belongs to."}`;
      }
    }
  }

  // ---------- order: tap cards in the right sequence ----------
  function order(G, done) {
    const body = el("div");
    body.appendChild(el("p", "intro", esc(G.intro)));
    if (G.fig) body.appendChild(el("div", "fig", UI.fig(G.fig)));
    if (G.img) { const c = UI.photoCanvas(G.img, 120); const cc = PX.canvas(c.width, c.height); cc.getContext("2d").drawImage(c, 0, 0); cc.style.cssText = "width:min(320px,100%);image-rendering:pixelated;border:3px solid #1b1424;display:block;margin-bottom:10px"; body.appendChild(cc); }
    const slots = el("div", "order"), pool = el("div", "pool"); pool.style.marginTop = "12px";
    const fb = el("div", "why", "Tap the card that comes next.");
    body.append(slots, fb, pool);
    const { f, g, b } = finishFooter("", "Continue", done); b.disabled = true;
    UI.openPanel({ title: G.title, lo: lo(), body, footer: f });
    const fills = G.items.map((_, i) => { const s = el("div", "slot", `<div class="num">${i + 1}</div><div class="fill"><span>…</span></div>`); slots.appendChild(s); return s.querySelector(".fill"); });
    let k = 0, first = true;
    shuffle(G.items.map((it, i) => ({ it, i }))).forEach(({ it, i }) => {
      const c = el("button", "item", `<b>${esc(it.t)}</b>`);
      c.onclick = () => {
        if (i === k) {
          Sfx.play("ok"); fills[k].innerHTML = `<b>${esc(it.t)}</b><span>${esc(it.d || "")}</span>`; fills[k].style.borderStyle = "solid"; fills[k].style.background = "#e4f2dc"; c.remove(); k++;
          if (k === G.items.length) { TT.mark(first); Sfx.play("pick"); fb.textContent = "✓ In order."; b.disabled = false; g.textContent = "Sequence complete."; }
        } else { first = false; Sfx.play("no"); c.classList.add("no"); setTimeout(() => c.classList.remove("no"), 350); fb.textContent = `✗ “${it.t}” doesn't come at step ${k + 1}.`; }
      };
      pool.appendChild(c);
    });
  }

  // ---------- multi: select all that apply ----------
  function multi(G, done) {
    const body = el("div"); body.appendChild(el("p", "intro", esc(G.intro)));
    const list = el("div"); list.style.cssText = "display:grid;gap:8px"; body.appendChild(list);
    const picked = new Set(); let tries = 0;
    const opts = shuffle(G.options);
    const btns = opts.map((o, i) => { const bt = el("button", "item", esc(o.t)); bt.onclick = () => { if (picked.has(i)) { picked.delete(i); bt.classList.remove("sel"); } else { picked.add(i); bt.classList.add("sel"); } Sfx.play("tick"); }; list.appendChild(bt); return bt; });
    const { f, g, b } = finishFooter("Select every real weakness, then check.", "Check", check);
    UI.openPanel({ title: G.title, lo: lo(), body, footer: f });
    function check() {
      tries++;
      let wrong = 0, missed = 0;
      opts.forEach((o, i) => { const on = picked.has(i); const bt = btns[i]; bt.querySelectorAll(".why").forEach(x => x.remove()); if (on && !o.ok) { wrong++; bt.appendChild(el("div", "why", "✗ " + esc(o.why || "Not a weakness."))); } if (!on && o.ok) missed++; });
      if (!wrong && !missed) {
        TT.mark(tries === 1); Sfx.play("pick");
        opts.forEach((o, i) => { if (o.ok) btns[i].classList.add("ok"); btns[i].disabled = true; });
        g.textContent = "✓ Those are the three weaknesses."; b.textContent = "Continue"; b.onclick = done;
      } else { Sfx.play("no"); g.textContent = `Not quite: ${wrong ? wrong + " wrong pick" + (wrong > 1 ? "s" : "") : ""}${wrong && missed ? ", " : ""}${missed ? missed + " weakness" + (missed > 1 ? "es" : "") + " missed" : ""}. Adjust and check again.`; }
    }
  }

  // ---------- quiz: multiple choice with explanations ----------
  function quiz(G, done) {
    const body = el("div"), { f, g, b } = finishFooter("", "Next", () => next());
    UI.openPanel({ title: G.title, lo: lo(), body, footer: f });
    let i = -1;
    function next() {
      i++; if (i >= G.qs.length) { done(); return; }
      const Q = G.qs[i]; let first = true; b.disabled = true; g.textContent = `Question ${i + 1} of ${G.qs.length}`;
      body.innerHTML = "";
      if (Q.img) { const c = UI.photoCanvas(Q.img, 120); const cc = PX.canvas(c.width, c.height); cc.getContext("2d").drawImage(c, 0, 0); cc.style.cssText = "width:min(300px,100%);image-rendering:pixelated;border:3px solid #1b1424;display:block;margin-bottom:10px"; body.appendChild(cc); const cr = TT.credits[Q.img]; body.appendChild(el("div", "why", `${esc(cr.desc)} · ${esc(cr.author)} · ${esc(cr.license)}`)); }
      body.appendChild(el("p", "intro", `<b>${esc(Q.q)}</b>`));
      const list = el("div"); list.style.cssText = "display:grid;gap:8px"; body.appendChild(list);
      shuffle(Q.options).forEach(o => {
        const bt = el("button", "item", esc(o.t));
        bt.onclick = () => {
          if (b.disabled === false) return;
          if (o.ok) { TT.mark(first); Sfx.play("ok"); bt.classList.add("ok"); list.appendChild(el("div", "fb", "✓ " + esc(Q.why))); b.disabled = false; b.textContent = i === G.qs.length - 1 ? "Continue" : "Next"; b.focus(); }
          else { first = false; Sfx.play("no"); bt.classList.add("no"); bt.disabled = true; }
        };
        list.appendChild(bt);
      });
    }
    next();
  }

  // ---------- assembly: Locke's island vote ----------
  function assembly(G, done) {
    const castLooks = [
      { skin: "#c48a5e", hair: "#3a2a1a", style: "long", shirt: "#7aa36a", pants: "#6a5a3a" }, { skin: "#a8693f", hair: "#1a1a1a", style: "short", shirt: "#d0603a", pants: "#3a3a5a" },
      { skin: "#e0b48a", hair: "#6a3a1a", style: "bun", shirt: "#4a8ab0", pants: "#5a4a3a" }, { skin: "#8a5a3a", hair: "#1a1a1a", style: "curly", shirt: "#e8c04a", pants: "#3a4a3a" },
      { skin: "#c08050", hair: "#2a5a5a", style: "short", shirt: "#9a5ab0", pants: "#3a3a3a", acc: ["tudung"] }, { skin: "#f0c898", hair: "#1a1a1a", style: "short", shirt: "#f2f2f2", pants: "#2a2a5a", acc: ["cap"] },
      { skin: "#b97a4e", hair: "#d8d8d8", style: "short", shirt: "#6a8a5a", pants: "#4a3a2a", acc: ["moustache"] }
    ];
    const rules = [
      { t: "Share the coconuts by taking turns", votes: [1, 1, 1, 1, 0, 1, 1], need: "majority", good: true },
      { t: "Nobody may hit anyone", votes: [1, 1, 1, 1, 1, 1, 1], need: "majority", good: true },
      { t: "The strongest person takes everyone's food", votes: [0, 1, 0, 0, 0, 0, 0], need: "majority", locke: "That takes away people's property. It fails, and it should." },
      { t: "Captain Bossy can change any rule whenever he likes", votes: [0, 0, 1, 0, 0, 1, 0], need: "majority", locke: "Rules at one man's whim are not made by consent." },
      { t: "The rules can only be changed if two-thirds agree", votes: [1, 1, 0, 1, 1, 1, 0], need: "twothirds", good: true },
      { t: "Anyone can be thrown off the island without a hearing", votes: [0, 1, 0, 0, 0, 1, 0], need: "majority", locke: "That takes away liberty. Rejected." }
    ];
    const body = el("div");
    body.appendChild(el("p", "intro", "Seven castaways, one vote each. Ordinary rules need a <b>majority</b> (more than half: 4 of 7). A rule about changing the rules needs <b>two-thirds</b> (5 of 7). Pass the three rules a fair island needs."));
    const voters = el("div", "voters"); body.appendChild(voters);
    const vEls = castLooks.map((lk, i) => { const v = el("div", "voter"); const c = PX.canvas(16, 24); c.getContext("2d").drawImage(PX.character(lk).frames[0], 0, 0); v.appendChild(c); const s = el("span", "v", "…"); v.appendChild(s); voters.appendChild(v); return s; });
    const list = el("div", "rules"); list.style.marginTop = "12px"; body.appendChild(list);
    const say = el("div", "fb"); say.style.display = "none"; body.appendChild(say);
    const { f, g, b } = finishFooter("Passed: 0 of 3 good rules", "Continue", () => quizStep()); b.disabled = true;
    UI.openPanel({ title: G.title, lo: lo(), body, footer: f });
    let passed = 0, busy = false;
    rules.forEach(R => {
      const row = el("div", "rule"); const t = el("div", "", `<div class="t">${esc(R.t)}</div><div class="res">NEEDS ${R.need === "twothirds" ? "TWO-THIRDS (5 OF 7)" : "A MAJORITY (4 OF 7)"}</div>`);
      const pb = el("button", "btn ghost", "Propose"); row.append(t, pb); list.appendChild(row);
      pb.onclick = async () => {
        if (busy) return; busy = true; pb.disabled = true; say.style.display = "none";
        vEls.forEach(v => { v.textContent = "…"; v.className = "v"; });
        let yes = 0;
        for (let i = 0; i < 7; i++) { await TT.wait(170); const y = R.votes[i]; yes += y; vEls[i].textContent = y ? "YES" : "NO"; vEls[i].className = "v " + (y ? "y" : "n"); Sfx.play(y ? "tick" : "blip"); }
        const need = R.need === "twothirds" ? 5 : 4, ok = yes >= need;
        row.classList.add(ok ? "pass" : "fail");
        t.querySelector(".res").textContent = `${yes} OF 7 VOTED YES · ${ok ? "PASSED" : "FAILED"} (${R.need === "twothirds" ? "needed 5" : "needed 4"})`;
        say.style.display = ""; say.className = "fb" + (ok ? "" : " no");
        say.textContent = "Locke: " + (ok ? (R.need === "twothirds" ? `${yes} of 7 is ${Math.round(yes / 7 * 100)}%, above two-thirds (67%). Now nobody can rewrite the rules alone.` : `Made by common consent: ${yes} of 7.`) : R.locke);
        Sfx.play(ok ? "ok" : "no");
        if (ok && R.good) { passed++; g.textContent = `Passed: ${passed} of 3 good rules`; }
        if (passed === 3) { b.disabled = false; g.textContent = "The island has rules made by consent."; }
        busy = false;
      };
    });
    function quizStep() {
      body.innerHTML = ""; b.disabled = true; g.textContent = "One last check";
      body.appendChild(el("p", "intro", "<b>A future rule change gets 4 of 7 votes. Does it pass under your new two-thirds rule?</b>"));
      const opts = [{ t: "No. 4 of 7 is 57%, below two-thirds.", ok: true }, { t: "Yes. 4 of 7 is a majority, that's enough." }];
      let first = true;
      opts.forEach(o => { const bt = el("button", "item", esc(o.t)); bt.style.display = "block"; bt.style.marginBottom = "8px"; bt.onclick = () => { if (o.ok) { TT.mark(first); Sfx.play("ok"); bt.classList.add("ok"); body.appendChild(el("div", "fb", "✓ Right. A majority is enough for ordinary rules, but changing the rules themselves needs a bigger agreement. Malaysia's own constitution works the same way.")); b.disabled = false; b.onclick = done; } else { first = false; Sfx.play("no"); bt.classList.add("no"); bt.disabled = true; } }; body.appendChild(bt); });
    }
  }

  // ---------- tnc: the terms & conditions trap ----------
  function tnc(G, done) {
    const body = el("div");
    body.appendChild(el("p", "intro", "Install IslandGram to keep in touch with the other castaways."));
    const ph = el("div", "phone"), scr = el("div", "scr");
    const terms = ["1. By using IslandGram you agree to be bound by these Terms, the island's rules and any future rules passed by two-thirds of the assembly.", "2. You keep your coconuts (property), your freedom to move around the beach (liberty) and, obviously, your life.", "3. In exchange you agree not to grab other users' coconuts, posts or hammocks.", "4. IslandGram may update these Terms. Updates will be voted on. Captain Bossy may not update them alone.", "5. If IslandGram stops serving its users, users may replace it with something better (see: J. Locke).", "6. Disputes will be settled by the assembly, not by whoever is strongest (see: T. Hobbes, for what happens otherwise).", "7. The rules belong to all users together, not to the app's owner (see: J.-J. Rousseau).", "8. You did not read this far, did you?", "9. If you DID read this far: congratulations. Reading the contract before you sign it is the most political-scientist thing you can do."].map(p => `<p>${esc(p)}</p>`).join("");
    const tx = el("div", "tnc", `<b>IslandGram Terms of Service</b>${terms}`);
    const acc = el("button", "btn acc", "ACCEPT ALL");
    scr.append(tx, acc); ph.appendChild(scr); body.appendChild(ph);
    let read = false; tx.addEventListener("scroll", () => { if (tx.scrollTop + tx.clientHeight > tx.scrollHeight - 10) read = true; });
    UI.openPanel({ title: G.title, lo: lo(), body });
    acc.onclick = () => { Sfx.play(read ? "fanfare" : "ok"); if (read) UI.toast("You actually read the terms. Respect."); done(); };
  }

  // ---------- bakery: produce, then find the surplus value ----------
  function bakery(G, done) {
    const body = el("div");
    const cr = TT.credits.bakery;
    body.appendChild(el("p", "intro", `One shift-hour, sped up to ${G.seconds} seconds. Each tap kneads; two taps make one pastry worth RM${G.price}. Kak Ina is paid <b>RM${G.wage}</b> for the hour, whatever she makes.`));
    const row = el("div", "grid2");
    const left = el("div"); const right = el("div", "calc");
    const big = el("button", "btn", "KNEAD & BAKE"); big.style.cssText = "font-size:24px;padding:18px 24px;width:100%";
    const info = el("div", "", `<div class="meterRow"><span>Time</span><div class="bar"><b id="bkT" style="width:100%;--c:#c8403a"></b></div><span id="bkS">${G.seconds}</span></div><div class="meterRow" style="margin-top:6px"><span>Dough</span><div class="bar"><b id="bkD" style="width:0%;--c:#f2c14e"></b></div><span></span></div>`);
    const tray = el("div"); tray.style.cssText = "display:flex;flex-wrap:wrap;gap:3px;margin-top:10px;min-height:40px";
    left.append(big, info, tray); row.append(left, right); body.appendChild(row);
    body.appendChild(el("div", "why", `Photo used on Bakery Street: ${esc(cr.desc)} · ${esc(cr.author)} · ${esc(cr.license)}`));
    const { f, g, b } = finishFooter("Tap the button (or Space) to start.", "Continue", () => {}); b.disabled = true;
    let n = 0, taps = 0, t0 = 0, running = false, over = false, raf;
    const pastry = () => { const c = PX.canvas(10, 8), x = c.getContext("2d"); x.fillStyle = "#1b1424"; x.fillRect(0, 2, 10, 6); x.fillRect(1, 1, 8, 7); x.fillStyle = "#d8902a"; x.fillRect(1, 3, 8, 4); x.fillRect(2, 2, 6, 5); x.fillStyle = "#f2c14e"; x.fillRect(2, 3, 3, 1); c.style.cssText = "width:30px;image-rendering:pixelated"; return c; };
    function upd() { right.innerHTML = `PASTRIES ....... ${n}<br>VALUE MADE ..... RM${n * G.price}<br>KAK INA'S WAGE . RM${G.wage}<br><span style="color:#f2c14e">THE REST? ..... ???</span>`; }
    upd();
    const tap = () => {
      if (over) return;
      if (!running) { running = true; t0 = performance.now(); loop(); g.textContent = "Go go go!"; }
      taps++; Sfx.play("tick"); document.getElementById("bkD").style.width = (taps % 2 ? 50 : 100) + "%";
      if (taps % 2 === 0) { n++; tray.appendChild(pastry()); Sfx.play("coin"); upd(); }
    };
    big.onclick = tap;
    function loop() {
      const left = Math.max(0, G.seconds - (performance.now() - t0) / 1000);
      document.getElementById("bkT").style.width = (left / G.seconds * 100) + "%"; document.getElementById("bkS").textContent = Math.ceil(left);
      if (left <= 0) { finish(); return; } raf = requestAnimationFrame(loop);
    }
    function finish() {
      over = true; running = false; big.disabled = true; Sfx.play("fanfare");
      let used = n, note = "";
      if (n < 8) { used = 20; note = `<p class="why">That was a slow hour! Kak Ina usually makes 20. We'll use her numbers.</p>`; }
      const value = used * G.price, ingr = used * 2, surplus = value - G.wage - ingr;
      right.innerHTML = `PASTRIES ....... ${used}<br>VALUE MADE ..... RM${value}<br>KAK INA'S WAGE . RM${G.wage}<br>INGREDIENTS .... RM${ingr}<br><span style="color:#f2c14e">TAUKE KEEPS .... ???</span>`;
      const q = el("div"); q.innerHTML = `${note}<p class="intro" style="margin-top:12px"><b>How much does Tauke Lim keep from this one hour of Kak Ina's work?</b></p>`;
      const opts = shuffle([surplus, value - G.wage, value, G.wage]); let first = true;
      const ol = el("div"); ol.style.cssText = "display:flex;gap:8px;flex-wrap:wrap";
      opts.forEach(v => { const bt = el("button", "item", "RM" + v); bt.onclick = () => {
        if (v === surplus) { TT.mark(first); Sfx.play("ok"); bt.classList.add("ok"); [...ol.children].forEach(x => x.disabled = true);
          right.innerHTML = `VALUE MADE ..... RM${value}<br>− WAGE ......... RM${G.wage}<br>= RM${value - G.wage} BEFORE COSTS<br>− INGREDIENTS .. RM${ingr}<br><span style="color:#f2c14e">= SURPLUS ...... RM${surplus}</span>`;
          q.appendChild(el("div", "fb", `✓ RM${surplus}. Kak Ina produced RM${value} of value but was paid RM${G.wage}. After ingredients, RM${surplus} goes to the owner of the means of production. Marx calls it surplus value. Bake 5 or 25: her wage stays RM${G.wage}.`));
          b.disabled = false; b.onclick = done; b.focus();
        } else { first = false; Sfx.play("no"); bt.classList.add("no"); bt.disabled = true; q.querySelector(".fb.no") && q.querySelector(".fb.no").remove(); q.appendChild(el("div", "fb no", v === value - G.wage ? "✗ Close. That's before the ingredients are paid for." : v === value ? "✗ That's all the value made. Kak Ina's wage and the ingredients come out of it first." : "✗ That's Kak Ina's wage, not the owner's share.")); }
      }; ol.appendChild(bt); });
      q.appendChild(ol); body.appendChild(q); g.textContent = "Time's up!";
    }
    UI.openPanel({ title: G.title, lo: lo(), body, footer: f, onKey: k => { if (k === " " || k === "e" || k === "enter") { if (!over) { tap(); return true; } } return false; } });
  }

  // ---------- nation: modernization sim ----------
  function nation(G, done) {
    const DECK = [
      { t: "Semiconductor factories", d: "Export chips to the world.", fx: { e: 2 }, img: "wafer" },
      { t: "World's tallest towers", d: "National branding: the world sees an advanced hub.", fx: { e: 1, c: 1 }, img: "petronas" },
      { t: "Digital tax for everyone", d: "Modern revenue in a cash-heavy society.", fx: { e: 2 }, need: { c: 5 }, fail: "A digital tax hits a cash-dependent society with low financial literacy. Street protests and political backlash!" },
      { t: "Goods and Services Tax", d: "Broad tax, like developed nations.", fx: { e: 2 }, need: { p: 5 }, fail: "People reject the GST: cost-of-living anxiety and distrust in how it will be managed." },
      { t: "Highways and ports", d: "Move goods faster.", fx: { e: 2 } },
      { t: "Tech skills training", d: "Graduates learn the skills industry needs.", fx: { c: 2 } },
      { t: "Financial literacy campaign", d: "Everyone learns to bank, budget and pay online.", fx: { c: 2 } },
      { t: "Universities and research", d: "Ideas and people for the future.", fx: { c: 1, e: 1 } },
      { t: "Anti-corruption agency", d: "Institutions people can trust.", fx: { p: 2 } },
      { t: "Free and fair election reform", d: "Citizens get a real voice.", fx: { p: 2 } },
      { t: "Open budget transparency", d: "Publish where the money goes.", fx: { p: 1, c: 1 } },
      { t: "Voting at 18 (Undi18)", d: "Young people join politics.", fx: { p: 1, c: 1 } }
    ];
    const NAMES = { e: "Economy", c: "Culture & skills", p: "Politics & institutions" }, COLS = { e: "#c9a227", c: "#3fb5c9", p: "#8e2440" };
    const TURMOIL = {
      ec: "Skills gap! 50,000 advanced tech jobs, but youth unemployment rises: graduates lack the training, so firms hire foreign specialists.",
      ep: "A richer middle class wants a say, but institutions haven't changed. Protests fill the streets.",
      ce: "Educated graduates, no industries to work in. Frustration and brain drain.",
      pe: "Big reforms, small economy: promises can't be paid for and support drains away.",
      cp: "Informed citizens meet closed institutions. Tension builds.",
      pc: "New institutions, but people lack the skills and literacy to use them. Traditional sectors push back."
    };
    let S = { e: 2, c: 2, p: 2 }, stab = 3, turn = 0;
    const body = el("div");
    body.appendChild(el("p", "intro", "8 years, one project per year. Modernization theory says economy, culture and politics are a package. If one facet races 3 or more points ahead of another, you get turmoil. Lose all 3 stability and the government falls. Goal: every facet at 6 or more."));
    const meters = el("div"); meters.style.cssText = "display:grid;gap:6px;margin-bottom:10px";
    const status = el("div", "why"); const hand = el("div", "cardpick"); const log = el("div", "log"); log.style.marginTop = "10px";
    body.append(meters, status, hand, log);
    const { f, g, b } = finishFooter("", "Continue", done); b.disabled = true;
    UI.openPanel({ title: G.title, lo: lo(), body, footer: f });
    function drawMeters() {
      meters.innerHTML = ["e", "c", "p"].map(k => `<div class="meterRow"><span>${NAMES[k].split(" ")[0]}</span><div class="bar"><b style="width:${S[k] * 10}%;--c:${COLS[k]}"></b></div><span>${S[k]}</span></div>`).join("");
      status.innerHTML = `Year ${Math.min(turn + 1, 8)} of 8 · Stability ${"■".repeat(stab)}${"□".repeat(3 - stab)}`;
    }
    function deal() {
      drawMeters(); hand.innerHTML = "";
      const low = ["e", "c", "p"].sort((a, c) => S[a] - S[c])[0];
      let pool = shuffle(DECK); const pick = [];
      const helper = pool.find(c => c.fx[low] && !c.need); pick.push(helper); pool = pool.filter(c => c !== helper);
      while (pick.length < 3) { const c = pool.shift(); if (!pick.includes(c)) pick.push(c); }
      shuffle(pick).forEach(C => {
        const pc = el("button", "pcard");
        if (C.img && TT.imgs[C.img]) { const cv = UI.photoCanvas(C.img, 64); const cc = PX.canvas(cv.width, cv.height); cc.getContext("2d").drawImage(cv, 0, 0); pc.appendChild(cc); }
        pc.appendChild(el("b", "", esc(C.t))); pc.appendChild(el("div", "", esc(C.d)));
        pc.appendChild(el("div", "fx", Object.entries(C.fx).map(([k, v]) => `<span class="chip" style="background:${COLS[k]}">${NAMES[k].split(" ")[0].toUpperCase()} +${v}</span>`).join("") + (C.need ? `<span class="chip">RISKY</span>` : "")));
        pc.onclick = () => play(C); hand.appendChild(pc);
      });
    }
    function addLog(t, cls) { log.prepend(el("div", cls || "", esc(t))); }
    function play(C) {
      Sfx.play("pick");
      let failed = false;
      if (C.need) for (const k in C.need) if (S[k] < C.need[k]) failed = true;
      if (failed) { stab--; addLog(`Year ${turn + 1}: ${C.t}. ${C.fail} (needed ${Object.entries(C.need).map(([k, v]) => NAMES[k] + " " + v).join(", ")})`, "bad"); Sfx.play("no"); for (const k in C.fx) S[k] = Math.min(10, S[k] + 1); }
      else { for (const k in C.fx) S[k] = Math.min(10, S[k] + C.fx[k]); addLog(`Year ${turn + 1}: ${C.t}.`, "good"); }
      const ks = ["e", "c", "p"].sort((a, c) => S[c] - S[a]), hi = ks[0], lo2 = ks[2];
      if (!failed && S[hi] - S[lo2] >= 3) { stab--; addLog(`Turmoil! ${TURMOIL[hi + lo2]}`, "bad"); Sfx.play("no"); TT.shake(0.15, 0.5); }
      turn++;
      if (stab <= 0) return end(false);
      if (turn >= 8) return end(S.e >= 6 && S.c >= 6 && S.p >= 6);
      deal();
    }
    function end(win) {
      drawMeters(); hand.innerHTML = "";
      TT.mark(win);
      if (win) { Sfx.play("fanfare"); addLog("Developed! All three facets grew together. That's Hegel's package: economic, cultural and political change move as one.", "good"); g.textContent = "Nation modernized."; b.disabled = false; }
      else {
        Sfx.play("no"); addLog(stab <= 0 ? "The government falls in the turmoil. When states modernize just one facet, they face turmoil." : "Eight years are up, but one facet lagged behind. Modernization needs all three.", "bad");
        g.textContent = "Try again: keep the three bars close together."; b.disabled = false; b.textContent = "Try again";
        b.onclick = () => { S = { e: 2, c: 2, p: 2 }; stab = 3; turn = 0; log.innerHTML = ""; b.disabled = true; b.textContent = "Continue"; b.onclick = done; g.textContent = ""; deal(); };
      }
    }
    deal();
  }

  // ---------- calculus: rational voter ----------
  function calculus(G, done) {
    const rounds = [
      { who: "kira", name: "Abang Kira", setup: "Owns a terrace house. Property tax: RM2,000 a year. Hasn't been to a park in five years.", lines: ["CANDIDATE A · NEW PARK", "  Kira's use of the park ..... ~RM50/yr", "CANDIDATE B · 10% PROPERTY TAX CUT", "  10% × RM2,000 .............. RM200/yr"], ans: "B", why: "RM200 beats about RM50. A rational actor consciously maximises his own interest, so Kira votes B." },
      { who: "maklong", name: "Kak Sarah (Mak Long's daughter)", setup: "Rents a flat, so she pays no property tax herself. Takes her three kids to the playground every day; the nearest park is 40 minutes away.", lines: ["CANDIDATE A · NEW PARK", "  Saved travel + kids' play ... ~RM600/yr", "CANDIDATE B · 10% PROPERTY TAX CUT", "  She pays no property tax .... RM0/yr"], ans: "A", why: "Same theory, different interests, different vote. Rational choice predicts from each person's own benefit and cost." }
    ];
    const body = el("div"), { f, g, b } = finishFooter("", "Next", () => next());
    UI.openPanel({ title: G.title, lo: lo(), body, footer: f });
    let i = -1;
    function next() {
      i++; if (i >= rounds.length) { done(); return; }
      const R = rounds[i]; let first = true; b.disabled = true; g.textContent = `Voter ${i + 1} of ${rounds.length}`;
      body.innerHTML = "";
      const who = el("div", "who"); const pc = UI.portrait(R.who); if (pc) who.appendChild(pc); who.appendChild(el("div", "", `<b>${esc(R.name)}</b><div>${esc(R.setup)}</div>`)); body.appendChild(who);
      body.appendChild(el("div", "calc", R.lines.map(esc).join("<br>")));
      body.appendChild(el("p", "intro", "<b>If this voter is a rational actor, who do they vote for?</b>"));
      const row = el("div"); row.style.cssText = "display:flex;gap:10px;flex-wrap:wrap"; body.appendChild(row);
      ["A", "B"].forEach(c => { const bt = el("button", "btn ghost", "Candidate " + c + (c === "A" ? " (park)" : " (tax cut)")); bt.onclick = () => { if (c === R.ans) { TT.mark(first); Sfx.play("ok"); bt.style.background = "#c6e8c6"; [...row.children].forEach(x => x.disabled = true); body.appendChild(el("div", "fb", "✓ " + esc(R.why))); b.disabled = false; b.textContent = i === rounds.length - 1 ? "Continue" : "Next voter"; b.focus(); } else { first = false; Sfx.play("no"); bt.disabled = true; bt.style.background = "#f1c7c2"; } }; row.appendChild(bt); });
    }
    next();
  }

  // ---------- coalition: bargain with a small party ----------
  function coalition(G, done) {
    const RISK = 6;
    const offers = [
      { t: "A warm thank-you letter", v: 0 }, { t: "Deputy Minister of Youth", v: 3 },
      { t: "Minister of Tourism", v: 5 }, { t: "Minister of Finance", v: 9 }
    ];
    const body = el("div");
    const who = el("div", "who"); const pc = UI.portrait("kecil"); if (pc) who.appendChild(pc);
    who.appendChild(el("div", "", "<b>Puan Kecil's small party: 4 seats</b><div>You have 14 seats and need 16 to govern. Make her an offer.</div>"));
    body.appendChild(who);
    body.appendChild(el("div", "calc", `HER CALCULATION<br>BENEFIT of the post you offer<br>− RISK of losing the next election by joining you (${RISK})<br>= deal if the result is above 0`));
    const row = el("div"); row.style.cssText = "display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;margin-top:10px"; body.appendChild(row);
    const out = el("div"); body.appendChild(out);
    const { f, g, b } = finishFooter("", "Continue", done); b.disabled = true;
    UI.openPanel({ title: G.title, lo: lo(), body, footer: f });
    let tries = 0;
    offers.forEach(o => {
      const bt = el("button", "item", `<b>${esc(o.t)}</b><div class="why">value to her: ${o.v}</div>`);
      bt.onclick = () => {
        tries++; const net = o.v - RISK; out.innerHTML = "";
        if (net > 0) {
          TT.mark(tries <= 2); Sfx.play("fanfare"); bt.classList.add("ok"); [...row.children].forEach(x => x.disabled = true);
          out.appendChild(el("div", "fb", `✓ ${o.v} − ${RISK} = +${net}. Deal! 14 + 4 = 18 seats. She weighed the risk of an election loss against the benefit of executive control, and maximised her interest. That's rational choice explaining coalition politics.`));
          b.disabled = false; b.focus();
        } else { Sfx.play("no"); bt.classList.add("no"); bt.disabled = true; out.appendChild(el("div", "fb no", `✗ ${o.v} − ${RISK} = ${net}. “Not worth the risk,” says Puan Kecil.`)); }
      };
      row.appendChild(bt);
    });
  }

  // ---------- boss: pick the right lens ----------
  function boss(G, done) {
    const L = TT.D.LENSES.filter(l => l.id !== "seeing");
    let queue = shuffle(G.qs), hp = G.qs.length, calm = 4, cur = null, first = true, locked = false;
    TT.uiOpen = true; UI.hud(false);
    const top = el("div", "bossq card"), bot = el("div", "bosslens card");
    document.body.append(top, bot);
    L.forEach(l => { const bt = el("button", "", `<i style="--c:${l.color}"></i>${esc(l.short)}`); bt.onclick = () => answer(l.id, bt); bot.appendChild(bt); });
    const onKey = e => { const k = e.key; if (/^[1-6]$/.test(k)) { const bt = bot.children[+k - 1]; if (bt) bt.click(); } };
    window.addEventListener("keydown", onKey);
    function render(extra) {
      top.innerHTML = `<div style="display:flex;justify-content:space-between;gap:10px;align-items:center;flex-wrap:wrap"><span class="chip maroon">SI SERABUT</span><div class="hp">${Array.from({ length: G.qs.length }, (_, i) => `<b class="${i < hp ? "" : "gone"}"></b>`).join("")}</div><span class="hearts">MR. CONFUSE CALM ${"■".repeat(calm)}${"□".repeat(4 - calm)}</span></div>
        <p class="q">${esc(cur.q)}</p><div class="why">Which lens sees this best? (keys 1–6)</div>${extra || ""}`;
    }
    function nextQ() { cur = queue.shift(); first = true; locked = false; render(); }
    async function answer(id, bt) {
      if (locked) return;
      const lens = L.find(l => l.id === id);
      if (id === cur.lens) {
        locked = true; TT.mark(first); hp--; Sfx.play("hit");
        beam(lens.color); TT.monster.scale = 0.7 + 1.5 * (hp / G.qs.length); TT.burst(TT.monster.x, TT.monster.z, 10); TT.shake(0.2, 0.3);
        render(`<div class="fb">✓ ${esc(lens.name)}: ${esc(cur.why)}</div>`);
        await TT.wait(1500);
        if (!queue.length) return win();
        nextQ();
      } else {
        first = false; Sfx.play("no"); calm--; TT.shake(0.3, 0.4); TT.monster.scale = Math.min(2.6, TT.monster.scale + 0.12);
        bt.disabled = true; setTimeout(() => bt.disabled = false, 1200);
        const right = L.find(l => l.id === cur.lens);
        if (calm <= 0) { calm = 4; render(`<div class="fb no">Mr. Confuse panics and Si Serabut swells! Prof. Mata: “Breathe. Ask: what is this example really about?” The answer was the ${esc(right.name)}: ${esc(cur.why)} This one comes back later.</div>`); queue.push(cur); locked = true; await TT.wait(3200); nextQ(); }
        else render(`<div class="fb no">✗ Not the ${esc(lens.name)}. ${hint(cur.lens)}</div>`);
      }
    }
    function hint(id) { return { contract: "Hint: is it about agreeing to rules, or life without them?", marx: "Hint: follow the money, the classes, or the spirit of an era.", behavior: "Hint: is someone only counting what people actually do?", systems: "Hint: look for inputs, outputs and feedback.", modern: "Hint: is a society changing one facet faster than the others?", rational: "Hint: is someone weighing costs and benefits for themselves?" }[id]; }
    function beam(color) {
      const P = TT.player, M = TT.monster;
      const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(P.x, 0.9, P.z), new THREE.Vector3(M.x, 1.6 * M.scale, M.z)]);
      const line = new THREE.Line(g, new THREE.LineBasicMaterial({ color: new THREE.Color(color) })); TT.scene.add(line);
      let t = 0; World.anim.push(dt => { t += dt; line.visible = Math.floor(t * 20) % 2 === 0; if (t > 0.5) { TT.scene.remove(line); return true; } });
    }
    function win() { window.removeEventListener("keydown", onKey); top.remove(); bot.remove(); UI.hud(true); TT.uiOpen = false; done(); }
    // place the player facing the monster
    TT.player.set(31.5, 28.6); TT.focus(31.5, 25.0);
    nextQ();
  }
})();
