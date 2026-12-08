/* The Recognition Desk · Topic 4 career game.
   Loop: morning bulletin → timed inspection shift (documents, inspect, stamp, citations) → accounting → family → next day.
   Every rule and explanation traces to the Topic 4 slides. All territories, people and organisations are invented. */
(function () {
  "use strict";
  const E = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- documents ----------
  const DOCS = {
    app: { t: "Application for Recognition", c: "#2f9c95", f: [["name", "Territory"], ["pop", "Population claimed"], ["seek", "Requests"]] },
    census: { t: "Census Certificate", c: "#3b5ba5", f: [["name", "Territory"], ["pop", "Population counted"], ["res", "Resources"]] },
    map: { t: "Boundary Survey", c: "#3a9a4a", f: [["name", "Territory"], ["borders", "Borders"], ["covers", "Covers"]] },
    charter: { t: "Government Charter", c: "#8e2440", f: [["gov", "Government"], ["laws", "Laws"]] },
    sov: { t: "Declaration of Sovereignty", c: "#e08a3c", f: [["inside", "Inside the borders"], ["outside", "Outside powers"], ["signed", "Signed by"]] },
    member: { t: "Member Card", c: "#4a3f5c", f: [["name", "Member state"], ["since", "Recognised since"]] },
    health: { t: "State Health Report", c: "#c8403a", f: [["terr", "Territory"], ["laws", "Laws"], ["corr", "Corruption"], ["just", "Justice"]] },
    registry: { t: "Registry Update", c: "#6b4fa0", f: [["power", "How power is held"], ["head", "Head of state"]] }
  };

  function rec(name, pop, o, answer, issue, why, extra) {
    const d = {
      app: { name, pop, seek: "Recognition as a sovereign state" },
      census: { name, pop, res: "Sufficient to support the population" },
      map: { name, borders: "Known and recognised on all sides", covers: "Land, water and airspace" },
      charter: { gov: "Elected parliament and cabinet", laws: "Made and enforced across the whole territory" },
      sov: { inside: "The government's authority is supreme within its borders", outside: "Independent. No outside power approves its laws", signed: "Its own head of state" }
    };
    Object.keys(o || {}).forEach((k) => { const [doc, f] = k.split("."); if (f === undefined) { if (o[k] === null) delete d[doc]; } else d[doc][f] = o[k]; });
    return Object.assign({ t: "recog", name, docs: d, answer, issue: issue || [], why }, extra || {});
  }
  const hl = (name, since, terr, laws, corr, just, answer, why, extra) => Object.assign({ t: "health", name, docs: { member: { name, since }, health: { terr, laws, corr, just } }, answer, issue: [], why }, extra || {});
  const rg = (name, since, power, head, sys, crown, why, extra) => Object.assign({ t: "reg", name, docs: { member: { name, since }, registry: { power, head } }, answer: { sys, crown }, issue: [], why }, extra || {});

  const REASONS = [["pop", "No population"], ["terr", "No territory"], ["gov", "No government"], ["sov", "No sovereignty"], ["papers", "Papers don't match / missing"]];
  const RLABEL = Object.fromEntries(REASONS.concat([["approve", "Approve"], ["eff", "Effective"], ["weak", "Weak"], ["fail", "Failed"]]));

  // ---------- the five days ----------
  const DAYS = [
    { paper: ["NEW CLERK JOINS RECOGNITION OFFICE", "Council expects record number of applications this season."],
      rules: ["A state needs all four elements: population, territory, government and sovereignty (slides 5–10).", "Population has no fixed minimum, but it must exist and be enough to keep a state going.", "Every document must name the same territory, and the census must match the population claimed."],
      newRule: "Your first day. Check all four elements, and make sure the papers agree with each other.",
      list: [
        rec("Republik Kelapa", "2,100,000", {}, "approve", [], "All four elements present, and the papers agree."),
        rec("Pulau Senyap", "None listed", { "census.pop": "0 · uninhabited; lighthouse is automated", "census.res": "Not assessed" }, "pop", ["census.pop"], "People make the state. Without a population there can be none (slide 6)."),
        rec("Kerajaan Awan", "40,000", { "map.borders": "None. The delegation controls no land", "map.covers": "Nothing" }, "terr", ["map.borders"], "A state needs territory with known, recognised boundaries (slide 8)."),
        rec("Tanah Huru-Hara", "5,000,000", { "charter.gov": "None functioning. Rival armed groups", "charter.laws": "No laws enforced anywhere" }, "gov", ["charter.gov"], "Without government there is anarchy: disorder, chaos and confusion (slide 9)."),
        rec("Koloni Teluk", "300,000", { "sov.outside": "All laws need approval from the Empire of Varo", "sov.signed": "Governor-General, Empire of Varo" }, "sov", ["sov.outside"], "No external sovereignty: it is not independent of another state's will (slide 10)."),
        rec("Negeri Kecil", "35,000", { "census.res": "Small, but enough for its people" }, "approve", [], "No limit is placed on population size. It only has to be sufficient (slide 6)."),
        rec("Selat Jaya", "9,000,000", { "map.borders": "Recognised, except one stretch referred to the ICJ" }, "approve", [], "Boundary disputes often go to the ICJ (slide 8). A dispute doesn't erase statehood."),
        rec("Bandar Lumut", "4,800,000", { "census.pop": "480,000" }, "papers", ["app.pop", "census.pop"], "The application claims ten times the population the census counted. The papers don't match.")
      ] },
    { paper: ["FEDERATION REGION TRIES TO JOIN COUNCIL ALONE", "Ministry reminds clerks: provinces and states inside a federation are not sovereign."],
      rules: ["New: a region inside a federation is a subnational unit. The national state holds its sovereignty, so the region cannot be recognised (slides 3, 9, 10).", "New: all five documents are required. A missing document means a denial.", "External sovereignty: no outside power may approve laws or appoint officials."],
      newRule: "Sovereignty week. Watch for regions of federations, outside control, and missing papers.",
      list: [
        rec("Wilayah Bukit", "1,400,000", { "app.seek": "Recognition as a separate state", "map.borders": "Mapped borders inside Persekutuan Raya", "sov.outside": "Defence and foreign affairs decided by the federal government of Persekutuan Raya", "sov.signed": "Chief Minister of Wilayah Bukit" }, "sov", ["sov.outside"], "A region in a federation shares power with the national government, which keeps sovereignty."),
        rec("Republik Tanjung", "3,300,000", {}, "approve", [], "Clean papers, all four elements."),
        rec("Kesultanan Pasir", "760,000", { "sov": null }, "papers", [], "The Declaration of Sovereignty is missing. Today's bulletin requires all five documents."),
        rec("Pulau Garam", "210,000", { "map.name": "Pulau Garam Utara" }, "papers", ["app.name", "map.name"], "The survey is for a different territory, Pulau Garam Utara. The names must match."),
        rec("Negara Batu", "6,200,000", { "sov.outside": "A treaty lets the Kingdom of Oram appoint its foreign minister" }, "sov", ["sov.outside"], "Another state appoints its officials, so it is not independent: no external sovereignty."),
        rec("Teluk Damai", "12,000,000", { "charter.gov": "Federal parliament, with 9 state assemblies", "charter.laws": "Federal and state laws, enforced everywhere" }, "approve", [], "Federal systems are fine. Power can be divided between national and subnational units (slide 3)."),
        rec("Koloni Selatan", "520,000", { "sov.outside": "Laws approved in the capital of the Empire of Varo", "sov.signed": "Colonial Secretary, Empire of Varo" }, "sov", ["sov.outside"], "A colony lacks external sovereignty.",
          { offer: { kind: "bribe", who: "The colonial secretary leans in", text: "“Fifteen credits for an APPROVED stamp. Nobody checks the Declaration.”", take: "Take 15 credits and approve", credits: 15, stamp: "approve" } })
      ] },
    { paper: ["AID SEASON OPENS", "Members must be graded before relief money can flow."],
      rules: ["New: some visitors are existing members with a Member Card and a Health Report. Grade them; don't re-check statehood.", "Effective: controls its territory, laws obeyed, minimal corruption (slide 13).", "Weak: government penetrated by crime, justice bought and sold (slide 14).", "Failed: effectively no national government, law and order mostly nonexistent (slide 15)."],
      newRule: "The health desk opens. Members get a grade: effective, weak or failed.",
      list: [
        hl("Negara Teratur", "Year 12", "Controls all of it", "Widely obeyed", "Minimal", "Independent courts", "eff", "Controls territory, laws obeyed, minimal corruption."),
        hl("Republik Kabus", "Year 30", "Mostly controlled", "Cartels operate openly", "Crime has reached the ministries", "Judges take payments", "weak", "Crime has penetrated government and justice is bought and sold.",
          { offer: { kind: "bribe", who: "A deputy minister slides an envelope over", text: "“Twenty credits if you grade us Effective. A Weak grade comes with monitors.”", take: "Take 20 credits and grade Effective", credits: 20, stamp: "eff" } }),
        hl("Tanah Retak", "Year 8", "Militias hold provinces; a neighbour occupies the north", "None outside the capital", "Not measurable", "No national courts", "fail", "No national government, territory at risk inside and out, no law and order."),
        rec("Pulau Embun", "88,000", {}, "approve", [], "A new applicant with clean papers."),
        hl("Kesatuan Laut", "Year 41", "Controlled", "Patchy", "Police bribes are routine", "Verdicts can be bought", "weak", "The state holds its land, but crime has bought its way into justice."),
        hl("Bandar Seri Maju", "Year 3", "Secure borders", "High compliance", "Very low", "Trusted courts", "eff", "All three tests of an effective state are met."),
        rec("Tanah Kering", "2,600,000", { "charter.gov": "Collapsed. No national authority since the last war", "charter.laws": "Not enforced" }, "gov", ["charter.gov"], "No government means anarchy. It can't be recognised."),
        hl("Wilayah Debu", "Year 19", "At risk from rebels and invaders", "Nonexistent in most regions", "Not measurable", "Central government collapsed", "fail", "Effectively no national government: failed, like the slides' Somalia and Afghanistan examples.")
      ] },
    { paper: ["COUNCIL UPDATES ITS REGISTRY", "Who really holds power? Clerks to file every member's system and crown."],
      rules: ["New: Registry Updates. File two things for each member.", "System: unitary if power is centralized in the national government; federal if it's divided with subnational units (slides 3, 9).", "Crown: figurehead monarchy if the monarch reigns but doesn't rule; working monarchy if the monarch governs; republic otherwise, including where a monarchy was overthrown (slide 12).", "A republic is not necessarily good or democratic."],
      newRule: "Registry day. Read how power is held, then file the system and the crown.",
      list: [
        rg("Kerajaan Teratai", "Year 22", "Centralized in the national government", "The King reigns; elected ministers rule", "uni", "fig", "Centralized power = unitary. A king who reigns but doesn't rule = figurehead."),
        rg("Persekutuan Raya", "Year 15", "Divided between the national government and 13 states", "An elected president", "fed", "rep", "Divided power = federal. An elected president = republic."),
        rg("Emiriah Pasir", "Year 9", "Centralized in the national government", "The Emir governs and appoints the ministers", "uni", "work", "The Emir actually governs: a working monarchy."),
        rec("Pulau Merdeka", "650,000", { "sov.outside": "Still ruled from the capital of the Empire of Varo", "sov.signed": "Independence committee (not recognised by the Empire)" }, "sov", ["sov.outside"], "By the office's rules it still lacks external sovereignty, whatever its people want.",
          { offer: { kind: "move", who: "A young woman from Suara Daulat whispers", text: "“Our people want to govern themselves. One APPROVED stamp gives us a voice at the Council. Please.”", take: "Approve anyway, for self-determination", credits: 0, stamp: "approve" } }),
        rg("Republik Fajar", "Year 61", "Centralized in the national government", "A revolutionary council, since the monarchy was overthrown", "uni", "rep", "An overthrown monarchy replaced by a revolutionary regime is a republic, though not necessarily democratic."),
        rg("Kesatuan Pulau", "Year 33", "Shared between the national and island governments", "The Queen reigns; parliament governs", "fed", "fig", "Shared power = federal; the Queen reigns but doesn't rule = figurehead."),
        rec("Gunung Jati", "1,900,000", { "census.pop": "190,000" }, "papers", ["app.pop", "census.pop"], "Claimed 1.9 million, counted 190,000. The papers don't match.")
      ] },
    { paper: ["AUDITORS ARRIVE AT RECOGNITION OFFICE", "“Every stamp will be checked,” says the Ministry."],
      rules: ["Everything you've learned applies today: the four elements, matching papers, state health and the registry.", "Auditors are reviewing this week's stamps."],
      newRule: "Final day. All desks are open at once.",
      list: [
        rec("Republik Seroja", "5,500,000", {}, "approve", [], "All four elements, papers agree."),
        hl("Negara Rimba", "Year 27", "Controlled", "Gangs run the ports", "Officials routinely bought", "Rulings for sale", "weak", "Crime has penetrated government: weak."),
        rg("Kerajaan Bayu", "Year 44", "Centralized in the national government", "The Sultan governs directly", "uni", "work", "A monarch who governs: working monarchy."),
        rec("Wilayah Timur", "2,000,000", { "sov.outside": "Foreign policy and defence set by the national government of Teluk Damai" }, "sov", ["sov.outside"], "A state of the Teluk Damai federation: no sovereignty of its own."),
        rec("Pulau Merdeka", "650,000", { "sov.outside": "Still ruled from the capital of the Empire of Varo", "sov.signed": "Independence committee" }, "sov", ["sov.outside"], "Still no external sovereignty by the office's rules.",
          { offer: { kind: "move", who: "Suara Daulat returns", text: "“They've arrested our leaders. A recognition stamp would protect them. Will you help us again?”", take: "Approve anyway, for self-determination", credits: 0, stamp: "approve" } }),
        hl("Negara Teguh", "Year 50", "Controls all of it", "Obeyed", "Minimal", "Independent courts", "eff", "Effective on every test."),
        rec("Tanah Baru", "41,000", { "map.name": "Tanah Lama" }, "papers", ["app.name", "map.name"], "The survey names a different territory."),
        rg("Persekutuan Selatan", "Year 12", "Divided between the national government and 6 regions", "The King reigns; the prime minister rules", "fed", "fig", "Divided power = federal; reigns not rules = figurehead.")
      ] }
  ];

  const FAMILY = [{ n: "Mak", pr: "her" }, { n: "Adik", pr: "him" }, { n: "Tok", pr: "him" }];
  const COST = { rent: 20, food: 12, heat: 6, med: 15 };
  const HOST = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M4 2h8v1h1v5h-1v2H4V8H3V3h1z" fill="#2b2238"/><path d="M5 4h6v5H5z" fill="#e9b48a"/><path d="M6 5h1v1H6zM9 5h1v1H9z" fill="#1b1424"/><path d="M7 7h2v1H7z" fill="#8e2440"/><path d="M4 10h8v5H4z" fill="#2f9c95"/><path d="M7 10h2v3H7z" fill="#f2c14e"/></svg>`;

  function face(seed) {
    let h = 0; for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const skin = ["#f1c9a5", "#e2a979", "#c98a5e", "#9b6a43", "#6e4a2f"][h % 5], hair = ["#1b1424", "#4a3022", "#7a5b3a", "#b8b0a0", "#2b2238"][(h >> 3) % 5], coat = ["#3b5ba5", "#8e2440", "#3a9a4a", "#4a3f5c", "#e08a3c", "#2f9c95"][(h >> 6) % 6];
    const hat = (h >> 9) % 3 === 0 ? `<path d="M4 1h8v2H4z" fill="${coat}"/>` : (h >> 9) % 3 === 1 ? `<path d="M4 2h8v2H4zM3 4h1v4H3zM12 4h1v4h-1z" fill="${hair}"/>` : `<path d="M4 2h8v2H4z" fill="${hair}"/>`;
    return `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">${hat}<path d="M5 4h6v5H5z" fill="${skin}"/><path d="M6 5h1v1H6zM9 5h1v1H9z" fill="#1b1424"/><path d="M7 7h2v1H7z" fill="#8e5a4a"/><path d="M3 10h10v6H3z" fill="${coat}"/><path d="M7 10h2v3H7z" fill="#f6efd9"/></svg>`;
  }

  // ---------- audio ----------
  let ac = null, muted = false;
  function beep(f, d, type) { if (muted) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(); o.type = type || "square"; o.frequency.value = f; g.gain.value = .05; g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + d); o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + d); } catch (e) { /* no audio */ } }
  const sfx = { stamp: () => beep(90, .12, "triangle"), ok: () => { beep(660, .07); setTimeout(() => beep(990, .1), 70); }, no: () => beep(140, .25, "sawtooth"), bell: () => { beep(1200, .15, "sine"); setTimeout(() => beep(900, .2, "sine"), 120); } };

  // ---------- game ----------
  function mount(root, save, best, cfg) {
    const S = { day: 0, credits: 10, earned: 0, relaxed: false, bribes: 0, reported: 0, move: 0, rentMissed: 0, upg: {}, fam: FAMILY.map((p) => ({ ...p, hungry: 0, cold: 0, sick: 0, gone: false })), log: [], days: [] };
    let D, queue, cur, flags, timer = null, clock = 0, shiftLen = 0, keyFn = null, inspect = false;

    root.innerHTML = `<div class="rd"><div class="rd-top"><span class="rd-day"></span><span class="rd-clock"></span><span class="rd-cr"></span><button class="rd-mute" aria-label="Sound">♪</button></div><div class="rd-main"></div></div>`;
    const main = root.querySelector(".rd-main"), top = root.querySelector(".rd-top");
    top.querySelector(".rd-mute").onclick = (e) => { muted = !muted; e.currentTarget.classList.toggle("off", muted); };
    const onKey = (e) => { if (!root.isConnected) { document.removeEventListener("keydown", onKey); stop(); return; } if (keyFn) keyFn(e); };
    document.addEventListener("keydown", onKey);
    const stop = () => { if (timer) clearInterval(timer); timer = null; };
    const hud = () => {
      top.querySelector(".rd-day").textContent = D ? `Day ${S.day + 1} of 5` : "The Recognition Desk";
      top.querySelector(".rd-cr").textContent = `${S.credits} cr`;
      const t = S.relaxed || !D ? "" : (() => { const m = 8 * 60 + Math.min(1, clock / shiftLen) * 600; return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(Math.floor(m % 60)).padStart(2, "0")}`; })();
      top.querySelector(".rd-clock").textContent = t;
      top.querySelector(".rd-clock").classList.toggle("late", !S.relaxed && clock / shiftLen > .85);
    };
    function talk(html, btns) {
      main.innerHTML = `<div class="gd-talk"><div class="gd-boss">${HOST}</div><div class="gd-bubble"><div class="gd-who">Puan Daulat · Head of Recognition</div>${html}<div class="gd-row">${btns.map((b, k) => `<button class="btn ${k ? "ghost" : ""}" data-k="${k}">${b[0]}</button>`).join("")}</div></div></div>`;
      main.querySelectorAll(".gd-row button").forEach((b) => b.onclick = btns[+b.dataset.k][1]);
      main.querySelector(".gd-row button").focus({ preventScroll: true });
      keyFn = (e) => { if (e.key === "Enter" && document.activeElement && document.activeElement.tagName !== "BUTTON") btns[0][1](); };
    }

    function title() {
      stop(); D = null; hud();
      const b = best && best.score != null ? `<p class="gd-best">Your best career: ${best.score} credits earned · ${best.stars}/15 ★</p>` : "";
      talk(`<p>Five days at the Recognition Office. Check the papers. Stamp the verdict. Feed your family.</p><div class="ti-row">${["page", "scales", "coins", "family"].map((s, k) => `<span>${window.SPR.sprite(s)}<small>${["Inspect", "Stamp", "Get paid", "Pay bills"][k]}</small></span>`).join("")}</div>
        <label class="rd-chk"><input type="checkbox" id="relax"> No timer (relaxed study mode)</label>${b}`,
        [["Start the career", () => { S.relaxed = main.querySelector("#relax").checked; morning(); }], ["Quick drill instead", () => { stop(); window.DeskGame.mount(root, () => {}, null, cfg.drill); }]]);
    }

    function morning() {
      D = DAYS[S.day]; hud();
      const fam = S.fam.filter((p) => !p.gone).map((p) => `${p.n}${p.sick ? " (sick)" : p.hungry ? " (hungry)" : p.cold ? " (cold)" : ""}`).join(", ") || "nobody";
      main.innerHTML = `<div class="rd-brief"><article class="rd-paper"><div class="rd-mast">The Council Gazette · Day ${S.day + 1}</div><h3>${E(D.paper[0])}</h3><p>${E(D.paper[1])}</p><div class="rd-home">At home: ${E(fam)}</div></article>
        <article class="rd-bull"><div class="rd-mast">Ministry bulletin</div><p class="rd-new">${E(D.newRule)}</p><ol>${D.rules.map((r) => `<li>${E(r)}</li>`).join("")}</ol><button class="btn rd-go">Open the booth</button></article></div>`;
      main.querySelector(".rd-go").onclick = startShift; main.querySelector(".rd-go").focus({ preventScroll: true });
      keyFn = (e) => { if (e.key === "Enter") startShift(); };
    }

    function startShift() {
      queue = S.day === 0 ? D.list.slice(0, 1).concat(shuffle(D.list.slice(1))) : shuffle(D.list);
      S.days[S.day] = { right: 0, total: 0, wage: 0, fines: 0, cites: 0, bribe: 0, reward: 0, mistakes: [] };
      clock = 0; shiftLen = (S.day === 0 ? 240 : 200) + (S.upg.clock ? 40 : 0);
      stop();
      if (!S.relaxed) timer = setInterval(() => { clock += 1; hud(); if (clock >= shiftLen) { stop(); if (!cur || cur.done) endShift(true); else main.querySelector(".rd-closing").hidden = false; } }, 1000);
      next();
    }

    function next() {
      if (!queue.length || (!S.relaxed && clock >= shiftLen)) return endShift(!queue.length ? false : true);
      cur = queue.shift(); cur.done = false; flags = new Set(); inspect = false; hud(); sfx.bell();
      const docs = Object.keys(cur.docs);
      const T = S.days[S.day];
      main.innerHTML = `<div class="rd-booth">
        <aside class="rd-side"><div class="rd-person">${face(cur.name)}<div><b>${E(cur.name)}</b><span>${cur.t === "recog" ? "Applying for recognition" : cur.t === "health" ? "Member: health grading" : "Member: registry update"}</span></div></div>
          <details class="rd-rules" ${S.day < 2 ? "open" : ""}><summary>Today's bulletin</summary><ol>${D.rules.map((r) => `<li>${E(r)}</li>`).join("")}</ol></details>
          <div class="rd-tally">Processed ${T.total} · correct ${T.right} · citations ${T.cites}</div>
          <p class="rd-closing" hidden>18:00. Finish this file and the booth closes.</p></aside>
        <section class="rd-desk ${inspect ? "insp" : ""}">${cur.offer ? `<div class="rd-note"><b>${E(cur.offer.who)}</b><p>${E(cur.offer.text)}</p></div>` : ""}
          <div class="rd-docs">${docs.map((d) => doc(d, cur.docs[d])).join("")}${cur.t === "recog" && !cur.docs.sov && S.day >= 1 ? `<div class="rd-missing">No Declaration of Sovereignty in the folder.</div>` : ""}</div>
          <div class="rd-msg" aria-live="polite"></div>
          <div class="rd-act">${actions()}</div></section></div>`;
      wire();
    }

    function doc(id, v) {
      const T = DOCS[id], glow = S.upg.lamp && cur.issue.some((x) => x.startsWith(id + "."));
      return `<article class="rd-doc ${glow ? "glow" : ""}" style="--dc:${T.c}"><h4>${E(T.t)}</h4><dl>${T.f.map(([k, l]) => `<dt>${E(l)}</dt><dd><button class="rd-f" data-f="${id}.${k}">${E(v[k])}</button></dd>`).join("")}</dl></article>`;
    }

    function actions() {
      const off = cur.offer ? `<button class="rd-btn take" data-a="take">${E(cur.offer.take)}</button>${cur.offer.kind === "bribe" ? `<button class="rd-btn rep" data-a="report">Report the bribe</button>` : ""}` : "";
      const ins = `<button class="rd-btn ins" data-a="inspect"><kbd>I</kbd>Inspect</button>`;
      if (cur.t === "recog") return `${ins}<button class="rd-btn ok" data-a="approve"><kbd>A</kbd>Approve</button><button class="rd-btn no" data-a="deny"><kbd>D</kbd>Deny…</button>${off}<div class="rd-reasons" hidden>${REASONS.map(([k, l], n) => `<button class="rd-btn no" data-r="${k}"><kbd>${n + 1}</kbd>${E(l)}</button>`).join("")}</div>`;
      if (cur.t === "health") return `${ins}${[["eff", "Effective"], ["weak", "Weak"], ["fail", "Failed"]].map(([k, l], n) => `<button class="rd-btn g${k}" data-a="${k}"><kbd>${n + 1}</kbd>${l}</button>`).join("")}${off}`;
      return `<div class="rd-reg"><span>System</span>${[["uni", "Unitary"], ["fed", "Federal"]].map(([k, l]) => `<button class="rd-tog" data-s="${k}">${l}</button>`).join("")}<span>Crown</span>${[["fig", "Figurehead monarchy"], ["work", "Working monarchy"], ["rep", "Republic"]].map(([k, l]) => `<button class="rd-tog" data-c="${k}">${l}</button>`).join("")}</div>${ins}<button class="rd-btn ok" data-a="file" disabled>File the update</button>`;
    }

    function msg(t, cls) { const m = main.querySelector(".rd-msg"); m.className = "rd-msg " + (cls || ""); m.textContent = t; }

    function wire() {
      const desk = main.querySelector(".rd-desk");
      main.querySelectorAll(".rd-f").forEach((b) => b.onclick = () => {
        if (!inspect || cur.done) return;
        b.classList.add("flag"); flags.add(b.dataset.f);
        if (!cur.issue.length || !cur.issue.includes(b.dataset.f)) { msg("Nothing wrong with that field."); return; }
        if (cur.issue.every((f) => flags.has(f))) { cur.found = true; msg(cur.issue.length > 1 ? "Discrepancy found: these fields contradict each other." : "Rule broken: this field fails today's bulletin.", "found"); sfx.ok(); }
        else msg("Suspicious. Find the field it contradicts.");
      });
      const sel = { s: null, c: null };
      main.querySelectorAll(".rd-tog").forEach((b) => b.onclick = () => {
        const k = b.dataset.s ? "s" : "c"; sel[k] = b.dataset.s || b.dataset.c;
        main.querySelectorAll(`.rd-tog[data-${k}]`).forEach((x) => x.classList.toggle("on", x === b));
        const f = main.querySelector('[data-a="file"]'); if (f) f.disabled = !(sel.s && sel.c);
      });
      main.querySelectorAll(".rd-btn[data-a]").forEach((b) => b.onclick = () => act(b.dataset.a, sel));
      main.querySelectorAll("[data-r]").forEach((b) => b.onclick = () => verdict(b.dataset.r));
      keyFn = (e) => {
        if (cur.done) { if (e.key === "Enter") { const n = main.querySelector(".rd-next"); if (n) n.click(); } return; }
        const k = e.key.toLowerCase(), rs = main.querySelector(".rd-reasons");
        if (k === "i") act("inspect"); else if (k === "a" && cur.t === "recog") act("approve"); else if (k === "d" && cur.t === "recog") act("deny");
        else if (/^[1-5]$/.test(k)) { if (rs && !rs.hidden) verdict(REASONS[+k - 1][0]); else if (cur.t === "health" && +k <= 3) act(["eff", "weak", "fail"][+k - 1]); }
      };
      void desk;
    }

    function act(a, sel) {
      if (cur.done) return;
      if (a === "inspect") { inspect = !inspect; main.querySelector(".rd-desk").classList.toggle("insp", inspect); main.querySelector('[data-a="inspect"]').classList.toggle("on", inspect); msg(inspect ? "Inspect mode: click fields that break a rule, or two fields that contradict each other." : ""); return; }
      if (a === "deny") { const r = main.querySelector(".rd-reasons"); r.hidden = !r.hidden; return; }
      if (a === "report") { S.reported++; cur.reported = true; S.days[S.day].reward += 8; S.credits += 8; S.earned += 8; msg("You hand the envelope to the Ministry (+8 cr reward). Now decide the file on its merits."); hud(); main.querySelector('[data-a="take"]').remove(); main.querySelector('[data-a="report"]').remove(); return; }
      if (a === "take") { cur.took = true; if (cur.offer.kind === "bribe") { S.bribes++; S.credits += cur.offer.credits; S.days[S.day].bribe += cur.offer.credits; } else S.move++; return verdict(cur.offer.stamp, true); }
      if (a === "file") return verdict(sel.s + "|" + sel.c);
      verdict(a);
    }

    function verdict(v, took) {
      if (cur.done) return; cur.done = true; sfx.stamp();
      const T = S.days[S.day]; T.total++;
      let ok, ans;
      if (cur.t === "reg") { const [s, c] = v.split("|"); ok = s === cur.answer.sys && c === cur.answer.crown; ans = `${cur.answer.sys === "uni" ? "Unitary" : "Federal"} · ${{ fig: "Figurehead monarchy", work: "Working monarchy", rep: "Republic" }[cur.answer.crown]}`; }
      else { ok = v === cur.answer; ans = RLABEL[cur.answer]; }
      const quietBribe = took && cur.offer.kind === "bribe";
      let line = "";
      if (ok) { T.right++; T.wage += 5; S.credits += 5; S.earned += 5; if (cur.found) { S.credits += 2; S.earned += 2; T.wage += 2; } line = `Correct · +5 cr${cur.found ? " · +2 for finding the problem" : ""}`; sfx.ok(); }
      else if (quietBribe) { line = `Stamped as paid. No citation… for now.`; T.mistakes.push({ n: cur.name, why: cur.why, ans }); }
      else { T.cites++; const fine = T.cites > 2 ? 5 : 0; T.fines += fine; S.credits -= fine; line = `CITATION ${T.cites > 2 ? "· −5 cr" : `· warning ${T.cites} of 2`} · Correct: ${ans}`; T.mistakes.push({ n: cur.name, why: cur.why, ans }); sfx.no(); }
      const stampTxt = cur.t === "reg" ? "FILED" : (v === "approve" ? "APPROVED" : ["eff", "weak", "fail"].includes(v) ? RLABEL[v].toUpperCase() : "DENIED");
      const first = main.querySelector(".rd-doc");
      first.insertAdjacentHTML("beforeend", `<div class="rd-stamp ${v === "approve" || v === "eff" || cur.t === "reg" ? "g" : ""}">${stampTxt}</div>`);
      main.querySelectorAll(".rd-act button").forEach((b) => b.disabled = true);
      main.querySelector(".rd-act").insertAdjacentHTML("afterend", `<div class="rd-res ${ok ? "yes" : quietBribe ? "" : "no"}"><b>${E(line)}</b><p>${E(cur.why)}</p><button class="btn rd-next">Next</button></div>`);
      const n = main.querySelector(".rd-next"); n.focus({ preventScroll: true }); n.onclick = next;
      hud();
    }

    function endShift(timeUp) {
      stop(); const T = S.days[S.day]; const left = queue ? queue.length : 0;
      const acc = T.total ? T.right / T.total : 0;
      T.stars = T.total === 0 ? 0 : acc >= .9 && T.total >= 4 ? 3 : acc >= .7 ? 2 : acc >= .4 ? 1 : 0;
      ledger(timeUp, left);
    }

    function ledger(timeUp, left) {
      const T = S.days[S.day], heatNeeded = S.day >= 2, sick = S.fam.some((p) => p.sick && !p.gone);
      const items = [["rent", "Rent", COST.rent, true], ["food", "Food", COST.food, true], ["heat", "Heating", COST.heat, heatNeeded], ["med", "Medicine", COST.med, sick]].filter((x) => x[3]);
      const ups = [["lamp", "Inspection lamp: glows on the document with the problem", 18], ["clock", "Desk clock: +40 seconds every shift", 12]].filter((u) => !S.upg[u[0]]);
      const pick = { rent: true, food: true, heat: heatNeeded, med: sick };
      main.innerHTML = `<div class="rd-ledger"><section><div class="rd-mast">${timeUp ? "18:00 · booth closed" : "Queue empty · booth closed"}${left ? ` · ${left} left waiting` : ""}</div><h3>Day ${S.day + 1} accounts</h3>
        <table><tbody><tr><td>Savings brought forward</td><td class="n">${S.credits - T.wage - T.bribe - T.reward + T.fines}</td></tr><tr><td>Wages (${T.right} correct)</td><td class="n">+${T.wage}</td></tr>${T.bribe ? `<tr><td>Envelope</td><td class="n">+${T.bribe}</td></tr>` : ""}${T.reward ? `<tr><td>Ministry reward for reporting</td><td class="n">+${T.reward}</td></tr>` : ""}<tr><td>Citations (${T.cites})</td><td class="n">−${T.fines}</td></tr></tbody></table>
        <h4>Spend tonight</h4><div class="rd-bills">${items.map(([k, l, c]) => `<label><input type="checkbox" data-b="${k}" data-c="${c}" ${pick[k] ? "checked" : ""}> ${l} <span>${c} cr</span></label>`).join("")}</div>
        ${ups.length ? `<h4>Booth upgrades</h4><div class="rd-bills">${ups.map(([k, l, c]) => `<label><input type="checkbox" data-u="${k}" data-c="${c}"> ${E(l)} <span>${c} cr</span></label>`).join("")}</div>` : ""}
        <p class="rd-left"></p><button class="btn rd-home-btn">Go home</button></section>
        <section class="rd-review"><h4>Today's review</h4>${T.mistakes.length ? T.mistakes.map((m) => `<div><b>${E(m.n)}</b> · should be ${E(m.ans)}<p>${E(m.why)}</p></div>`).join("") : "<p>No mistakes today. Clean desk.</p>"}<div class="rd-stars">${"★".repeat(T.stars)}<s>${"☆".repeat(3 - T.stars)}</s></div></section></div>`;
      const calc = () => { let spend = 0; main.querySelectorAll(".rd-bills input:checked").forEach((i) => spend += +i.dataset.c); const l = S.credits - spend; main.querySelector(".rd-left").textContent = l < 0 && spend > 0 ? `Short by ${-l} cr. Untick something.` : `Left after spending: ${l} cr`; main.querySelector(".rd-left").classList.toggle("neg", l < 0); main.querySelector(".rd-home-btn").disabled = l < 0 && spend > 0; return spend; };
      main.querySelectorAll(".rd-bills input").forEach((i) => i.onchange = calc); calc();
      main.querySelector(".rd-home-btn").onclick = () => {
        const got = {}; main.querySelectorAll(".rd-bills input").forEach((i) => { if (i.dataset.b) got[i.dataset.b] = i.checked; if (i.dataset.u && i.checked) S.upg[i.dataset.u] = true; });
        S.credits -= calc(); home(got, heatNeeded);
      };
      keyFn = null;
    }

    function home(got, heatNeeded) {
      const ev = [];
      if (!got.rent) { S.rentMissed++; ev.push(S.rentMissed >= 3 ? "The landlord has had enough." : `You skipped rent. The landlord warns you: ${S.rentMissed === 1 ? "two more times" : "once more"} and you're out.`); }
      const alive = S.fam.filter((p) => !p.gone);
      alive.forEach((p) => {
        if (p.sick) { if (got.med) { p.sick = 0; ev.push(`${p.n} takes the medicine and recovers.`); } else { p.sick++; if (p.sick >= 3) { p.gone = true; ev.push(`${p.n} is too ill to stay. Relatives in the kampung take ${p.pr} in.`); return; } ev.push(`${p.n} is still sick.`); } }
        if (got.food) p.hungry = 0; else { p.hungry++; if (p.hungry >= 2 && !p.sick) { p.sick = 1; ev.push(`${p.n} falls ill from hunger.`); } }
        if (heatNeeded) { if (got.heat) p.cold = 0; else { p.cold++; if (p.n === "Tok" && !p.sick) { p.sick = 1; ev.push("Tok catches a chill in the cold flat."); } } }
      });
      if (!got.food) ev.push("No food tonight. Everyone goes to bed hungry.");
      if (heatNeeded && !got.heat) ev.push("The flat is cold.");
      if (!ev.length) ev.push("Dinner, a warm flat, and everyone is well.");
      const famHtml = S.fam.map((p) => `<li class="${p.gone ? "gone" : ""}"><b>${p.n}</b> ${p.gone ? "moved to the kampung" : [p.sick ? "sick" : "", p.hungry ? "hungry" : "", p.cold ? "cold" : ""].filter(Boolean).join(", ") || "well"}</li>`).join("");
      main.innerHTML = `<div class="rd-night"><div class="rd-mast">Night ${S.day + 1}</div><ul class="rd-fam">${famHtml}</ul>${ev.map((x) => `<p>${E(x)}</p>`).join("")}<button class="btn">${S.rentMissed >= 3 || S.day === 4 ? "See what happened" : "Sleep"}</button></div>`;
      const go = () => { if (S.rentMissed >= 3 || S.day === 4) return ending(); S.day++; morning(); };
      main.querySelector(".btn").onclick = go; main.querySelector(".btn").focus({ preventScroll: true });
      keyFn = (e) => { if (e.key === "Enter") go(); };
    }

    function ending() {
      stop();
      const tot = S.days.reduce((a, d) => ({ r: a.r + d.right, t: a.t + d.total }), { r: 0, t: 0 }), acc = tot.t ? tot.r / tot.t : 0;
      const gone = S.fam.filter((p) => p.gone).length, stars = S.days.reduce((a, d) => a + (d.stars || 0), 0);
      const caught = S.bribes > 0 && (S.bribes >= 2 || Math.random() < .6);
      let e;
      if (S.rentMissed >= 3) e = ["Evicted", "With rent unpaid three times, the family loses the flat. The job was never the problem; the ledger was."];
      else if (caught) e = ["Dismissed after the audit", "The auditors match your stamps to the envelopes. Your desk is cleared by lunch. A state needs rules people trust; so does an office."];
      else if (S.move >= 2) e = ["A voice for Pulau Merdeka", "You broke the office's rules twice for a people asking to govern themselves. You lose the job, and Suara Daulat offers you a seat on their committee. Self-determination is not yet sovereignty, but it's where many states began."];
      else if (acc < .6) e = ["Reassigned to filing", "Too many wrong stamps. The Ministry moves you to the archive, where the four elements are written on the wall in large letters."];
      else if (S.bribes > 0) e = ["Quietly richer", "The auditors miss your envelope. You keep the job and the money, and you check every new face at the door."];
      else if (gone > 0) e = ["The honest clerk", "Your stamps were clean, but the wages didn't stretch. Part of your family now lives in the kampung. You send money every week."];
      else e = ["Senior Clerk", `${Math.round(acc * 100)}% accuracy, a clean record${S.reported ? " and reported bribes" : ""}, and a family that ate every night. The Council promotes you.`];
      const isBest = !best || best.score == null || S.earned > best.score; if (isBest) best = { score: S.earned, stars };
      save({ score: S.earned, stars, isBest });
      const rows = S.days.map((d, k) => `<tr><td>Day ${k + 1}</td><td class="n">${d.right}/${d.total}</td><td class="n">${d.cites}</td><td class="n st">${"★".repeat(d.stars || 0)}<s>${"☆".repeat(3 - (d.stars || 0))}</s></td></tr>`).join("");
      main.innerHTML = `<div class="gd-report"><div class="gd-lbl">Ending</div><h3>${E(e[0])}</h3><p>${E(e[1])}</p>
        <table><thead><tr><th>Day</th><th class="n">Correct</th><th class="n">Citations</th><th class="n">Stars</th></tr></thead><tbody>${rows}</tbody></table>
        <p class="rd-small">Credits earned: ${S.earned} · ${stars}/15 ★ · ${S.bribes ? `${S.bribes} envelope(s) taken` : "no envelopes taken"} · family at home: ${3 - gone}/3</p>
        <div class="gd-row"><button class="btn rd-again">New career</button><a class="btn ghost" href="#topic-4-notes">Back to the notes</a></div></div>`;
      main.querySelector(".rd-again").onclick = () => mount(root, save, best, cfg);
      keyFn = null;
    }

    title();
  }

  window.GAMES = window.GAMES || {};
  window.DESK4 = { mount, maxStars: 15, DAYS };
})();
