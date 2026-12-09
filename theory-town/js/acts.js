/* Theory Town · in-world activities. Acts.start(id) → Promise. Each sets TT.act = { update, action, prompt }. */
(function () {
  "use strict";
  const Acts = window.Acts = {};
  const esc = s => UI.esc(s);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
  function finish(resolve) { TT.act = null; TT.labels = []; TT.target = null; UI.actbar(null); UI.actBtn(null); UI.loop(null); TT.focus(null); resolve(); }
  function spr(canvas, x, z, h, y) { return World.sprite(canvas, x, z, h, { y: y || 0 }); }
  function freeSpot(x0, z0, x1, z1) { for (let i = 0; i < 60; i++) { const x = rnd(x0, x1), z = rnd(z0, z1); if (World.walk(x, z) && World.walk(x + .3, z) && World.walk(x - .3, z)) return [x, z]; } return [(x0 + x1) / 2, (z0 + z1) / 2]; }

  Acts.start = function (id) {
    if (TT.qa && TT.qa.autoGames) { TT.qa.log.push("act:" + id); return Promise.resolve(); }
    return new Promise(res => ({ swamp, scramble, observe, blackbox })[id](res));
  };

  // ---------- Data Swamp ----------
  function swamp(resolve) {
    const REL = ["Roadworks close one lane from 5 PM", "The traffic light on Jalan Teori has been broken since Monday", "Accident reported at the junction at 6:10 PM", "4,000 cars enter the junction between 5 and 7 PM", "Parked cars block the bus lane at rush hour"];
    const JUNK = ["Durian prices up 10% this week", "Mamak's new menu: cheese naan", "Football: Harimau Malaya win 2–1", "A cat is sleeping on a car bonnet", "Celebrity wedding photos leaked", "Weather in Paris: cloudy", "Aunty's WhatsApp forward: “drink warm water”", "Lecturer's favourite colour: maroon", "Mars rover finds an interesting rock"];
    const areas = [[19.6, 31.6, 27.6, 38.4], [35.5, 31.6, 38.4, 34.4], [19.6, 19.6, 27.6, 24.4], [36.5, 19.6, 43.6, 22.6]];
    const papers = [];
    const all = REL.map(t => ({ t, rel: true })).concat(JUNK.map(t => ({ t, rel: false })));
    all.forEach((p, i) => {
      const a = areas[i % areas.length], [x, z] = freeSpot(...a);
      p.x = x; p.z = z; p.ph = Math.random() * 6; p.sp = spr(PX.paper(p.rel), x, z, 0.85, 0.7); p.sp.center.set(0.5, 0.5); papers.push(p);
    });
    let got = 0, swampM = 0;
    const bar = () => UI.actbar(`<div class="txt"><span class="chip maroon">YOUR QUESTION</span> Why is the crossroad jammed every evening?<div class="why">Collect 5 pieces of data that relate to it. Gold papers caught your Theory Lens.</div><div class="meter"><b style="width:${got * 20}%"></b></div></div><div class="big">${got}/5<div style="font-size:11px">SWAMP ${"■".repeat(swampM)}${"□".repeat(Math.max(0, 4 - swampM))}</div></div>`);
    bar();
    function nearestPaper() { let b = null, bd = 1.15; for (const p of papers) { const d = dist(p, TT.player); if (d < bd) { bd = d; b = p; } } return b; }
    TT.act = {
      noPrompt: true,
      prompt() { const p = nearestPaper(); return p ? "Collect: " + p.t : null; },
      action() {
        const p = nearestPaper(); if (!p) return false;
        TT.scene.remove(p.sp); papers.splice(papers.indexOf(p), 1);
        if (p.rel) { got++; Sfx.play("pick"); UI.toast("Relevant data: " + p.t); }
        else { swampM++; TT.mark(false); Sfx.play("no"); UI.toast("Meaningless data! Si Serabut grows fat on this."); TT.shake(0.12, 0.3); }
        bar();
        if (got >= 5) { if (swampM === 0) TT.mark(true); papers.forEach(q => TT.scene.remove(q.sp)); Sfx.play("fanfare"); setTimeout(() => finish(resolve), 700); }
        return true;
      },
      update(dt, t) {
        TT.labels = [];
        let best = null, bd = 99;
        for (const p of papers) {
          p.sp.position.y = 0.7 + Math.sin(t * 2 + p.ph) * 0.15; p.sp.material.rotation = Math.sin(t + p.ph) * 0.25;
          const d = dist(p, TT.player);
          if (d < 2.6) TT.labels.push({ key: "p" + p.t, x: p.x, y: 1.25, z: p.z, html: esc(p.t), cls: "ptag" + (p.rel ? " rel" : "") });
          if (p.rel && d < bd) { bd = d; best = p; }
        }
        TT.target = best ? { x: best.x, z: best.z, spot: true } : null;
      }
    };
  }

  // ---------- State of nature scramble ----------
  function scramble(resolve) {
    const looks = [
      { skin: "#c48a5e", hair: "#3a2a1a", style: "long", shirt: "#7aa36a", pants: "#6a5a3a" }, { skin: "#a8693f", hair: "#1a1a1a", style: "short", shirt: "#d0603a", pants: "#3a3a5a" },
      { skin: "#e0b48a", hair: "#6a3a1a", style: "bun", shirt: "#4a8ab0", pants: "#5a4a3a" }, { skin: "#8a5a3a", hair: "#1a1a1a", style: "curly", shirt: "#e8c04a", pants: "#3a4a3a" }
    ];
    const box = [1.6, 19.5, 6.6, 38];
    const cast = looks.map((lk, i) => { const [x, z] = freeSpot(...box); const e = TT.makeChar(lk, x, z); e.auto = true; e.score = 0; e.cd = 0; e.name = ["Ali", "Bala", "Chen", "Dina"][i]; return e; });
    const nuts = []; let mine = 0, T = 30, spawnT = 0, stealCd = 0, stolen = 0;
    TT.player.set(4.6, 25.5);
    const tex = PX.coconut();
    function spawn() { if (nuts.length >= 7) return; const [x, z] = freeSpot(...box); nuts.push({ x, z, sp: spr(tex, x, z, 0.6, 0.02) }); }
    for (let i = 0; i < 5; i++) spawn();
    const bar = () => UI.actbar(`<div class="txt"><span class="chip maroon">STATE OF NATURE</span> No rules. Grab coconuts before the others do. Watch your back.<div class="why">${cast.map(c => `${c.name} ${c.score}`).join(" · ")}</div></div><div class="big">${mine}<div style="font-size:11px">${Math.ceil(T)}s</div></div>`);
    bar();
    TT.act = {
      noPrompt: true,
      update(dt) {
        T -= dt; spawnT -= dt; stealCd -= dt;
        if (spawnT <= 0) { spawnT = 0.9; spawn(); }
        const P = TT.player;
        for (let i = nuts.length - 1; i >= 0; i--) { const n = nuts[i]; if (dist(n, P) < 0.7) { TT.scene.remove(n.sp); nuts.splice(i, 1); mine++; Sfx.play("coin"); } }
        for (const c of cast) {
          let tgt = null, bd = 99; for (const n of nuts) { const d = dist(n, c); if (d < bd) { bd = d; tgt = n; } }
          // the hungriest one chases you when you have food
          if (mine > 0 && c === cast[(Math.floor(T / 6)) % cast.length] && dist(c, P) < 6) tgt = P;
          c.moving = !!tgt;
          if (tgt) { const dx = tgt.x - c.x, dz = tgt.z - c.z, d = Math.hypot(dx, dz) || 1; const sp = 3.1 * dt; c.set(c.x + dx / d * sp, c.z + dz / d * sp); c.back = dz < -0.3; c.walk += dt; }
          c.frame();
          for (let i = nuts.length - 1; i >= 0; i--) { const n = nuts[i]; if (dist(n, c) < 0.6) { TT.scene.remove(n.sp); nuts.splice(i, 1); c.score++; } }
          if (mine > 0 && stealCd <= 0 && dist(c, P) < 0.8) { mine--; c.score++; stolen++; stealCd = 1.4; Sfx.play("no"); TT.shake(0.15, 0.25); UI.toast(c.name + " snatched a coconut from you!"); }
        }
        TT.labels = cast.map(c => ({ key: "c" + c.name, x: c.x, y: 1.75, z: c.z, html: esc(c.name) + " · " + c.score, cls: "tag" }));
        bar();
        if (T <= 0) end();
      }
    };
    function end() {
      TT.act = { update() { } };
      nuts.forEach(n => TT.scene.remove(n.sp)); cast.forEach(c => c.remove());
      const best = Math.max(...cast.map(c => c.score));
      UI.toast(`Time! You kept ${mine}. ${stolen} were snatched from you. The top grabber got ${best}.`, 3200);
      Sfx.play("fanfare");
      setTimeout(() => finish(resolve), 1600);
    }
  }

  // ---------- Words vs actions at the polling school ----------
  function observe(resolve) {
    const V = [
      ["I'll definitely vote!", 1], ["Education reform matters to me! #vote", 0], ["Politics is boring. Skipping.", 1], ["My vote won't change anything.", 1],
      ["Of course I'm voting, I posted about it!", 0], ["Just here for the teh tarik.", 0], ["First time voting!", 1], ["I care SO much about this election!", 0],
      ["…", 1], ["I'll vote later, maybe.", 1]
    ];
    const says = [1, 1, 0, 0, 1, 0, 1, 1, 0, 1]; // said they would vote
    const colors = ["#e05a5a", "#5a8ae0", "#e8c04a", "#6ab86a", "#b05ab0", "#e08a3a", "#3ab0a8", "#d05a8a", "#8a8a9a", "#4a6ad0"];
    const door = { x: World.spots.door[0], z: World.spots.door[1] + 0.2 }, teh = { x: World.spots.teh[0], z: World.spots.teh[1] + 0.2 };
    const walkers = []; let spawned = 0, spawnT = 0.5, events = [], right = 0, wrong = 0, missed = 0, flash = 0;
    TT.player.set(34.4, 9.6); TT.focus(32.8, 8.2);
    const light = spr((() => { const c = PX.canvas(8, 8), g = c.getContext("2d"); g.fillStyle = "#f2c14e"; g.fillRect(1, 1, 6, 6); g.fillStyle = "#fff"; g.fillRect(2, 2, 2, 2); return c; })(), door.x, 3.0, 0.4, 2.2); light.visible = false;
    const bar = () => UI.actbar(`<div class="txt"><span class="chip maroon">WORDS VS ACTIONS</span> Press RECORD only when a voter actually walks into the hall. Ignore what they say.<div class="why">Voters left: ${V.length - spawned + walkers.filter(w => !w.done).length}</div></div><div class="big">${right + wrong}<div style="font-size:11px">RECORDED</div></div>`);
    bar();
    const record = () => {
      const now = TT.time; const i = events.findIndex(e => now - e < 2.8);
      if (i >= 0) { events.splice(i, 1); right++; Sfx.play("ok"); } else { wrong++; Sfx.play("no"); UI.toast("Nobody walked in just now. Count actions only!"); }
      bar(); return true;
    };
    UI.actBtn("RECORD A VOTE", record);
    TT.act = {
      lock: true, noPrompt: true, action: record,
      update(dt) {
        spawnT -= dt; flash -= dt; light.visible = flash > 0;
        if (spawned < V.length && spawnT <= 0) {
          spawnT = 2.6; const [claim, votes] = V[spawned];
          const e = TT.makeChar({ skin: ["#c48a5e", "#a8693f", "#e0b48a", "#8a5a3a", "#f0c898"][spawned % 5], hair: "#1a1a1a", style: ["short", "long", "bun", "curly", "short"][spawned % 5], shirt: colors[spawned], pants: "#2a2a3a", acc: spawned % 4 === 1 ? ["tudung"] : spawned % 5 === 3 ? ["cap"] : [] }, 31.5 + rnd(-0.6, 0.6), 15.5);
          e.auto = true; e.votes = votes; e.claim = claim; e.stage = 0; e.k = spawned; walkers.push(e); spawned++;
        }
        for (const w of walkers) {
          if (w.done) continue;
          const goal = w.stage === 0 ? { x: 31.5 + (w.votes ? 0 : 1.6), z: 8.4 } : (w.votes ? door : teh);
          const dx = goal.x - w.x, dz = goal.z - w.z, d = Math.hypot(dx, dz);
          if (d < 0.15) {
            if (w.stage === 0) w.stage = 1;
            else if (w.votes) { w.done = true; w.remove(); events.push(TT.time); flash = 0.8; Sfx.play("tick"); }
            else { w.done = true; w.moving = false; w.frame(); }
          } else { const sp = 2.6 * dt; w.set(w.x + dx / d * Math.min(sp, d), w.z + dz / d * Math.min(sp, d)); w.moving = true; w.back = dz < -0.2; w.walk += dt; w.frame(); }
        }
        // expire unrecorded entries
        for (let i = events.length - 1; i >= 0; i--) if (TT.time - events[i] > 2.8) { events.splice(i, 1); missed++; }
        TT.labels = walkers.filter(w => !w.done || !w.votes).map(w => ({ key: "v" + w.k, x: w.x, y: 1.8, z: w.z, html: esc(w.claim), cls: "bubble" }));
        bar();
        if (spawned === V.length && walkers.every(w => w.done) && !events.length && !TT.act.ending) { TT.act.ending = true; setTimeout(results, 900); }
      }
    };
    function results() {
      TT.act.update = () => { };
      walkers.forEach(w => { if (!w.votes) w.remove(); }); TT.scene.remove(light);
      UI.actBtn(null); UI.actbar(null); TT.labels = [];
      const actual = V.filter(v => v[1]).length, promised = says.filter(Boolean).length, keptWord = says.filter((s, i) => s && V[i][1]).length;
      TT.mark(right >= actual - 1 && wrong <= 1);
      const body = UI.el("div");
      body.innerHTML = `<p class="intro">You recorded <b>${right}</b> real vote${right === 1 ? "" : "s"}${wrong ? ` and <b>${wrong}</b> false record${wrong === 1 ? "" : "s"}` : ""}${missed ? `, and missed <b>${missed}</b>` : ""}. Actual votes: <b>${actual}</b>.</p>
        <div class="calc">SAID THEY WOULD VOTE ..... ${promised}<br>ACTUALLY VOTED ........... ${actual}<br>KEPT THEIR WORD .......... ${keptWord} of ${promised}<br>"SKIPPING" BUT VOTED ..... ${V.filter((v, i) => v[1] && !says[i]).length}</div>
        <p class="intro" style="margin-top:12px">If you had counted words, you would have the right total but the wrong people. Behavioralists study <b>actual behaviour, not thoughts or feelings</b>.</p>`;
      const f = UI.el("button", "btn", "Continue");
      f.onclick = () => { UI.closePanel(); walkers.forEach(w => w.remove()); finish(resolve); };
      UI.openPanel({ title: "Your count", lo: "2.4", body, footer: f });
    }
  }

  // ---------- The Black Box loop ----------
  function blackbox(resolve) {
    const STEPS = ["Environment: inflation, rising costs", "Inputs: feed 4 into the Black Box", "Conversion: the box decides", "Output: deliver it to a citizen", "Feedback: carry it back", "The loop continues"];
    const looks = [
      { skin: "#b97a4e", hair: "#1a1a1a", style: "short", shirt: "#8ab04a", pants: "#3a3a3a" }, { skin: "#e0b48a", hair: "#3a2a5a", style: "short", shirt: "#d05a5a", pants: "#2a2a3a", acc: ["tudung"] },
      { skin: "#8a5a3a", hair: "#d8d8d8", style: "short", shirt: "#5a7ab0", pants: "#3a3a3a", acc: ["songkok"] }, { skin: "#f0c898", hair: "#1a1a1a", style: "bun", shirt: "#e8a23a", pants: "#3a3a3a" }
    ];
    const DATA = [
      { at: [49.6, 11.6], kind: "demand", text: "DEMAND: We need help with the cost of living!", col: "#d64545", g: "!" },
      { at: [51.4, 15.8], kind: "demand", text: "DEMAND: Don't cut the subsidy budget!", col: "#d64545", g: "!" },
      { at: [38.4, 13.0], kind: "support", text: "SUPPORT: We pay our taxes and trust the process.", col: "#3a9a4a", g: "+" },
      { at: [47.8, 16.4], kind: "apathy", text: "APATHY: Whatever. Politics doesn't affect me.", col: "#9aa5b1", g: "~" }
    ];
    const cits = DATA.map((d, i) => { const e = TT.makeChar(looks[i], d.at[0], d.at[1]); e.auto = true; e.d = d; e.tok = spr(PX.token(d.col, d.g), d.at[0], d.at[1], 0.5, 1.75); e.hasTok = true; return e; });
    let carry = null, fed = 0, stage = 1, carrySp = null, outSp = null;
    const mIn = { x: World.spots.machineIn[0], z: World.spots.machineIn[1] }, mOut = { x: World.spots.machineOut[0], z: World.spots.machineOut[1] };
    UI.loop(STEPS, stage);
    const bar = (extra) => UI.actbar(`<div class="txt"><span class="chip maroon">SYSTEMS THEORY</span> ${extra}</div><div class="big">${fed}/4<div style="font-size:11px">INPUTS</div></div>`);
    bar("Pick up each citizen's input and carry it to the INPUT side of the Black Box.");
    function pickUp(kind, text, col, g) { carry = { kind, text }; carrySp = spr(PX.token(col, g), TT.player.x, TT.player.z, 0.5, 1.9); Sfx.play("pick"); }
    function drop() { if (carrySp) TT.scene.remove(carrySp); carrySp = null; carry = null; }
    async function convert(label, outText, outCol, outG) {
      stage = 2; UI.loop(STEPS, stage); TT.focus(45.5, 13); Sfx.play("monster"); TT.shake(0.12, 1.4);
      bar(label);
      const m = World.machine; for (let i = 0; i < 24; i++) { m.position.x = 45.5 + Math.sin(i * 2) * 0.06; await TT.wait(50); } m.position.x = 45.5;
      outSp = spr(PX.token(outCol, outG), mOut.x, mOut.z, 0.6, 0.9); outSp.userData.text = outText; Sfx.play("fanfare");
      TT.focus(null);
    }
    TT.act = {
      noPrompt: true,
      prompt() {
        const P = TT.player;
        if (!carry) {
          for (const c of cits) if (c.hasTok && dist(c, P) < 1.5) return "Pick up: " + c.d.text;
          if (outSp && dist(mOut, P) < 1.8) return "Pick up the OUTPUT";
          return null;
        }
        if ((carry.kind !== "output") && dist(mIn, P) < 1.9) return "Feed the Black Box: " + carry.text.split(":")[0];
        if (carry.kind === "output") for (const c of cits) if (dist(c, P) < 1.5) return "Deliver the output to this citizen";
        return null;
      },
      action() {
        const P = TT.player;
        if (!carry) {
          for (const c of cits) if (c.hasTok && dist(c, P) < 1.5) { c.hasTok = false; TT.scene.remove(c.tok); pickUp(c.d.kind, c.d.text, c.d.col, c.d.g); return true; }
          if (outSp && dist(mOut, P) < 1.8) { const tx = outSp.userData.text; TT.scene.remove(outSp); outSp = null; pickUp("output", tx, "#f2c14e", "$"); stage = 3; UI.loop(STEPS, stage); bar("OUTPUT: " + tx + " Deliver it to any citizen."); return true; }
          return false;
        }
        if (carry.kind !== "output" && dist(mIn, P) < 1.9) {
          const k = carry.kind; drop(); Sfx.play("coin");
          if (k === "feedback") { stage = 5; UI.loop(STEPS, stage); convert("FEEDBACK goes back in. The ministry patches the system…", "Patch: website fixed, deadline extended.", "#f2c14e", "$").then(() => { bar("New output: website fixed, deadline extended. Inputs → conversion → outputs → feedback. Round and round."); setTimeout(done, 2600); }); return true; }
          fed++; bar(fed < 4 ? `Input fed (${k}). ${4 - fed} to go.` : "All inputs are in.");
          if (fed === 4) convert("CONVERSION: Parliament, the Cabinet and civil servants debate behind closed doors…", "Cash voucher programme for low-income households.", "#f2c14e", "$");
          return true;
        }
        if (carry.kind === "output") for (const c of cits) if (dist(c, P) < 1.5) {
          drop(); Sfx.play("ok"); stage = 4; UI.loop(STEPS, stage);
          c.say = "Thanks! But the application website keeps crashing…"; c.fb = spr(PX.token("#7a4ab0", "?"), c.x, c.z, 0.5, 1.75); c.hasFb = true;
          bar("The output changes the citizens' world… and creates a new demand. Pick up the FEEDBACK.");
          return true;
        }
        for (const c of cits) if (c.hasFb && !carry && dist(c, P) < 1.5) return false;
        return false;
      },
      update(dt, t) {
        const P = TT.player;
        if (carrySp) carrySp.position.set(P.x, 1.9 + Math.sin(t * 6) * 0.06, P.z);
        if (outSp) outSp.position.y = 0.9 + Math.abs(Math.sin(t * 4)) * 0.2;
        // feedback pickup uses the same action key
        for (const c of cits) if (c.hasFb && !carry && dist(c, P) < 1.5 && TT.act._fbReady !== c) { TT.act._fbReady = c; }
        TT.labels = cits.map((c, i) => ({ key: "cit" + i, x: c.x, y: 2.35, z: c.z, html: esc(c.hasTok ? c.d.text : c.say || "…"), cls: "ptag" + (c.hasTok || c.hasFb ? " rel" : "") }));
        TT.labels.push({ key: "box", x: 45.5, y: 3.2, z: 12.6, html: "<b>BLACK BOX</b><br>conversion process", cls: "ptag" });
        if (outSp) TT.labels.push({ key: "out", x: mOut.x, y: 1.8, z: mOut.z, html: "OUTPUT: " + esc(outSp.userData.text), cls: "ptag rel" });
        // guidance
        if (!carry) { const c = cits.find(c => c.hasTok) || cits.find(c => c.hasFb); TT.target = outSp ? { x: mOut.x, z: mOut.z, spot: true } : c ? { x: c.x, z: c.z, spot: true } : null; }
        else TT.target = carry.kind === "output" ? { x: cits[0].x, z: cits[0].z, spot: true } : { x: mIn.x, z: mIn.z, spot: true };
      }
    };
    // feedback pick-up hook (wrap action)
    const base = TT.act.action;
    TT.act.action = function () {
      const P = TT.player;
      if (!carry) for (const c of cits) if (c.hasFb && dist(c, P) < 1.5) { c.hasFb = false; TT.scene.remove(c.fb); pickUp("feedback", "FEEDBACK: the website keeps crashing!", "#7a4ab0", "?"); bar("Carry the FEEDBACK back to the INPUT side. Outputs create new inputs."); return true; }
      return base();
    };
    const basePrompt = TT.act.prompt;
    TT.act.prompt = function () { const P = TT.player; if (!carry) for (const c of cits) if (c.hasFb && dist(c, P) < 1.5) return "Pick up the FEEDBACK"; return basePrompt(); };
    function done() { cits.forEach(c => { c.remove(); if (c.tok) TT.scene.remove(c.tok); if (c.fb) TT.scene.remove(c.fb); }); TT.mark(true); finish(resolve); }
  }
})();
