/* The Recognition Desk · Topic 4 game rounds.
   Every answer and explanation traces to the Topic 4 slides; the fictional states are invented for practice. */
(function () {
  "use strict";
  // ---------- Rounds ----------
  const R1 = {
    kind: "dossier", title: "The four elements", tag: "Round 1",
    brief: "Each dossier claims to be a state. Approve it, or reject it by naming the element it's missing: population, territory, government or sovereignty.",
    opts: [["state", "Approve: it's a state", "Recognised"], ["pop", "Missing population"], ["terr", "Missing territory"], ["gov", "Missing government"], ["sov", "Missing sovereignty"]],
    fields: ["People", "Territory", "Government", "Outside control"],
    items: [
      { n: "Republik Kelapa", f: ["2.1 million citizens", "Island with recognised borders, sea and airspace", "Elected parliament makes and enforces laws", "Answers to no outside power"], a: "state", why: "All four elements are present: people, a defined territory, a working government and sovereignty." },
      { n: "Pulau Senyap", f: ["Nobody lives there; the lighthouse is automated", "Recognised boundaries on every map", "A written constitution in a drawer", "Claims independence"], a: "pop", why: "People make the state. Without a population there can be none." },
      { n: "Kerajaan Awan", f: ["40,000 citizens scattered abroad", "Controls no land at all", "Cabinet meets in a rented hotel ballroom", "No foreign power gives it orders"], a: "terr", why: "Every state needs territory with known, recognised boundaries: its sphere of authority." },
      { n: "Tanah Huru-Hara", f: ["5 million people", "Clear borders with three neighbours", "No authority; rival armed groups; no laws enforced", "No outside ruler"], a: "gov", why: "Without government there is anarchy: disorder, chaos and confusion (the slides use Somalia)." },
      { n: "Koloni Teluk", f: ["300,000 people", "A defined bay and coastline", "A governor runs daily affairs", "Every law needs approval from a distant empire"], a: "sov", why: "No external sovereignty: it is not independent of another state's will." },
      { n: "Wilayah Bukit", f: ["1.4 million people", "Mapped borders inside a larger country", "Elected state assembly", "Defence and foreign affairs decided by the national government"], a: "sov", why: "It's a subnational unit in a federation. The national state, not this region, holds sovereignty." },
      { n: "Negeri Kecil", f: ["Only 35,000 people", "A small, recognised territory its resources can support", "Its own working government", "Fully independent"], a: "state", why: "No limit is placed on population size. It only has to be sufficient to maintain a state." },
      { n: "Selat Jaya", f: ["9 million people", "Defined borders; one stretch disputed and referred to the ICJ", "Functioning government", "Independent"], a: "state", why: "Boundary disputes are common between states and often go to the ICJ. A dispute does not erase statehood." }
    ]
  };

  const R2 = {
    kind: "dossier", title: "State health check", tag: "Round 2",
    brief: "These are all states. The question now is whether they function. Stamp each one effective, weak or failed.",
    opts: [["eff", "Effective"], ["weak", "Weak"], ["fail", "Failed"]],
    fields: ["Territory", "Laws", "Corruption", "Justice"],
    items: [
      { n: "Negara Teratur", f: ["Controls all of it", "Widely obeyed", "Minimal", "Independent courts"], a: "eff", why: "Controls territory, laws obeyed, minimal corruption: an effective state, like the US, Japan or Western Europe." },
      { n: "Republik Kabus", f: ["Mostly controlled", "Cartels operate openly", "Crime has penetrated ministries", "Judges take payments; elections promised, rarely fair"], a: "weak", why: "Government penetrated by crime, justice bought and sold, democracy preached but seldom practised." },
      { n: "Tanah Retak", f: ["Militias hold provinces; a neighbour occupies the north", "No law outside the capital", "Not measurable", "No national courts"], a: "fail", why: "Effectively no national government, territory at risk from inside and outside, law and order nonexistent." },
      { n: "Kesatuan Laut", f: ["Controlled", "Patchy", "Police bribes routine", "Verdicts can be bought"], a: "weak", why: "The state still holds its land, but crime has bought its way into justice: a weak state." },
      { n: "Bandar Seri Maju", f: ["Secure borders", "High compliance", "Very low", "Trusted courts"], a: "eff", why: "All three tests of an effective state are met." },
      { n: "Wilayah Debu", f: ["At risk from rebels and invaders", "Nonexistent in most regions", "Not measurable", "Central government has collapsed"], a: "fail", why: "No national government and no law and order in most of the country: failed, like the slides' examples Somalia and Afghanistan." }
    ]
  };

  const R3 = {
    kind: "sort", title: "One centre or many?", tag: "Round 3",
    brief: "Unitary: power centralized in the national government. Federal: power divided between national and subnational units. File each country from the slides.",
    bins: [["uni", "Unitary"], ["fed", "Federal"]],
    items: [["UK", "uni"], ["Italy", "uni"], ["France", "uni"], ["Japan", "uni"], ["Singapore", "uni"], ["New Zealand", "uni"],
      ["Malaysia", "fed"], ["Canada", "fed"], ["Australia", "fed"], ["United States", "fed"], ["Switzerland", "fed"], ["Mexico", "fed"], ["India", "fed"], ["Germany", "fed"]].map(([n, a]) => ({ n, a })),
    why: { uni: "Slide 9 lists it under the unitary system.", fed: "Slide 9 lists it under the federal system." }
  };

  const R4 = {
    kind: "sort", title: "Crowns and republics", tag: "Round 4",
    brief: "Which countries keep a figurehead monarch, which keep a working monarch, and which overthrew their monarchy for a revolutionary regime?",
    bins: [["fig", "Figurehead monarchy"], ["work", "Working monarchy"], ["rev", "Monarchy overthrown"]],
    items: [["Britain", "fig"], ["Norway", "fig"], ["Sweden", "fig"], ["Denmark", "fig"], ["Spain", "fig"], ["Holland", "fig"],
      ["Morocco", "work"], ["Saudi Arabia", "work"], ["Jordan", "work"], ["Kuwait", "work"],
      ["Egypt", "rev"], ["Iraq", "rev"], ["Libya", "rev"], ["Ethiopia", "rev"], ["Iran", "rev"]].map(([n, a]) => ({ n, a })),
    why: { fig: "Reigns but does not actually rule (slide 12).", work: "A working monarchy, still found in the Arab world (slide 12).", rev: "Traditional monarchy replaced by a revolutionary regime (slide 12)." }
  };

  const R5 = {
    kind: "sort", title: "Inside or outside?", tag: "Round 5",
    brief: "Internal sovereignty: the state's monopoly of authority inside its borders. External sovereignty: independence from every other state.",
    bins: [["in", "Internal"], ["out", "External"]],
    items: [
      { n: "Police enforce the same national law in every corner of the country", a: "in" },
      { n: "A government refuses a foreign power's demand to rewrite its school syllabus", a: "out" },
      { n: "Only the national army may carry heavy weapons inside the borders", a: "in" },
      { n: "A state signs a trade deal by its own choice, not under orders", a: "out" },
      { n: "Court rulings bind everyone living within the borders", a: "in" },
      { n: "A neighbour cannot station troops on the territory without permission", a: "out" }
    ],
    why: { in: "Authority inside the boundary: internal sovereignty.", out: "Independence from other states' will: external sovereignty." }
  };

  const R6 = {
    kind: "exam", title: "Inspector's exam", tag: "Final",
    brief: "Puan Daulat wants proof you're ready to work the desk alone. Eight questions, three hearts.",
    items: [
      { q: "People need the state to satisfy their many needs and wants. This shows the state is…", a: ["natural", "necessary", "universal"], c: 1, why: "Necessary: people need it for their diverse needs and wants." },
      { q: "According to the slides, a good citizen must be…", a: ["rich, famous and loyal", "intelligent, disciplined and healthy", "young, urban and educated"], c: 1, why: "Slide 7: intelligent, disciplined and healthy." },
      { q: "Two states disagree over the exact line of their border. Where may the case go?", a: ["The International Court of Justice", "The Conference of Rulers", "Nowhere; borders can't be disputed"], c: 0, why: "Boundary disputes have led to war or to the ICJ (slide 8)." },
      { q: "With no government at all, a country falls into…", a: ["federalism", "anarchy", "a republic"], c: 1, why: "Absence of government means anarchy: disorder, chaos and confusion." },
      { q: "Political institutions are effectively…", a: ["authority that has been solidified in the state", "temporary protest movements", "the territory of the state"], c: 0, why: "Slide 11." },
      { q: "Why do the slides call the monarchy-or-republic question “pretty archaic”?", a: ["Monarchies are always democratic", "Few monarchies are left", "Republics no longer exist"], c: 1, why: "There are few monarchies left; almost all countries are republics." },
      { q: "Legally all states are equal. In practice, who has more influence in world politics?", a: ["States with great economic and military strength", "States with the largest territory only", "No state has more influence"], c: 0, why: "Slide 10: US, China, Japan (economy) and US, Russia, China (military) outweigh states like Kenya or Peru." },
      { q: "Which group of examples did the slides give for effective states?", a: ["Somalia and Afghanistan", "Mexico and Nigeria", "The US, Japan and Western Europe"], c: 2, why: "Slide 13." }
    ]
  };


  window.GAMES = window.GAMES || {};
  window.GAMES["topic-4"] = { custom: true, maxStars: 15, drill: {
    chapter: "topic-4", rounds: [R1, R2, R3, R4, R5, R6],
    intro: "Quick drill: six fast rounds on the four elements, state health and who holds power, with no shift clock and no family to feed.",
    again: "Play another shift", start: "Start the drill", first: "Open the first file", next: "Next file"
  } };
})();
