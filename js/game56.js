/* Topic 5 (The Observer Mission) and Topic 6 (Build-a-Government) game rounds.
   Answers trace to the Topic 5 and 6 slides and the MinuteVideos democracy video; countries in clues are invented. */
(function () {
  "use strict";
  const it = (n, a, why) => ({ n, a, why });
  window.GAMES = window.GAMES || {};

  // ---------- Topic 5 ----------
  const REG = [["dem", "Democratic"], ["tra", "Transitional"], ["aut", "Authoritarian"], ["tot", "Totalitarian"]];
  const T5R1 = {
    kind: "dossier", title: "Read the regime", tag: "Round 1",
    brief: "Your mission's field notes on each country. Match the clues to Table 1's four regime types.",
    opts: REG, fields: ["Media", "Elections", "Power", "Constitution"],
    items: [
      { n: "Republik Cahaya", f: ["Free, openly critical", "Competitive", "Alternates among parties", "Restrains the government"], a: "dem", why: "Free media, competitive elections, power that alternates: democratic." },
      { n: "Negara Kabus", f: ["Curbed; critical outlets fined", "Held, but flawed", "One strongman dominates", "Selectively interpreted"], a: "tra", why: "Table 1's transitional column: curbed media, flawed elections, rigid one-man power." },
      { n: "Kerajaan Besi", f: ["Obedient", "Rigged", "A small group of generals and officials", "Restrains individuals, not rulers"], a: "aut", why: "Authoritarian: obedient media, rigged elections, power in a small group." },
      { n: "Republik Satu", f: ["State-controlled", "Fake, or none", "Concentrated in one leader", "Worships the state"], a: "tot", why: "Totalitarian: everything state-controlled around one leader and one militant ideology." },
      { n: "Tanah Seimbang", f: ["Free", "Competitive", "Changed hands at the last election", "Courts can overrule ministers"], a: "dem", why: "Alternation in power and a constitution that restrains government: democratic." },
      { n: "Wilayah Senyap", f: ["Obedient", "Rigged", "A royal family and its advisers", "Few civil liberties"], a: "aut", why: "Power in a small group, few liberties, but no total control of life: authoritarian." }
    ]
  };
  const T5R2 = {
    kind: "sort", title: "Totalitarian or authoritarian?", tag: "Round 2",
    brief: "Both are non-democratic, but they aren't the same. Which one is each clue about?",
    bins: [["tot", "Totalitarian"], ["aut", "Authoritarian"]],
    items: [
      it("Every part of personal and social life is the government's business", "tot", "Totalitarian states treat all of life as a political concern."),
      it("An official ideology: Marxism-Leninism or fascism", "tot", "Slide 11."),
      it("Terror is used to enforce obedience", "tot", "Slide 11."),
      it("Can still reform, according to Kirkpatrick", "aut", "Once a system slips into totalitarianism, Kirkpatrick says it can't reform itself."),
      it("No dominating ideology, just vague nationalism", "aut", "Characteristics of autocratic systems, slide 14."),
      it("Doesn't try to control every part of society", "aut", "Slide 12."),
      it("Keeps the trappings of democracy, just for show", "aut", "Slide 13."),
      it("Really begins with Lenin's seizure of power in Russia", "tot", "Slide 10.")
    ]
  };
  const T5R3 = {
    kind: "sort", title: "Five kinds of authoritarianism", tag: "Round 3",
    brief: "Table 3 lists five types. Read each description of an invented country and file it.",
    bins: [["mil", "Military"], ["per", "Personalistic"], ["mon", "Traditional monarchy"], ["dom", "Dominant-party"], ["one", "Single-party"]],
    items: [
      it("Generals took over after a coup and run the ministries", "mil"), it("A junta of army officers rules by decree", "mil"),
      it("Everything depends on one ruler's personal loyalty network", "per"), it("The leader rewrote the rules to stay on indefinitely", "per"),
      it("A royal family rules by inherited right", "mon"), it("The king governs; his relatives hold the key ministries", "mon"),
      it("Other parties are legal, but one party always wins and controls the state", "dom"),
      it("Only one party is allowed to exist", "one"), it("The constitution names one party as the leading force", "one")
    ],
    why: { mil: "Military authoritarianism (Table 3: e.g. Mauritania, Niger).", per: "Personalistic: power centred on one person (Table 3).", mon: "Traditional monarchy (Table 3: e.g. Saudi Arabia, Kuwait).", dom: "Dominant-party: elections exist but one party dominates (Table 3).", one: "Single-party: no legal rivals (Table 3: e.g. China, Cuba)." }
  };
  const T5R4 = {
    kind: "sort", title: "Freedom House bands", tag: "Round 4",
    brief: "Freedom House scores run from 1 (most free) to 7. Free is 1–2.5, partly free 3–5, not free 5.5–7. File each score.",
    bins: [["f", "Free"], ["p", "Partly free"], ["n", "Not free"]],
    items: [it("Score 1", "f"), it("Score 2", "f"), it("Score 2.5", "f"), it("Score 3", "p"), it("Score 4", "p"), it("Score 5", "p"), it("Score 5.5", "n"), it("Score 6.5", "n"), it("Score 7", "n")],
    why: { f: "Free covers 1 to 2.5.", p: "Partly free covers 3 to 5.", n: "Not free covers 5.5 to 7." }
  };
  const T5R5 = {
    kind: "sort", title: "What government does", tag: "Round 5",
    brief: "Government uses its coercive power for three purposes (slide 4). Which one is each action?",
    bins: [["ord", "Domestic order"], ["sec", "External security"], ["wel", "Collective welfare"]],
    items: [
      it("Police patrol the streets at night", "ord"), it("Courts enforce contracts and punish crime", "ord"),
      it("The navy guards the country's waters", "sec"), it("Troops defend the border", "sec"),
      it("Free vaccinations for every child", "wel"), it("Building public schools and clinics", "wel")
    ],
    why: { ord: "Keeping order at home.", sec: "Protecting the state from outside threats.", wel: "Promoting the well-being of the people." }
  };
  const T5R6 = {
    kind: "exam", title: "Mission exam", tag: "Final",
    brief: "Before your report goes to headquarters: eight questions, three hearts.",
    items: [
      { q: "Who defined government as having a monopoly of the legitimate use of physical force?", a: ["Max Weber", "Jeanne Kirkpatrick", "Freedom House"], c: 0, why: "Slide 4." },
      { q: "A “form of government” settles whose hands hold legal authority, the instruments used, and…", a: ["the size of the army", "the rules and procedures its organs follow", "the national anthem"], c: 1, why: "Slide 5." },
      { q: "In Table 1, a military “subordinate to elected officials” belongs to…", a: ["democratic regimes", "authoritarian regimes", "totalitarian regimes"], c: 0, why: "Table 1." },
      { q: "Totalitarian elites are…", a: ["fully accountable", "completely unaccountable", "elected every four years"], c: 1, why: "Slide 10." },
      { q: "Which is a characteristic of autocratic (authoritarian) systems?", a: ["A dominating official ideology", "No civil liberties; media and judiciary controlled", "Power alternates among parties"], c: 1, why: "Slide 14." },
      { q: "China and Cuba are Table 3's examples of…", a: ["single-party rule", "military rule", "traditional monarchy"], c: 0, why: "Table 3." },
      { q: "In the 2015 table, Malaysia scored 4, which is…", a: ["free", "partly free", "not free"], c: 1, why: "3 to 5 is partly free. These are 2015 figures." },
      { q: "Why does Kirkpatrick think the difference matters?", a: ["Authoritarian states can reform; totalitarian ones can't reform themselves", "Totalitarian states are always smaller", "Authoritarian states have no army"], c: 0, why: "Slide 13." }
    ]
  };
  const T5R7 = {"kind": "sort", "title": "The lecturer's examples", "tag": "From class", "brief": "Countries named in class. File each one the way the discussion did. These are class views, not the slide's Table 3.", "bins": [["tot", "Totalitarian"], ["mil", "Military"], ["mon", "Traditional monarchy"], ["dom", "Dominant-party"], ["one", "Single-party"]], "items": [{"n": "North Korea", "a": "tot", "why": "Table 1's totalitarian example, repeated in class."}, {"n": "Thailand, where the military keeps changing governments", "a": "mil", "why": "The class example of military influence."}, {"n": "Brunei, ruled by its sultan", "a": "mon", "why": "Discussed in class as a monarchy."}, {"n": "Saudi Arabia", "a": "mon", "why": "Table 3 and the class discussion."}, {"n": "Singapore, one party that has never lost power", "a": "dom", "why": "The lecturer's example of a dominant party."}, {"n": "Malaysia before its first change of federal government", "a": "dom", "why": "Table 3 lists Malaysia as dominant-party; the lecturer said that's no longer true."}, {"n": "China", "a": "one", "why": "Table 3's single-party example."}, {"n": "Cuba", "a": "one", "why": "Table 3's single-party example."}]};
  const T5R8 = {"kind": "exam", "title": "The class warm-up", "tag": "From class", "brief": "Questions from the class discussion. Three hearts.", "items": [{"q": "The Prime Minister resigns. Does the state still exist?", "a": ["Yes: its core elements keep operating", "No: the state ends with its leader"], "c": 0, "why": "A PM is one politician; the four elements remain."}, {"q": "Weber's monopoly of legitimate force applies…", "a": ["everywhere in the world", "within the state's own territory", "only in wartime"], "c": 1, "why": "Outside its territory a state depends on international relations."}, {"q": "Which three tests did class use to judge a government?", "a": ["Domestic order, external security, collective welfare", "GDP, population, territory", "Media, parties, elections"], "c": 0, "why": "If one fails, something is wrong with the government."}, {"q": "Which three organs must every state have, however autocratic?", "a": ["Legislature, executive, judiciary", "Army, police, media", "King, PM, parliament"], "c": 0, "why": "Without one of them there is no authority."}, {"q": "Why does the lecturer prefer “government” to “regime”?", "a": ["“Regime” sounds like bad government", "“Regime” only means monarchy", "The slides ban the word"], "c": 0, "why": "Government is the neutral term."}, {"q": "Physical force, in the class discussion, is…", "a": ["the ultimate power of the state", "only an instrument, a tool", "illegal in democracies"], "c": 1, "why": "It's a tool that changes with the situation."}]};
  const HOST5 = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M4 2h8v2H4z" fill="#3b5ba5"/><path d="M5 4h6v5H5z" fill="#c98a5e"/><path d="M6 5h1v1H6zM9 5h1v1H9z" fill="#1b1424"/><path d="M7 7h2v1H7z" fill="#8e5a4a"/><path d="M4 10h8v5H4z" fill="#3b5ba5"/><path d="M6 10h4v2H6z" fill="#f2c14e"/><path d="M12 10h2v3h-2z" fill="#f6efd9"/></svg>`;
  window.GAMES["topic-5"] = {
    chapter: "topic-5", rounds: [T5R1, T5R2, T5R3, T5R4, T5R5, T5R7, T5R8, T5R6], theme: "observer", flags: true,
    host: { name: "Encik Saksi · Observer Mission chief", svg: HOST5 },
    intro: "Welcome to the observer mission. We visit countries, watch how power really works, and write it up honestly. A country can call itself a democracy; your job is to read the clues and say what it actually is.",
    start: "Join the mission", first: "Open the first field report", next: "Next report", again: "Run another mission"
  };

  // ---------- Topic 6 ----------
  const T6R1 = {
    kind: "sort", title: "Direct or representative?", tag: "Round 1",
    brief: "Direct (pure) democracy: people decide public affairs themselves. Indirect (representative): people elect others to decide for them.",
    bins: [["dir", "Direct democracy"], ["ind", "Representative democracy"]],
    items: [
      it("Citizens of ancient Athens vote on a new law themselves", "dir", "The video: Athens is where direct democracy began."),
      it("A whole village meets and votes on where to build the well", "dir"),
      it("Voters elect an MP who votes on bills in Parliament", "ind", "Most democracies today are indirect, as the video says."),
      it("Citizens choose a president and a congress to govern for them", "ind"),
      it("Every citizen votes directly on whether to change a rule", "dir"),
      it("A state assembly makes laws for the people who elected it", "ind")
    ],
    why: { dir: "People directly express their will on public affairs.", ind: "People elect representatives to make decisions on their behalf." }
  };
  const T6R2 = {
    kind: "sort", title: "Ranney's four principles", tag: "Round 2",
    brief: "Ranney (2000) organizes democracy on four principles. Which one does each rule protect?",
    bins: [["sov", "Popular sovereignty"], ["eq", "Political equality"], ["con", "Popular consultation"], ["maj", "Majority rule"]],
    items: [
      it("Final authority belongs to the people, not a king or party", "sov"), it("The constitution says power comes from the citizens", "sov"),
      it("Every adult citizen gets exactly one vote", "eq"), it("A rich voter's ballot counts the same as a poor voter's", "eq"),
      it("The government holds hearings to find out what people want", "con"), it("Leaders act on what elections show the public wants", "con"),
      it("The bill passes because more than half voted for it", "maj"), it("The candidate with the most votes wins the seat", "maj")
    ],
    why: { sov: "Popular sovereignty: power ultimately rests with the people.", eq: "Political equality: each citizen counts the same.", con: "Popular consultation: government seeks and follows what people want.", maj: "Majority rule: when people disagree, the majority decides." }
  };
  const T6R3 = {
    kind: "sort", title: "Parliamentary or presidential?", tag: "Round 3",
    brief: "Read each feature from slides 7, 10 and 12. Which system is it?",
    bins: [["par", "Parliamentary"], ["pre", "Presidential"]],
    items: [
      it("Fusion of power between executive and legislature", "par"), it("Ministers are usually members of parliament", "par"),
      it("The head of state appoints the head of government", "par"), it("The head of government may advise dissolving parliament", "par"),
      it("The government is responsible to the assembly", "par"),
      it("Separation of power", "pre"), it("The president is elected by the people for a fixed term", "pre"),
      it("The head of government is also head of state", "pre"), it("No one can sit in both the cabinet and the assembly", "pre"),
      it("The executive is responsible to the constitution", "pre")
    ]
  };
  const T6R4 = {
    kind: "sort", title: "Which model is this country?", tag: "Round 4",
    brief: "File each country from the slides under its system.",
    bins: [["par", "Parliamentary"], ["pre", "Presidential"], ["mix", "Mixed"]],
    items: [it("Malaysia", "par"), it("Great Britain", "par"), it("Canada", "par"), it("Japan", "par"), it("India", "par"),
      it("United States", "pre"), it("Philippines", "pre"), it("Nigeria", "pre"), it("France", "mix"), it("Pakistan", "mix")],
    why: { par: "Slide 6 lists it as parliamentary.", pre: "Slide 9 lists it as presidential.", mix: "Slide 13's example of a mixed system." }
  };
  const T6R5 = {
    kind: "sort", title: "Wire the system", tag: "Round 5",
    brief: "Each line describes who elects or appoints whom, from Figures 1 and 2 and the mixed model. Which design is it?",
    bins: [["par", "Parliamentary"], ["pre", "Presidential"], ["mix", "Mixed"]],
    items: [
      it("Voters elect only the legislature; it chooses and can oust the prime minister", "par", "Figure 1: citizens don't vote directly for the chief executive."),
      it("The cabinet survives only with the House's majority support", "par"),
      it("Voters separately elect the president and the congress", "pre", "Figure 2."),
      it("The president alone picks the department heads", "pre"),
      it("Voters elect a president and an assembly; the president appoints a prime minister", "mix", "Slide 13: France and Pakistan."),
      it("A directly elected president, plus a PM and cabinet who need the assembly's support", "mix")
    ]
  };
  const T6R6 = {
    kind: "exam", title: "Mr. Confuse's exam", tag: "Final",
    brief: "Mr. Confuse from the class activity has eight questions. Three hearts.",
    items: [
      { q: "“Democracy” comes from Greek words meaning…", a: ["people + power", "law + order", "state + government"], c: 0, why: "Dēmos and kratos (the video)." },
      { q: "“Government of the people, by the people, for the people” is quoted on the slide from…", a: ["Winston Churchill", "Abraham Lincoln", "Ranney"], c: 1, why: "Slide 3." },
      { q: "Which is NOT one of Ranney's four principles?", a: ["Majority rule", "Popular consultation", "Separation of powers"], c: 2, why: "The four: popular sovereignty, political equality, popular consultation, majority rule." },
      { q: "The executive branch…", a: ["makes the law", "implements the law", "judges the law"], c: 1, why: "Slide 5: the legislative makes the law." },
      { q: "In a parliamentary system, the executive is divided into…", a: ["dignified and efficient parts", "federal and state parts", "upper and lower houses"], c: 0, why: "Slide 7." },
      { q: "In a presidential system, the executive is directly responsible to…", a: ["the electorate", "the monarch", "the prime minister"], c: 0, why: "Slide 10." },
      { q: "France and Pakistan are examples of…", a: ["parliamentary systems", "presidential systems", "mixed systems"], c: 2, why: "Slide 13." },
      { q: "According to the video, what makes a democracy fail to function?", a: ["A majority that expels or harms its minority", "Having three branches", "Holding elections"], c: 0, why: "Good democracies also protect smaller groups." }
    ]
  };
  const T6R7 = {"kind": "exam", "title": "From the class discussion", "tag": "From class", "brief": "Questions from the Topic 6 class. Three hearts.", "items": [{"q": "When should representatives do popular consultation?", "a": ["Only before elections", "All term, from the day after they win"], "c": 1, "why": "Then voters aren't confused on election day."}, {"q": "Under majority rule, a party that loses the election should…", "a": ["accept the result", "refuse to take its seats"], "c": 0, "why": "Majority rule means the losing side accepts the loss."}, {"q": "Malaysian federal and state law conflict on a shared matter. Which prevails?", "a": ["State law", "Federal law"], "c": 1, "why": "The Federal Constitution gives federal law priority."}, {"q": "Can a US voter pick a president from one party and a representative from another?", "a": ["Yes: they cast two separate votes", "No: one vote covers both"], "c": 0, "why": "Separation of power gives voters two choices."}, {"q": "US midterm elections choose…", "a": ["the president", "Congress only", "the Supreme Court"], "c": 1, "why": "A hostile Congress makes it harder for the president to pass laws."}, {"q": "In the class analogy, the judiciary is the…", "a": ["referee", "coach", "team captain"], "c": 0, "why": "It guards the balance of power, so it must be independent."}, {"q": "An MP who is also a minister may neglect the issue voters elected them for. That risk comes from…", "a": ["fusion of power", "separation of power"], "c": 0, "why": "One person wears both the legislative and executive hat."}]};
  const HOST6 = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M4 1h8v3H4z" fill="#f6efd9"/><path d="M3 3h1v5H3zM12 3h1v5h-1z" fill="#f6efd9"/><path d="M5 4h6v5H5z" fill="#e2a979"/><path d="M6 5h1v1H6zM9 5h1v1H9z" fill="#1b1424"/><path d="M7 7h2v1H7z" fill="#8e2440"/><path d="M3 10h10v5H3z" fill="#1b1424"/><path d="M7 10h2v3H7z" fill="#f6efd9"/></svg>`;
  window.GAMES["topic-6"] = {
    chapter: "topic-6", rounds: [T6R1, T6R2, T6R3, T6R4, T6R5, T6R7, T6R6], theme: "parl", flags: false,
    host: { name: "Tuan Speaker · Constitutional Convention", svg: HOST6 },
    intro: "Order, order! This new country is writing its constitution, and you're the adviser. Before we choose between a parliamentary, presidential or mixed design, prove you know how each one works.",
    start: "Take your seat", first: "First motion", next: "Next motion", again: "Reconvene"
  };
})();
