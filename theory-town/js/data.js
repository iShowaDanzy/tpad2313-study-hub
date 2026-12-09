/* Theory Town · all game content.
   Every teaching line traces to TPAD 2313 Topic 2 slides (Political Theory: Ways of Looking at Politics)
   or to danzy's lecture examples. Edit text here; the engine reads it. */
(function () {
  "use strict";

  // ---------- Lenses (one per theory family) ----------
  const LENSES = [
    { id: "seeing",   name: "Lens of Seeing",       short: "Seeing",   color: "#f2c14e", filter: "none",                                             desc: "The empty frame. Theory literally means seeing." },
    { id: "contract", name: "Contract Lens",        short: "Contract", color: "#e08a3c", filter: "sepia(.35) saturate(1.15)",                         desc: "Hobbes, Locke, Rousseau: why a political system should exist at all." },
    { id: "marx",     name: "Marx Lens",            short: "Marx",     color: "#d64545", filter: "sepia(.25) hue-rotate(-18deg) saturate(1.5)",       desc: "Economic motives, classes and history." },
    { id: "behavior", name: "Behavior Lens",        short: "Behavior", color: "#9aa5b1", filter: "grayscale(.85) contrast(1.15)",                     desc: "Only actual, observable behaviour counts." },
    { id: "systems",  name: "Systems Lens",         short: "Systems",  color: "#3fb5c9", filter: "hue-rotate(160deg) saturate(.8) brightness(1.05)",   desc: "Inputs, conversion, outputs, feedback." },
    { id: "modern",   name: "Modernization Lens",   short: "Modern",   color: "#c9a227", filter: "sepia(.5) saturate(1.6) brightness(1.08)",           desc: "Economy, culture and politics move as a package." },
    { id: "rational", name: "Rational Choice Lens", short: "Rational", color: "#55b86a", filter: "hue-rotate(70deg) saturate(1.2)",                    desc: "Actors who consciously maximise their interests." }
  ];

  // ---------- Speakers ----------
  // look: pixel sprite recipe. hair styles: short, long, bun, bald, wig, curly. acc: glasses, beard, moustache, tudung, songkok, cap, apron, tie, chef, helmet, scarf, bigbeard
  const S = (name, look, extra) => Object.assign({ name, look }, extra || {});
  const SPEAKERS = {
    you:      S("You", null),
    keliru:   S("Mr. Confuse", { skin: "#c68a5e", hair: "#2a1d17", style: "curly", shirt: "#6b8fd6", pants: "#3b3f58", acc: ["glasses"] }),
    mata:     S("Prof. Mata", { skin: "#b97d55", hair: "#e8e2d8", style: "bun", shirt: "#8e2440", pants: "#2e2a3a", acc: ["glasses", "scarf"] }),
    serabut:  S("Si Serabut", null, { portrait: "monster" }),
    narr:     S("", null),
    eng:      S("Engineer Eng", { skin: "#e0b48a", hair: "#1a1a1a", style: "short", shirt: "#f08a24", pants: "#384060", acc: ["helmet"] }),
    siti:     S("Mak Cik Siti", { skin: "#b3754b", hair: "#5a3a6a", style: "short", shirt: "#c05a8a", pants: "#5a3a6a", acc: ["tudung"] }),
    police:   S("Konstabel Rahman", { skin: "#a86d46", hair: "#1a1a1a", style: "short", shirt: "#2b3d7a", pants: "#1d2546", acc: ["cap", "moustache"] }),
    nanas:    S("Pak Nanas", { skin: "#c48552", hair: "#3a2a1a", style: "short", shirt: "#f2d04a", pants: "#3b6e3b", acc: ["chef", "moustache"] }),
    highway:  S("Abang Lebuh", { skin: "#a8693f", hair: "#1a1a1a", style: "short", shirt: "#f2a33a", pants: "#4a4a4a", acc: ["helmet"] }),
    petisyen: S("Kak Ros", { skin: "#d2a07a", hair: "#2a6a6a", style: "short", shirt: "#2f9c95", pants: "#2a3a4a", acc: ["tudung"] }),
    undi18:   S("Aiman (Undi18)", { skin: "#b8784c", hair: "#1a1a1a", style: "short", shirt: "#f2f2f2", pants: "#2a2a6a", acc: ["cap"] }),
    radio:    S("Radio", null, { portrait: "radio" }),
    hobbes:   S("Thomas Hobbes", { skin: "#e8c4a0", hair: "#9a9a9a", style: "wig", shirt: "#2a2a2a", pants: "#2a2a2a", acc: ["moustache"] }, { img: "hobbes", years: "1588–1679" }),
    locke:    S("John Locke", { skin: "#e8c4a0", hair: "#e8e0d0", style: "wig", shirt: "#4a3a5a", pants: "#2a2a2a" }, { img: "locke", years: "1632–1704" }),
    rousseau: S("Jean-Jacques Rousseau", { skin: "#ecc8a4", hair: "#d8d8d8", style: "wig", shirt: "#6a4a2a", pants: "#3a2a1a" }, { img: "rousseau", years: "1712–1778" }),
    kapten:   S("Captain Bossy", { skin: "#c98a5a", hair: "#1a1a1a", style: "short", shirt: "#ffffff", pants: "#2a2a5a", acc: ["cap", "moustache"] }),
    cast:     S("Castaway", { skin: "#c48a5e", hair: "#3a2a1a", style: "long", shirt: "#7aa36a", pants: "#6a5a3a" }),
    marx:     S("Karl Marx", { skin: "#e6c09a", hair: "#e8e8e8", style: "curly", shirt: "#2a2a2a", pants: "#2a2a2a", acc: ["bigbeard"] }, { img: "marx", years: "1818–1883" }),
    tauke:    S("Tauke Lim", { skin: "#f0c898", hair: "#1a1a1a", style: "short", shirt: "#ffffff", pants: "#2a2a2a", acc: ["tie"] }),
    ina:      S("Kak Ina", { skin: "#b97a4e", hair: "#c86a6a", style: "short", shirt: "#f2f2f2", pants: "#5a5a5a", acc: ["tudung", "apron"] }),
    econ:     S("Encik Wang (economist)", { skin: "#f0c898", hair: "#2a2a2a", style: "short", shirt: "#3a6ab0", pants: "#2a2a3a", acc: ["glasses", "tie"] }),
    socio:    S("Dr. Aishah (sociologist)", { skin: "#c08050", hair: "#3a5a8a", style: "short", shirt: "#9a4ab0", pants: "#2a2a3a", acc: ["tudung", "glasses"] }),
    dane:     S("Freja (from Denmark)", { skin: "#f4d8c0", hair: "#f0d878", style: "long", shirt: "#d04040", pants: "#2a3a6a" }),
    kroni:    S("Datuk Kroni", { skin: "#c8905a", hair: "#1a1a1a", style: "short", shirt: "#d8b040", pants: "#2a2a2a", acc: ["songkok"] }),
    comte:    S("Auguste Comte", { skin: "#ecc8a4", hair: "#6a6a6a", style: "short", shirt: "#2a2a3a", pants: "#2a2a3a" }, { img: "comte", years: "1798–1857" }),
    data:     S("Encik Data", { skin: "#b0744a", hair: "#1a1a1a", style: "short", shirt: "#4a8a5a", pants: "#2a2a3a", acc: ["glasses"] }),
    yb:       S("YB Halim", { skin: "#a86d46", hair: "#d0d0d0", style: "short", shirt: "#1a1a1a", pants: "#1a1a1a", acc: ["songkok"] }),
    voter:    S("Voter", { skin: "#c48a5e", hair: "#1a1a1a", style: "short", shirt: "#e05a5a", pants: "#2a2a3a" }),
    sistem:   S("Puan Sistem", { skin: "#c88a5a", hair: "#4a6aa0", style: "short", shirt: "#2a5a8a", pants: "#2a2a3a", acc: ["tudung", "glasses"] }),
    rakyat:   S("Citizen", { skin: "#b97a4e", hair: "#1a1a1a", style: "short", shirt: "#8ab04a", pants: "#3a3a3a" }),
    skuter:   S("Officer Lee (Transport)", { skin: "#f0c898", hair: "#1a1a1a", style: "short", shirt: "#3a8ab0", pants: "#2a2a3a", acc: ["tie"] }),
    bank:     S("Governor Nor", { skin: "#c08050", hair: "#6a3a5a", style: "short", shirt: "#2a2a2a", pants: "#2a2a2a", acc: ["tudung"] }),
    kpm:      S("Encik Kamal (KPM)", { skin: "#a86d46", hair: "#1a1a1a", style: "short", shirt: "#e8e8e8", pants: "#2a2a4a", acc: ["tie", "songkok"] }),
    hegel:    S("G. W. F. Hegel", { skin: "#ecc8a4", hair: "#8a8a8a", style: "short", shirt: "#3a3a3a", pants: "#2a2a2a" }, { img: "hegel", years: "1770–1831" }),
    planner:  S("Ms. Tan (Town Planner)", { skin: "#f0c898", hair: "#1a1a1a", style: "bun", shirt: "#3aa08a", pants: "#2a2a3a", acc: ["glasses"] }),
    amir:     S("Amir (fresh graduate)", { skin: "#b0744a", hair: "#1a1a1a", style: "short", shirt: "#e8e8e8", pants: "#2a2a4a", acc: ["tie"] }),
    fab:      S("Mr. Raj (Chip Factory)", { skin: "#8a5a3a", hair: "#1a1a1a", style: "short", shirt: "#e8e8f0", pants: "#4a4a5a", acc: ["moustache"] }),
    cukai:    S("Puan Hasnah (Tax Office)", { skin: "#c08050", hair: "#d890a8", style: "short", shirt: "#7a4ab0", pants: "#2a2a3a", acc: ["tudung"] }),
    kira:     S("Abang Kira", { skin: "#b97a4e", hair: "#1a1a1a", style: "short", shirt: "#55b86a", pants: "#2a2a3a", acc: ["glasses", "cap"] }),
    calonA:   S("Candidate A", { skin: "#c48a5e", hair: "#1a1a1a", style: "short", shirt: "#4aa04a", pants: "#2a2a3a", acc: ["tie"] }),
    calonB:   S("Candidate B", { skin: "#e0b48a", hair: "#1a1a1a", style: "short", shirt: "#4a6ad0", pants: "#2a2a3a", acc: ["tie"] }),
    kecil:    S("Puan Kecil (small party)", { skin: "#c08050", hair: "#e8a050", style: "short", shirt: "#d07a2a", pants: "#2a2a3a", acc: ["tudung"] }),
    maklong:  S("Mak Long", { skin: "#a8693f", hair: "#8a6a9a", style: "short", shirt: "#4a8a4a", pants: "#3a2a4a", acc: ["tudung", "glasses"] })
  };

  // ---------- NPC placement (tile units; x east, z south) ----------
  // lens: what each lens "sees" in this person (free exploration flavour)
  const NPCS = [
    { id: "keliru", at: [23.5, 34.7], idle: ["My notes… everywhere… why is there SO much to read?", "Prof. Mata said theory means seeing. I just see papers."] },
    { id: "mata", at: [26.6, 33.0], idle: ["Look first. Then explain.", "Every theory is a lens. None of them shows everything."],
      lens: { contract: "Keeps the class rules everyone agreed to.", marx: "Sells her labour to the university.", behavior: "Action: marks 120 scripts a week.", systems: "Turns student feedback into new lessons.", modern: "Trains the skilled workforce a modern economy needs.", rational: "Wants good results: fewer failures, better ratings." } },
    { id: "eng", at: [36.6, 24.2], idle: ["Green light 45 seconds, red 90. Queue builds at 5:10pm. I see FLOW."],
      lens: { contract: "Follows traffic laws made by common consent.", marx: "Paid by the city; the contractor keeps the profit.", behavior: "Action: counts cars every 5 minutes.", systems: "His traffic counts are inputs for city policy.", modern: "Smart traffic lights are part of modernizing the city.", rational: "Shorter jams means a better report and a promotion." } },
    { id: "siti", at: [28.4, 31.2], idle: ["I watch the people. The kids, the old folks, the crowd at the bus stop."],
      lens: { contract: "Trusts that drivers will obey the rules we all accept.", marx: "Her family spends a third of its income on transport.", behavior: "Action: waits 3 light cycles to cross.", systems: "Her complaint about the crossing becomes a demand (input).", modern: "Old neighbourhood, new expressway: one facet changed fast.", rational: "Crosses where it is shortest, even if it is risky." } },
    { id: "police", at: [35.2, 31.2], idle: ["Red light runners. Yellow box blockers. I see VIOLATIONS."],
      lens: { contract: "The civil society side of the contract: laws replace the law of the jungle.", marx: "Protects property, says Marx. Whose property?", behavior: "Action: issued 14 summonses today.", systems: "Enforcement is an output of the system.", modern: "Traffic cameras: modern state, modern policing.", rational: "Stands where the most violations happen." } },
    { id: "nanas", at: [22.2, 38.6], idle: ["Pineapple on pizza. Sweet, sour, revolutionary.", "One day I will write the book on it."],
      lens: { contract: "Food safety rules: he accepts them to keep his stall.", marx: "Owns his stall: a small bourgeois!", behavior: "Action: sold 31 slices today.", systems: "Customers' demands change his menu: feedback.", modern: "Takes e-wallet payments now.", rational: "Pineapple costs less than pepperoni. Profit!" } },
    { id: "highway", at: [37.2, 36.8], idle: ["More lanes! More lanes fix everything!"],
      lens: { contract: "Builds roads the state promised its citizens.", marx: "His company profits from every new lane.", behavior: "Action: proposes a new highway every year.", systems: "Output: a wider road. Feedback: more cars.", modern: "Highways as a symbol of a developed nation.", rational: "More roads, more contracts for him." } },
    { id: "petisyen", at: [37.8, 20.9], idle: ["120 signatures and counting. We want speed bumps on Jalan Mawar!"],
      lens: { contract: "Using her rights as a citizen to demand change.", marx: "Working families organising together.", behavior: "Action: collected 120 signatures.", systems: "A classic demand: an input going up to government.", modern: "Educated, organised citizens push for change.", rational: "Speed bumps protect her own kids. Worth the effort." } },
    { id: "undi18", at: [41.6, 20.0], idle: ["Vote at 18! Politics is also everyday stuff: recycling, queueing, voting."],
      lens: { contract: "Joining the contract as a new adult citizen.", marx: "Young workers want a say in wages and housing.", behavior: "Action: registered 40 new young voters.", systems: "More voters means more inputs into the system.", modern: "A modernizing society widens participation.", rational: "Young voters weigh which party serves their interests." } },
    { id: "radio", at: [39.0, 23.4], hidden: true },
    // Contract Island
    { id: "hobbes", at: [5.0, 23.0], idle: ["Without a common power to keep everyone in awe, it is every one against every one."] },
    { id: "locke", at: [3.6, 29.8], idle: ["Life, liberty and property. Write it down. Vote on it."] },
    { id: "rousseau", at: [6.0, 35.4], idle: ["The rules belong to all of us, or they are not rules at all."] },
    { id: "kapten", at: [7.2, 33.2], idle: ["MY island. MY rules. Probably."] },
    // Bakery Street
    { id: "marx", at: [24.6, 13.9], idle: ["Follow the money and you find the motive."] },
    { id: "tauke", at: [19.4, 12.5], idle: ["My shop, my ovens, my recipes. That's capital, lah."] },
    { id: "ina", at: [21.0, 12.5], idle: ["Eight hours of dough. RM15 an hour. Every hour."] },
    { id: "econ", at: [26.4, 15.2], idle: ["Wages too low to cover rent and groceries: that's why workers strike."] },
    { id: "socio", at: [27.4, 14.6], idle: ["Not every conflict is about money. Ask history. Ask identity."] },
    { id: "dane", at: [17.8, 14.6], idle: ["In Denmark I pay up to 50% income tax. But my university was free, my doctor visits are paid by the state, and the bus is cheap. Social democracy!"] },
    { id: "kroni", at: [25.8, 12.4], idle: ["Open tender? Why? My old school friend's company will build the highway. Very efficient. Keeps everything… as it is."] },
    // Polling School
    { id: "comte", at: [27.8, 5.0], idle: ["Study society like a scientist studies nature: observe, measure, verify."] },
    { id: "data", at: [35.0, 5.2], idle: ["Turnout by 1pm tells me who will win before the boxes open."] },
    { id: "yb", at: [29.6, 3.9], idle: ["(He stares at the bill. His conscience says no. The party whip says yes.)"] },
    // Black Box
    { id: "sistem", at: [43.0, 15.4], idle: ["Inputs in, outputs out, feedback back in. Round and round."] },
    { id: "skuter", at: [50.4, 14.6], idle: ["First reading done. Now a 3-month e-scooter trial in one neighbourhood."] },
    { id: "bank", at: [39.8, 10.4], idle: ["Interest rates go up. Yes, people are angry. No, we are not reversing it."] },
    { id: "kpm", at: [43.2, 11.0], idle: ["We changed the exam format… and changed it back within 48 hours. Parents were furious."] },
    // Tower Town
    { id: "hegel", at: [49.6, 24.0], idle: ["Economy, culture, politics: one package. History moves them together."] },
    { id: "planner", at: [52.6, 31.8], idle: ["Look at South Korea and Taiwan: factories first, then a new political character."] },
    { id: "amir", at: [55.0, 23.8], idle: ["50,000 new tech jobs and I still can't get one. They want skills my course never taught."] },
    { id: "fab", at: [60.0, 32.2], idle: ["Semiconductors! We export chips to the whole world now."] },
    { id: "cukai", at: [48.6, 32.4], idle: ["Remember GST? A modern tax… people weren't ready to trust it."] },
    // Calculator Market
    { id: "kira", at: [31.4, 43.6], idle: ["Benefit minus cost. Always. Even for teh tarik."] },
    { id: "calonA", at: [25.6, 47.0], idle: ["Vote for me: a brand new park for everyone!"] },
    { id: "calonB", at: [37.6, 47.0], idle: ["Vote for me: 10% off your property tax!"] },
    { id: "kecil", at: [27.8, 51.6], idle: ["Four seats. Small party, big price."] },
    { id: "maklong", at: [35.8, 51.6], idle: ["Calculator? I vote with my heart, nak."] }
  ];

  // ---------- Gates (opened by chapters) ----------
  const GATES = {
    island:  { tiles: [[16, 27], [16, 28]], label: "Contract Island" },
    bakery:  { tiles: [[28, 12], [28, 13], [28, 14], [28, 15]], label: "Bakery Street" },
    school:  { tiles: [[30, 7], [31, 7], [32, 7], [33, 7]], label: "Polling School" },
    blackbox:{ tiles: [[35, 12], [35, 13], [35, 14], [35, 15]], label: "The Black Box" },
    tower:   { tiles: [[46, 25], [46, 26], [46, 27], [46, 28], [46, 29], [46, 30]], label: "Tower Town" },
    market:  { tiles: [[29, 39], [30, 39], [31, 39], [32, 39], [33, 39], [34, 39]], label: "Calculator Market" }
  };

  // ---------- Story (chapters → steps) ----------
  // step types: talk (walk to npc), scene (auto), game (mini-game panel), act (in-world activity),
  // goto (walk to spot), lens (award), unlock (open gate), note (unlock notebook page), save
  const CH = [];

  CH.push({
    id: "prologue", title: "Prologue · The Crossroad", lo: "2.1 Define the concept of political theories", district: "Simpang Teori (hub)", lens: "seeing", note: "theory",
    summary: "Theory means seeing. Three observers, one crossroad. Why theory saves you from drowning in data.",
    steps: [
      { t: "scene", lines: [
        { s: "keliru", t: "Topic 2 exam next week. Political THEORY. Hobbes, Locke, Marx, systems, modernization, rational choice… my head is a pile of paper." },
        { fx: "serabut_rise" },
        { s: "serabut", t: "RRRSSHHHK! I am SI SERABUT! Too much data and no way to see it. That is MY food!" },
        { s: "serabut", t: "Your notes are mine now! Good luck finding them in this town. Hehehe…" },
        { fx: "serabut_flee" },
        { s: "keliru", t: "My notes! They're scattered across the whole town. Please, help me. Prof. Mata is right here at the crossroad." }
      ] },
      { t: "talk", npc: "mata", obj: "Talk to Prof. Mata", lines: [
        { s: "mata", t: "Ah, Si Serabut again. Every semester he eats a few students. Don't worry. Let's start with one word: theory." },
        { s: "mata", t: "The word “theory” literally means seeing, or beholding, or “taking in”. A person's role was “to see”." },
        { s: "mata", t: "Political theory is a highly personal vision of an individual towards political reality. A good one suggests solutions to problems and guides decision makers to make good public policy." },
        { fx: "give_frame" },
        { s: "mata", t: "Take this: a Theory Lens frame. Empty for now. Each theory you learn becomes a new glass. Same street, different lens, different things you notice." },
        { s: "mata", t: "Three people are standing at this crossroad: Engineer Eng, Mak Cik Siti and Konstabel Rahman. Ask each one what they see." }
      ] },
      { t: "talk", npc: "eng", obj: "Ask Engineer Eng what he sees", lines: [
        { s: "eng", t: "Me? I see FLOW. How many cars per minute, how long the green light lasts, where the queue starts to build." } ] },
      { t: "talk", npc: "siti", obj: "Ask Mak Cik Siti what she sees", lines: [
        { s: "siti", t: "I see PEOPLE, nak. Kids crossing to school, the pak cik with heavy groceries, the crowd squeezing onto the bus." } ] },
      { t: "talk", npc: "police", obj: "Ask Konstabel Rahman what he sees", lines: [
        { s: "police", t: "I see VIOLATIONS. Who beats the red light. Who blocks the yellow box. Who weaves between cars." },
        { s: "mata", t: "Here is a real Kuala Lumpur junction. Let's look at it three ways.", img: "traffic" } ] },
      { t: "game", id: "observers" },
      { t: "scene", lines: [
        { s: "mata", t: "Same junction, three viewpoints. Each one is a theory in miniature: a way of seeing that decides what you notice, and what you ignore." } ] },
      { t: "talk", npc: "nanas", obj: "Visit Pak Nanas' pizza stall", lines: [
        { s: "nanas", t: "Pineapple belongs on pizza. That's my theory!" },
        { s: "mata", t: "Is it, though? Quick test.", choices: [
          { t: "Not yet. If he only eats it at home, it's personal taste.", ok: true, r: "Right. If he writes an essay on its economic and culinary benefits and thousands adopt the idea, it becomes a recognised viewpoint, a movement." },
          { t: "Yes. Every opinion is already a theory.", r: "Close, but no. A private taste stays personal. It grows into a theory when it is argued, organised and shared, so it can guide others." }
        ] } ] },
      { t: "talk", npc: "keliru", obj: "Check on Mr. Confuse", lines: [
        { s: "keliru", t: "Why do we even need theory? Just give me ALL the facts and I'll figure it out!" },
        { s: "mata", t: "That is exactly how Si Serabut eats people. Theories help political scientists avoid being swamped with vast amounts of meaningless data, and data that don't relate together." },
        { s: "mata", t: "Let me show you. Si Serabut dropped his paper swamp over the plazas. Pick a question, then collect only the data that relates to it." }
      ] },
      { t: "act", id: "swamp" },
      { t: "scene", lines: [
        { s: "mata", t: "Look at what you collected. Your first theory was “too many cars”. But the data also shows roadworks, a broken traffic light and an accident.", img: "traffic" },
        { s: "mata", t: "When the data contradict a theory, the theory needs to be revised. And often, social science theories provide only partial explanations.", choices: [
          { t: "So the jam has several causes, and “too many cars” explains only part of it.", ok: true, r: "Exactly. A theory organises your thinking so you know what data to collect. It rarely explains everything." },
          { t: "So the theory was useless. Throw it away.", r: "Not useless. It told you what to look for. You keep it, revise it, and accept it explains only part of the story." }
        ] }
      ] },
      { t: "talk", npc: "highway", obj: "Hear Abang Lebuh's big idea", lines: [
        { s: "highway", t: "Easy fix! Widen the road to EIGHT lanes. Jam solved forever!" },
        { s: "mata", t: "Before you sign anything, think ahead. What happens after we widen the road?", choices: [
          { t: "Driving gets easier, more people buy cars, and the jam comes back.", ok: true, r: "Yes. The first problem was mitigated, not solved, and a secondary problem appears down the road. Theory helps you see it coming." },
          { t: "The jam disappears for good.", r: "Expanding highways tends to encourage more people to drive. The jam returns. That's mitigating, not solving." }
        ] } ] },
      { t: "talk", npc: "petisyen", obj: "Talk to Kak Ros and her petition", lines: [
        { s: "radio", t: "BREAKING NEWS: The federal government announces an immediate national fuel subsidy cut. Petrol stations must adjust prices overnight." },
        { s: "petisyen", t: "Did you hear that? Decided at the top, felt by everyone below. Meanwhile we've held three community meetings and collected 120 signatures for speed bumps on our road." },
        { s: "mata", t: "Two directions of politics. Bottom-up theories start from the social base: attitudes, culture, interests push up through politics to government.", fig: "bottomup" },
        { s: "mata", t: "Top-down theories start from politics and government: institutions, decisions and policies flow down to society.", fig: "topdown" }
      ] },
      { t: "game", id: "updown" },
      { t: "talk", npc: "undi18", obj: "Meet Aiman at the Undi18 booth", lines: [
        { s: "undi18", t: "People think politics only happens in Parliament. It's everyday stuff too: sorting your recycling, queueing at the bus stop, youth voting campaigns like Undi18." },
        { s: "mata", t: "And don't mix up government with governance. One is who holds authority. The other is the actual carrying out of it." }
      ] },
      { t: "game", id: "govgov" },
      { t: "lens", lens: "seeing" },
      { t: "talk", npc: "mata", obj: "Report back to Prof. Mata", lines: [
        { s: "mata", t: "You've got the frame working. Now for real glass. Political theories come in two families." },
        { s: "mata", t: "The classics: the Contractualists (social contract) and Marx (economic motives). Then the contemporary theories, from political scientists who wanted to study politics scientifically: behavioralism, systems, modernization and rational choice." },
        { s: "mata", t: "Si Serabut hid your notes in every district. The bridge to Contract Island is open. Go west." }
      ] },
      { t: "unlock", gate: "island" }
    ]
  });

  CH.push({
    id: "contract", title: "Chapter 1 · Contract Island", lo: "2.2 Contrast the Contractualists' state of nature", district: "Pulau Kontrak (west)", lens: "contract", note: "contract",
    summary: "Survive the state of nature, write rules by consent, and keep them out of one ruler's hands.",
    steps: [
      { t: "talk", npc: "hobbes", obj: "Cross the bridge and find Thomas Hobbes", lines: [
        { s: "hobbes", t: "Welcome to the STATE OF NATURE. No government. No laws. No police. People not yet organised into a political society." },
        { s: "hobbes", t: "The Contractualists, myself, Locke and Rousseau, ask one question: why should a political system exist at all? Let me show you why. Food is scarce. Grab what you can." }
      ] },
      { t: "act", id: "scramble" },
      { t: "scene", lines: [
        { s: "hobbes", t: "Exhausting, yes? Nobody knows what the next hour brings. Life here is “solitary, poor, nasty, brutish, and short”." },
        { s: "hobbes", t: "My answer: people agree to hand power to one strong sovereign, the Leviathan, so that everyone is safe. That agreement is the social contract.", img: "leviathan" }
      ] },
      { t: "talk", npc: "locke", obj: "Talk to John Locke", lines: [
        { s: "locke", t: "Safety, yes. But a ruler who can do anything he likes? No. People make laws together, by common consent with their fellow men." },
        { s: "locke", t: "Everyone has basic rights that government cannot take away: life, liberty and property. And if the government doesn't meet our needs, it can be changed." },
        { s: "locke", t: "Let's hold the island's first assembly. Propose rules. Ordinary rules need a majority, more than half. A rule about changing the rules needs two-thirds." }
      ] },
      { t: "game", id: "assembly" },
      { t: "talk", npc: "kapten", obj: "Deal with Captain Bossy", lines: [
        { s: "kapten", t: "Nice little vote. But I'm the captain. From now on these are MY rules, and I'll change them whenever I feel like it." },
        { s: "rousseau", t: "Non! Laws that belong to one man are a cage. Sovereignty belongs to the people as a whole. The rules must express the general will, not one ruler's whim." },
        { s: "rousseau", t: "Tell him, mon ami. Who owns the island's rules?", choices: [
          { t: "All of us together, the whole community.", ok: true, r: "Voilà. Like a club whose rules belong to every member, not to a president who rewrites them to suit himself." },
          { t: "Captain Bossy. Someone has to be in charge.", r: "In charge, perhaps. But owning the rules? Then he is a tyrant, and the contract is broken." },
          { t: "Whoever is strongest.", r: "That is the state of nature again. We came here to leave it." }
        ] },
        { s: "kapten", t: "…Fine. Our rules. I'll just… steer the boat." }
      ] },
      { t: "game", id: "contract_order" },
      { t: "game", id: "thinkers" },
      { t: "talk", npc: "locke", obj: "Back to Locke", lines: [
        { s: "locke", t: "You think this is old history? You signed a social contract long ago. Your IC, your passport, Hari Kebangsaan, the subsidies and loans you get as a citizen. You get the state's protection, you follow its laws." },
        { s: "locke", t: "You even sign little contracts every day. Here, install this island app." }
      ] },
      { t: "game", id: "tnc" },
      { t: "scene", lines: [
        { s: "locke", t: "Ha! You agreed without reading. App terms are a tiny social contract: accept the rules, get access." },
        { s: "rousseau", t: "And when you travel abroad, you follow that country's laws and culture too. You carry your contract with you, like an ambassador." }
      ] },
      { t: "lens", lens: "contract" },
      { t: "unlock", gate: "bakery" },
      { t: "scene", lines: [ { s: "mata", t: "(on your phone) Nicely done. Next: Bakery Street, north of the crossroad. Someone there smells money in everything." } ] }
    ]
  });

  CH.push({
    id: "marx", title: "Chapter 2 · Bakery Street", lo: "2.3 Identify the weaknesses in Marx's theory", district: "Jalan Roti (north-west)", lens: "marx", note: "marx",
    summary: "Spirit of the times, two classes, surplus value, history, and where Marx went wrong.",
    steps: [
      { t: "talk", npc: "marx", obj: "Find Karl Marx on Bakery Street", lines: [
        { s: "marx", t: "Everything has a cause, determined by laws, like the laws of nature. And behind what people do, at all times, I see economic motives." },
        { s: "marx", t: "Each age has its Zeitgeist, the “spirit of the times”. Each period has a distinctive spirit, and it moves history along.", img: "powerloom" }
      ] },
      { t: "game", id: "zeitgeist" },
      { t: "scene", lines: [
        { s: "marx", t: "My theory has three parts: economics, social class and history. Start with class. Go and meet the bakery." } ] },
      { t: "talk", npc: "tauke", obj: "Meet Tauke Lim, the bakery owner", lines: [
        { s: "tauke", t: "I own the bakery, the industrial ovens and the shopfront. Marx calls that owning the means of production." },
        { s: "ina", t: "And I'm the one using those ovens eight hours a day. RM15 an hour, no matter how many cakes we sell." },
        { s: "marx", t: "Every society has two classes: the capitalists, or bourgeoisie, who own the means of production, and the working class, or proletariat, who do the work." }
      ] },
      { t: "game", id: "classes" },
      { t: "talk", npc: "ina", obj: "Help Kak Ina bake for one shift-hour", lines: [
        { s: "ina", t: "Bantu akak? One shift-hour: bake as many pastries as you can. Each one sells for RM10.", img: "bakery" } ] },
      { t: "game", id: "bakery" },
      { t: "scene", lines: [
        { s: "marx", t: "Workers produce things but get paid only a fraction of the value of what they produce. The rest is surplus value, kept by the owner." },
        { s: "marx", t: "Because the working class earns little, they cannot buy back what they make. Goods pile up: repeated overproduction, then depression. I said a big depression would come and the capitalist system would collapse." },
        { s: "econ", t: "And a depression feels like this: petrol and groceries double, the ringgit loses purchasing power, and RM50 buys half of what it used to." },
        { s: "marx", t: "Who runs society? The upper class, the capitalists, obsessed with their property. They set up the laws, arts and styles they need to keep power. And when states go to war, it is for economic gain. Blame the capitalists, not the wishes of common people." },
        { s: "kroni", t: "Ahem. Keeping things as they are is good business. Like giving the highway contract to my old school friend instead of an open tender." }
      ] },
      { t: "talk", npc: "marx", obj: "Ask Marx about history", lines: [
        { s: "marx", t: "History moves in stages, driven by economic change. Take France. Put these stages in order.", img: "bastille" } ] },
      { t: "game", id: "france" },
      { t: "talk", npc: "socio", obj: "Hear the critics: Dr. Aishah and Encik Wang", lines: [
        { s: "econ", t: "Economists still find Marx useful. Look at the economic conditions and you understand a lot: workers strike when wages can't cover basic living costs." },
        { s: "socio", t: "Sociologists push back. Many political conflicts come from unfair history, religion or identity. Two communities with the same income can still clash." },
        { s: "socio", t: "And ideas matter: debates about fairness become real policies and laws, like a labour policy or an anti-discrimination law." },
        { s: "mata", t: "(on your phone) Learning Outcome 2.3: identify the weaknesses in Marx's theory. Your turn." }
      ] },
      { t: "game", id: "critics" },
      { t: "lens", lens: "marx" },
      { t: "unlock", gate: "school" },
      { t: "scene", lines: [ { s: "mata", t: "(on your phone) That's the classics done. Now the contemporary theories. Polling School, straight north. It's election day." } ] }
    ]
  });

  CH.push({
    id: "behavior", title: "Chapter 3 · The Polling School", lo: "2.4 Explain the philosophical basis of behavioralism", district: "Sekolah Undi (north)", lens: "behavior", note: "behavior",
    summary: "Watch what people do, not what they say. Count it. Then find what counting can't explain.",
    steps: [
      { t: "talk", npc: "comte", obj: "Meet Auguste Comte at the Polling School", lines: [
        { s: "comte", t: "Bonjour! My doctrine of positivism: social phenomena can be studied scientifically, just like physical phenomena." },
        { s: "data", t: "That's the philosophical basis of behavioralism. Behavioralists concentrate on actual behaviour, not on thoughts or feelings. And they built an empirical base for political science with numerous quantitative studies, especially on voting.", img: "polling" },
        { s: "data", t: "Today's test: words versus actions. Voters will tell you all sorts of things. Ignore the talk. Press RECORD only when someone actually walks into the hall to vote." }
      ] },
      { t: "act", id: "observe" },
      { t: "talk", npc: "data", obj: "Report your count to Encik Data", lines: [
        { s: "data", t: "Behavioralism doesn't care what they posted online about education reform. It records the physical, observable fact: did they vote or not." },
        { s: "data", t: "Quick one. By 1:00 PM, 1,200 of the 2,000 registered voters here have voted. What's the turnout so far?", choices: [
          { t: "60%", ok: true, r: "Correct. Analysts track turnout by 1 PM in each district to predict the winner before the ballot boxes are even opened." },
          { t: "40%", r: "That's the share who haven't voted yet. 1,200 ÷ 2,000 = 60%." },
          { t: "12%", r: "1,200 ÷ 2,000 = 0.6, so 60%." }
        ] } ] },
      { t: "talk", npc: "yb", obj: "Watch YB Halim decide", lines: [
        { s: "yb", t: "(silent) …My conscience says this bill is wrong. My party says vote yes. My voters… what do they want?" },
        { s: "narr", t: "YB Halim raises his hand. YES." },
        { s: "data", t: "Behavioralism records the hand going up. It cannot explain the struggle inside his head." }
      ] },
      { t: "game", id: "limits" },
      { t: "scene", lines: [
        { s: "comte", t: "So the critics say behavioralism deals with minor phenomena, not the more complex qualitative questions, such as decision-making. Still, measuring is where science begins." } ] },
      { t: "lens", lens: "behavior" },
      { t: "unlock", gate: "blackbox" },
      { t: "scene", lines: [ { s: "mata", t: "(on your phone) Next: the Black Box, east of Bakery Street by the Parliament. Bring your hands. You'll be carrying things." } ] }
    ]
  });

  CH.push({
    id: "systems", title: "Chapter 4 · The Black Box", lo: "2.5 Observe the relationships in System Theory", district: "Kotak Hitam (north-east)", lens: "systems", note: "systems",
    summary: "Carry demands into the machine, deliver its output, bring the feedback back. Then flip the model.",
    steps: [
      { t: "talk", npc: "sistem", obj: "Find Puan Sistem at the Black Box", lines: [
        { s: "sistem", t: "System theory views the political world as a complex and interconnected system. It consists of all institutions, processes and interactions. An impact on one part affects the other parts." },
        { s: "sistem", t: "A country's politics acts as a feedback loop. Citizens' demands (inputs) generate government responses (outputs), which then affect citizens in various ways, creating new demands (feedback).", fig: "system", img: "parliament" },
        { s: "sistem", t: "Our environment right now: high inflation, a rising cost of living, an aging population. The citizens have things to say. Carry their inputs into the Black Box." }
      ] },
      { t: "act", id: "blackbox" },
      { t: "scene", lines: [
        { s: "sistem", t: "Inputs, conversion, outputs, feedback. Round and round. When the vouchers' website crashed, the complaints came back as feedback and the ministry patched it." },
        { s: "sistem", t: "Bottom-up works like this too: factory workers protest poor labour protections, local officials report upward, and eventually parliament legislates a higher minimum wage." },
        { s: "sistem", t: "But political environments don't always behave like good systems. The model is too static, and it doesn't explain much of the decision-making inside government." }
      ] },
      { t: "talk", npc: "skuter", obj: "Talk to Officer Lee about e-scooters", lines: [
        { s: "skuter", t: "We want to ban certain e-scooters. Nobody demanded it. It started inside government: we tabled the bill's title for first reading, then launched a 3-month trial in one neighbourhood to see how people react." },
        { s: "sistem", t: "That's the Modified Systems Theory. It accepts the feedback process, but puts the government's conversion process first: government originates most decisions, not citizens.", fig: "modsystem" },
        { s: "sistem", t: "Much happens within government, independent of citizens' wishes, such as competition between agencies. Their own internal pushes are sometimes called withinputs." }
      ] },
      { t: "game", id: "modloop" },
      { t: "talk", npc: "bank", obj: "Compare the central bank and the ministry", lines: [
        { s: "bank", t: "Central Bank here. We raised interest rates. The public is outraged. We are keeping the decision." },
        { s: "kpm", t: "Education Ministry here. We changed the exam format. Parents complained. We reversed it within 48 hours." },
        { s: "sistem", t: "Same system, very different institutions. Which one is more autonomous, more independent of public pressure?", choices: [
          { t: "The central bank", ok: true, r: "Yes. Some institutions are built to resist feedback; others react almost instantly. A simple systems diagram hides that difference." },
          { t: "The Education Ministry", r: "The ministry bent to feedback in 48 hours. The central bank held firm: it's the more autonomous one." }
        ] } ] },
      { t: "lens", lens: "systems" },
      { t: "unlock", gate: "tower" },
      { t: "scene", lines: [ { s: "mata", t: "(on your phone) Tower Town is open, east along the main road. Mind the skyline." } ] }
    ]
  });

  CH.push({
    id: "modern", title: "Chapter 5 · Tower Town", lo: "2.6 Apply modernization theory to current situations", district: "Bandar Menara (east)", lens: "modern", note: "modern",
    summary: "Grow a nation for 8 turns. Push one facet too far ahead and the streets fill with protest.",
    steps: [
      { t: "talk", npc: "hegel", obj: "Meet Hegel in Tower Town", lines: [
        { s: "hegel", t: "Modernization theory is rooted in my thought: all facets of a society are a package. Economic, cultural, political. They move together." },
        { s: "planner", t: "Industrialization is critical. As a country develops, its political character develops too. South Korea and Taiwan became manufacturing hubs and grew distinct democratic identities.", img: "taipei" },
        { s: "planner", t: "The theory focuses on internal factors: the social variables that contribute to progress. The stability and form of government are shaped by economic development.", img: "seoul" },
        { s: "hegel", t: "But when states modernize just one facet, they face turmoil. Traditional sectors oppose modernity. Try it yourself." }
      ] },
      { t: "game", id: "nation" },
      { t: "talk", npc: "amir", obj: "Talk to Amir, the fresh graduate", lines: [
        { s: "amir", t: "The economy created 50,000 advanced tech jobs. Youth unemployment still went up. Graduates like me lack the technical training, so firms hire foreign specialists." },
        { s: "planner", t: "A structural skills gap: the economic pillar raced ahead of the cultural one, education and skills." }
      ] },
      { t: "game", id: "apply" },
      { t: "lens", lens: "modern" },
      { t: "unlock", gate: "market" },
      { t: "scene", lines: [ { s: "mata", t: "(on your phone) Last district: Calculator Market, south of the crossroad. Everybody there is counting something." } ] }
    ]
  });

  CH.push({
    id: "rational", title: "Chapter 6 · Calculator Market", lo: "2.7 Evaluate the strengths and weaknesses of rational-choice theory", district: "Pasar Kira (south)", lens: "rational", note: "rational",
    summary: "Predict a voter's choice, buy a coalition partner, then meet the voter the model can't explain.",
    steps: [
      { t: "talk", npc: "kira", obj: "Meet Abang Kira in Calculator Market", lines: [
        { s: "kira", t: "Rational-choice theory, bro: people are rational actors who consciously maximise their interests. Benefit minus cost. Always." },
        { s: "kira", t: "Two candidates are fighting for my vote. Help me calculate." }
      ] },
      { t: "game", id: "calculus" },
      { t: "talk", npc: "kecil", obj: "Negotiate with Puan Kecil's small party", lines: [
        { s: "kecil", t: "You have 14 seats. You need 16 to govern. I have 4. Let's talk price." },
        { s: "kira", t: "She's weighing it: the risk of losing the next election for joining you, against the benefit of real executive control." }
      ] },
      { t: "game", id: "coalition" },
      { t: "talk", npc: "maklong", obj: "Ask Mak Long how she votes", lines: [
        { s: "maklong", t: "Calculate? Nak, I vote for the one who prays at my surau and talks like my late husband. That's my heart, not a calculator." },
        { s: "kira", t: "But… the tax cut… the numbers… *calculator smoking*" },
        { s: "mata", t: "(on your phone) The theory tends to ignore the impact of culture and religion, and it assumes people always act rationally. Now evaluate it." }
      ] },
      { t: "game", id: "evaluate" },
      { t: "lens", lens: "rational" },
      { t: "scene", lines: [
        { s: "mata", t: "(on your phone) Six lenses. Wait… my screen is full of paper. Get back to the crossroad. NOW." }
      ] }
    ]
  });

  CH.push({
    id: "finale", title: "Finale · Si Serabut", lo: "2.1–2.7 All seven learning outcomes", district: "Simpang Teori at dusk", lens: null, note: "finale",
    summary: "Si Serabut is back and bigger. Pick the right lens for each scenario to shrink him.",
    steps: [
      { t: "goto", at: [31.5, 31.5], r: 3.5, obj: "Return to the crossroad" },
      { t: "scene", lines: [
        { fx: "dusk" },
        { fx: "serabut_return" },
        { s: "serabut", t: "RRRAAASSHHH! So many facts! So many names! Hobbes Locke Rousseau Marx Comte Hegel inputs outputs surplus Zeitgeist…" },
        { s: "keliru", t: "It's eating the whole crossroad! I can't think!" },
        { s: "mata", t: "Every scenario he throws, answer with the right lens. A theory is a way of seeing. See him clearly, and he shrinks." }
      ] },
      { t: "game", id: "boss" },
      { t: "scene", lines: [
        { fx: "serabut_defeat" },
        { s: "keliru", t: "He… folded himself into a notebook? My NOTES! All of them, in order!" },
        { s: "keliru", t: "Theory is just a way of seeing. Different lenses, different things you notice. I'm not overwhelmed anymore." },
        { s: "mata", t: "And remember the last lesson: each theory explains only part of the story. A good political scientist carries more than one lens." }
      ] },
      { t: "end" }
    ]
  });

  // ---------- Mini-game data ----------
  const GAMES = {
    observers: {
      type: "spot", img: "traffic", title: "Three Ways of Seeing",
      intro: "A real junction in Kuala Lumpur. Each observer looks at the same photo but notices different things. Tap the circles to see what each one sees.",
      rounds: [
        { who: "eng", ask: "You are Engineer Eng. You look for traffic FLOW.", spots: [
          { x: .47, y: .64, label: "Cars stuck in the middle of the junction" },
          { x: .11, y: .45, label: "A long queue waiting to get in" },
          { x: .505, y: .29, label: "The traffic light and its timing" } ] },
        { who: "siti", ask: "You are Mak Cik Siti. You look at PEOPLE.", spots: [
          { x: .87, y: .55, label: "Bus passengers who need a safe stop" },
          { x: .07, y: .62, label: "A packed city bus full of commuters" },
          { x: .31, y: .38, label: "The pavement where people walk and wait" } ] },
        { who: "police", ask: "You are Konstabel Rahman. You look for VIOLATIONS.", spots: [
          { x: .33, y: .75, label: "Motorbike squeezing between cars" },
          { x: .21, y: .68, label: "Rider cutting across the lanes" },
          { x: .76, y: .69, label: "Motorcyclist weaving through the queue" } ] }
      ],
      outro: "Same photo, three theories of what matters. That's why the slides call theory a way of seeing."
    },
    updown: {
      type: "sort", title: "Which Way Does Power Flow?",
      intro: "Bottom-up: society's attitudes, culture and interests push up to government. Top-down: government's institutions, decisions and policies flow down to society.",
      bins: [ { id: "up", label: "▲ Bottom-up", sub: "Social base → Politics → Government" }, { id: "down", label: "▼ Top-down", sub: "Politics & Government → Society" } ],
      items: [
        { t: "Residents sign a petition and hold meetings until speed bumps are installed", bin: "up" },
        { t: "The government announces a fuel subsidy cut; petrol prices change overnight", bin: "down" },
        { t: "Factory workers protest; officials report upward; parliament raises the minimum wage", bin: "up" },
        { t: "Young people campaign until the voting age is lowered to 18 (Undi18)", bin: "up" },
        { t: "A ministry announces a new national exam format for every school", bin: "down" },
        { t: "The transport ministry starts its own e-scooter ban bill and pilot", bin: "down" }
      ],
      fig: "pyramids"
    },
    govgov: {
      type: "sort", title: "Government or Governance?",
      intro: "Government = the institutions holding authority. Governance = the actual carrying out of that authority.",
      bins: [ { id: "gov", label: "Government", sub: "who holds authority" }, { id: "gnc", label: "Governance", sub: "authority in action" } ],
      items: [
        { t: "Parliament", bin: "gov" },
        { t: "The Cabinet", bin: "gov" },
        { t: "Drafting the laws", bin: "gnc" },
        { t: "Running the schools", bin: "gnc" },
        { t: "Managing the hospitals", bin: "gnc" },
        { t: "The Prime Minister and ministers", bin: "gov" }
      ]
    },
    assembly: { type: "assembly", title: "The Island Assembly" },
    contract_order: {
      type: "order", title: "The Three Elements of the Social Contract",
      intro: "Put the three essential elements of the Theory of Social Contract in order.",
      items: [
        { t: "State of nature", d: "People have not organised and bonded into a political society." },
        { t: "Man-made laws", d: "Laws made by common consent with the fellow people who live with you." },
        { t: "Civil society", d: "The laws of the State and civil rights replace natural law and natural right." }
      ]
    },
    thinkers: {
      type: "sort", title: "Who Said It?",
      intro: "Three Contractualists, three different states of nature and contracts. Match each idea.",
      bins: [ { id: "h", label: "Hobbes", img: "hobbes" }, { id: "l", label: "Locke", img: "locke" }, { id: "r", label: "Rousseau", img: "rousseau" } ],
      items: [
        { t: "Without government, people fight just to survive", bin: "h" },
        { t: "Give power to a strong sovereign so everyone is safe", bin: "h" },
        { t: "Life, liberty and property can't be taken away", bin: "l" },
        { t: "Laws by common consent, decided by majority vote", bin: "l" },
        { t: "A government that fails us can be changed", bin: "l" },
        { t: "Sovereignty belongs to the people as a whole", bin: "r" },
        { t: "Rules belong to the whole group, not one ruler", bin: "r" }
      ]
    },
    tnc: { type: "tnc", title: "IslandGram" },
    zeitgeist: {
      type: "sort", title: "Spirit of the Times",
      intro: "Zeitgeist: every period has a distinctive spirit. Sort each thing into its era.",
      bins: [ { id: "ind", label: "Industrial Revolution", sub: "1800s", img: "powerloom" }, { id: "now", label: "Our era", sub: "2020s" } ],
      items: [
        { t: "Steam engines", bin: "ind" }, { t: "Fixed factory hours and the factory whistle", bin: "ind" },
        { t: "Power looms weaving cloth", bin: "ind" }, { t: "Artificial intelligence", bin: "now" },
        { t: "Remote work from home", bin: "now" }, { t: "Delivery riders on gig apps", bin: "now" }
      ]
    },
    classes: {
      type: "sort", title: "Two Classes",
      intro: "Bourgeoisie (capitalists) own the means of production. Proletariat (working class) do the work.",
      bins: [ { id: "b", label: "Bourgeoisie", sub: "owns the means of production" }, { id: "p", label: "Proletariat", sub: "sells their labour" } ],
      items: [
        { t: "Tauke Lim, who owns the bakery, the ovens and the shopfront", bin: "b" },
        { t: "Kak Ina, who bakes for RM15 an hour", bin: "p" },
        { t: "The owner of a garment factory", bin: "b" },
        { t: "A machine operator on the factory floor", bin: "p" },
        { t: "A landlord who owns ten shop lots", bin: "b" },
        { t: "A cashier on the minimum wage", bin: "p" }
      ]
    },
    bakery: { type: "bakery", title: "One Shift-Hour at Roti Rakyat", seconds: 20, price: 10, wage: 15, ingredients: 40 },
    france: {
      type: "order", title: "History in Stages: France",
      intro: "Marx explained France's change with his economic and social-class theories. Order the stages.",
      img: "bastille",
      items: [
        { t: "Before 1789: the feudal nobility rule", d: "Laws stress inheritance; courtesy and honour go with it." },
        { t: "Late 1700s: the economy shifts to manufacturing", d: "The system is out of order, but the superstructure (law, art, politics) stays the same." },
        { t: "The capitalists take over", d: "New capitalist and liberal values: free market, individual gain, legal equality (but not material equality)." }
      ]
    },
    critics: {
      type: "multi", title: "Spot the Weaknesses",
      intro: "Learning Outcome 2.3. Select ALL the real weaknesses of Marx's theory.",
      options: [
        { t: "Social class shapes political views, but never uniformly: some working-class people are conservative, and middle-class intellectuals can be liberal or leftist.", ok: true },
        { t: "Capitalism has not collapsed. It keeps bouncing back because it is flexible and adaptive.", ok: true },
        { t: "Many conflicts come from history, religion or identity, not purely economic motives.", ok: true },
        { t: "Marx ignored economics completely.", ok: false, why: "Economics was the heart of his theory." },
        { t: "Workers are always paid the full value of what they produce.", ok: false, why: "That's the opposite of surplus value, and not a critique." }
      ]
    },
    limits: {
      type: "sort", title: "What Can Behavioralism See?",
      intro: "Behavioralism studies actual, observable behaviour. Sort what it can measure from what it struggles to explain.",
      bins: [ { id: "can", label: "Can measure", sub: "observable, countable" }, { id: "cant", label: "Struggles to explain", sub: "thoughts, feelings, decisions" } ],
      items: [
        { t: "YB Halim's hand went up: he voted YES", bin: "can" },
        { t: "Turnout reached 72% by 5 PM", bin: "can" },
        { t: "He wrestled with his conscience against party pressure", bin: "cant" },
        { t: "Why he finally decided the way he did", bin: "cant" },
        { t: "A voter never showed up at the polling station", bin: "can" },
        { t: "What voters really feel about education reform", bin: "cant" }
      ]
    },
    modloop: {
      type: "order", title: "The Modified Model",
      intro: "Figure 4: a modified model of a political system. Government goes first. Put the loop in order.",
      fig: "modsystem",
      items: [
        { t: "Government decision makers", d: "Their own internal pushes (withinputs), e.g. interagency competition." },
        { t: "Decisions and actions = outputs", d: "e.g. the e-scooter bill and the 3-month trial." },
        { t: "The social, economic and political environment", d: "The trial runs in one neighbourhood." },
        { t: "Results become inputs", d: "Demands, apathy, supports from the public." },
        { t: "Feedback to the decision makers", d: "Which shapes the next decision." }
      ]
    },
    nation: { type: "nation", title: "Grow the Nation" },
    apply: {
      type: "quiz", title: "Apply Modernization Theory",
      qs: [
        { q: "A state introduces GST to modernise public revenue like developed nations. People reject it over cost-of-living anxiety and distrust in management. Modernization theory says…", options: [
          { t: "One facet (the economy) was modernised ahead of public trust and readiness, so it caused turmoil.", ok: true },
          { t: "Taxes never matter to modernization." },
          { t: "The people were simply being irrational." } ], why: "When states modernize just one facet, they face turmoil." },
        { q: "Why would a country build the tallest skyscraper, like the Petronas Twin Towers?", img: "petronas", options: [
          { t: "National branding: so partners instantly see an advanced, global hub.", ok: true },
          { t: "Because offices must be tall by law." },
          { t: "To lower the cost of living." } ], why: "Modernization also has status symbols that show economic development." },
        { q: "South Korea and Taiwan became manufacturing hubs. What does modernization theory expect next?", options: [
          { t: "Their political character develops too: they grew distinct democratic identities.", ok: true },
          { t: "Nothing changes in politics." },
          { t: "They return to farming." } ], why: "As a country develops through industrialization, its political character develops." }
      ]
    },
    calculus: { type: "calculus", title: "Voter Calculus" },
    coalition: { type: "coalition", title: "The Coalition Deal" },
    evaluate: {
      type: "sort", title: "Evaluate Rational Choice",
      intro: "Learning Outcome 2.7. Sort each point into a strength or a weakness of rational-choice theory.",
      bins: [ { id: "s", label: "Strength", sub: "what it explains well" }, { id: "w", label: "Weakness", sub: "what it misses" } ],
      items: [
        { t: "Explains self-interested choices, like voting for the 10% tax cut", bin: "s" },
        { t: "Explains bargaining, like a small party demanding the finance minister post", bin: "s" },
        { t: "Gives simple, clear predictions: benefit minus cost", bin: "s" },
        { t: "Tends to ignore the impact of culture and religion", bin: "w" },
        { t: "Assumes people always act rationally", bin: "w" },
        { t: "Can't explain why Mak Long votes with her heart", bin: "w" }
      ]
    },
    boss: {
      type: "boss", title: "Si Serabut",
      qs: [
        { q: "A group is stranded with scarce food and no rules. Everyone grabs what they can and fights to stay alive.", lens: "contract", why: "Hobbes' state of nature: no government, no common rules." },
        { q: "A worker produces RM200 of pastries an hour but is paid RM15. The owner keeps the rest.", lens: "marx", why: "Surplus value: Marx's economics." },
        { q: "A voter posts loudly about education reform but never turns up to vote. The analyst records only: did not vote.", lens: "behavior", why: "Behavioralism: actual behaviour, not words or feelings." },
        { q: "Protests demand subsidies, parliament debates, a voucher scheme launches, the website crashes and gets patched.", lens: "systems", why: "Inputs → conversion → outputs → feedback." },
        { q: "A digital tax is passed in a cash-dependent society with low financial literacy. Street protests follow.", lens: "modern", why: "Modernizing one facet ahead of the others brings turmoil." },
        { q: "A minority party demands the finance minister post before joining the coalition.", lens: "rational", why: "Actors maximise their interests: risk of losing vs executive control." },
        { q: "You click “Accept All” on an app's terms so you can start using it.", lens: "contract", why: "A small social contract: accept the rules, get access." },
        { q: "In the Industrial Revolution everyone thought in steam engines; today everyone thinks in AI.", lens: "marx", why: "Zeitgeist, the spirit of the times." },
        { q: "The transport ministry tables an e-scooter bill nobody asked for, then trials it in one neighbourhood.", lens: "systems", why: "Modified systems theory: government originates the decision." },
        { q: "Analysts track 1 PM turnout in each district to predict the winner before counting.", lens: "behavior", why: "Quantitative study of voting behaviour." },
        { q: "A country builds the world's tallest towers so investors see an advanced global hub.", lens: "modern", why: "Economic development and national branding." },
        { q: "A voter compares a new park with a 10% property tax cut and picks whichever saves the household more.", lens: "rational", why: "Voter calculus: maximise your own interest." }
      ]
    }
  };

  // ---------- Notebook pages ----------
  const NOTES = {
    theory: { title: "What is political theory?", lo: "2.1", points: [
      "“Theory” literally means seeing, beholding, or “taking in”.",
      "Political theory = a highly personal vision of an individual towards political reality. It suggests solutions and guides decision makers to good public policy.",
      "Why have theory? It stops you being swamped by vast amounts of meaningless or unrelated data.",
      "It organises your thinking: collect data relevant to the theory you are testing. If the data contradict the theory, revise the theory.",
      "Social science theories often give only partial explanations.",
      "Bottom-up theories: social base (attitudes, culture, interests) → politics → government. Top-down theories: politics and government (institutions, decisions, policies) → society."
    ], examples: [
      "Crossroad: the engineer sees flow, the mak cik sees people, the police see violations.",
      "Pineapple pizza at home = personal taste. An essay thousands adopt = a recognised viewpoint.",
      "Widening a highway mitigates a jam; more cars come; a new problem appears.",
      "Top-down: fuel subsidy cut overnight. Bottom-up: a petition for speed bumps.",
      "Government (Parliament, Cabinet) vs governance (drafting laws, running schools, managing hospitals)."
    ], fig: "pyramids" },
    contract: { title: "The Contractualists (social contract)", lo: "2.2", points: [
      "Hobbes, Locke and Rousseau analyse why a political system should exist.",
      "Social contract: all members of a society agree to be bound by a particular form of government.",
      "Element 1, state of nature: people have not organised into a political society.",
      "Element 2, man-made laws: made by common consent with your fellow people.",
      "Element 3, civil society: the laws of the State and civil rights replace natural law and natural right.",
      "Hobbes: survival, a strong sovereign. Locke: rule of law, consent, majority vote, rights to life, liberty, property. Rousseau: sovereignty of the people; rules belong to all."
    ], examples: [
      "Your IC, passport, Hari Kebangsaan, subsidies: your side of the contract.",
      "Clicking “Accept All” on app terms is a tiny social contract.",
      "Following local laws abroad, like an ambassador of your country."
    ], img: "leviathan" },
    marx: { title: "Marxist theory (economic motives)", lo: "2.3", points: [
      "Everything has a cause, determined by laws, like the laws of nature.",
      "Zeitgeist: each period has a distinctive spirit that moves history along.",
      "People's actions at all times are dominated by economic motives.",
      "Economics: surplus value. Workers get paid only a fraction of the value they produce → overproduction → depression → (Marx predicted) collapse.",
      "Social class: bourgeoisie own the means of production; proletariat do the work. The upper class sets the laws, arts and styles to keep power. Wars are for economic gain.",
      "History: France before 1789 (feudal nobility) → manufacturing economy, old superstructure → capitalists take over (free market, individual gain, legal but not material equality).",
      "WEAKNESSES: class shapes views but never uniformly; capitalism has not collapsed and bounces back (flexible, adaptive); sociologists add history, religion and identity."
    ], examples: [
      "RM200 of pastries an hour, RM15 wage: the rest is surplus value.",
      "Nordic social democracy: up to 50% income tax, free university and healthcare.",
      "Cronyism keeps the status quo: a contract to a friend instead of an open tender."
    ], img: "marx" },
    behavior: { title: "Behavioralism", lo: "2.4", points: [
      "Studies actual human behaviour, not thoughts or feelings.",
      "Philosophical basis: Auguste Comte's positivism. Social phenomena can be studied scientifically like physical phenomena.",
      "Built an empirical base for political science with numerous quantitative studies, especially on voting.",
      "Critique: it deals with minor phenomena, not complex qualitative questions such as decision-making."
    ], examples: [
      "A voter who posts about reform but never votes is recorded as: did not vote.",
      "Turnout by 1 PM used to predict the winner.",
      "It records a lawmaker's hand going up, not the struggle behind it."
    ], img: "comte" },
    systems: { title: "Systems theory", lo: "2.5", points: [
      "The political world is a complex, interconnected system of institutions, processes and interactions. An impact on one part affects the others.",
      "Inputs (demands, supports, apathy) → conversion process (government decision makers) → outputs (decisions and actions) → feedback, inside a social, economic and political environment.",
      "Weakness: too static; doesn't explain decision-making inside government well.",
      "Modified systems theory: accepts feedback but puts the conversion process first. Government originates most decisions, not citizens. Much happens inside government (e.g. interagency competition)."
    ], examples: [
      "Inflation → protests for subsidies → cabinet drafts options → voucher programme → website crashes → patch.",
      "Workers protest → officials report upward → higher minimum wage (bottom-up).",
      "E-scooter bill: first reading + 3-month trial (modified, top-down).",
      "Central bank holds firm; Education Ministry reverses in 48 hours: different autonomy."
    ], fig: "system" },
    modern: { title: "Modernization theory", lo: "2.6", points: [
      "Rooted in Hegel: all facets of society are a package, economic, cultural and political.",
      "Industrialization is critical: as a country develops, its political character develops (South Korea, Taiwan).",
      "Stability and form of government are determined by economic development. Focuses on internal factors and the social variables behind progress.",
      "When states modernize just one facet, they face turmoil: traditional sectors oppose modernity."
    ], examples: [
      "Semiconductor factories and exports drive GDP growth.",
      "50,000 tech jobs but rising youth unemployment: a structural skills gap.",
      "A digital tax in a cash-dependent society: protests.",
      "Petronas Twin Towers as national branding; GST rejected over cost-of-living anxiety and distrust."
    ], img: "petronas" },
    rational: { title: "Rational-choice theory", lo: "2.7", points: [
      "Assumes people are rational actors who consciously maximise their interests.",
      "Tends to ignore the impact of culture and religion.",
      "Assumes people always act rationally."
    ], examples: [
      "Voter calculus: a park vs a 10% property tax cut; pick what maximises household savings.",
      "Coalition politics: a minority party demands the finance minister post, weighing election risk against executive control.",
      "Mak Long votes with her heart: the model can't explain her."
    ] },
    finale: { title: "The big picture", lo: "2.1–2.7", points: [
      "Classic theories: the Contractualists (social contract) and Marx (economic motives).",
      "Contemporary theories, from scientists who wanted to study politics scientifically: behavioralism, systems theory, modernization theory, rational-choice theory.",
      "Every theory is a lens. None shows everything. Use more than one."
    ], examples: [] }
  };

  window.TT_DATA = { LENSES, SPEAKERS, NPCS, GATES, CH, GAMES, NOTES };
})();
