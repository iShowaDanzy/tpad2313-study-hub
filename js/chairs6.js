/* Two Chairs · Topic 6 legislature sim.
   Govern the same country twice: first as Prime Minister (fusion of power), then as President (separation of power).
   Loop: pick your cabinet → each session choose a bill → watch the vote → face the system's consequences
   (no-confidence and dissolution in one; gridlock and a fixed term in the other) → compare. Rules follow slides 6–12.
   Parties, people and numbers are invented. */
(function () {
  "use strict";
  const { E, clamp, sfx, shell, stars } = window.KIT;
  const B = (t, partner, opp, appr) => ({ t, partner, opp, appr });
  const ISSUES = [
    { t: "Fuel subsidies are draining the budget.", o: [B("Phase subsidies out over three years", true, .2, -4), B("Keep them, and borrow to pay", false, .5, 4)] },
    { t: "The grid needs new power plants.", o: [B("A big solar and hydro programme", true, .1, 2), B("Build two coal plants fast", false, .6, -2)] },
    { t: "Rural areas lack health care.", o: [B("A clinic in every district", true, .3, 4), B("Two specialist hospitals in the cities", false, .4, 0)] },
    { t: "The deficit is growing.", o: [B("Raise taxes on the top earners", true, 0, 2), B("A flat tax cut to spur growth", false, .8, -2)] },
    { t: "Graduates can't find work.", o: [B("Free university for all", true, .2, 5), B("A cross-party skills fund", true, .7, 1)] },
    { t: "Tension on the border.", o: [B("A bigger defence budget", false, .6, 0), B("Fund peace talks and border trade", true, .2, 2)] }
  ];
  const CANDS = [
    { n: "Dato' Hamid", d: "MP for Kuala Seri", mp: true }, { n: "Puan Lim", d: "MP for Bukit Jaya", mp: true }, { n: "Encik Raj", d: "MP for Tanjung Mas", mp: true },
    { n: "Prof. Aminah", d: "Economist, not elected", mp: false }, { n: "Mr. Tan", d: "Business CEO, not elected", mp: false }, { n: "Gen. Faizal (retd.)", d: "Former army chief, not elected", mp: false }
  ];
  const HOST = { name: "The Clerk of the House", svg: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M4 1h8v3H4z" fill="#f6efd9"/><path d="M3 3h1v5H3zM12 3h1v5h-1z" fill="#f6efd9"/><path d="M5 4h6v5H5z" fill="#c98a5e"/><path d="M6 5h1v1H6zM9 5h1v1H9z" fill="#1b1424"/><path d="M3 10h10v5H3z" fill="#1b1424"/><path d="M7 10h2v3H7z" fill="#f6efd9"/></svg>` };

  function mount(root, save, best, cfg) {
    const S = shell(root, "chairs", "Two Chairs");
    let act, st, R, done;
    function title() {
      S.stat("");
      const b = best && best.score != null ? `<p class="gd-best">Best: ${best.score} points · ${best.stars}/3 ★</p>` : "";
      S.talk(HOST, `<p>One country. Two chairs.</p><div class="ti-row"><span>${window.SPR.sprite("capitol")}<small>Act 1 · Prime Minister</small></span><span>${window.SPR.sprite("podium")}<small>Act 2 · President</small></span></div><p class="rd-small">PM: lose the House, lose your job. President: fixed term, but Congress can block you.</p>${b}`,
        [["Act 1: Prime Minister", () => { R = { pm: null, pres: null }; begin("pm"); }], ["Quick drill instead", () => S.drill(cfg.drill)]]);
    }
    function begin(a) {
      act = a;
      st = a === "pm" ? { own: 48, partner: 6, opp: 46, partnerIn: true, snub: 0, appr: 52, turn: 0, passed: 0, failed: 0, fell: false, dissolved: false, log: [] }
        : { own: 44, opp: 56, appr: 52, turn: 0, passed: 0, failed: 0, log: [], resigned: 0 };
      cabinet();
    }
    function hud() {
      if (act === "pm") S.stat(`<span class="sim-pill">Approval ${st.appr}</span><span class="sim-pill">Coalition ${st.own + (st.partnerIn ? st.partner : 0)}/100</span>`);
      else S.stat(`<span class="sim-pill">Approval ${st.appr}</span><span class="sim-pill">Your party ${st.own}/100 in Congress</span>`);
    }
    function cabinet() {
      S.label(act === "pm" ? "Act 1 · Prime Minister · choose ministers" : "Act 2 · President · choose department heads"); hud();
      const picks = new Set();
      S.main.innerHTML = `<div class="cb-news"><div class="rd-mast">${act === "pm" ? "Form your cabinet" : "Appoint your department heads"}</div>
        <p>${act === "pm" ? "As Prime Minister, choose three ministers. (The head of state appointed you; now you appoint the ministry.)" : "As President, choose three heads of departments. They are your personal choice and answer to you."}</p>
        <div class="ch-cands">${CANDS.map((c, k) => `<button class="ch-c" data-k="${k}"><b>${E(c.n)}</b><small>${E(c.d)}</small></button>`).join("")}</div><p class="ch-msg" aria-live="polite"></p><button class="btn go" disabled>Confirm</button></div>`;
      const msg = (t) => { S.main.querySelector(".ch-msg").textContent = t; };
      S.main.querySelectorAll(".ch-c").forEach((b) => b.onclick = () => {
        const k = +b.dataset.k, c = CANDS[k];
        if (picks.has(k)) { picks.delete(k); b.classList.remove("on"); }
        else {
          if (picks.size >= 3) return msg("You already have three. Tap one to remove it.");
          if (act === "pm" && !c.mp) { sfx.no(); return msg(`${c.n} isn't an MP. In a parliamentary system, ministers are usually members of parliament (slide 7). Pick an MP.`); }
          picks.add(k); b.classList.add("on"); sfx.tap();
          msg(act === "pres" && c.mp ? `${c.n} is a sitting member of Congress. Under strict separation, they must give up the seat to join your cabinet (slide 12).` : act === "pm" ? `${c.n} stays an MP and still represents their district (slide 12).` : `${c.n} joins from outside the legislature, as presidential systems expect.`);
        }
        S.main.querySelector(".go").disabled = picks.size !== 3;
      });
      S.main.querySelector(".go").onclick = () => {
        if (act === "pres") { const mps = [...picks].filter((k) => CANDS[k].mp).length; st.resigned = mps; st.own -= mps; }
        st.cab = [...picks].map((k) => CANDS[k].n); session();
      };
      S.keyFn = null;
    }
    function rebels() { return act === "pm" ? (st.appr < 40 ? 7 : st.appr < 50 ? 3 : 0) : (st.appr < 45 ? 8 : 4); }
    function session() {
      hud();
      if (act === "pm" && st.fell) return wrap();
      if (st.turn >= ISSUES.length) return wrap();
      const is = ISSUES[st.turn];
      S.label(`${act === "pm" ? "Act 1 · Prime Minister" : "Act 2 · President"} · session ${st.turn + 1} of ${ISSUES.length}`);
      const scandal = st.turn === 3 ? `<p class="er">News breaks: one of your ministers misused public funds. Approval −8.</p>` : "";
      if (st.turn === 3 && !st.scandal) { st.scandal = true; st.appr = clamp(st.appr - 8, 0, 100); hud(); }
      S.main.innerHTML = `<div class="cb-news"><div class="rd-mast">${act === "pm" ? "House of Commons" : "Congress"} · today's business</div><div class="iss-row"><div class="iss-ic">${window.SPR.sprite(["coins", "bolt", "clinic", "chart", "student", "shield"][st.turn] || "question")}</div><h3>${E(is.t)}</h3></div>${scandal}
        <div class="dc-opts">${is.o.map((o, k) => `<button class="dc-opt" data-k="${k}"><kbd>${k + 1}</kbd><span><b>${E(o.t)}</b><small>${act === "pm" ? (o.partner ? "Your coalition partner likes it" : "Your coalition partner dislikes it") : ""}${o.opp >= .5 ? (act === "pm" ? " · " : "") + "Draws opposition votes" : ""}</small></span></button>`).join("")}</div>
        ${act === "pm" && !st.dissolved ? `<button class="btn ghost diss">Advise the head of state to dissolve parliament</button>` : ""}
        ${act === "pres" ? `<p class="rd-small">You serve a fixed term. Congress can't remove you, and you can't dissolve Congress.</p>` : ""}</div>`;
      S.main.querySelectorAll(".dc-opt").forEach((b) => b.onclick = () => vote(+b.dataset.k));
      const d = S.main.querySelector(".diss"); if (d) d.onclick = dissolve;
      S.keyFn = (e) => { const n = +e.key; if (n === 1 || n === 2) vote(n - 1); };
    }
    function dissolve() {
      st.dissolved = true;
      const swing = Math.round((st.appr - 50) / 2);
      const old = st.own; st.own = clamp(48 + swing, 30, 70); st.opp = 100 - st.own - st.partner;
      sfx.gavel(); hud();
      S.main.innerHTML = `<div class="cb-news"><div class="rd-mast">Snap election</div><h3>Parliament dissolved. The voters decide.</h3>
        <p>With approval at ${st.appr}, your party goes from ${old} to ${st.own} seats.</p><p class="rd-small">Slide 7: the head of government may advise the head of state to dissolve parliament. The government is only indirectly responsible to voters, through elections like this.</p><button class="btn">Back to the House</button></div>`;
      S.main.querySelector(".btn").onclick = session;
    }
    function vote(k) {
      const is = ISSUES[st.turn], o = is.o[k], reb = rebels();
      let yes = st.own - reb, parts = [[`Your party`, st.own - reb, st.own]];
      if (act === "pm") { if (st.partnerIn) { const py = o.partner ? st.partner : 0; yes += py; parts.push(["Coalition partner", py, st.partner]); if (!o.partner) st.snub++; } }
      const oy = Math.round(o.opp * st.opp); yes += oy; parts.push(["Opposition", oy, st.opp]);
      const pass = yes >= 51; sfx.gavel();
      st.appr = clamp(st.appr + o.appr + (pass ? 1 : -4), 0, 100);
      st.turn++; pass ? st.passed++ : st.failed++;
      const lines = [];
      if (act === "pm" && st.partnerIn && st.snub >= 2) { st.partnerIn = false; lines.push("Your coalition partner has been ignored twice and walks out of the government."); }
      let conf = "";
      if (act === "pm" && !pass) {
        const sup = st.own - rebels() + (st.partnerIn ? st.partner : 0);
        if (sup < 51) { st.fell = true; conf = `<p class="er">The opposition moves a vote of no confidence. Only ${sup} MPs back you. Your government falls: in a parliamentary system the government is responsible to the assembly (slides 7, 12).</p>`; }
        else conf = `<p>The opposition moves a vote of no confidence, but ${sup} MPs still back you. You survive.</p>`;
      }
      if (act === "pres" && !pass) conf = `<p class="er">Gridlock. Congress, a separate branch, blocks your bill. You stay in office: the president serves a fixed term and is responsible to the constitution, not the assembly.</p>`;
      st.log.push({ t: is.t, b: o.t, pass, yes });
      hud();
      S.main.innerHTML = `<div class="cb-news"><div class="rd-mast">Division · ${E(o.t)}</div><h3>${pass ? "The bill passes" : "The bill fails"} · ${yes} ayes, ${100 - yes} noes</h3>
        <div class="ch-tally">${parts.map(([l, y, n]) => `<div><span>${E(l)}</span><i><b style="width:${n ? (y / n) * 100 : 0}%"></b></i><em>${y}/${n}</em></div>`).join("")}${reb ? `<p class="rd-small">${reb} of your own members rebelled${act === "pm" ? " (approval is low)" : " (party discipline is looser when nobody can topple the government)"}.</p>` : ""}</div>
        ${lines.map((l) => `<p class="er">${E(l)}</p>`).join("")}${conf}<button class="btn">${(act === "pm" && st.fell) || st.turn >= ISSUES.length ? "End of term" : "Next session"}</button></div>`;
      const nb = S.main.querySelector(".cb-news .btn"); nb.onclick = session; nb.focus({ preventScroll: true });
      S.keyFn = (e) => { if (e.key === "Enter") session(); };
    }
    function wrap() {
      if (act === "pm") {
        R.pm = { ...st };
        S.label("Act 1 over");
        S.main.innerHTML = `<div class="cb-news"><div class="rd-mast">Act 1 · Prime Minister</div><h3>${st.fell ? "Your government fell" : "You lasted the full term"}</h3>
          <p>Bills passed: ${st.passed} of ${st.log.length}. ${st.fell ? "A lost no-confidence vote ended it, even with no election due." : "With the assembly behind you, most bills went through: the executive and legislature are fused."}</p><button class="btn">Act 2: President</button></div>`;
        S.main.querySelector(".btn").onclick = () => begin("pres");
        S.keyFn = null; return;
      }
      R.pres = { ...st };
      const reelected = st.appr >= 50;
      S.label("Compare");
      const qs = [
        { q: "As Prime Minister, what could remove you before your term was up?", a: ["A vote of no confidence in the assembly", "A court ruling on the budget", "Nothing; the term is fixed"], c: 0 },
        { q: "As President, why could Congress block you without removing you?", a: ["Fusion of power", "Separation of power", "The monarch ordered it"], c: 1 },
        { q: "In which chair were your ministers members of the legislature?", a: ["Prime Minister", "President"], c: 0 }
      ];
      S.main.innerHTML = `<div class="cb-news"><div class="rd-mast">Act 2 · President</div><h3>Term complete · ${reelected ? "re-elected" : "voted out"} with approval ${st.appr}</h3>
        <p>Bills passed: ${st.passed} of ${st.log.length}. The voters judged you directly at the end of a fixed term: the executive is directly responsible to the electorate (slide 10).${st.resigned ? ` ${st.resigned} member${st.resigned > 1 ? "s" : ""} of Congress gave up their seat to join your cabinet.` : ""}</p>
        <table class="ch-cmp"><thead><tr><th></th><th>Prime Minister</th><th>President</th></tr></thead><tbody>
        <tr><td>Bills passed</td><td>${R.pm.passed}/${R.pm.log.length}</td><td>${R.pres.passed}/${R.pres.log.length}</td></tr>
        <tr><td>How it ended</td><td>${R.pm.fell ? "Fell on a confidence vote" : "Survived"}</td><td>Fixed term, ${reelected ? "re-elected" : "voted out"}</td></tr>
        <tr><td>Cabinet</td><td>MPs: ${E(R.pm.cab.join(", "))}</td><td>${E(R.pres.cab.join(", "))}</td></tr></tbody></table>
        <h4>Three questions before you go</h4>${qs.map((q, n) => `<div class="cyq" data-n="${n}"><p>${E(q.q)}</p><div class="cyo">${q.a.map((a, k) => `<button data-k="${k}">${E(a)}</button>`).join("")}</div></div>`).join("")}
        <button class="btn fin" disabled>See my result</button></div>`;
      const ans = {};
      S.main.querySelectorAll(".cyq").forEach((d) => d.querySelectorAll("button").forEach((b) => b.onclick = () => { const q = qs[+d.dataset.n], k = +b.dataset.k; ans[d.dataset.n] = k === q.c; d.querySelectorAll("button").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.c) x.classList.add("right"); }); if (k !== q.c) b.classList.add("wrong"); S.main.querySelector(".fin").disabled = Object.keys(ans).length < 3; }));
      S.main.querySelector(".fin").onclick = () => end(Object.values(ans).every(Boolean), reelected);
      S.keyFn = null;
    }
    function end(quizOk, reelected) {
      if (done) return; done = true;
      const stN = (R.pm.fell ? 0 : 1) + (R.pres.passed >= 3 ? 1 : 0) + (quizOk ? 1 : 0);
      const score = (R.pm.fell ? 0 : 300) + R.pm.passed * 50 + R.pres.passed * 50 + (reelected ? 200 : 0) + (quizOk ? 300 : 0);
      const isBest = !best || best.score == null || score > best.score; if (isBest) best = { score, stars: stN };
      save({ score, stars: stN, isBest });
      S.main.innerHTML = `<div class="gd-report"><div class="gd-lbl">Two Chairs · result</div><h3>${score} points</h3>${stars(stN, 3)}
        <p>★ Survive as PM ${R.pm.fell ? "✗" : "✓"} · ★ Pass 3+ bills as President ${R.pres.passed >= 3 ? "✓" : "✗"} · ★ All three questions right ${quizOk ? "✓" : "✗"}</p>
        <p class="rd-small">The lesson in one line, from slide 12: parliamentary = fusion of power, the government is responsible to the assembly; presidential = separation of power, the president is responsible to the constitution and serves a fixed term.</p>
        <div class="gd-row"><button class="btn again">Play both chairs again</button><a class="btn ghost" href="#topic-6-notes">Back to the notes</a></div></div>`;
      S.main.querySelector(".again").onclick = () => { done = false; R = { pm: null, pres: null }; begin("pm"); };
    }
    title();
  }
  window.GAMES = window.GAMES || {};
  window.GAMES["topic-6"] = { custom: true, maxStars: 3, mount, drill: window.GAMES["topic-6"] };
})();
