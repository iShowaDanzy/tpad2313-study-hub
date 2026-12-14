/* TPAD 2313 Study Hub · all chapter content.
   Topic 4 traces to the Topic 4 slides (States and Its Nature – Institutionalized Power).
   Topic 1 traces to the Topic 1 slides and its two lecture videos.
   Topic 3 traces to the Topic 3 slides and the UROX page text.
   Topics 5 and 6 trace to their slides; Topic 6 also uses the MinuteVideos democracy video's script.
   Topic 2 notes are the notebook pages already written for Theory Town.
   To add a chapter: push another object into CHAPTERS with notes sections and a game. */
(function () {
  "use strict";

  const LINKS = {
    theoryTown: "theory-town/index.html",
    negaraMini: "negara-mini/index.html",
    hotSeat: "https://claude.ai/artifact/9pSe2fJS6YtjEFYcWVudCx"
  };


  const T1 = {
    short: "Politics & PolSci", id: "topic-1", num: 1, title: "Politics and Political Science", sub: "Can politics be a science?",
    color: "#a8324f",
    blurb: "What politics is, what political science studies, sovereignty, legitimacy and authority, and whether the study of politics can be a science.",
    game: { kind: "inline", name: "The Chief's Seat",
      pitch: "A Reigns-style card game. Each year someone brings you a dilemma; swipe left or right and keep Sovereignty, Legitimacy, Authority and Resources above zero for 16 years.",
      bullets: ["Swipe through 16 years of dilemmas", "Four meters from Topic 1's key concepts", "When one concept erodes, the others follow (slide 13)", "Quick drill of the old sorting rounds"] },
    sections: [
      { id: "intro", h: "Why politics exists", lo: "Intro", points: [
        "The slides open with James Baldwin on history: we carry it within us and are unconsciously controlled by it. The lecture's point is that today's societies were shaped over centuries, so this course often looks back at history, and takes a global view rather than only Malaysian history.",
        "No man is an island. We live together and depend on each other. So how shall we coordinate our efforts?",
        "Two ways we coordinate: markets, which decide who gets what under scarcity, and states, which are organized political units living under a government.",
        "No country uses only one of the two. Every country has elements of both.",
        "As humans we must decide who deserves what, and what rules we shall live under. That is politics."
      ], ex: [
        "Building a house: if you help me build mine, what do I owe you? Cooperation needs rules.",
        "Scarcity: you can't build for 24 hours a day, seven days straight, and gold and diamonds don't run forever. Anyone who has played Minecraft knows the feeling.",
        "Should the strongest person in the community keep 75% of everything? Deciding that is politics."
      ], quiz: [
        { q: "Markets decide who gets what under…", a: ["abundance", "scarcity", "anarchy"], c: 1, why: "Resources like time, energy and minerals are limited." },
        { q: "In the lecture, “state” here means…", a: ["a negeri inside the federation", "the whole political organization of a country under a government", "a city council"], c: 1, why: "The lecture means the kerajaan as a whole: federal, state and local government together, not a negeri." }
      ] },
      { id: "politics", h: "1.1 Nature and characteristics of politics", lo: "1.1", widget: { type: "cards", title: "Three classic definitions · tap each card", items: [
          { k: "Plato and Aristotle", t: "Politics in terms of moral purposes and political structures.", eg: "Lecture: what virtues should rulers have, and how should structures be organized for the best system of rule? Greece is where the Western discipline starts, though China and India also had political thought." },
          { k: "Lasswell (1958)", t: "Politics is “who gets what, when and how”.", eg: "Lecture: who is entitled to which resources, when, and how they are distributed. And who decides." },
          { k: "Dahl (1970)", t: "Politics is a set of human interactions.", eg: "Lecture: the interactions between people, and the controls and restraints placed on them." }
        ] }, points: [
        "Politics deals with the form, organization and administration of a state, with its regulations.",
        "The politics cycle (slide 6): politics involves conflict (political conflict) → political conflict is group conflict → it involves understanding how people govern themselves and the consequences of the political process."
      ], ex: [
        "Conflict doesn't mean war. Taxation takes from some to give to others: that's conflict over who gets what, even in peacetime.",
        "Groups with power (usually smaller) make decisions others must follow. That power can be legitimate or not."
      ], extra: "manif", quiz: [
        { q: "Political culture means…", a: ["people's conduct, like voting and strikes", "the pattern of people's beliefs and attitudes", "the levels of government"], c: 1, why: "Political culture: customs, beliefs, expectations, symbols and traditions." },
        { q: "A pressure group opposing the ruling elite shows…", a: ["conflicting interest", "political value", "levels of government"], c: 0, why: "The relation between people's interests and the ruling elites'." }
      ] },
      { id: "polsci", h: "1.2 Identification of political science", lo: "1.2", widget: { type: "formula" }, points: [
        "Aristotle: the study of state and government is “the master science”. The lecture explains: understanding political organization is the starting point for understanding everything else about society.",
        "Lasswell: the study of who gets what, when and how.",
        "Who: political leaders, parties, interest groups and voters (the lecture adds those who don't take part).",
        "How: political activities like voting, campaigning and lobbying (and the state's use of force).",
        "What: what government does, or public policy: laws, bills, acts, security and military policy.",
        "It's a broad field: international relations, public policy, public administration, security studies, even economics partly fall under it."
      ], quiz: [
        { q: "Lobbying belongs to which part of Lasswell's definition?", a: ["Who", "How", "What"], c: 1, why: "Political activities like voting, campaigning and lobbying are the “how”." },
        { q: "Political parties, media and interest groups are…", a: ["formal political institutions", "informal political institutions", "political attitudes"], c: 1, why: "They surround and influence the formal state structures." }
      ] },
      { id: "matters", h: "1.2.1 Why political science matters", lo: "1.2", points: [
        "Those who control the political system make decisions that govern your everyday life.",
        "Will they take us to war in a foreign land, and who might have to fight in it?",
        "Will they alter the tax code to favour certain citizens and corporations, and who pays what others avoid?",
        "Will they set up programmes whose costs escalate beyond what anyone foresaw, and who pays then?",
        "Not knowing the system is dangerous: the ignorant get manipulated."
      ], ex: [
        "Slide 11's picture: a political decision provided funds for a clinic.",
        "Healthcare is decided politically: big specialist hospitals in cities, or primary care clinics in rural areas? Can a country afford both?",
        "People who say they don't care about politics still care about tax, schools, food prices, jobs and retirement. Often they just feel powerless, which the lecture calls unhealthy for a democracy."
      ], quiz: [
        { q: "According to the slides, what happens to people who don't know the political system?", a: ["They pay no tax", "They get manipulated", "They become leaders"], c: 1, why: "Slide 10." }
      ] },
      { id: "concepts", h: "1.3 Key political concepts", lo: "1.3", widget: { type: "concepts" }, points: [
        "All three are not automatic. They must be earned.",
        "When one erodes, the others do as well. This will doom democracy."
      ], ex: [
        "Power vs authority: someone with a gun can make you do almost anything. That's power, but not authority, because you comply against your will.",
        "Legitimacy is not the same as democracy: people may see an absolute monarch as legitimate, and an elected government can still be seen as illegitimate.",
        "Slide 14 shows Iraq as a sovereign but weak state. The lecture explains that many Iraqis saw the post-2003 government as controlled from outside, so sovereignty eroded, then legitimacy, then authority."
      ], quiz: [
        { q: "“Mass feeling that the government's rule is rightful and should be obeyed” defines…", a: ["sovereignty", "legitimacy", "authority"], c: 1, why: "Slide 12." },
        { q: "A gunman makes people obey. He has…", a: ["authority", "power but not authority", "legitimacy"], c: 1, why: "Authority is the rightful use of power through a legitimate office." }
      ] },
      { id: "science", h: "1.4 Is political science a science?", lo: "1.4", widget: { type: "compare" }, points: [
        "Political science is a science of probability.",
        "It can be empirical like natural science. Good scholarly work should be reasoned, balanced, supported with evidence and theoretical.",
        "Professional political scientists set aside personal views in research, and alter their views if evidence suggests.",
        "Training induces objective, complex analysis, unlike popular politics, where fixed views and oversimplification are the norm.",
        "Political science contributes to good government by informing officials of problems and offering good solutions and policy choices.",
        "Conclusions: we study politics in a naturalistic mode, trying to understand how and why things happen. Political science combines many disciplines but focuses on power interactions. Politics can be studied objectively, provided claims are supported by empirical evidence."
      ], ex: [
        "The lecture: natural science is straightforward but not easy. Social science is hard because people change their minds and can lie, consciously or not.",
        "Reading a newspaper or following a political blog doesn't make you a political scientist."
      ], quiz: [
        { q: "Which is NOT one of the qualities of good scholarly work in the slides?", a: ["Reasoned", "Balanced", "Popular"], c: 2, why: "Reasoned, balanced, supported with evidence, theoretical." },
        { q: "What makes social science hard, according to the lecture?", a: ["Its maths is more advanced", "What it studies keeps changing: people think and can lie", "It has no data"], c: 1, why: "Human behaviour is social, ever-changing and not always truthful." }
      ] }
    ],
    manif: [
      { k: "Political behaviour", t: "People's conduct.", eg: "Thoughts, perceptions, strikes, demonstrations, election campaigns, voting." },
      { k: "Political culture", t: "Pattern of people's beliefs and attitudes.", eg: "Customs, beliefs, expectations, symbols, traditions. Lecture: protest is everyday in France but a last resort in Malaysia." },
      { k: "Political value", t: "Judgements people commonly share.", eg: "Power, wealth, health, education, employment, justice. Some societies stress equality and free services; others stress individual reward." },
      { k: "Conflicting interest", t: "People's interests vs those of the ruling elites.", eg: "Pressure groups. The lecture: conflict can't be removed from politics; we will never fully agree on who gets what." },
      { k: "Levels of government", t: "Different levels with different power.", eg: "The national government handles national issues like security and foreign policy." }
    ],
    formula: [
      { k: "Formal political institutions", t: "States and government: the kerajaan, its agencies, state governments, how decisions are made and leaders chosen." },
      { k: "Informal political institutions", t: "Political parties, media, public opinion, interest groups: they surround and influence the formal ones." },
      { k: "Society", t: "Political attitudes: the norms, beliefs, expectations and values of the wider public." }
    ],
    concepts: [
      { k: "Sovereignty", t: "A national government's being boss on its own turf, the last word in law in that country.", eg: "Lecture: not controlled by a colonial power, another country or an international body, or captured by private interest groups at home." },
      { k: "Legitimacy", t: "Mass feeling that the government's rule is rightful and should be obeyed.", eg: "Not the same as democracy: legitimacy can exist under a monarch, and be missing in a democracy." },
      { k: "Authority", t: "A leader's ability to command respect and exercise power: obligation based on the legitimate power of office.", eg: "The rightful, institutionalized use of power, so people comply without force." }
    ],
    compare: { cols: ["Natural science", "Political science"], rows: [
      ["Studies natural phenomena, like how leaves use sunlight", "Studies social phenomena: people, ideas and behaviour that keep changing"],
      ["Data collected by a well-defined, well-tested method: observation or experiment", "Can be empirical too, but people can lie or change their minds"],
      ["Data quantified and tested statistically against hypotheses", "Works with probabilities, not certainties"],
      ["Enough tested hypotheses → generalizations (theories)", "Good work is reasoned, balanced, evidence-based and theoretical"]
    ] }
  };

  const T2 = {
    short: "Political Theory", id: "topic-2", num: 2, title: "Political Theory", sub: "Ways of looking at politics",
    color: "#e08a3c",
    blurb: "Contractualists, Marx, behavioralism, systems, modernization and rational choice: seven lenses for seeing politics.",
    game: { kind: "link", name: "Theory Town", href: LINKS.theoryTown,
      pitch: "Walk a pixel town, collect a lens for each theory and get Keliru's notes back from Si Serabut.",
      bullets: ["7 districts, one per learning outcome", "Island assembly, bakery shift, voter calculus and more", "Boss fight that uses every lens"] },
    sections: [
      { id: "theory", h: "What is political theory?", lo: "2.1", points: [
        "“Theory” literally means seeing, beholding, or “taking in”.",
        "Political theory is a highly personal vision of an individual towards political reality. It suggests solutions and guides decision makers to good public policy.",
        "Why have theory? It stops you being swamped by vast amounts of meaningless or unrelated data.",
        "It organises your thinking: collect data relevant to the theory you are testing. If the data contradict the theory, revise the theory.",
        "Social science theories often give only partial explanations.",
        "Bottom-up theories: social base (attitudes, culture, interests) → politics → government. Top-down theories: politics and government (institutions, decisions, policies) → society."
      ], ex: [
        "At a crossroad the engineer sees flow, the mak cik sees people, the police see violations.",
        "Top-down: fuel subsidy cut overnight. Bottom-up: a petition for speed bumps.",
        "Government (Parliament, Cabinet) vs governance (drafting laws, running schools, managing hospitals)."
      ], quiz: [
        { q: "A theory's data keep contradicting it. What should you do?", a: ["Ignore the data", "Revise the theory", "Collect only data that agree"], c: 1, why: "Theory organises your thinking; contradicting data means the theory gets revised." },
        { q: "Social base → politics → government is…", a: ["a bottom-up theory", "a top-down theory"], c: 0, why: "It starts from society's attitudes, culture and interests." }
      ] },
      { id: "contract", h: "The Contractualists", lo: "2.2", points: [
        "Hobbes, Locke and Rousseau analyse why a political system should exist.",
        "Social contract: all members of a society agree to be bound by a particular form of government.",
        "Three elements: the state of nature (no political society yet), man-made laws (made by common consent), and civil society (State law and civil rights replace natural law and natural right).",
        "Hobbes: survival, a strong sovereign. Locke: rule of law, consent, majority vote, rights to life, liberty, property. Rousseau: sovereignty of the people; rules belong to all."
      ], ex: ["Your IC, passport and subsidies are your side of the contract.", "Clicking “Accept All” on app terms is a tiny social contract."],
        quiz: [{ q: "Who stressed rights to life, liberty and property?", a: ["Hobbes", "Locke", "Rousseau"], c: 1, why: "Locke: rule of law, consent, majority vote, and those three rights." }] },
      { id: "marx", h: "Marxist theory", lo: "2.3", points: [
        "Everything has a cause, determined by laws, like the laws of nature. Zeitgeist: each period has a distinctive spirit.",
        "People's actions at all times are dominated by economic motives.",
        "Surplus value: workers get paid only a fraction of the value they produce → overproduction → depression → (Marx predicted) collapse.",
        "Bourgeoisie own the means of production; proletariat do the work. The upper class sets laws, arts and styles to keep power.",
        "Weaknesses: class shapes views but never uniformly; capitalism has not collapsed and bounces back; sociologists add history, religion and identity."
      ], ex: ["RM200 of pastries an hour, RM15 wage: the rest is surplus value.", "Nordic social democracy: high taxes, free university and healthcare."],
        quiz: [{ q: "Which is a weakness of Marx's theory from the slides?", a: ["Capitalism has not collapsed and bounces back", "It ignores economics", "It studies only voting"], c: 0, why: "Capitalism proved flexible and adaptive." }] },
      { id: "behavior", h: "Behavioralism", lo: "2.4", points: [
        "Studies actual human behaviour, not thoughts or feelings.",
        "Philosophical basis: Auguste Comte's positivism. Social phenomena can be studied scientifically like physical phenomena.",
        "Built an empirical base for political science with many quantitative studies, especially on voting.",
        "Critique: it deals with minor phenomena, not complex qualitative questions such as decision-making."
      ], ex: ["A voter who posts about reform but never votes is recorded as: did not vote."],
        quiz: [{ q: "Behavioralism's philosophical basis is…", a: ["Hegel's idealism", "Comte's positivism", "Hobbes' Leviathan"], c: 1, why: "Positivism: study society scientifically, like physical phenomena." }] },
      { id: "systems", h: "Systems theory", lo: "2.5", points: [
        "The political world is an interconnected system; an impact on one part affects the others.",
        "Inputs (demands, supports, apathy) → conversion process (government decision makers) → outputs (decisions and actions) → feedback, inside a social, economic and political environment.",
        "Weakness: too static; doesn't explain decision-making inside government well.",
        "Modified systems theory puts the conversion process first: government originates most decisions, not citizens."
      ], ex: ["Inflation → protests for subsidies → cabinet drafts options → voucher programme → website crashes → patch."],
        quiz: [{ q: "In systems theory, government decision makers are the…", a: ["inputs", "conversion process", "feedback"], c: 1, why: "They convert inputs into outputs." }] },
      { id: "modern", h: "Modernization theory", lo: "2.6", points: [
        "Rooted in Hegel: all facets of society are a package, economic, cultural and political.",
        "Industrialization is critical: as a country develops, its political character develops (South Korea, Taiwan).",
        "Stability and form of government are determined by economic development.",
        "When states modernize just one facet, they face turmoil: traditional sectors oppose modernity."
      ], ex: ["A digital tax in a cash-dependent society: protests."],
        quiz: [{ q: "A state modernizes only its economy. Modernization theory predicts…", a: ["smooth progress", "turmoil"], c: 1, why: "Modernizing one facet alone brings opposition from traditional sectors." }] },
      { id: "rational", h: "Rational-choice theory", lo: "2.7", points: [
        "Assumes people are rational actors who consciously maximise their interests.",
        "Tends to ignore the impact of culture and religion, and assumes people always act rationally."
      ], ex: ["Mak Long votes with her heart: the model can't explain her."],
        quiz: [{ q: "Rational choice tends to ignore…", a: ["self-interest", "culture and religion"], c: 1, why: "That is one of its listed weaknesses." }] }
    ]
  };

  const T3 = {
    short: "Ideologies", id: "topic-3", num: 3, title: "Political Ideologies", sub: "Commitments to change political systems",
    color: "#6b4fa0",
    blurb: "What an ideology is, the five big families from liberalism to fascism, how socialism split, today's newer currents, and whether ideology is finished.",
    game: { kind: "inline", name: "The Cabinet of Secrets",
      pitch: "Five advisers, five secret ideologies, one would-be strongman. Pass their proposals, deduce who believes what, and stop three emergency decrees.",
      bullets: ["Hidden-agenda deduction", "Proposals written from each ideology's slide description", "Emergency-powers track and one dismissal", "Quick drill of the old sorting rounds"] },
    sections: [
      { id: "concept", h: "3.1 Concept of ideology", lo: "3.1", widget: { type: "cards", title: "Macridis's four characteristics · remember C-P-E-I", items: [
          { k: "Comprehensive", t: "Includes all aspects of matters.", eg: "UROX page: explains many political and social issues, not just one." },
          { k: "Pervasive", t: "Applies universally and shapes political behaviour.", eg: "UROX page: influences how you interpret things and act across situations." },
          { k: "Extensive", t: "Directed to the masses.", eg: "UROX page: speaks to wide groups and collective concerns." },
          { k: "Intensive", t: "Commands strong commitment from its supporters.", eg: "UROX page: can generate strong commitment and collective mobilisation." }
        ] }, points: [
        "The slides say “ideology” combines two Greek roots, edios for “word” and logos for “knowledge”: “words of knowledge”.",
        "Antoine Louis Claude Destutt de Tracy (1754–1836): ideology was a study of the process of forming ideas.",
        "Ideologies begin with the belief that things can be better, often based on political and economic theories.",
        "Sargent (1972): ideologies are approaches to problem solving. An ideology is a value or belief system accepted as fact or truth by some group, made of a set of attitudes toward society's institutions and processes.",
        "It gives the believer a picture of the world both as it is and as it should be, organizing the world's complexity into something fairly simple.",
        "An ideology is not the same as an idea: it is a set of ideas related to one another in some logical way. Macridis (1989) gives four criteria that set ideologies apart from ideas."
      ], ex: ["A note on the slide's etymology: as far as I know, dictionaries trace “ideology” to the Greek idea (form, idea) plus logos (word, reason), not “edios”. Use the slide wording in the exam, and check with your lecturer if it matters."], extra: "functions", quiz: [
        { q: "“Commands strong commitment from its supporters” is which characteristic?", a: ["Comprehensive", "Extensive", "Intensive"], c: 2, why: "Intensive (Macridis)." },
        { q: "For Sargent, an ideology gives a picture of the world…", a: ["only as it is", "as it is and as it should be", "only as it was in history"], c: 1, why: "Both as it is and as it should be." }
      ] },
      { id: "lens", h: "How ideology shapes a decision", lo: "3.1", widget: { type: "lens" }, points: [
        "The UROX page's four steps: identify the issue → prioritise values (freedom, fairness, tradition, national identity, sustainability) → interpret it through an ideology (what causes the problem, what should government do?) → propose a policy.",
        "Key idea: an ideology is not one opinion. It is a connected set of beliefs about society as it is, as it should be, and how it can change."
      ], quiz: [
        { q: "In the UROX steps, what comes right after identifying the issue?", a: ["Propose a policy", "Prioritise values", "Hold an election"], c: 1, why: "Issue → values → interpret through an ideology → policy." }
      ] },
      { id: "family", h: "3.2 The family tree of ideologies", lo: "3.2", widget: { type: "tree" }, points: [
        "The slides classify five ideologies: liberalism, conservatism, socialism, nationalism and fascism. Each is a set of ideas related to one another in some logical way.",
        "Figure 1 runs from left to right and shows each ideology's key thinker and when it emerged. Almost everything grows out of the original, classic liberalism of Adam Smith (1776)."
      ], quiz: [
        { q: "In Figure 1, Burke's conservatism (1792) arose as a reaction against…", a: ["socialism", "radicalism (Rousseau, Paine)", "fascism"], c: 1, why: "The wavy “reaction against” line runs from radicalism to Burke." },
        { q: "Neo-conservatism (1970s) was a reaction against…", a: ["modern liberalism", "Maoism", "nationalism"], c: 0, why: "Figure 1 draws it as a reaction against modern liberalism." }
      ] },
      { id: "liberal", h: "3.2.1 Liberalism, classic and modern", lo: "3.2", widget: { type: "compare", cols: ["Negative freedom", "Positive freedom"], rows: [
          ["Freedom from interference or constraints. Smith's “no government interference”.", "Capacity and opportunity to act meaningfully. Green: the government steps into the market."],
          ["UROX example: the rules allow every student to apply for tertiary study.", "UROX example: scholarships and transport help disadvantaged students actually take up that place."]
        ] }, points: [
        "Rooted in Locke: all people are free and equal; basic rights government cannot take away (life, liberty, property); government can be changed if it doesn't meet our needs.",
        "Mercantilism, the policy liberalism opposed: protecting a country's economy with tariffs, monopolies and subsidies to companies.",
        "Adam Smith gave classic liberalism its final element: free competitive markets.",
        "Problems with Smith's laissez-faire capitalism: competition is imperfect (cartels, rigged monopolies); a large poor underclass beside a small very wealthy class; firms use “free goods” like air and fresh water as they wish, causing shortages and pollution; companies can damage public safety, e.g. melamine in infant formula from China.",
        "In the late 19th century, classic liberalism split into modern liberalism and conservatism.",
        "Modern liberalism: T. H. Green (1880s) argued free markets actually take away freedom. Smith's view was what Green called negative freedom; Green stressed positive freedom: opportunities like the rich have, such as good health care and education.",
        "Keynes further enlarged modern liberalism's reliance on government: government action to prevent boom/bust cycles.",
        "Figure 2: FDR's four freedoms on his memorial: freedom of speech, of worship, from want, and from fear."
      ], quiz: [
        { q: "Who argued that free markets actually take away freedom?", a: ["Adam Smith", "T. H. Green", "Edmund Burke"], c: 1, why: "Green, 1880s." },
        { q: "Scholarships that let poor students take up a university place are an example of…", a: ["negative freedom", "positive freedom"], c: 1, why: "Positive freedom is the real capacity to act, not just the absence of barriers." }
      ] },
      { id: "conserv", h: "3.2.2 Conservatism, classic and modern", lo: "3.2", points: [
        "Owes its formulation to Edmund Burke in the late 18th century.",
        "Believes liberalism places too much faith in rationalism: individuals are venal and irrationally passionate.",
        "Relies on society's institutions and traditions that developed over a long period: not perfect, but they work.",
        "Avoids too much centralization: local issues should be decided locally as far as possible.",
        "Modern conservatism is a descendant of classic liberalism: Smith's economics combined with Burke's traditionalism.",
        "It emphasizes minimal government, per Adam Smith, and Burke's stress on tradition, especially in religion.",
        "The slides' example is from the US: many modern conservatives urge prayer in schools (ruled unconstitutional by the Supreme Court) and oppose same-sex marriage and abortion."
      ], ex: ["UROX page, hypothetical: piloting assessment reforms before rolling them out university-wide is a conservative instinct: careful, tested change.", "UROX question to discuss: when does preserving a tradition help, and when might it prevent improvement?"],
        quiz: [{ q: "Modern conservatism combines…", a: ["Marx's economics and Burke's traditions", "Smith's economics and Burke's traditions", "Green's freedom and Keynes's spending"], c: 1, why: "Slide 14." }] },
      { id: "socialism", h: "3.3 Varieties of socialism", lo: "3.3", widget: { type: "cards", title: "Socialism's roads · tap each card", items: [
          { k: "Social democracy", t: "Bernstein's Social Democrats elected members to the Reichstag and improved conditions with social programmes.", eg: "After WWII, European social democrats dropped Marxism, revolution and state ownership, and promoted housing, health insurance, generous pensions and subsidized food. The slides note welfare states are expensive, need substantial taxes and slow growth." },
          { k: "Communism", t: "A smaller wing that stayed Marxist. Lenin adapted Marx to fit Russia.", eg: "Imperialism (revolution could start in a poorer country like Russia and spread), Organization (a small, secretive Bolshevik party), and the Comintern, which split socialists into Communist and Social Democratic parties." },
          { k: "Maoism", t: "Extreme form: guerrilla warfare and periodic upheavals.", eg: "Reform movements kept the bureaucracy unsettled. After Mao's death China moved pragmatically, especially under Deng Xiaoping. Inspired movements in Nepal and Peru." },
          { k: "Titoism", t: "Mild, decentralized form of communism in Yugoslavia.", eg: "Decentralization, debureaucratization and worker self-management: a middle road between market and controlled economy that wasn't successful. After Tito died, Yugoslavia fell apart into its ethnic groups." }
        ] }, points: [
        "Karl Marx was moved by the oppression of workers in 19th-century capitalist industrial societies.",
        "He believed the proletariat (workers) would overthrow capitalism when their misery became too great and they developed class consciousness.",
        "The new worker society would be socialist in character: a just, productive society without class distinctions.",
        "Marx never specified what socialism would be like, so it split into social democracy and communism."
      ], ex: ["UROX question: what distinguishes democratic welfare reforms from revolutionary one-party experiments?"],
        quiz: [{ q: "Worker self-management and decentralization describe…", a: ["Maoism", "Titoism", "Leninism"], c: 1, why: "Tito's Yugoslavia." }, { q: "Which group won seats in parliament and built social programmes?", a: ["Social democrats", "Bolsheviks", "Maoists"], c: 0, why: "Bernstein's Social Democrats in the Reichstag." }] },
      { id: "nation", h: "3.4 Nationalism and fascism", lo: "3.4", points: [
        "Nationalism (slide definition): an exaggerated belief in one's country's greatness and unity.",
        "In the 19th century the nation was defined as the ultimate human value: freedom not for individuals but for nations.",
        "It develops when a population resents being ruled by a different population, e.g. Indian opposition to British rule.",
        "It also develops when a country thinks another is trying to dominate it, e.g. Chinese and Iranians who felt repressed by outside powers and lashed out with nationalistic military and diplomatic policy.",
        "Nationalism can lead to isolationism, keeping foreigners out of business ownership, while rapid growth needs foreign investment and world trade.",
        "Fascism grew out of Italian and German nationalism in the 20th century. It believes the individual serves the state, and nations compete for existence.",
        "Mussolini, fearing a socialist takeover in post-WWI chaos, organized a movement to impose centralized control.",
        "In Weimar Germany's chaos, Hitler used racism to stir up the population during the Depression, set up a dictatorship, destroyed opposition and persecuted Jews. The Nazis restored the economy largely by putting it on a war footing, and racism drove his moves against Czechoslovakia, Poland and Russia."
      ], ex: ["UROX page: patriotism and nationalism by themselves are not fascism. Civic, inclusive nationalism differs sharply from exclusionary forms.", "UROX question: why do checks on power, civil liberties and opposition rights matter?"],
        quiz: [{ q: "Fascism believes…", a: ["the state serves the individual", "the individual serves the state", "there should be no state"], c: 1, why: "Slide 20." }, { q: "Indian opposition to British rule shows nationalism developing when…", a: ["a population resents being ruled by a different population", "a country wants more trade", "workers gain class consciousness"], c: 0, why: "Slide 19." }] },
      { id: "today", h: "3.5 Ideology in our day", lo: "3.5", widget: { type: "quad" }, points: [
        "The collapse of communism: by the 1980s Brezhnev's regime failed to produce consumer goods and was over-burdened by military spending (e.g. the Afghan war).",
        "Gorbachev tried glasnost (media openness), perestroika (economic restructuring) and democratization with rule of law. Half-hearted efforts raised discontent and failed economically.",
        "A 1991 coup by hard-line Communists failed; Boris Yeltsin took over and communism in Russia was a dead letter.",
        "Neo-conservatism began as a reaction by some liberals to the Great Society programmes: welfare was creating a permanent dependent class, and multiculturalism and relativism seemed to downplay core American values.",
        "Neoliberalism / libertarianism: strong individual freedom and very limited government. Libertarians oppose taxes, bureaucracies and overseas intervention; the slides' critique is that they don't appreciate the social side of human nature.",
        "Feminism came together in the 1960s, partly inspired by the civil rights movement: artificial gender roles held women back socially, politically and economically. Women became more than half of law school and university graduates, yet glass ceilings and a pay gap remain.",
        "Environmentalism: Rachel Carson's Silent Spring (1960s) exposed pesticide damage. Environmentalists argue we can sensibly reduce consumption; Green parties formed, as in Germany."
      ], quiz: [{ q: "Glasnost meant…", a: ["economic restructuring", "media openness", "a military coup"], c: 1, why: "Perestroika was economic restructuring." }, { q: "Which wants freedom in both the personal and economic areas?", a: ["Liberals", "Conservatives", "Libertarians"], c: 2, why: "Slide 23." }] },
      { id: "video", h: "Watch: Crash Course on liberals and conservatives", lo: "3.2 · 3.5", widget: { type: "video", title: "Political Ideology: Crash Course Government and Politics #35", href: "https://youtu.be/j_k_k-bHigM", len: "8 min 46 s", meta: "Crash Course, 2015 · about the United States" }, points: [
        "The video looks at ideology in America, mainly the two big camps: liberals and conservatives.",
        "Conservatives in the video tend to see big government as a danger to individual liberty. They favour free markets, lower taxes, a strong defence, and traditional religious and patriotic values.",
        "Liberals in the video tend to see government as a tool for solving problems. They support regulation and progressive taxation, and put equality first.",
        "Where ideology comes from (political socialization): family, usually the strongest influence; social groups such as race, gender, religion and ethnicity; education; and the political conditions you grow up in, like the Great Depression or the Reagan years.",
        "The host's caveat: these are generalizations. Real people's views are complex, change over time, and aren't explained by self-interest alone."
      ], ex: [
        "Link it to the slides: the video's American liberals descend from modern liberalism (Green's positive freedom, Keynes's reliance on government), and its conservatives match modern conservatism (Smith's minimal government plus Burke's tradition).",
        "The video uses American labels. As the UROX page warns, don't use it to stamp a fixed label on Malaysian parties or people."
      ], exh: "Linking it to the slides", quiz: [
        { q: "In the video, which group tends to see government as a tool for solving problems?", a: ["Liberals", "Conservatives", "Libertarians"], c: 0, why: "Liberals support regulation and progressive taxation." },
        { q: "Which influence on political ideology does the video call usually the strongest?", a: ["Education", "Family", "The media"], c: 1, why: "Family comes first in political socialization." },
        { q: "American conservatives in the video match which version from the slides?", a: ["Classic liberalism alone", "Modern conservatism: Smith's economics plus Burke's tradition", "Social democracy"], c: 1, why: "Free markets, lower taxes and traditional values = Smith + Burke." }
      ] },
      { id: "end", h: "3.6 Is ideology finished?", lo: "3.6", points: [
        "1960: Daniel Bell argued that with communism's failure and the welfare state's rise there would be an end of ideology.",
        "1989: Francis Fukuyama argued “the end of history”: liberalism had won the ideological debate over socialism, communism and fascism in the 20th century, so history as ideological contest was over.",
        "For Fukuyama, free people in free societies was becoming the norm, with nothing left to fight over.",
        "To evaluate it: the slides' own section 3.5 shows new currents (neo-conservatism, libertarianism, feminism, environmentalism) still arguing about markets, rights, welfare and identity. The UROX page calls Bell's and Fukuyama's arguments controversial."
      ], ex: ["UROX reminder: this is a map of ideas, not a test that gives people or Malaysian political parties a fixed ideological label. Traditions change across countries and time."],
        quiz: [{ q: "Who argued “the end of history” in 1989?", a: ["Daniel Bell", "Francis Fukuyama", "T. H. Green"], c: 1, why: "Bell's “end of ideology” was 1960." }] }
    ],
    functions: [
      { k: "Meets basic needs", t: "Addresses basic human psychological needs such as safety, freedom and community." },
      { k: "Makes sense of history", t: "Gives believers a sense of understanding history and societies, with clues about what to pay attention to or ignore." },
      { k: "Essential", t: "A reference point." },
      { k: "Powerful", t: "Has inspired movements that brought some governments into power and threw others out." }
    ],
    lens: { issue: "Bus fares are too high.", options: [
      { k: "Classic liberal / libertarian", v: "Freedom", why: "Fares are high because the market is closed or over-regulated.", policy: "Open routes to more competition." },
      { k: "Modern liberal / social democrat", v: "Fairness", why: "Poorer riders lack a real choice to travel.", policy: "Subsidise fares for those who need them." },
      { k: "Conservative", v: "Tradition and stability", why: "Sudden overhauls of a working system can backfire.", policy: "Gradual change: pilot a fix on a few routes first." },
      { k: "Environmentalist", v: "Sustainability", why: "Cheap buses mean fewer cars and less pollution.", policy: "Environmental regulation that shifts people from cars to buses." }
    ] },
    tree: [
      { y: "1762–1793", k: "Radicalism", who: "Rousseau, Tom Paine", rel: "Branches left from classic liberalism." },
      { y: "1776", k: "Classic liberalism", who: "Adam Smith", rel: "The original, at the root of the tree." },
      { y: "1792", k: "Conservatism", who: "Edmund Burke", rel: "A reaction against radicalism; shares Smith's economic doctrine." },
      { y: "1848", k: "Socialism", who: "Karl Marx", rel: "Grows out of radicalism." },
      { y: "1850s", k: "Nationalism", who: "Mazzini", rel: "Grows out of classic liberalism." },
      { y: "1880s", k: "Modern liberalism", who: "T. H. Green", rel: "Grows directly from classic liberalism." },
      { y: "1901", k: "Social democracy", who: "Bernstein", rel: "A branch of socialism." },
      { y: "1903", k: "Communism", who: "Lenin", rel: "The other branch of socialism." },
      { y: "1922", k: "Fascism", who: "Mussolini", rel: "Grows from nationalism. Figure 1 marks its link to socialism as “fake”." },
      { y: "1930s", k: "Maoism", who: "Mao", rel: "From communism." },
      { y: "1950s", k: "Titoism", who: "Tito", rel: "From communism." },
      { y: "1960s", k: "Modern conservatism", who: "Friedman", rel: "Grows from classic liberalism; its tie to Burke is marked “dubious”." },
      { y: "1970s", k: "Eurocommunism", who: "", rel: "From communism." },
      { y: "1970s", k: "Neo-conservatism", who: "", rel: "A reaction against modern liberalism, growing from modern conservatism." }
    ]
  };

  const T4 = {
    short: "States", id: "topic-4", num: 4, title: "States and Its Nature", sub: "Institutionalized power",
    color: "#2f9c95",
    blurb: "What makes a state, its four elements, how power settles into institutions, and why some states work while others fail.",
    game: { kind: "inline", name: "The Recognition Desk",
      pitch: "Five days as a clerk at the Recognition Office. Inspect each territory's papers, stamp a verdict before 18:00, and stretch your wages to cover rent, food, heating and medicine.",
      bullets: ["Day 1 · The four elements", "Day 2 · Sovereignty and federations", "Day 3 · Health grades", "Day 4 · The registry", "Day 5 · Audit day"] },
    sections: [
      { id: "intro", h: "Introduction", lo: "Intro", points: [
        "A state is the dominant political unit in the world. It reflects the government structures of a nation.",
        "Political institutions are the working structures of the state.",
        "States take different forms depending on how well they can enforce law and order and provide for citizens.",
        "Power can be divided between national and subnational units, or centralized solely in the national government."
      ], quiz: [
        { q: "Political institutions are best described as…", a: ["the working structures of the state", "the people of the state", "the borders of the state"], c: 0, why: "Slide 3: institutions are the state's working structures." }
      ] },
      { id: "concept", h: "4.1 Concept of the state", lo: "4.1", widget: "nature", points: [
        "A state is “an assembly of people occupying a definite territory under an organized government and subject to no outside control” (slide definition).",
        "That one sentence already holds all four elements: people, territory, government, no outside control (sovereignty)."
      ], quiz: [
        { q: "“Subject to no outside control” in the definition points to which element?", a: ["Population", "Territory", "Sovereignty"], c: 2, why: "No outside control = external sovereignty." },
        { q: "The state has existed wherever people lived in an organized society. This shows the state is…", a: ["natural", "necessary", "a universal institution"], c: 2, why: "Universal: whenever and wherever people live in an organized society." }
      ] },
      { id: "elements", h: "4.1 The four elements", lo: "4.1", widget: "elements", points: [],
        quiz: [
          { q: "Is there a minimum population for a state?", a: ["Yes, one million", "No fixed limit, but it must be sufficient to keep a state going", "Yes, it must match its neighbours"], c: 1, why: "No limit can be placed on the number, but it must be enough to maintain a state, and not more than the territory can support." },
          { q: "Territory includes…", a: ["land only", "land and water", "land, water and airspace"], c: 2, why: "Slide 8: land, water and airspace within the defined territory." },
          { q: "Which pair is correct?", a: ["Malaysia: unitary · Japan: federal", "Malaysia: federal · Japan: unitary", "Both federal"], c: 1, why: "Slide 9 lists Malaysia as federal and Japan as unitary." },
          { q: "“Each state is independent of other states” describes…", a: ["internal sovereignty", "external sovereignty"], c: 1, why: "External: unaffected by the will of any outside authority." }
        ] },
      { id: "institutions", h: "4.2 Institutionalized power", lo: "4.2", widget: "monarchy", points: [
        "Political institutions show how power has been institutionalized within the working structure of government.",
        "Institutions are, in effect, authority that has been solidified in the state.",
        "One way to study institutions: look for which office has the most power. That can be a hard question to answer.",
        "Another way: ask whether the state is a monarchy or a republic. The slides call this pretty archaic now, since few monarchies are left.",
        "Almost all countries are now republics, which does not necessarily mean good or democratic."
      ], quiz: [
        { q: "A monarch who reigns but does not actually rule is a…", a: ["working monarchy", "figurehead constitutional monarchy", "republic"], c: 1, why: "Britain, Norway, Sweden, Denmark, Spain, Holland (slide 12)." },
        { q: "“Almost all countries are republics” means they are all democratic. True?", a: ["True", "False"], c: 1, why: "Slide 12: a republic is not necessarily good or democratic." }
      ] },
      { id: "health", h: "4.3 Effective, weak and failed states", lo: "4.3", widget: "spectrum", points: [
        "One way to think about states: does the state function at all?",
        "Analysts generally see three categories: effective, weak and failed."
      ], quiz: [
        { q: "Courts are often bought and sold, crime has penetrated government, democracy is preached but seldom practised. This is a…", a: ["effective state", "weak state", "failed state"], c: 1, why: "Slide 14's description of weak states." },
        { q: "Which describes a failed state?", a: ["Minimal corruption", "Effectively no national government", "Laws obeyed"], c: 1, why: "Slide 15: no national government; law and order mostly nonexistent." }
      ] }
    ],
    nature: [
      { k: "Natural", t: "It comes from human nature: people live collective lives.", eg: "Families become villages, villages become communities. People don't live alone." },
      { k: "Necessary", t: "People need the state to satisfy their many needs and wants.", eg: "Security, roads, schools, courts: things no single family can provide." },
      { k: "Universal institution", t: "It has existed whenever and wherever people lived in an organized society.", eg: "The slides quote Machiavelli: all the powers that have had authority over man are states." }
    ],
    elements: [
      { k: "Population", icon: "people", head: "The people who make the state. Without them there can be none.", points: [
        "It must be large enough, but no limit can be placed on the number of people.",
        "Sufficient to maintain a state organization, and not more than the territory's resources can support.",
        "The kind of people matters. The slides quote Aristotle: a good citizen makes a good state and a bad citizen makes a bad state.",
        "A good citizen is intelligent, disciplined and healthy. Healthy citizens are the health of the state: disease reduces intelligence, capacity for work, energy and vitality.",
        "Good citizens don't let religious or political differences destroy the state's unity and security."
      ] },
      { k: "Territory", icon: "land", head: "Known and recognized boundaries. Every square yard marks the state's sphere of authority.", points: [
        "Land, water and airspace within the defined boundaries make up the territory.",
        "Territory is contiguous (sharing a common border), which matters for international relations.",
        "The exact location and shape of boundaries are often a source of conflict, leading to war or to the International Court of Justice (ICJ).",
        "The proportion between population and territory matters: it gives security and fuller lives for citizens."
      ] },
      { k: "Government", icon: "gov", head: "The machinery that carries out the state's objectives: it makes and enforces laws binding on everyone in the state.", points: [
        "Without government there is anarchy: disorder, chaos and confusion. The slides use Somalia as the example.",
        "Its form depends on the nature of the state: political thought and the character of the people.",
        "Unitary system: UK, Italy, France, Japan, Singapore, New Zealand.",
        "Federal system: Malaysia, Canada, Australia, US, Switzerland, Mexico, India, Germany."
      ] },
      { k: "Sovereignty", icon: "crown", head: "Supreme and absolute power over citizens and within the borders. Without it there is no state in the legal sense.", points: [
        "Every state is legally equal in rights and duties.",
        "Internal sovereignty: the state's monopoly of authority inside its boundary.",
        "External sovereignty: each state is independent of other states, unaffected by the will of any outside authority.",
        "In practice, economic giants (US, China, Japan) and military powers (US, Russia, China) carry more weight than states like Kenya, Nigeria, Bolivia or Peru."
      ] }
    ],
    monarchy: [
      { k: "Figurehead constitutional monarchy", t: "Reigns but does not rule.", list: ["Britain", "Norway", "Sweden", "Denmark", "Spain", "Holland"] },
      { k: "Working monarchy", t: "The monarch actually governs. Still found in the Arab world.", list: ["Morocco", "Saudi Arabia", "Jordan", "Kuwait"] },
      { k: "Monarchy overthrown", t: "Traditional monarchies replaced by revolutionary regimes.", list: ["Egypt", "Iraq", "Libya", "Ethiopia", "Iran"] }
    ],
    spectrum: [
      { k: "Effective", c: "#3a9a4a", traits: ["Controls its territory", "Laws are obeyed", "Minimal corruption"], eg: "United States, Japan, Western Europe" },
      { k: "Weak", c: "#d9a21b", traits: ["Government penetrated by crime", "Justice often bought and sold", "Democracy preached, seldom practised"], eg: "Mexico, Nigeria, much of Africa, Asia and Latin America" },
      { k: "Failed", c: "#c8403a", traits: ["Effectively no national government", "Territory at risk from internal or external forces", "Law and order mostly nonexistent"], eg: "Somalia, Afghanistan" }
    ],
    malaysia: "Beyond the slides: Malaysia appears in this topic as a federal state, with power shared between the federal government and the states. It is also a constitutional monarchy: the Yang di-Pertuan Agong reigns as head of state while the elected government rules."
  };

  const T5 = {
    id: "topic-5", num: 5, title: "Government as the State's Organization", short: "Government",
    sub: "Regimes from democracy to totalitarianism", color: "#3b5ba5",
    blurb: "What a government is, Weber's definition, the four main regime types, Freedom House rankings, and how totalitarian and authoritarian states differ.",
    game: { kind: "inline", name: "Decree",
      pitch: "Rule the Republic of Lestari through ten crises. Every decree moves your country along Table 1 and the Freedom House scale; then classify the regime you built.",
      bullets: ["Ten crises, three decrees each", "Live Table 1 profile and Freedom House score", "Kirkpatrick's lock once you go totalitarian", "Quick drill, now with rounds from the class discussion"] },
    sections: [
      { id: "intro", h: "Introduction: what makes states differ?", lo: "Intro", points: [
        "All states are alike in their nature and essential elements: population, territory, government and sovereignty (Topic 4).",
        "So what makes one state differ from another? Mainly its government: who holds authority, with what tools, and by what rules."
      ], quiz: [{ q: "All states share the same four elements. What mainly makes them differ?", a: ["Their territory size", "Their government", "Their population"], c: 1, why: "That's this topic's starting question." }] },
      {"id": "class5", "h": "In class: the two questions and the warm-up", "lo": "Class", "points": ["The lecturer opened Topic 5 (and Topic 6) with two questions to answer by the end: (1) How does the government exercise its power? (2) How can citizens take part in choosing the government and holding it accountable?", "Topic 5 builds on Topic 4: every state has the same four elements, so what makes one state differ from another is the structure and style of its government.", "Analogy used in class: a company has a CEO and a hierarchy; the 'company' that runs a state is its government, so it also needs a system, a hierarchy and rules.", "Three core ideas a political scientist checks in any setting: legitimacy (every structure needs a proper process), authority (someone is in charge, and must be both responsible and accountable), and sovereignty (not earned by population size or raw power alone; it comes together with legitimacy)."], "ex": ["Warm-up (pre-class activity): “The Prime Minister resigns, but the country still has its people, territory, laws and borders. Does the state still exist?” Yes / No / Not sure, each with a reason.", "The answer the lecturer praised: yes. A PM is one politician; the state's core elements keep operating. Some big decisions (new policies, major purchases) may wait until a new PM takes office.", "Why it matters: if you can explain the process by which a government is formed, you can show it is legitimate, rather than someone simply declaring themselves leader."], "exh": "Pre-class activity", "quiz": [{"q": "In the class warm-up, the Prime Minister resigns. What happens to the state?", "a": ["It stops existing", "It still exists: its core elements keep operating", "It becomes a failed state"], "c": 1, "why": "A PM is one politician; population, territory, government and sovereignty remain."}, {"q": "In class, authority was said to need two qualities. Which pair?", "a": ["Responsible and accountable", "Rich and popular", "Elected and royal"], "c": 0, "why": "Responsibility, complemented by accountability."}]},
      { cls: ["Weber was introduced as the founding figure of bureaucracy theory (the lecturer linked him to the 'characteristics of an organization' taught in Principles of Management).", "The monopoly of legitimate force holds only inside the state's own territory. Outside it, a state's power depends on its international relations and negotiation.", "Physical force is only an instrument, a tool, not the ultimate power. It isn't fixed; governments adapt it to the situation.", "Three tests of whether a government is doing its job: domestic order (internal stability), external security, and collective welfare. If any one fails, something is wrong with the government.", "No one has total freedom: the rule of law sets standard limits, but that shouldn't destroy freedom between people and the state.", "Every state, however autocratic, monarchical or fascist, must have three organs: legislature, executive and judiciary. If one is missing, there is no authority. (The lecturer compared it to the organs of a body.)", "Poster activity: for the infographic on your chosen country, students judged whether it had established good government (answers in class: it enforces the law; it has a strong political system; a strong defence system)."], id: "concept", h: "5.1 The concept of government", lo: "5.1", points: [
        "Government is the agency created to enforce rules of conduct and to ensure obedience.",
        "Max Weber, as quoted on the slide: a government is an agency that has a monopoly of the legitimate use of physical force within a given territory.",
        "It is the instrument that formulates and carries out the state's policies.",
        "It uses coercive power to ensure domestic order, maintain external security and promote collective welfare.",
        "Its importance: it realizes the state's purpose, the well-being of its people, through a “form of government”, which settles three things: in whose hands legal authority is vested, the instruments government employs, and the rules and procedures those organs follow."
      ], quiz: [
        { q: "Weber defines government by its monopoly of…", a: ["wealth", "the legitimate use of physical force", "the media"], c: 1, why: "Within a given territory." },
        { q: "Which is NOT one of the three things a form of government settles?", a: ["Whose hands hold legal authority", "Which instruments it uses", "How big its territory is"], c: 2, why: "The third is the rules and procedures its organs follow." }
      ] },
      { cls: ["The lecturer prefers the neutral word “government” to “regime”, because people link “regime” with bad government.", "Table 1 uses 11 variables. No country fits all 11 in one column; real cases are mixtures, so classify by whichever indicators dominate. Studies outside the slides find many more than four types.", "Case study raised in class: a recent state election (PRN) with one coalition dominating, discussed as Sarawak, a mix of democratic and transitional features (several parties compete, but one dominates).", "Critique from the discussion: Table 1's “democratic” column reflects Western liberal democracy. Students argued some civil liberties that work in the West may cause instability elsewhere; the lecturer added that Western Europe has its own problems with racism and with immigrants and refugees.", "Civil liberties can exist “on paper”: the class used the United States (for example, white-supremacist groups) to ask whether protections work if minorities don't use them. The lecturer's view: they are still protected; the question is whether people use them.", "Corruption in Table 1: the lecturer's point was that the real question is how much corruption a state tolerates."], id: "regimes", h: "Main types of regime", lo: "5.2", widget: { type: "regime" }, points: [
        "Table 1 sorts regimes into four types: democratic, transitional, authoritarian and totalitarian.",
        "It compares them on media, parties, elections, power, ideology, constitution, civil liberties, interest groups, economy, military and corruption."
      ], ex: ["Pick each regime above and watch the same feature change: media goes from free to curbed to obedient to state-controlled."], exh: "Try this", quiz: [
        { q: "In Table 1, elections that are “flawed” and power held by “one man” describe…", a: ["democratic", "transitional", "totalitarian"], c: 1, why: "Transitional regimes (the slide's examples: Egypt, Russia)." },
        { q: "A constitution that “worships the state” belongs to which regime?", a: ["Authoritarian", "Totalitarian", "Democratic"], c: 1, why: "Table 1, totalitarian column." }
      ] },
      { id: "freedom", h: "Freedom House rankings (2015)", lo: "5.2", widget: { type: "fh" }, points: [
        "Freedom House, a non-profit, ranks countries every year on a 1–7 scale, where 1 is most free.",
        "Bands: free 1–2.5, partly free 3–5, not free 5.5–7."
      ], ex: ["These are the slide's 2015 figures. Ratings change every year, so check Freedom House's current report before quoting any country's score."], exh: "Keep in mind", quiz: [
        { q: "A score of 4 on Freedom House's scale is…", a: ["free", "partly free", "not free"], c: 1, why: "Partly free covers 3 to 5." },
        { q: "On this scale, a lower number means…", a: ["more free", "less free"], c: 0, why: "1 is the most free, 7 the least." }
      ] },
      { cls: ["In class: totalitarian means 100% of power belongs to the government, which dictates how your life should be.", "With one party appointing everyone and controlling the judiciary, politicians who do wrong are protected, so corruption becomes major; the media is controlled too, backed by physical force.", "Monarchy came up: the lecturer said monarchy is about hereditary succession, not by itself totalitarian. Examples discussed: Brunei, England (a constitutional monarchy), Saudi Arabia, and Malaysia, where the head of state rotates among the rulers.", "Malaysia's own history was discussed: the ISA and constitutional changes that cut the rulers' powers. The lecturer's point was that people stayed content while the economy and jobs were stable, so judging a government is “conditional”.", "Do totalitarian states still exist? Students named Vietnam and Cambodia; the lecturer's view was that some totalitarian elements are still practised, often softened today by human-rights pressure."], id: "total", h: "5.2 Totalitarianism", lo: "5.4", points: [
        "Systems where the elites are completely unaccountable, and very difficult to oust.",
        "Very few are left. It's a relatively modern phenomenon that really starts with Lenin's seizure of power in Russia.",
        "Features: every part of individual and social life is the government's political concern; one party dominates politically and legally; an official ideology (Marxism-Leninism or fascism) upheld by the ruling party; judiciary and mass media rigidly controlled; terror used to enforce obedience and suppress criticism."
      ], quiz: [{ q: "Totalitarianism really starts with…", a: ["the French Revolution", "Lenin's seizure of power in Russia", "the Magna Carta"], c: 1, why: "Slide 10." }] },
      { cls: ["In class: authoritarian governments focus on the structure of power (“I have the power, and I'm going to implement this”), but don't try to control people's social life.", "Military rule: Thailand was the example, with governments changing often and the military never far away.", "Single-party rule usually comes with an ideology, typically communism.", "Dominant-party rule: the lecturer said Malaysia was often called authoritarian in an earlier era of one-party dominance, but it is no longer dominant-party since the government changed for the first time. Singapore was discussed as a dominant party that has never changed.", "Personalistic rule tends to appear when a new state is founded, around a charismatic leader (Mandela was one name mentioned). Its challenge is getting recognised by outside powers.", "Class activity: identify the government type of each country in the table, then a reflection after the break."], id: "auth", h: "5.3 Authoritarianism", lo: "5.5", widget: { type: "compare", cols: ["Totalitarian", "Authoritarian"], rows: [
          ["Seeks to control every aspect of life", "Does not seek to control all aspects of society"],
          ["Official ideology: Marxism-Leninism or fascism", "No dominating ideology; vague, general nationalism"],
          ["One dominant party", "A small group runs it: traditional or modernizing elite, or the armed forces"],
          ["Terror enforces obedience", "Force and coercion; dissent stifled by brute force and prison"],
          ["Kirkpatrick: once slipped into, it can't reform itself", "Kirkpatrick: it can reform"]
        ] }, points: [
        "A small group runs the regime and minimizes popular input.",
        "Heavy limits on individual freedom, in exchange for order and control.",
        "Some keep the trappings of democracy, but only for show.",
        "Characteristics of autocratic systems: no dominating ideology, force and coercion, less institutionalized power, no civil liberties (media and judiciary directly controlled).",
        "Table 3 · types of authoritarianism with the slide's examples: military (Mauritania, Niger); personalistic (Uzbekistan, Venezuela); traditional monarchy (Saudi Arabia, Kuwait); dominant-party (Russia, Zimbabwe, Malaysia); single-party (China, Cuba)."
      ], ex: ["Table 3 and the Freedom House table date from around 2015. Several of these countries have changed since. Malaysia, for example, had its first change of federal government in 2018. Treat the examples as the slides' snapshot, not today's verdict."], exh: "Keep in mind", quiz: [
        { q: "According to Jeane Kirkpatrick, the key difference is that an authoritarian state…", a: ["can reform", "has an official ideology", "controls all of society"], c: 0, why: "A totalitarian system can't reform itself." },
        { q: "Saudi Arabia and Kuwait are Table 3's examples of…", a: ["military rule", "traditional monarchy", "single-party rule"], c: 1, why: "Table 3." }
      ] },
      {"id": "refs5", "h": "References mentioned in class", "lo": "Class", "widget": {"type": "compare", "cls": "refs", "cols": ["Reference", "Recording", "What was said", "Check"], "rows": [["Max Weber", "Rec 278 ~18:20", "Definition of government: monopoly of the legitimate use of physical force in a territory; linked to bureaucracy and Principles of Management.", "On the slide."], ["Table 1 (11 variables, 4 types)", "Rec 278 ~29:00", "No country fits all 11; classify by dominant indicators.", "The slide's table; the lecturer called its source “the paper”."], ["Freedom House", "Rec 279 start", "Ranking table used for the class activity.", "Figures are 2015; check freedomhouse.org for current scores."], ["Sarawak state election (PRN)", "Rec 279 ~04:40", "One coalition dominating; mix of democratic and transitional.", "GPS won 76 of 82 seats in Sarawak's 2021 election. The recording's party name is unclear."], ["United States", "Rec 279 ~17:00", "Civil liberties on paper vs in practice; white-supremacist groups.", "Class discussion."], ["Western Europe", "Rec 279 ~10:10", "Problems with racism, immigrants and refugees; welfare abuse example.", "Lecturer's opinion, not from the slides."], ["Japan", "Rec 279 ~14:05", "Example of a disciplined population.", "Class discussion."], ["Malaysia's gig workers", "Rec 279 ~15:25", "Gig workers now recognised as a profession.", "Gig Workers Bill 2025 passed the Dewan Rakyat in August 2025."], ["Lenin and Russia", "Rec 279 ~24:30", "Totalitarianism as a modern phenomenon starting there.", "On the slide."], ["Brunei, England, Saudi Arabia, Malaysia's rotating monarchy", "Rec 279 ~22:50", "Monarchy is hereditary, not automatically totalitarian.", "Class discussion."], ["ISA and changes to the rulers' powers", "Rec 279 ~28:40", "Malaysia's past: people content while the economy was stable.", "Which era is unclear in the recording."], ["Vietnam, Cambodia, North Korea, Iran, China", "Rec 279 ~16:35, ~30:40", "Named as authoritarian or totalitarian examples.", "Vietnam and Cambodia were students' suggestions."], ["Jeane Kirkpatrick", "Rec 279 ~33:10", "Authoritarian states can reform; totalitarian can't.", "On the slide."], ["Thailand", "Rec 280 ~04:10", "Military rule; governments change often.", "Class discussion."], ["Singapore", "Rec 280 ~07:30", "Dominant party that has never changed.", "Lecturer's view, not in Table 3."], ["Mandela (personalistic leaders)", "Rec 280 ~09:50", "Charismatic founding leaders; need outside recognition.", "Other names are unclear in the recording."]]}, "points": [], "ex": ["Recordings: Rec 278 and Rec 279 cover Topic 5; Rec 280 finishes Topic 5 and covers Topic 6 from about 17:00. Times are approximate.", "The recordings were transcribed automatically and parts are hard to hear. Treat anything marked “unclear” as unconfirmed and check with your own notes."], "exh": "About these references", "quiz": [{"q": "According to the class discussion, how should you classify a real country against Table 1?", "a": ["It must match all 11 features in one column", "By whichever indicators dominate", "By its size"], "c": 1, "why": "No country fits all 11 variables in one column."}]}
    ],
    regimes: { cols: ["Democratic", "Transitional", "Authoritarian", "Totalitarian"], eg: ["U.S., Western Europe", "Egypt, Russia", "Iran, China", "North Korea, Cuba"], rows: [
      ["Media", "free", "curbed", "obedient", "state-controlled"], ["Parties", "several", "one dominant", "none or one", "one"],
      ["Elections", "competitive", "flawed", "rigged", "fake or none"], ["Power", "alternates among parties", "rigid one man", "in the hands of a small group", "concentrated in one leader"],
      ["Ideology", "many", "limited range", "none or pretend", "one militant"], ["Constitution", "restrains government", "selectively interpreted", "restrains individuals", "worships the state"],
      ["Civil liberties", "protected", "vulnerable", "few", "none"], ["Interest groups", "many and autonomous", "few and cowed", "state-supervised", "no autonomous ones"],
      ["Economy", "market", "partly market", "partly state-run", "state-run"], ["Military", "subordinate to elected officials", "plays a political role", "intertwined with regime", "controlled by ruling party"],
      ["Corruption", "minor", "widespread", "pervasive", "major"] ] },
    fh: [["United States", 1], ["Canada", 1], ["Brazil", 2], ["India", 2.5], ["Mexico", 3], ["Bosnia", 3.5], ["Colombia", 3.5], ["Malaysia", 4], ["Nigeria", 4.5], ["Pakistan", 4.5], ["Kuwait", 5], ["Venezuela", 5],
      ["Egypt", 5.5], ["Myanmar (Burma)", 5.5], ["Zimbabwe", 5.5], ["Iraq", 6], ["Afghanistan", 6], ["Ethiopia", 6], ["Iran", 6], ["Russia", 6], ["China", 6.5], ["North Korea", 7]]
  };

  const T6 = {
    id: "topic-6", num: 6, title: "Democracy as a System of Government", short: "Democracy",
    sub: "Parliamentary, presidential and mixed", color: "#2e7d5b",
    blurb: "What democracy means, direct and representative democracy, how parliamentary and presidential systems wire power differently, and mixed systems like France.",
    game: { kind: "inline", name: "Two Chairs",
      pitch: "Govern the same country twice: as a Prime Minister who needs the assembly's confidence, then as a President facing a separate Congress. Compare what changed.",
      bullets: ["Pick ministers vs department heads", "Votes, rebels and no-confidence motions", "Dissolution vs gridlock and a fixed term", "Quick drill, now with rounds from the class discussion"] },
    sections: [
      { cls: ["Link to Topic 5: Topic 5 was about structure (the four forms of government); Topic 6 is about the system, how that structure actually works.", "Almost every country claims to be democratic because it holds elections, so the lecturer asked what the real minimum is. The class answer: an elected parliament, a constitution with rule of law, and protected civil liberties.", "“By the people”: people vote and choose. “Of the people”: they hand part of their power to representatives. “For the people”: decisions must come back to the people, because that's where the power came from.", "Ranney's principles, as the lecturer explained them: political equality means real competition between parties; popular consultation should run the whole term, starting the day after the election, not only at campaign time; majority rule means the losing side accepts the result.", "If representatives consult all term, voters aren't confused on election day by candidates they've never heard of."], id: "intro", h: "What democracy means", lo: "6.1", points: [
        "Democracy means “power of the people”: “the government of the people, by the people and for the people” (Abraham Lincoln, as quoted on the slide).",
        "Ranney (2000): a form of government organized on four principles: popular sovereignty, political equality, popular consultation and majority rule.",
        "From the slide notes: democracy is not the same as freedom. Many illiberal democracies exist that override freedoms at the people's own request.",
        "Two types: direct (pure) democracy, where people directly express their will on public affairs; and indirect (representative) democracy, where people elect representatives to decide on their behalf."
      ], widget: { type: "cards", title: "Ranney's four principles · tap each card", items: [
          { k: "Popular sovereignty", t: "Ultimate power rests with the people.", eg: "Beyond the slides, in Ranney's usage: the people, not a king or party, are the final source of authority." },
          { k: "Political equality", t: "Every citizen counts equally.", eg: "Beyond the slides: one person, one vote, and an equal chance to take part." },
          { k: "Popular consultation", t: "Government finds out what people want.", eg: "Beyond the slides: through elections and other channels, then acts on it." },
          { k: "Majority rule", t: "When people disagree, the majority decides.", eg: "The video adds a warning: a good democracy also protects its minorities." }
        ] }, quiz: [
        { q: "People elect representatives to decide for them. That is…", a: ["direct democracy", "indirect (representative) democracy"], c: 1, why: "Slide 4." },
        { q: "According to the slide notes, democracy and freedom are…", a: ["the same thing", "not the same thing"], c: 1, why: "Illiberal democracies can override freedoms." }
      ] },
      { id: "video", h: "Watch: Democracy, a short introduction", lo: "6.1", widget: { type: "video", title: "Democracy – A short introduction", href: "https://youtu.be/u6jgWxkbR7A", len: "3 min 10 s", meta: "MinuteVideos" }, points: [
        "The word comes from Greek: dēmos (people) and kratos (power or rule), so democracy is “rule of the people”.",
        "It began as direct democracy in Greek city-states, notably ancient Athens, where citizens voted on laws themselves. But slaves, women, children and people without land couldn't vote, so the video calls it a “flawed” democracy.",
        "The Magna Carta (1215) limited the King of England: even the king had to follow the law.",
        "Most democracies today are indirect: you vote for lawmakers, not for laws. And democracy isn't only voting; it protects everyone's interests regardless of race, gender, opinion or religion.",
        "Modern democracies split power three ways: legislative (makes law), executive (makes sure it's obeyed) and judiciary (judges), working through checks and balances. Those with power must follow the law too.",
        "Government should reflect the society's “general will”, Rousseau's idea.",
        "A weakness: the biggest groups always have the most power, so good democracies protect smaller groups. A majority that expels or harms its minority isn't a functioning democracy.",
        "It ends with Winston Churchill's famous line that democracy is the worst form of government except for all the others that have been tried."
      ], ex: ["The video's two types of democracy are the slide's two types: Athens = direct; today = indirect.", "Its legislative and executive branches are exactly what 6.1 uses to classify parliamentary and presidential systems."], exh: "Linking it to the slides", quiz: [
        { q: "In the video, why was Athenian democracy “flawed”?", a: ["It had no voting", "Slaves, women, children and the landless couldn't vote", "It had a king"], c: 1, why: "Only some people counted as citizens." },
        { q: "The “general will” is whose idea?", a: ["Rousseau", "Churchill", "Lincoln"], c: 0, why: "Jean-Jacques Rousseau." }
      ] },
      { cls: ["In class, the US was used as the example of voters choosing their leader directly, and parliamentary systems of choosing only representatives. For exams, use the slide's definitions: direct democracy means people decide public affairs themselves.", "Reminder: in political science, “state” means the country, not one of Malaysia's 13 states."], id: "systems", h: "6.1 Systems of democracy", lo: "6.1", widget: { type: "flow" }, points: [
        "Modern democratic government may be parliamentary or presidential.",
        "They are classified by the relationship between the executive and the legislative branch.",
        "Executive: in charge of carrying out state policies (implements the law). Legislative: enacts the general rules of society (makes the law)."
      ], quiz: [{ q: "Parliamentary and presidential systems are classified by the relationship between…", a: ["the judiciary and the media", "the executive and the legislative", "the federal and state governments"], c: 1, why: "Slide 5." }] },
      {"id": "federal", "h": "In class: Malaysia's federal system", "lo": "Class", "points": ["Malaysia shares power between the federal (central) government and the states, with local government as a third level.", "General elections form the federal government (at least every five years); state elections form state governments. A state election doesn't overturn the federal government.", "The Federal Constitution divides power into federal, state and concurrent (shared) matters. If federal and state law conflict, federal law wins.", "Why: Malaysia was formed from different states, each with its own history, joined into one nation under a central government."], "ex": ["Sarawak holds its state election separately from the general election, which is why its timing differs from other states."], "exh": "Example", "quiz": [{"q": "Federal and state law conflict on a shared (concurrent) matter. Which prevails?", "a": ["State law", "Federal law", "Whichever is newer"], "c": 1, "why": "The Federal Constitution gives the federal law priority."}, {"q": "A party wins a state election. What happens to the federal government?", "a": ["It falls", "Nothing: state elections don't override it", "It must hold a general election"], "c": 1, "why": "Each level has its own assembly and mandate."}]},
      { cls: ["The chain as drawn in class: voters elect representatives to the House of Commons; they choose the prime minister; the PM picks the cabinet; the cabinet runs the policies. Malaysia and Bangladesh were the examples.", "Fusion means one person wears two hats, MP and minister, so conflicts of interest can happen. Example: you elect an MP to speak up on the environment, but as Education Minister they focus on their own ministry."], id: "parl", h: "6.2 The parliamentary system", lo: "6.2", points: [
        "A representative system with a fusion of power between the executive and the legislative branch.",
        "Citizens don't vote directly for the chief executive; they vote for members of parliament.",
        "The chief executive is a prime minister, or a premier (as in Italy). Examples on the slide: Malaysia, Great Britain, Canada, Japan, India.",
        "Characteristics: the executive is divided into a dignified part and an efficient part; the head of state appoints the head of government; the head of government appoints the ministry; fusion of power; ministers are usually MPs; the head of government may advise the head of state to dissolve parliament; the government is a collective body responsible to the assembly; and it is only indirectly responsible to the electorate."
      ], ex: ["In Malaysia, the Yang di-Pertuan Agong is the head of state (the “dignified” part) and appoints the Prime Minister, the head of government (the “efficient” part). This is general knowledge beyond the slides, which list Malaysia as parliamentary."], exh: "Malaysia as an example", quiz: [
        { q: "In a parliamentary system, ministers are usually…", a: ["members of parliament", "barred from parliament", "directly elected by voters"], c: 0, why: "Fusion of power." }
      ] },
      { cls: ["Voters have two powers: they choose their representative and, separately, the president. They can split their vote, for example a Democrat president and a Republican representative.", "A student asked who decides on war with Iran in the US. The lecturer's answer: the president, once granted the power, decides; he contrasted Trump with Obama, who sought support from Congress.", "US midterm elections choose only Congress. If the other party dominates Congress, the president finds it harder to pass laws, especially the budget.", "The judiciary acts as the referee that guards the balance of power, so it must stay independent."], id: "pres", h: "6.3 The presidential system", lo: "6.3", points: [
        "Organized on the principle of separation of power.",
        "Citizens vote directly for both the chief executive and their legislative representatives. Examples: the USA, the Philippines, the Federal Republic of Nigeria.",
        "Characteristics: a president elected by the people for a fixed term; the head of government is also head of state; the president appoints heads of departments, responsible to the president; the assembly is ultimately supreme over the other branches; separation of powers; the executive is directly responsible to the electorate; and there is no single focus of power."
      ], quiz: [{ q: "In a presidential system, the head of government is…", a: ["appointed by a monarch", "also the head of state", "chosen by parliament"], c: 1, why: "The executive isn't divided." }] },
      { id: "diff", h: "6.4 Parliamentary vs presidential", lo: "6.4", widget: { type: "compare", cols: ["", "Parliamentary", "Presidential"], rows: [
          ["Division of power", "Fusion of power", "Separation of power"],
          ["Nature of executive", "Divided: a prime minister heads government, a monarch is head of state", "Not divided: the president is head of both"],
          ["Executive selection", "PM usually appointed by the head of state", "President elected by the people for a definite term"],
          ["Cabinet selection", "PM appoints ministers", "President appoints heads of departments: personal choice"],
          ["Ministers and assembly", "Ministers stay MPs and still represent their districts", "Strict separation: no one sits in both"],
          ["Executive responsibility", "Politically responsible to the assembly", "Responsible to the constitution"]
        ] }, points: [], quiz: [
        { q: "“Ministers stay MPs and still represent their districts” describes…", a: ["parliamentary", "presidential"], c: 0, why: "Presidential systems strictly separate the two." },
        { q: "A presidential executive is responsible to…", a: ["the assembly", "the constitution", "the monarch"], c: 1, why: "Slide 12." }
      ] },
      { id: "mixed", h: "6.5 Mixed systems: France and Pakistan", lo: "6.5", points: [
        "A mixed system combines both patterns. On the slide's model, voters elect both a president and the National Assembly.",
        "The president appoints the prime minister and cabinet, who direct the ministries, departments and agencies.",
        "The National Assembly provides majority support. So there's a directly elected president, as in presidential systems, plus a PM and cabinet who need the assembly's support, as in parliamentary ones."
      ], ex: ["Class activity from the slides: Mr. Confuse asks you to (1) describe democracy as a system of government, (2) discuss its two types, and (3) explain how parliamentary and presidential systems differ. The sections above give you each answer: What democracy means, then 6.4."], exh: "Practise for class", quiz: [
        { q: "In the mixed model, who appoints the prime minister?", a: ["The voters", "The president", "The courts"], c: 1, why: "Slide 13." }
      ] },
      {"id": "refs6", "h": "References mentioned in class", "lo": "Class", "widget": {"type": "compare", "cls": "refs", "cols": ["Reference", "Recording", "What was said", "Check"], "rows": [["Abraham Lincoln", "Rec 280 ~17:00", "Government of, by and for the people, broken down in class.", "On the slide."], ["Ranney (2000)", "Rec 280 ~37:45", "The four principles of democracy.", "On the slide."], ["Federal Constitution of Malaysia", "Rec 280 ~28:00", "Federal, state and concurrent powers; federal law wins a conflict.", "Check the exact article in the Constitution."], ["Malaysian general and state elections", "Rec 280 ~26:00, ~31:50", "General election every five years; recent state elections don't override the federal government.", "Class discussion."], ["House of Commons (UK)", "Rec 280 ~41:45", "Example of the parliamentary chain.", "On the slide's figure."], ["Malaysia and Bangladesh", "Rec 280 ~43:20", "Examples of parliamentary systems.", "Malaysia is on the slide."], ["Biden and Republicans (split vote)", "Rec 280 ~44:25", "Voters can choose a president and a representative from different parties.", "Student's example."], ["Trump, Obama and a war decision on Iran", "Rec 280 ~47:30", "Who decides on war in a presidential system.", "Class discussion; check news sources for the facts."], ["US midterm elections and Congress", "Rec 280 ~50:50", "Midterms choose Congress only; a hostile Congress makes passing laws hard.", "Class discussion."], ["Saudi Arabia", "Rec 280 ~19:35", "Example of a country that claims to be democratic.", "Partly unclear in the recording."]]}, "points": [], "ex": ["Topic 6 starts about 17 minutes into Rec 280. Times are approximate, and the automatic transcript is unclear in places.", "Class activity 6.1 was set at the end of the session (about 56:00); follow the instructions given in class."], "exh": "About these references", "quiz": [{"q": "In class, when should popular consultation happen?", "a": ["Only during the campaign", "Throughout the term, from the day after the election", "Only on election day"], "c": 1, "why": "Representatives should consult all the way through."}]}
    ],
    flow: {
      "Parliamentary": [["Voters", "elect"], ["House of Commons (legislative)", "elects and ousts"], ["Prime Minister (head of government)", "leads, with the House's majority support"], ["Cabinet (executive)", "directs"], ["Ministries or departments", ""]],
      "Presidential": [["Voters", "elect, separately"], ["President (head of state and government) · Congress (legislative), elected on its own", "appoints"], ["Cabinet (executive)", "directs"], ["Ministries or departments", ""]],
      "Mixed (France, Pakistan)": [["Voters", "elect"], ["President · National Assembly, both elected", "president appoints; assembly provides majority support"], ["Prime Minister and cabinet", "direct"], ["Ministries, departments or agencies", ""]]
    }
  };

  window.HUB = {
    course: { code: "TPAD 2313", name: "Introduction to Political Science" },
    CHAPTERS: [T1, T2, T3, T4, T5, T6],
    EXTRAS: [
      { name: "Negara Mini", href: LINKS.negaraMini, t: "The same 81 ballots elect three different parliaments under FPTP, PR and ranked choice, plus a gerrymandering sandbox." },
      { name: "The Hot Seat", href: LINKS.hotSeat, t: "Win an election, build a coalition and govern through eight decisions." }
    ]
  };
})();
