/* Decree · Topic 5 crisis-management sim (Tropico / Frostpunk-style loop).
   Crisis → choose a decree → stability, economy and legitimacy shift, and Table 1's eleven features move toward or away from democracy.
   Your regime type and Freedom House score update live. Kirkpatrick's lock: once totalitarian, reform decrees are unavailable.
   Feature wording is Table 1's; the country and crises are invented. */
(function () {
  "use strict";
  const { E, clamp, sfx, shell, stars } = window.KIT;
  const T = window.HUB.CHAPTERS.find((c) => c.id === "topic-5").regimes;
  const F = T.rows.map((r) => r[0]); // feature names
  const fi = (n) => F.indexOf(n);
  const D = (t, fx, m, note) => ({ t, fx, m, note });
  const CRISES = [
    { t: "An opposition newspaper exposes a minister's corruption.", o: [
      D("Let the courts investigate and the paper keep reporting", { Media: -1, Corruption: -1 }, { leg: 8, stab: -4 }),
      D("Lean on the editor to retract the story", { Media: 1, Corruption: 1 }, { leg: -4, stab: 3 }),
      D("Shut the paper and jail the editor", { Media: 2, "Civil liberties": 1 }, { leg: -10, stab: 6 })] },
    { t: "An election is due in the middle of an economic slump.", o: [
      D("Hold it on time, freely and fairly", { Elections: -1, Power: -1 }, { leg: 10, stab: -6 }),
      D("Hold it, but disqualify the main rival", { Elections: 1, Parties: 1 }, { leg: -6, stab: 3 }),
      D("Postpone it indefinitely", { Elections: 2, Power: 1 }, { leg: -12, stab: 5 })] },
    { t: "Generals demand a bigger budget and a say in policy.", o: [
      D("Keep the army subordinate to elected officials", { Military: -1 }, { stab: -5, leg: 3 }),
      D("Give two generals seats in the cabinet", { Military: 1 }, { stab: 5, econ: -3 }),
      D("Make the army an arm of the ruling party", { Military: 2, Ideology: 1 }, { stab: 6, leg: -6, econ: -3 })] },
    { t: "Dockworkers' unions call a national strike.", o: [
      D("Negotiate with the independent unions", { "Interest groups": -1 }, { econ: -4, leg: 6 }),
      D("Recognize only a state-approved union", { "Interest groups": 1 }, { stab: 4, leg: -3 }),
      D("Ban unions and arrest the organizers", { "Interest groups": 2, "Civil liberties": 1 }, { stab: 6, leg: -8 })] },
    { t: "Growth has stalled for two years.", o: [
      D("Open markets and cut red tape", { Economy: -1, Corruption: -1 }, { econ: 10, stab: -3 }),
      D("Run key industries through the state", { Economy: 1 }, { econ: 2, stab: 2 }),
      D("Nationalize everything under a five-year plan", { Economy: 2, Corruption: 1 }, { econ: -8, stab: 3 })] },
    { t: "The constitutional court blocks your favourite law.", o: [
      D("Accept the ruling", { Constitution: -1 }, { leg: 6, stab: -2 }),
      D("Reinterpret the constitution selectively", { Constitution: 1 }, { leg: -4 }),
      D("Rewrite the constitution to put the state above the courts", { Constitution: 2, Power: 1 }, { leg: -8, stab: 4 })] },
    { t: "A new opposition party registers.", o: [
      D("Let it campaign freely", { Parties: -1 }, { leg: 5, stab: -3 }),
      D("Tie it up in paperwork", { Parties: 1 }, { leg: -3 }),
      D("Ban every party but yours", { Parties: 2, Power: 1 }, { leg: -10, stab: 4 })] },
    { t: "Thousands protest in the capital.", o: [
      D("Protect the right to protest", { "Civil liberties": -1 }, { stab: -6, leg: 6 }),
      D("Allow protests only in fenced zones", { "Civil liberties": 1 }, { stab: 2, leg: -2 }),
      D("Send in troops; mass arrests", { "Civil liberties": 2, Military: 1 }, { stab: 6, leg: -12 })] },
    { t: "Advisers want an official ideology taught in every school.", o: [
      D("Keep many ideas competing", { Ideology: -1 }, { leg: 3, stab: -2 }),
      D("Promote a vague, general nationalism", { Ideology: 1 }, { stab: 3 }),
      D("Make one militant ideology compulsory", { Ideology: 2, Media: 1 }, { stab: 5, leg: -8 })] },
    { t: "Who rules after you?", o: [
      D("Hand over through a free election", { Power: -1, Elections: -1 }, { leg: 10, stab: -4 }),
      D("Pass power to a small council of loyalists", { Power: 1 }, { stab: 2, leg: -3 }),
      D("Name yourself leader for life", { Power: 2 }, { leg: -10, stab: 4 })] }
  ];
  const REG = [["Democratic", 0], ["Transitional", 0.75], ["Authoritarian", 1.5], ["Totalitarian", 2.25]];
  const HOST = { name: "Your chief of staff", svg: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M4 2h8v2H4z" fill="#4a3022"/><path d="M5 4h6v5H5z" fill="#e2a979"/><path d="M6 5h1v1H6zM9 5h1v1H9z" fill="#1b1424"/><path d="M7 7h2v1H7z" fill="#8e5a4a"/><path d="M4 10h8v5H4z" fill="#3b5ba5"/><path d="M7 10h2v5H7z" fill="#f6efd9"/></svg>` };

  function mount(root, save, best, cfg) {
    const S = shell(root, "decree", "Decree");
    let lv, m, turn, hist, done;
    const avg = () => lv.reduce((a, b) => a + b, 0) / lv.length;
    const regime = () => { const a = avg(); let r = 0; REG.forEach((x, k) => { if (a >= x[1]) r = k; }); return r; };
    const fhScore = () => Math.round((1 + avg() * 2) * 2) / 2;
    const band = (s) => s <= 2.5 ? "free" : s <= 5 ? "partly free" : "not free";
    const locked = () => regime() === 3;
    function title() {
      S.stat("");
      const b = best && best.score != null ? `<p class="gd-best">Best: ${best.score} points · ${best.stars}/3 ★</p>` : "";
      S.talk(HOST, `<p>Ten crises. One decree each. Watch your country change.</p><div class="ti-row">${[["ballot", "Democratic"], ["megaphone", "Transitional"], ["crown", "Authoritarian"], ["chain", "Totalitarian"]].map(([s, l]) => `<span>${window.SPR.sprite(s)}<small>${l}</small></span>`).join("")}</div><p class="rd-small">Go totalitarian and reform locks (Kirkpatrick). At the end, name what you built.</p>${b}`,
        [["Take office", start], ["Quick drill instead", () => S.drill(cfg.drill)]]);
    }
    function start() { lv = F.map(() => 0); lv[fi("Corruption")] = 1; lv[fi("Media")] = 0; m = { stab: 45, econ: 50, leg: 55 }; turn = 0; hist = []; done = false; crisis(); }
    function profile(changed) {
      const r = regime();
      return `<aside class="dc-side"><div class="dc-reg"><span>Your regime now</span><b>${REG[r][0]}</b><small>Freedom House ${fhScore().toFixed(1)} · ${band(fhScore())}</small></div>
        <div class="dc-meters">${[["stab", "Stability"], ["econ", "Economy"], ["leg", "Legitimacy"]].map(([k, l]) => `<div><span>${l}</span><i><b style="width:${m[k]}%;--c:${m[k] < 25 ? "#c8403a" : "#2f9c95"}"></b></i><em>${m[k]}</em></div>`).join("")}</div>
        <table class="dc-prof"><tbody>${F.map((f, k) => `<tr class="${changed && changed.includes(f) ? "ch" : ""}"><th>${E(f)}</th><td><span class="lv lv${lv[k]}">${E(T.rows[k][lv[k] + 1])}</span></td></tr>`).join("")}</tbody></table></aside>`;
    }
    function crisis() {
      if (Object.values(m).some((v) => v <= 0) || turn >= CRISES.length) return classify();
      const c = CRISES[turn];
      S.label(`Crisis ${turn + 1} of ${CRISES.length}`); S.stat(`<span class="sim-pill">${REG[regime()][0]}</span>`);
      S.main.innerHTML = `<div class="dc-wrap"><section class="dc-desk"><div class="dc-crisis"><div class="iss-ic">${window.SPR.sprite(["news", "ballot", "shield", "megaphone", "chart", "scales", "flag", "crowd", "bulb", "crown"][turn] || "question")}</div><div><span>Crisis</span><b>${E(c.t)}</b></div></div>
        <div class="dc-opts">${c.o.map((o, k) => { const reform = Object.values(o.fx).some((d) => d < 0); const dis = locked() && reform; return `<button class="dc-opt" data-k="${k}" ${dis ? "disabled" : ""}><kbd>${k + 1}</kbd><span><b>${E(o.t)}</b><small>${Object.entries(o.fx).map(([f, d]) => `${E(f)} ${d < 0 ? "toward democracy" : "toward control"}`).join(" · ")}</small>${dis ? `<em>Locked: a totalitarian system can't reform itself (Kirkpatrick)</em>` : ""}</span></button>`; }).join("")}</div>
        ${locked() ? `<p class="er">You've slipped into totalitarianism. Every reform decree is locked from here on.</p>` : ""}</section>${profile()}</div>`;
      S.main.querySelectorAll(".dc-opt").forEach((b) => b.onclick = () => decide(+b.dataset.k));
      S.keyFn = (e) => { const n = +e.key; if (n >= 1 && n <= 3) { const b = S.main.querySelector(`.dc-opt[data-k="${n - 1}"]`); if (b && !b.disabled) decide(n - 1); } };
    }
    function decide(k) {
      const c = CRISES[turn], o = c.o[k], before = regime(), changed = [], lines = [];
      Object.entries(o.fx).forEach(([f, d]) => { const i = fi(f), old = lv[i]; lv[i] = clamp(lv[i] + d, 0, 3); if (lv[i] !== old) { changed.push(f); lines.push(`${f}: ${T.rows[i][old + 1]} → ${T.rows[i][lv[i] + 1]}`); } });
      Object.entries(o.m).forEach(([k2, d]) => { m[k2] = clamp(m[k2] + d, 0, 100); });
      // drift: low legitimacy breeds instability
      if (m.leg < 25) { m.stab = clamp(m.stab - 4, 0, 100); lines.push("Low legitimacy makes the country harder to hold together (−4 stability)."); }
      hist.push({ c: c.t, d: o.t }); turn++;
      const after = regime(); (after > before ? sfx.no : sfx.tap)();
      S.stat(`<span class="sim-pill">${REG[after][0]}</span>`);
      S.main.innerHTML = `<div class="dc-wrap"><section class="dc-desk"><div class="cb-news"><div class="rd-mast">Decree ${turn}</div><h3>${E(o.t)}</h3>
        ${lines.length ? `<ul>${lines.map((l) => `<li>${E(l)}</li>`).join("")}</ul>` : "<p>The country's profile doesn't change.</p>"}
        ${after !== before ? `<p class="er">Your regime is now ${REG[after][0].toLowerCase()} (was ${REG[before][0].toLowerCase()}).</p>` : ""}
        <button class="btn">${turn >= CRISES.length || Object.values(m).some((v) => v <= 0) ? "End of term" : "Next crisis"}</button></div></section>${profile(changed)}</div>`;
      const nb = S.main.querySelector(".cb-news .btn"); nb.onclick = crisis; nb.focus({ preventScroll: true });
      S.keyFn = (e) => { if (e.key === "Enter") crisis(); };
    }
    function classify() {
      const fell = Object.entries(m).find(([, v]) => v <= 0);
      S.label("Classify your regime"); S.stat("");
      S.main.innerHTML = `<div class="dc-wrap"><section class="dc-desk"><div class="cb-news"><div class="rd-mast">${fell ? "Your government collapses" : "End of term"}</div>
        <p>${fell ? ({ stab: "Stability hit zero: the country slides toward failure.", econ: "The economy hit zero: you can no longer pay the state's bills.", leg: "Legitimacy hit zero: nobody believes your rule is rightful." })[fell[0]] : "Ten decrees later, look at the profile on the right."} Before the observers publish, classify what you built using Table 1.</p>
        <h4>Regime type</h4><div class="lopts dc-pick" data-q="r">${REG.map((r, k) => `<button data-v="${k}">${r[0]}</button>`).join("")}</div>
        <h4>Freedom House band</h4><div class="lopts dc-pick" data-q="b">${["free", "partly free", "not free"].map((b) => `<button data-v="${b}">${b[0].toUpperCase() + b.slice(1)}</button>`).join("")}</div>
        <button class="btn sub" disabled>Submit to the observers</button></div></section>${profile()}</div>`;
      const pick = {};
      S.main.querySelectorAll(".dc-pick").forEach((g) => g.querySelectorAll("button").forEach((b) => b.onclick = () => { pick[g.dataset.q] = b.dataset.v; g.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); S.main.querySelector(".sub").disabled = !(pick.r && pick.b); }));
      S.main.querySelector(".sub").onclick = () => end(fell, +pick.r === regime(), pick.b === band(fhScore()));
      S.keyFn = null;
    }
    function end(fell, okR, okB) {
      if (done) return; done = true;
      const st = (fell ? 0 : 1) + (okR ? 1 : 0) + (okB ? 1 : 0);
      const score = (fell ? 0 : 400) + (okR ? 300 : 0) + (okB ? 300 : 0) + Math.round((m.stab + m.econ + m.leg) / 3);
      const isBest = !best || best.score == null || score > best.score; if (isBest) best = { score, stars: st };
      save({ score, stars: st, isBest });
      const r = regime();
      S.label("Observer report");
      S.main.innerHTML = `<div class="gd-report"><div class="gd-lbl">Observer report</div><h3>Lestari is ${REG[r][0].toLowerCase()} · Freedom House ${fhScore().toFixed(1)} (${band(fhScore())})</h3>
        <p>Your classification: regime type ${okR ? "correct" : `wrong (it's ${REG[r][0].toLowerCase()})`}, band ${okB ? "correct" : `wrong (it's ${band(fhScore())})`}.</p>${stars(st, 3)}
        <p>${r === 3 ? "Totalitarian: one leader, one militant ideology, state-controlled everything. Per Kirkpatrick, this system can't reform itself." : r === 2 ? "Authoritarian: a small group holds power and dissent is stifled. Kirkpatrick's point: it could still reform." : r === 1 ? "Transitional: elections are flawed and media curbed, but the door to democracy is still open." : "Democratic: free media, competitive elections and power that can change hands. You paid for it in short-term stability."}</p>
        <h4 style="margin:14px 0 6px;font-size:17px">Your decrees</h4><ol class="rg-log">${hist.map((h) => `<li><b>${E(h.c)}</b> ${E(h.d)}</li>`).join("")}</ol>
        <div class="gd-row"><button class="btn again">New term</button><a class="btn ghost" href="#topic-5-notes">Back to the notes</a></div></div>`;
      S.main.querySelector(".again").onclick = start;
    }
    title();
  }
  window.GAMES = window.GAMES || {};
  window.GAMES["topic-5"] = { custom: true, maxStars: 3, mount, drill: window.GAMES["topic-5"] };
})();
