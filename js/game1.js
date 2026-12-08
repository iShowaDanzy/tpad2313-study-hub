/* The Politics Desk · Topic 1 game rounds.
   Answers trace to the Topic 1 slides and the two Topic 1 lecture videos; headlines are invented for practice. */
(function () {
  "use strict";
  const it = (n, a, why) => ({ n, a, why });

  const R1 = {
    kind: "sort", title: "Who gets what, when and how", tag: "Round 1",
    brief: "Lasswell's definition splits every political story into a who, a how and a what. File each piece of the story.",
    bins: [["who", "Who"], ["how", "How"], ["what", "What"]],
    items: [it("Political leaders", "who"), it("Political parties", "who"), it("Interest groups", "who"), it("Voters", "who"),
      it("Voting", "how"), it("Campaigning", "how"), it("Lobbying", "how"), it("The state's use of force", "how", "The lecture lists state force among the methods of politics: a “how”."),
      it("Public policy", "what"), it("A new act of Parliament", "what", "Laws, bills and acts are outcomes of government: a “what”."), it("Military policy", "what"), it("A welfare programme", "what")],
    why: { who: "“Who”: political leaders, parties, interest groups and voters (slide 8).", how: "“How”: political activities like voting, campaigning and lobbying (slide 8).", what: "“What”: what government does, or public policy (slide 8)." }
  };

  const R2 = {
    kind: "sort", title: "Manifestations of politics", tag: "Round 2",
    brief: "Politics shows up in five ways: behaviour, culture, values, conflicting interests and levels of government. Which one is each headline?",
    bins: [["beh", "Political behaviour"], ["cul", "Political culture"], ["val", "Political value"], ["con", "Conflicting interest"], ["lev", "Levels of government"]],
    items: [
      it("Workers strike over unpaid wages", "beh"), it("Thousands queue to vote in a by-election", "beh"), it("Campaign rallies fill the stadium", "beh"),
      it("Citizens are shocked when an MP swears in Parliament", "cul", "What people expect from their political system is political culture. The lecture contrasts parliaments where fist fights barely surprise anyone with ones where a swear word shocks voters."),
      it("In one country street protest is normal; in another it's a last resort", "cul", "The lecture's example: protest is routine in France, but a last resort in Sweden or Malaysia. That's political culture."),
      it("National flags and symbols at every official event", "cul", "Political symbols and traditions are part of political culture."),
      it("Most people believe everyone deserves free, good healthcare", "val", "A judgement people commonly share about what society should have: a political value."),
      it("Many believe hard workers should keep more of what they earn", "val", "The lecture contrasts equality-first values with values that favour the individual."),
      it("A pressure group fights the ruling elite's new plan", "con", "The relation between people's interests and the ruling elites': conflicting interest (e.g. a pressure group)."),
      it("National government handles foreign policy; the local council collects rubbish", "lev", "Different levels of government with different powers.")
    ]
  };

  const R3 = {
    kind: "sort", title: "Map the field", tag: "Round 3",
    brief: "Formal political institutions + informal political institutions + society = political science. Where does each one sit?",
    bins: [["form", "Formal institution"], ["inf", "Informal institution"], ["soc", "Society (attitudes)"]],
    items: [
      it("Parliament", "form"), it("The Cabinet", "form"), it("A state government", "form"), it("A government ministry", "form"),
      it("A political party", "inf"), it("News media", "inf"), it("Public opinion", "inf"), it("An interest group", "inf"),
      it("Voters' belief that elections are fair", "soc"), it("Shared expectations of how leaders should behave", "soc"), it("Citizens' attitudes towards protest", "soc")
    ],
    why: { form: "Formal political institutions: the state and government structures.", inf: "Informal political institutions surround and influence the formal ones: parties, media, public opinion, interest groups.", soc: "Society's political attitudes, norms, beliefs and expectations." }
  };

  const R4 = {
    kind: "sort", title: "The three key concepts", tag: "Round 4",
    brief: "Sovereignty, legitimacy or authority? And watch out: some stories show power with no authority at all.",
    bins: [["sov", "Sovereignty"], ["leg", "Legitimacy"], ["aut", "Authority"], ["pow", "Power, no authority"]],
    items: [
      it("Only the national government has the last word on laws in its country", "sov", "Sovereignty: a national government being boss on its own turf."),
      it("No foreign government or outside body can overrule the country's decisions", "sov", "Sovereignty in the external sense, as the lecture stresses: decisions aren't made from outside."),
      it("Most citizens feel the government's rule is rightful and should be obeyed", "leg", "Legitimacy: the mass feeling that the rule is rightful."),
      it("People accept an absolute monarch as their rightful ruler", "leg", "The lecture: legitimacy is not the same as democracy. A monarch or even a dictator can be seen as legitimate."),
      it("Drivers obey a traffic officer because of the office she holds", "aut", "Authority: obligation based on the legitimate power of an office."),
      it("A newly sworn-in prime minister is respected and obeyed", "aut", "Authority: commanding respect and exercising power through a lawful office."),
      it("A man with a gun forces a shopkeeper to hand over cash", "pow", "The lecture's gun example: that's power over people, but not authority, because they comply against their will."),
      it("A militia makes villagers obey through fear", "pow", "Power by force without legitimate office is not authority.")
    ]
  };

  const R5 = {
    kind: "sort", title: "Scientist or pundit?", tag: "Round 5",
    brief: "Good political science is reasoned, balanced, evidence-based and theoretical. Popular politics runs on fixed views and oversimplification.",
    bins: [["sci", "Good political science"], ["pop", "Popular politics"]],
    items: [
      it("Changes their view when new evidence comes in", "sci"), it("Sets personal views aside while researching", "sci"),
      it("Tests a hypothesis against collected data", "sci"), it("Makes claims that are reasoned, balanced and backed by evidence", "sci"),
      it("Only shares articles that agree with what they already believe", "pop", "The lecture warns our brains look for evidence that supports existing beliefs. Good political science fights that."),
      it("Explains a complex election with one simple slogan", "pop"), it("Reads one political blog and calls themselves an expert", "pop", "The lecture: following a blog doesn't make you a political scientist."),
      it("Holds fixed views whatever the data show", "pop")
    ],
    why: { sci: "Professional political scientists set aside personal views and alter them if evidence suggests (slide 16).", pop: "Popular politics: fixed views and oversimplification are the norm (slide 16)." }
  };

  const R6 = {
    kind: "exam", title: "Editor's exam", tag: "Final",
    brief: "Eight questions before you get your press pass. Three hearts.",
    items: [
      { q: "“Who gets what, when and how” is whose definition of politics?", a: ["Dahl", "Lasswell", "Plato"], c: 1, why: "Lasswell (1958)." },
      { q: "Dahl sees politics as…", a: ["a set of human interactions", "moral purposes and structures", "the master science"], c: 0, why: "Dahl (1970): politics as a set of human interactions." },
      { q: "The slides name two ways humans coordinate their efforts. They are…", a: ["parties and media", "markets and states", "voting and lobbying"], c: 1, why: "Markets decide who gets what under scarcity; states are organized political units under a government." },
      { q: "Aristotle called the study of state and government…", a: ["the master science", "a soft science", "the science of probability"], c: 0, why: "Slide 8." },
      { q: "Political conflict tends to be…", a: ["individual conflict", "group conflict", "always outright war"], c: 1, why: "The politics cycle on slide 6: political conflict = group conflict." },
      { q: "Political science is described as a science of…", a: ["certainty", "probability", "prediction without data"], c: 1, why: "Slide 15: political science = science of probability." },
      { q: "What happens when one of sovereignty, legitimacy or authority erodes?", a: ["Nothing; they are independent", "The others erode too", "Democracy gets stronger"], c: 1, why: "They aren't automatic, must be earned, and erode together (slide 13). The lecture used Iraq as the example." },
      { q: "Why does the slide say not knowing the political system is dangerous?", a: ["You will pay more tax", "The ignorant get manipulated", "You cannot vote"], c: 1, why: "Slide 10." }
    ]
  };

  const HOST = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 2h10v1h1v6h-1v1H3V9H2V3h1z" fill="#1b1424"/><path d="M5 4h6v5H5z" fill="#c98a5e"/><path d="M6 5h1v1H6zM9 5h1v1H9z" fill="#1b1424"/><path d="M5 5h3v2H5zM8 5h3v2H8z" fill="none" stroke="#f2c14e" stroke-width=".5"/><path d="M7 8h2v1H7z" fill="#8e2440"/><path d="M4 10h8v5H4z" fill="#8e2440"/><path d="M7 10h2v5H7z" fill="#f6efd9"/><path d="M12 11h2v1h-2zM13 9h1v2h-1z" fill="#f6efd9"/></svg>`;

  window.GAMES = window.GAMES || {};
  window.GAMES["topic-1"] = {
    chapter: "topic-1", rounds: [R1, R2, R3, R4, R5, R6], theme: "news", flags: false,
    host: { name: "Kak Berita · Chief Editor", svg: HOST },
    intro: "Welcome to the politics desk, cub reporter. Every story in this paper is really about who gets what, when and how. Your job today: file the stories in the right sections, spot the key concepts, and prove you can think like a political scientist, not a pundit.",
    start: "Start your first shift", first: "Pick up the first story", next: "Next story", again: "Work another shift"
  };
})();
