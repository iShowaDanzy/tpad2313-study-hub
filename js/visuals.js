/* Visual layer for the notes: one picture strip and 2–3 short key lines per section.
   The full slide wording stays in content.js and shows under "Full notes". **word** = bold. */
(function () {
  "use strict";
  const V = (s, j, key, eq) => ({ pic: { s, j, eq }, key });
  window.VIS = {
    "topic-1": {
      intro: V([["crowd", "We live together"], ["coins", "Resources are scarce"], ["scales", "Who gets what?"]], "→", ["**No man is an island**: we must cooperate", "Two coordinators: **markets** and **states**", "Deciding who deserves what = **politics**"]),
      politics: V([["scroll", "Plato & Aristotle: morals + structures"], ["coins", "Lasswell: who gets what, when, how"], ["crowd", "Dahl: human interactions"]], "·", ["Politics = **conflict** → **group conflict** → how people **govern themselves**", "Shows up 5 ways: **behaviour, culture, values, conflicting interests, levels of government**"]),
      polsci: V([["capitol", "Formal institutions"], ["news", "Informal institutions"], ["crowd", "Society's attitudes"]], "+", ["Aristotle: the **master science**", "Lasswell: **who** (leaders, voters) · **how** (voting, lobbying) · **what** (public policy)"], ["bulb", "Political science"]),
      matters: V([["podium", "Those in control"], ["coins", "War, taxes, programmes"], ["eye", "The unaware get manipulated"]], "→", ["Leaders' decisions **govern your everyday life**", "Not knowing the system = **easy to manipulate**"]),
      concepts: V([["flag", "Sovereignty: boss on own turf"], ["scales", "Legitimacy: rule feels rightful"], ["crown", "Authority: power of a legitimate office"]], "+", ["**Not automatic**: must be earned", "One erodes → **all erode**", "**Power ≠ authority**: a gun gives power, not authority"]),
      science: V([["leaf", "Natural science: steady laws"], ["crowd", "Political science: people change"]], "vs", ["A **science of probability**", "Good work: **reasoned, balanced, evidence, theory**", "Set aside your **personal views**"])
    },
    "topic-2": {
      theory: V([["eye", "Theory = seeing"], ["chart", "Sort the data"], ["bulb", "Revise if wrong"]], "→", ["Theory stops you **drowning in data**", "**Bottom-up**: society → government · **top-down**: government → society"]),
      contract: V([["crowd", "State of nature"], ["contract", "Social contract"], ["capitol", "Civil society"]], "→", ["**Hobbes**: strong sovereign for survival", "**Locke**: life, liberty, property; consent", "**Rousseau**: sovereignty of the people"]),
      marx: V([["factory", "Owners: bourgeoisie"], ["crowd", "Workers: proletariat"]], "vs", ["**Economics** drives history", "**Surplus value**: workers get a fraction of what they make", "Weakness: capitalism **bounced back**"]),
      behavior: V([["eye", "Watch behaviour"], ["ballot", "Count votes"], ["chart", "Data"]], "→", ["Study what people **do**, not what they think", "Basis: Comte's **positivism**", "Critique: misses big **qualitative** questions"]),
      systems: V([["megaphone", "Inputs: demands"], ["gear", "Conversion: government"], ["scroll", "Outputs: decisions"]], "→", ["Everything connects; **feedback** loops back", "Weakness: **too static**"]),
      modern: V([["factory", "Industrialize"], ["chart", "Develop"], ["capitol", "Politics changes"]], "→", ["Society is a **package**: economy, culture, politics (Hegel)", "Modernize one part only → **turmoil**"]),
      rational: V([["bulb", "Rational actor"], ["coins", "Maximise interest"]], "→", ["People **maximise self-interest**", "Weakness: ignores **culture and religion**"])
    },
    "topic-3": {
      concept: V([["bulb", "Ideas"], ["scroll", "A connected set"], ["megaphone", "Moves people"]], "→", ["Ideology = the world **as it is + as it should be**", "Macridis: **C**omprehensive · **P**ervasive · **E**xtensive · **I**ntensive"]),
      lens: V([["bus", "Issue"], ["heart", "Values"], ["eye", "Ideology lens"], ["scroll", "Policy"]], "→", ["Same problem, **different lenses**, different policies"]),
      family: V([["hourglass", "1776: classic liberalism"], ["scroll", "Branches grow"]], "→", ["**Five families**: liberalism, conservatism, socialism, nationalism, fascism", "Almost all grow from **Adam Smith's** classic liberalism"]),
      liberal: V([["coins", "Classic: free markets (Smith)"], ["clinic", "Modern: positive freedom (Green, Keynes)"]], "vs", ["Rooted in **Locke**: life, liberty, property", "**Negative freedom**: no interference · **positive**: real opportunity"]),
      conserv: V([["crown", "Burke: tradition"], ["house", "Change slowly"]], "→", ["Distrusts pure **rationalism**", "Modern = **Smith's markets + Burke's tradition**"]),
      socialism: V([["factory", "Marx"], ["ballot", "Social democracy"], ["flag", "Communism: Lenin, Mao, Tito"]], "→", ["Goal: a **classless** society", "Split into **social democracy** and **communism**"]),
      nation: V([["flag", "Nationalism: the nation first"], ["chain", "Fascism: individual serves state"]], "→", ["Nationalism grows from **resenting foreign rule**", "Fascism: **centralized control**, opposition destroyed", "**Nationalism ≠ fascism**"]),
      today: V([["ruin", "Communism collapses, 1991"], ["scales", "Feminism"], ["leaf", "Environmentalism"]], "·", ["New currents: **neo-conservatism, libertarianism, feminism, environmentalism**"]),
      video: V([["clinic", "Liberals: government solves problems"], ["coins", "Conservatives: markets, tradition"]], "vs", ["**Family** is the strongest influence on your ideology", "US labels: don't stamp them on Malaysian parties"]),
      end: V([["hourglass", "Bell 1960: end of ideology"], ["globe", "Fukuyama 1989: end of history"]], "→", ["Claim: **liberalism won**", "Yet new ideologies **keep arguing**"])
    },
    "topic-4": {
      intro: V([["capitol", "State: the dominant unit"], ["gear", "Institutions: its working parts"]], "→", ["Power can be **shared** (federal) or **central** (unitary)"]),
      concept: V([["crowd", "People"], ["map", "Territory"], ["capitol", "Government"], ["shield", "No outside control"]], "+", ["The state is **natural, necessary, universal**"], ["flag", "A state"]),
      elements: V([["crowd", "Population"], ["map", "Territory"], ["capitol", "Government"], ["shield", "Sovereignty"]], "+", ["Missing one → **not a state**", "Sovereignty: **internal** (inside) + **external** (independent)"]),
      institutions: V([["crown", "Monarchy"], ["ballot", "Republic"]], "vs", ["Institutions = **solidified authority**", "Figurehead **reigns**; working monarch **rules**"]),
      health: V([["capitol", "Effective"], ["coins", "Weak: corrupt"], ["ruin", "Failed"]], "→", ["Effective: **laws obeyed** · Weak: **crime in government** · Failed: **no national government**"])
    },
    "topic-5": {
      intro: V([["map", "Same four elements"], ["capitol", "Different governments"]], "→", ["States differ mainly by their **government**"]),
      concept: V([["shield", "Monopoly of legitimate force"], ["scales", "Order · security · welfare"]], "→", ["Government = the agency that **enforces rules** (Weber)"]),
      regimes: V([["ballot", "Democratic"], ["megaphone", "Transitional"], ["crown", "Authoritarian"], ["chain", "Totalitarian"]], "→", ["Compare on **media, parties, elections, power** and more"]),
      freedom: V([["chart", "Freedom House: 1 to 7"]], "", ["**1 = most free**, 7 = least", "Free 1–2.5 · Partly 3–5 · Not free 5.5–7 (2015 data)"]),
      total: V([["eye", "Total control"], ["chain", "Terror"], ["scroll", "One ideology"]], "+", ["Elites **unaccountable**", "Begins with **Lenin's** Russia"]),
      auth: V([["crown", "Small group rules"], ["chain", "Totalitarian"]], "vs", ["**No** dominating ideology", "Kirkpatrick: authoritarian **can reform**"])
    },
    "topic-6": {
      intro: V([["crowd", "Power of the people"], ["ballot", "Direct"], ["podium", "Representative"]], "→", ["Ranney: **sovereignty · equality · consultation · majority rule**", "Democracy **≠** freedom"]),
      video: V([["hourglass", "Athens: direct"], ["scroll", "Magna Carta 1215"], ["capitol", "Three branches"]], "→", ["Protect **minorities**, not just majorities"]),
      systems: V([["podium", "Executive: implements law"], ["capitol", "Legislative: makes law"]], "vs", ["Systems differ by how these two **relate**"]),
      parl: V([["ballot", "Vote for MPs"], ["capitol", "Parliament"], ["podium", "PM from parliament"]], "→", ["**Fusion** of power", "Ministers are usually **MPs**"]),
      pres: V([["ballot", "Vote for president"], ["ballot", "Vote for congress"]], "+", ["**Separation** of power", "Fixed term; head of **state and government**"]),
      diff: V([["gear", "Parliamentary: fusion"], ["scales", "Presidential: separation"]], "vs", ["Parliamentary answers to the **assembly** · presidential to the **constitution**"]),
      mixed: V([["ballot", "Elect president + assembly"], ["podium", "President appoints PM"]], "→", ["Examples: **France, Pakistan**"])
    }
  };
})();
