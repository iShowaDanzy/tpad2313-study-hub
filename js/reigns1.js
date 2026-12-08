/* The Chief's Seat · Topic 1 card game (Reigns-style loop).
   Face a dilemma → choose left or right → four meters shift → survive 16 years without a meter hitting 0.
   Meters are Topic 1's concepts: sovereignty, legitimacy, authority (slide 12) and resources (who gets what, slides 4–5).
   Slide 13's rule is built in: when one of the three concepts erodes, the others erode with it. Situations are invented. */
(function () {
  "use strict";
  const { E, shuffle, clamp, sfx, shell, stars } = window.KIT;
  const M = [["sov", "Sovereignty", "#3b5ba5"], ["leg", "Legitimacy", "#3a9a4a"], ["aut", "Authority", "#8e2440"], ["res", "Resources", "#d9a21b"]];
  const ICON = {
    sov: `<path d="M3 2h1v12H3z" fill="currentColor"/><path d="M4 2h9l-2 3 2 3H4z" fill="currentColor"/>`,
    leg: `<path d="M5 2h2v4h2V2h2v6l-2 6H7L5 8z" fill="currentColor"/>`,
    aut: `<path d="M2 6l3 3 3-6 3 6 3-3-1 7H3z" fill="currentColor"/>`,
    res: `<path d="M4 3h8l1 2-2 2 2 2-1 4H4L3 9l2-2-2-2z" fill="currentColor"/>`
  };
  // Each card: who speaks, the dilemma, [left label, effects], [right label, effects], lesson.
  const C = (who, t, l, r, lesson) => ({ who, t, l, r, lesson });
  const DECK = [
    C("Foreign envoy", "Our empire will forgive your debts if you let us build a naval base on your coast.", ["Refuse the base", { sov: 12, res: -10 }], ["Accept the deal", { sov: -16, res: 14 }], "Sovereignty: a national government being boss on its own turf."),
    C("Minister of Water", "The new dam can't serve everyone. Farmers and city traders both want the water.", ["Share it by need", { leg: 6, res: -4 }], ["Sell it to the highest bidder", { res: 10, leg: -6 }], "Who gets what, when and how (Lasswell). Markets ration scarcity by price; states decide by rules."),
    C("Election commissioner", "The opposition says the vote count was rigged and is massing in the square.", ["Order a public recount", { leg: 12, aut: -4 }], ["Declare the result final", { aut: 6, leg: -14 }], "Legitimacy is the mass feeling that rule is rightful. It has to be earned."),
    C("Police chief", "Give me the power to arrest critics without trial and I'll keep order.", ["Refuse", { leg: 6, aut: -6 }], ["Grant it", { aut: 10, leg: -14 }], "Power is not authority. Authority rests on the legitimate power of an office, not on fear."),
    C("Workers' union", "Our members earn too little. Raise the minimum wage, or we strike.", ["Raise the wage", { leg: 8, res: -8 }], ["Back the business owners", { res: 8, leg: -8 }], "Conflicting interest: the people's interests vs the ruling elites'. Politics can't remove conflict."),
    C("State governors", "Let the states decide their own land matters, not the capital.", ["Devolve the power", { leg: 6, aut: -6 }], ["Keep it central", { aut: 6, leg: -6 }], "Levels of government: different levels hold different powers."),
    C("Political scientist", "My study shows your favourite subsidy isn't working. The data are clear.", ["Change the policy", { res: 8, leg: 4 }], ["Bury the study", { leg: -8, res: -4 }], "Good political science informs officials of problems and offers solutions."),
    C("General", "The border skirmishes are growing. Send the army.", ["Negotiate first", { res: 2, sov: -4, leg: 4 }], ["Send troops", { sov: 10, res: -12, leg: -4 }], "Why political science matters: leaders can take us to war. Who fights it, and who pays?"),
    C("Village elders", "Our customs settle disputes. Your new courts insult them.", ["Respect the custom", { leg: 6, aut: -4 }], ["Enforce the national law", { aut: 6, leg: -6 }], "Political culture: the patterns of people's beliefs, attitudes and traditions."),
    C("Finance minister", "The rail project is triple its budget. Cancel it, or borrow more?", ["Cancel it", { res: 10, leg: -6 }], ["Keep borrowing", { res: -12, leg: 4 }], "Slide 10: programmes whose costs escalate beyond what anyone foresaw. Who pays then?"),
    C("Media tycoon", "Give my firm the port contract and my papers will praise you every day.", ["Refuse", { leg: 4, res: -2 }], ["Take the deal", { leg: 6, res: -10, aut: -2 }], "Not knowing the system is dangerous: the ignorant get manipulated."),
    C("Foreign donor", "We'll fund your schools if you teach our curriculum.", ["Accept the money", { res: 10, sov: -10 }], ["Write your own curriculum", { sov: 6, res: -6 }], "External sovereignty: decisions made by the government, not from outside."),
    C("Army commander", "My officers want a bigger budget, or their loyalty may waver.", ["Pay them", { aut: 8, res: -10 }], ["Refuse", { res: 6, aut: -10 }], "Authority depends on people obeying willingly, including the people with guns."),
    C("Youth leader", "Nobody my age votes. They think politics changes nothing.", ["Fund civic education", { leg: 10, res: -6 }], ["Ignore it", { leg: -6 }], "The lecture: people who say they don't care often just feel powerless, and that's unhealthy for a democracy."),
    C("Health minister", "Big specialist hospitals in the cities, or clinics in every village?", ["Build rural clinics", { leg: 8, res: -8 }], ["Build city hospitals", { res: -6, leg: 2, aut: 2 }], "The lecture's example: politics decides who gets health care."),
    C("Old treaty", "A colonial-era treaty still lets a foreign company control our ports.", ["Renegotiate it", { sov: 12, res: -8 }], ["Leave it alone", { res: 6, sov: -10 }], "Sovereignty is not automatic. It must be earned and defended."),
    C("Attorney general", "Your cousin was caught taking bribes. Prosecute?", ["Prosecute", { leg: 12, aut: -4 }], ["Pardon him", { aut: 4, leg: -14 }], "When rulers break their own rules, legitimacy erodes, and authority follows."),
    C("Coalition partner", "Give my party the finance ministry, or we walk out.", ["Give it", { aut: -4, leg: 2, res: -4 }], ["Refuse", { aut: -8, leg: 4 }], "Politics as human interaction (Dahl): bargaining over who holds power."),
    C("Pollster", "Let me survey what people actually think, scientifically.", ["Fund the survey", { leg: 6, res: -4 }], ["We already know", { leg: -4 }], "Political science as a science of probability: data, then generalizations."),
    C("Neighbouring president", "Join our customs union: lower tariffs, but shared trade rules.", ["Join", { res: 10, sov: -8 }], ["Stay out", { sov: 6, res: -6 }], "Coordinating through markets vs keeping the state's last word on law.")
  ];
  const IC = { "Foreign envoy": "globe", "Minister of Water": "coins", "Election commissioner": "ballot", "Police chief": "shield", "Workers' union": "megaphone", "State governors": "map", "Political scientist": "chart", "General": "shield", "Village elders": "elder", "Finance minister": "coins", "Media tycoon": "news", "Foreign donor": "globe", "Army commander": "bolt", "Youth leader": "student", "Health minister": "clinic", "Old treaty": "contract", "Attorney general": "scales", "Coalition partner": "podium", "Pollster": "chart", "Neighbouring president": "flag" };
  const YEARS = 16;
  const END = {
    sov: ["A puppet state", "Your sovereignty hit zero. Foreign powers now make your decisions. Being boss on your own turf isn't automatic; it must be earned and defended."],
    leg: ["Overthrown", "Legitimacy hit zero. People no longer felt your rule was rightful, and the square filled until you left."],
    aut: ["Nobody obeys", "Authority hit zero. Orders went out and nothing happened. Without authority, power is just noise."],
    res: ["Bankrupt", "Resources hit zero. You can't decide who gets what when there's nothing left to share."]
  };
  const HOST = { name: "The Royal Scribe", svg: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M4 2h8v3H4z" fill="#8e2440"/><path d="M5 4h6v5H5z" fill="#e9b48a"/><path d="M6 5h1v1H6zM9 5h1v1H9z" fill="#1b1424"/><path d="M6 8h4v1H6z" fill="#f6efd9"/><path d="M4 10h8v5H4z" fill="#8e2440"/><path d="M12 8h1v5h-1z" fill="#f2c14e"/></svg>` };
  const face = (s) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; const sk = ["#f1c9a5", "#e2a979", "#c98a5e", "#9b6a43"][h % 4], co = ["#3b5ba5", "#8e2440", "#3a9a4a", "#4a3f5c", "#e08a3c"][(h >> 3) % 5], hr = ["#1b1424", "#4a3022", "#b8b0a0"][(h >> 6) % 3]; return `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M4 2h8v2H4z" fill="${hr}"/><path d="M5 4h6v5H5z" fill="${sk}"/><path d="M6 5h1v1H6zM9 5h1v1H9z" fill="#1b1424"/><path d="M7 7h2v1H7z" fill="#8e5a4a"/><path d="M3 10h10v6H3z" fill="${co}"/><path d="M7 10h2v3H7z" fill="#f6efd9"/></svg>`; };

  function mount(root, save, best, cfg) {
    const S = shell(root, "reigns", "The Chief's Seat");
    let m, year, deck, log, busy;
    const meters = () => `<div class="rg-meters">${M.map(([k, l, c]) => `<div class="rg-m" data-m="${k}" style="--c:${c}"><svg viewBox="0 0 16 16" shape-rendering="crispEdges">${ICON[k]}</svg><span class="rg-bar"><b style="height:${m[k]}%"></b></span><i class="rg-dot"></i><small>${l}</small></div>`).join("")}</div>`;
    function title() {
      S.stat("");
      const b = best && best.score != null ? `<p class="gd-best">Your best reign: ${best.score} points · ${best.stars}/3 ★</p>` : "";
      S.talk(HOST, `<p>Rule Negara Kita for ${YEARS} years. Swipe left or right.</p><div class="ti-row">${M.map(([k, l, c]) => `<span style="color:${c}"><svg viewBox="0 0 16 16" shape-rendering="crispEdges">${ICON[k]}</svg><small>${l}</small></span>`).join("")}</div><p class="rd-small">Keep all four above zero. When one sinks, the others follow.</p>${b}`,
        [["Take the seat", start], ["Quick drill instead", () => S.drill(cfg.drill)]]);
    }
    function start() { m = { sov: 50, leg: 50, aut: 50, res: 50 }; year = 0; deck = shuffle(DECK).slice(0, YEARS); log = []; next(); }
    function next() {
      busy = false;
      const lost = M.find(([k]) => m[k] <= 0);
      if (lost) return end(lost[0]);
      if (year >= YEARS) return end(null);
      const c = deck[year];
      S.label(`Year ${year + 1} of ${YEARS}`); S.stat("");
      S.main.innerHTML = `${meters()}<div class="rg-stage"><div class="rg-card" tabindex="0"><div class="rg-face">${face(c.who)}</div><div class="rg-ic">${window.SPR.sprite(IC[c.who] || "question")}</div><div class="rg-who">${E(c.who)}</div><p class="rg-t">${E(c.t)}</p><div class="rg-hint l">${E(c.l[0])}</div><div class="rg-hint r">${E(c.r[0])}</div></div>
        <div class="rg-btns"><button class="rd-btn" data-s="l"><kbd>←</kbd>${E(c.l[0])}</button><button class="rd-btn" data-s="r">${E(c.r[0])}<kbd style="margin:0 0 0 8px">→</kbd></button></div></div><div class="rg-lesson" aria-live="polite"></div>`;
      const card = S.main.querySelector(".rg-card");
      const preview = (side) => { S.main.querySelectorAll(".rg-m").forEach((el) => { const d = side ? (c[side][1][el.dataset.m] || 0) : 0; el.classList.toggle("hot", !!d); el.querySelector(".rg-dot").style.setProperty("--s", Math.min(14, 4 + Math.abs(d) / 1.4) + "px"); }); card.classList.toggle("tl", side === "l"); card.classList.toggle("tr", side === "r"); };
      S.main.querySelectorAll("[data-s]").forEach((b) => { b.onclick = () => choose(b.dataset.s); b.onmouseenter = b.onfocus = () => preview(b.dataset.s); b.onmouseleave = b.onblur = () => preview(null); });
      let x0 = null, dx = 0;
      card.onpointerdown = (e) => { x0 = e.clientX; dx = 0; card.setPointerCapture(e.pointerId); card.style.transition = "none"; };
      card.onpointermove = (e) => { if (x0 === null) return; dx = e.clientX - x0; card.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; preview(dx < -30 ? "l" : dx > 30 ? "r" : null); };
      card.onpointerup = () => { if (x0 === null) return; x0 = null; card.style.transition = ""; if (Math.abs(dx) > 90) choose(dx < 0 ? "l" : "r"); else { card.style.transform = ""; preview(null); } };
      S.keyFn = (e) => { if (e.key === "ArrowLeft") choose("l"); else if (e.key === "ArrowRight") choose("r"); };
      card.focus({ preventScroll: true });
    }
    function choose(side) {
      if (busy) return; busy = true;
      const c = deck[year], fx = c[side][1]; sfx.swoosh();
      Object.keys(fx).forEach((k) => { m[k] = clamp(m[k] + fx[k], 0, 100); });
      let erode = "";
      const low = ["sov", "leg", "aut"].filter((k) => m[k] < 25 && m[k] > 0);
      if (low.length) { ["sov", "leg", "aut"].filter((k) => !low.includes(k)).forEach((k) => { m[k] = clamp(m[k] - 5, 0, 100); }); erode = `${low.map((k) => M.find((x) => x[0] === k)[1]).join(" and ")} ${low.length > 1 ? "are" : "is"} low, so the others erode too (slide 13).`; }
      log.push({ who: c.who, pick: c[side][0], lesson: c.lesson });
      year++;
      const card = S.main.querySelector(".rg-card"); card.style.transition = "transform .3s, opacity .3s"; card.style.transform = `translateX(${side === "l" ? -420 : 420}px) rotate(${side === "l" ? -18 : 18}deg)`; card.style.opacity = "0";
      S.main.querySelectorAll(".rg-m").forEach((el) => { el.querySelector(".rg-bar b").style.height = m[el.dataset.m] + "%"; el.classList.remove("hot"); el.classList.toggle("warn", m[el.dataset.m] < 25); });
      S.main.querySelectorAll("[data-s]").forEach((b) => b.disabled = true);
      const L = S.main.querySelector(".rg-lesson");
      L.innerHTML = `<b>${E(c.lesson)}</b>${erode ? `<p class="er">${E(erode)}</p>` : ""}<button class="btn">Next year</button>`;
      const nb = L.querySelector("button"); nb.onclick = next; nb.focus({ preventScroll: true });
      S.keyFn = (e) => { if (e.key === "Enter" || e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); next(); } };
    }
    function end(lost) {
      const avg = Math.round((m.sov + m.leg + m.aut + m.res) / 4);
      const score = year * 100 + (lost ? 0 : avg * 10);
      const st = lost ? (year >= 10 ? 1 : 0) : (Math.min(m.sov, m.leg, m.aut, m.res) >= 35 ? 3 : 2);
      const isBest = !best || best.score == null || score > best.score; if (isBest) best = { score, stars: st };
      save({ score, stars: st, isBest });
      const [h, p] = lost ? END[lost] : ["You survived", `${YEARS} years in the seat. Final meters: sovereignty ${m.sov}, legitimacy ${m.leg}, authority ${m.aut}, resources ${m.res}. ${st === 3 ? "All four stayed healthy: sovereignty, legitimacy and authority were earned, not assumed." : "You made it, but some meters ran low. Balancing them is the whole job."}`];
      S.label("Your reign"); S.stat("");
      S.main.innerHTML = `<div class="gd-report"><div class="gd-lbl">Year ${year} · ${lost ? "your rule ends" : "full term"}</div><h3>${E(h)}</h3><p>${E(p)}</p>${stars(st, 3)}
        <h4 style="margin:14px 0 6px;font-size:17px">What each decision taught</h4><ol class="rg-log">${log.map((l) => `<li><b>${E(l.who)}:</b> ${E(l.pick)}. <span>${E(l.lesson)}</span></li>`).join("")}</ol>
        <div class="gd-row"><button class="btn again">Reign again</button><a class="btn ghost" href="#topic-1-notes">Back to the notes</a></div></div>`;
      S.main.querySelector(".again").onclick = start; S.keyFn = null;
    }
    title();
  }
  window.GAMES = window.GAMES || {};
  window.GAMES["topic-1"] = { custom: true, maxStars: 3, mount, drill: window.GAMES["topic-1"] };
})();
