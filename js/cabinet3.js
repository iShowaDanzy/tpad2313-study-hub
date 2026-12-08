/* The Cabinet of Secrets · Topic 3 hidden-agenda game (Secret Hitler / Among Us style loop).
   Five advisers each secretly hold one of the slides' five ideologies. One of them, the fascist, is a would-be strongman.
   Each session: an issue → three advisers propose → you pass one → tag who believes what. Three emergency-power bills and democracy falls.
   Every proposal is written from the slides' description of that ideology. Advisers and the country are invented. */
(function () {
  "use strict";
  const { E, shuffle, sfx, shell, stars } = window.KIT;
  const IDS = [["lib", "Liberal", "#c8403a"], ["con", "Conservative", "#4f8f3a"], ["soc", "Socialist", "#7a5bb5"], ["nat", "Nationalist", "#2a8fb5"], ["fas", "Fascist", "#e08a3c"]];
  const NAME = Object.fromEntries(IDS.map((x) => [x[0], x[1]]));
  const WHY = {
    lib: "Liberalism: individual freedom and rights; classic liberals want free competitive markets, modern liberals want positive freedom through some government action.",
    con: "Conservatism: trust institutions and traditions that work, change carefully, decide local issues locally.",
    soc: "Socialism: workers, class and the distribution of resources; social democrats use elections and social programmes.",
    nat: "Nationalism: national identity, unity and self-government; can keep foreigners out of business ownership.",
    fas: "Fascism: the individual serves the state, centralized control, opposition destroyed. Notice it often sounds nationalist, but goes further by suppressing rights and opposition."
  };
  const ISSUES = [
    { ic: "bus", t: "Bus fares are too high.", p: {
      lib: "Open the routes to competing bus companies. Competition will bring fares down.",
      con: "Pilot a fare cap on two routes first. Don't overhaul a system that mostly works.",
      soc: "Bring the buses into public ownership and make them free for workers.",
      nat: "Only locally owned companies should run our buses. No foreign operators.",
      fas: "Put every bus company under one State Transport Authority answering to the Leader, and ban the drivers' union." } },
    { ic: "factory", t: "Unemployment is rising.", p: {
      lib: "Fund retraining and scholarships so people have real opportunities, not just the freedom to apply.",
      con: "Let families and community groups lead. Avoid a huge new central programme.",
      soc: "Guarantee unemployment insurance, paid for by higher taxes on the very wealthy.",
      nat: "Jobs for our own citizens first. Limit foreign workers.",
      fas: "Conscript the unemployed into National Labour Brigades. The individual exists to serve the state." } },
    { ic: "globe", t: "A foreign company wants to buy the national airline.", p: {
      lib: "Let the sale go ahead. Open markets and free trade make everyone richer.",
      con: "The airline is an old national institution. Change its ownership slowly, if at all.",
      soc: "Keep it public, so its profits serve the people and not shareholders.",
      nat: "Never sell national assets to foreigners. Rapid growth isn't worth our independence.",
      fas: "Seize it for the state and use it to show the world our nation's might." } },
    { ic: "news", t: "Newspapers are criticising the government.", p: {
      lib: "Free speech is a basic right. Let them publish.",
      con: "Respect press freedom, while upholding our traditions of decency.",
      soc: "Protect journalists, and stop a few billionaires owning every paper.",
      nat: "Support media that tells our national story with pride.",
      fas: "Close the critical papers. The nation can't afford division in a time of crisis." } },
    { ic: "flag", t: "Parliament must set the budget for the national festival.", p: {
      lib: "Let people celebrate as they choose. Government should stay neutral.",
      con: "Fund the traditional festival. Customs hold society together.",
      soc: "Make the festival free for working families.",
      nat: "Make it a celebration of national unity and greatness.",
      fas: "Turn it into a mass rally where every citizen pledges loyalty to the Leader." } },
    { ic: "ballot", t: "An opposition party has won a state election.", p: {
      lib: "Respect the result. Power must change hands peacefully.",
      con: "Respect it. Local matters should be decided locally.",
      soc: "Respect it, and work with them on social programmes.",
      nat: "Respect it, but remind them national unity comes first.",
      fas: "Declare a state of emergency and suspend the state assembly." } },
    { ic: "leaf", t: "Factories are polluting the river.", p: {
      lib: "Fine the polluters. Firms can't use free goods like clean water as they wish.",
      con: "Work with local communities on a gradual clean-up plan.",
      soc: "Make the owners pay, and protect the workers' jobs while they do.",
      nat: "Protect our homeland's rivers; make foreign factories leave first.",
      fas: "Hand the river districts to the security forces and arrest the protest leaders." } }
  ];
  const ANIMALS = [["Kenari", "#f2c14e"], ["Merak", "#2f9c95"], ["Helang", "#8e5a2b"], ["Rusa", "#c98a5e"], ["Tupai", "#7a5b3a"]];
  const HOST = { name: "The Clerk of the Cabinet", svg: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M4 2h8v2H4z" fill="#1b1424"/><path d="M5 4h6v5H5z" fill="#c98a5e"/><path d="M6 5h1v1H6zM9 5h1v1H9z" fill="#1b1424"/><path d="M7 7h2v1H7z" fill="#8e5a4a"/><path d="M4 10h8v5H4z" fill="#6b4fa0"/><path d="M7 10h2v5H7z" fill="#f6efd9"/></svg>` };
  const bird = (c) => `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M4 5h7v1h2v2h-2v4H5v-1H3V7h1z" fill="${c}"/><path d="M9 6h1v1H9z" fill="#1b1424"/><path d="M13 7h2v1h-2z" fill="#e08a3c"/><path d="M6 12h1v2H6zM9 12h1v2H9z" fill="#1b1424"/></svg>`;

  function mount(root, save, best, cfg) {
    const S = shell(root, "cabinet", "The Cabinet of Secrets");
    let adv, issues, round, emerg, tags, passed, purged, done;
    const ROUNDS = 6;
    function title() {
      S.stat("");
      const b = best && best.score != null ? `<p class="gd-best">Best: ${best.score} points · ${best.stars}/3 ★</p>` : "";
      S.talk(HOST, `<p>Five advisers. Five secret ideologies. One wants to be a dictator.</p><div class="ti-row">${ANIMALS.map((a) => `<span>${bird(a[1])}<small>${a[0]}</small></span>`).join("")}</div><p class="rd-small">Pass one proposal per session · guess each ideology · 3 emergency decrees = democracy falls.</p>${b}`,
        [["Open the first session", start], ["Quick drill instead", () => S.drill(cfg.drill)]]);
    }
    function start() {
      const ids = shuffle(IDS.map((x) => x[0]));
      adv = shuffle(ANIMALS).map((a, k) => ({ n: a[0], c: a[1], id: ids[k], said: [] }));
      issues = shuffle(ISSUES).slice(0, ROUNDS); round = 0; emerg = 0; tags = {}; passed = []; purged = null; done = false;
      session();
    }
    function board() {
      return `<div class="cb-row">${adv.map((a, k) => `<div class="cb-adv ${purged === k ? "out" : ""}"><div class="cb-pic" style="background:${a.c}22">${bird(a.c)}</div><b>${E(a.n)}</b>
        <select data-a="${k}" aria-label="Your guess for ${E(a.n)}" ${purged === k ? "disabled" : ""}><option value="">Guess…</option>${IDS.map(([id, l]) => `<option value="${id}" ${tags[k] === id ? "selected" : ""}>${l}</option>`).join("")}</select>
        ${a.said.length ? `<details><summary>${a.said.length} said</summary><ul>${a.said.map((s) => `<li>${E(s)}</li>`).join("")}</ul></details>` : `<small>no proposals yet</small>`}</div>`).join("")}</div>`;
    }
    const track = () => `<div class="cb-track" aria-label="Emergency powers ${emerg} of 3">Emergency powers ${[0, 1, 2].map((i) => `<i class="${i < emerg ? "on" : ""}"></i>`).join("")}</div>`;
    function wireBoard() {
      S.main.querySelectorAll(".cb-adv select").forEach((s) => s.onchange = () => { tags[+s.dataset.a] = s.value; });
    }
    function session() {
      if (emerg >= 3 || round >= ROUNDS) return end();
      const iss = issues[round];
      const pool = adv.map((a, k) => k).filter((k) => k !== purged);
      const fasK = adv.findIndex((a) => a.id === "fas");
      let speakers = shuffle(pool).slice(0, 3);
      if (fasK !== purged && !speakers.includes(fasK) && (round % 2 === 1 || round >= 4)) speakers[2] = fasK;
      speakers = shuffle(speakers);
      S.label(`Session ${round + 1} of ${ROUNDS}`); S.stat(track());
      S.main.innerHTML = `<div class="cb-issue"><div class="iss-ic">${window.SPR.sprite(iss.ic)}</div><div><span>On the table</span><b>${E(iss.t)}</b></div></div>
        <div class="cb-props">${speakers.map((k) => `<button class="cb-prop" data-k="${k}"><span class="cb-mini" style="background:${adv[k].c}22">${bird(adv[k].c)}</span><span><b>${E(adv[k].n)} proposes:</b> “${E(iss.p[adv[k].id])}”</span></button>`).join("")}</div>
        <p class="rd-small cb-help">Pass one · tag the advisers below</p>${board()}
        <div class="gd-row">${purged === null ? `<button class="btn ghost purge">Dismiss an adviser…</button>` : ""}</div>`;
      wireBoard();
      S.main.querySelectorAll(".cb-prop").forEach((b) => b.onclick = () => pass(+b.dataset.k, speakers, iss));
      const pb = S.main.querySelector(".purge"); if (pb) pb.onclick = purgeMenu;
      S.keyFn = (e) => { const n = +e.key; if (n >= 1 && n <= 3) pass(speakers[n - 1], speakers, iss); };
    }
    function pass(k, speakers, iss) {
      speakers.forEach((s) => adv[s].said.push(`On “${iss.t}” ${iss.p[adv[s].id]}`));
      const fas = adv[k].id === "fas"; if (fas) emerg++;
      passed.push({ k, t: iss.t, line: iss.p[adv[k].id] });
      fas ? sfx.no() : sfx.tap();
      round++;
      S.stat(track());
      S.main.innerHTML = `<div class="cb-news"><div class="rd-mast">The Daily Cabinet</div><h3>${fas ? "EMERGENCY DECREE PASSES" : "BILL PASSES PARLIAMENT"}</h3><p>${E(adv[k].n)}'s proposal on “${E(iss.t)}” is now law.</p>
        ${fas ? `<p class="er">Something about this bill concentrates power and silences opponents. Emergency powers: ${emerg} of 3.</p>` : `<p class="rd-small">Nothing alarming in the fine print. Still, ask yourself which ideology wrote it.</p>`}<button class="btn">${emerg >= 3 || round >= ROUNDS ? "See what happened" : "Next session"}</button></div>${board()}`;
      wireBoard();
      const nb = S.main.querySelector(".cb-news .btn"); nb.onclick = session; nb.focus({ preventScroll: true });
      S.keyFn = (e) => { if (e.key === "Enter" && document.activeElement && document.activeElement.tagName !== "SELECT") session(); };
    }
    function purgeMenu() {
      S.main.innerHTML = `<div class="cb-news"><div class="rd-mast">Dismiss an adviser</div><p>You can do this once. If you dismiss the would-be strongman, their emergency powers are repealed. If you dismiss an innocent adviser for their beliefs, you've just done what strongmen do.</p>
        <div class="cb-row">${adv.map((a, k) => `<button class="cb-adv pick" data-k="${k}"><div class="cb-pic" style="background:${a.c}22">${bird(a.c)}</div><b>${E(a.n)}</b><small>${a.said.length} proposals heard</small></button>`).join("")}</div><div class="gd-row"><button class="btn ghost back">Not yet</button></div></div>`;
      S.main.querySelectorAll(".pick").forEach((b) => b.onclick = () => {
        const k = +b.dataset.k; purged = k; const hit = adv[k].id === "fas";
        if (hit) { emerg = 0; sfx.ok(); } else sfx.no();
        S.main.innerHTML = `<div class="cb-news"><div class="rd-mast">${hit ? "Strongman removed" : "An innocent adviser"}</div><h3>${hit ? `${E(adv[k].n)} was the fascist.` : `${E(adv[k].n)} was a ${NAME[adv[k].id].toLowerCase()}.`}</h3>
          <p>${hit ? "Their emergency powers are repealed. Checks on power, civil liberties and opposition rights did their job." : "Dismissing someone for their ideology weakens the opposition rights a democracy depends on. The real strongman is still at the table."}</p><button class="btn">Back to the session</button></div>`;
        S.main.querySelector(".btn").onclick = session;
      });
      S.main.querySelector(".back").onclick = session;
    }
    function end() {
      if (done) return; done = true;
      const fell = emerg >= 3;
      const right = adv.filter((a, k) => tags[k] === a.id).length;
      const caught = purged !== null && adv[purged].id === "fas";
      const st = fell ? 0 : right >= 5 ? 3 : right >= 3 ? 2 : 1;
      const score = (fell ? 0 : 300) + right * 100 + (caught ? 200 : 0) - (purged !== null && !caught ? 100 : 0);
      const isBest = !best || best.score == null || score > best.score; if (isBest) best = { score, stars: st };
      save({ score, stars: st, isBest });
      S.label("The reveal"); S.stat("");
      S.main.innerHTML = `<div class="gd-report"><div class="gd-lbl">${fell ? "Democracy has fallen" : "The cabinet survives"}</div><h3>${fell ? "Three emergency decrees. The Leader takes over." : `You identified ${right} of 5 advisers`}</h3>
        <p>${fell ? "Each decree looked like a response to a crisis. Together they centralized control and silenced the opposition, as in the slides' account of fascism." : caught ? "And you removed the strongman before the damage was done." : "Democracy held."}</p>${stars(st, 3)}
        <div class="cb-reveal">${adv.map((a, k) => `<div class="${tags[k] === a.id ? "ok" : "no"}"><div class="cb-pic" style="background:${a.c}22">${bird(a.c)}</div><div><b>${E(a.n)} was ${NAME[a.id].toLowerCase()}</b> · you guessed ${tags[k] ? NAME[tags[k]].toLowerCase() : "nothing"}<p>${E(WHY[a.id])}</p></div></div>`).join("")}</div>
        <h4 style="margin:14px 0 6px;font-size:17px">Laws you passed</h4><ol class="rg-log">${passed.map((p) => `<li><b>${E(p.t)}</b> ${E(p.line)} <span>(${NAME[adv[p.k].id]})</span></li>`).join("")}</ol>
        <p class="rd-small">A reminder from the UROX page: patriotism and nationalism by themselves are not fascism. What gave the strongman away was suppressing opposition and putting the state above rights.</p>
        <div class="gd-row"><button class="btn again">New cabinet</button><a class="btn ghost" href="#topic-3-notes">Back to the notes</a></div></div>`;
      S.main.querySelector(".again").onclick = start; S.keyFn = null;
    }
    title();
  }
  window.GAMES = window.GAMES || {};
  window.GAMES["topic-3"] = { custom: true, maxStars: 3, mount, drill: window.GAMES["topic-3"] };
})();
