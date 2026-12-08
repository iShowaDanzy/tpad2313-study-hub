/* The Debate Club · Topic 3 game rounds.
   Answers trace to the Topic 3 slides (Political Ideologies) and the UROX page; slogans are invented for practice. */
(function () {
  "use strict";
  const it = (n, a, why) => ({ n, a, why });

  const R1 = {
    kind: "sort", title: "Thinkers and their families", tag: "Round 1",
    brief: "Every ideology on Figure 1 has a key thinker. Put each one with their family.",
    bins: [["lib", "Liberalism"], ["con", "Conservatism"], ["soc", "Socialism"], ["nat", "Nationalism"], ["fas", "Fascism"]],
    items: [
      it("John Locke", "lib", "Liberalism is rooted in Locke: free and equal people, rights to life, liberty and property."),
      it("Adam Smith", "lib", "Smith gave classic liberalism free competitive markets (1776)."),
      it("T. H. Green", "lib", "Green founded modern liberalism in the 1880s."),
      it("J. M. Keynes", "lib", "Keynes enlarged modern liberalism's reliance on government."),
      it("Edmund Burke", "con", "Conservatism owes its formulation to Burke (1792)."),
      it("Milton Friedman", "con", "Figure 1 lists Friedman under modern conservatism (1960s)."),
      it("Karl Marx", "soc", "Socialism, 1848."), it("Eduard Bernstein", "soc", "Social democracy, a branch of socialism (1901)."),
      it("Vladimir Lenin", "soc", "Communism, the other branch of socialism (1903)."),
      it("Giuseppe Mazzini", "nat", "Figure 1: nationalism, Mazzini, 1850s."),
      it("Benito Mussolini", "fas", "Figure 1: fascism, Mussolini, 1922.")
    ]
  };

  const R2 = {
    kind: "sort", title: "Classic or modern?", tag: "Round 2",
    brief: "Liberalism and conservatism each come in a classic and a modern version. Which one would say this?",
    bins: [["cl", "Classic liberalism"], ["ml", "Modern liberalism"], ["cc", "Classic conservatism"], ["mc", "Modern conservatism"]],
    items: [
      it("“Scrap the tariffs and monopolies. Let companies compete freely.”", "cl", "Classic liberalism opposed mercantilism and wanted free competitive markets."),
      it("“All people are free and equal, with rights government can't take away.”", "cl", "Locke's foundation for liberalism."),
      it("“The free market is taking away people's freedom. Government must step in.”", "ml", "T. H. Green's argument for positive freedom."),
      it("“Government should act to prevent boom and bust cycles.”", "ml", "Keynes enlarged modern liberalism's reliance on government."),
      it("“Our old institutions aren't perfect, but they work. Don't tear them down.”", "cc", "Burke: rely on institutions and traditions built over a long time."),
      it("“People are passionate, not purely rational. Don't trust grand plans.”", "cc", "Burke thought liberalism put too much faith in rationalism."),
      it("“Keep government minimal, and keep religious tradition strong.”", "mc", "Modern conservatism: Smith's minimal government plus Burke's tradition, especially in religion."),
      it("“Local issues should be decided locally.”", "cc", "Classic conservatism avoids too much centralization.")
    ]
  };

  const R3 = {
    kind: "sort", title: "Negative or positive freedom?", tag: "Round 3",
    brief: "Negative freedom is freedom from interference. Positive freedom is the real capacity to act. Which kind is each policy about?",
    bins: [["neg", "Negative freedom"], ["pos", "Positive freedom"]],
    items: [
      it("Every student is allowed to apply for university", "neg", "The UROX example: rules that don't block anyone."),
      it("Scholarships and transport help poor students take up a place", "pos", "The UROX example: the real capacity to use the opportunity."),
      it("Government stays out of how businesses set prices", "neg", "Smith's no-interference view: what Green called negative freedom."),
      it("Free public health care so everyone can stay well enough to work", "pos", "Green: opportunities like the rich have, such as good health care."),
      it("No licence needed to open a stall", "neg"), it("Free adult classes so workers can switch careers", "pos")
    ],
    why: { neg: "Freedom from interference or constraints.", pos: "Capacity and opportunity to act meaningfully." }
  };

  const R4 = {
    kind: "sort", title: "Socialism's many roads", tag: "Round 4",
    brief: "Marx never said what socialism would look like, so it split. Which road is each description?",
    bins: [["sd", "Social democracy"], ["com", "Lenin's communism"], ["mao", "Maoism"], ["tito", "Titoism"]],
    items: [
      it("Win seats in the legislature and improve conditions with social programmes", "sd", "Bernstein's Social Democrats in the Reichstag."),
      it("Housing, health insurance, generous pensions and subsidized food", "sd", "Post-WWII European social democracy."),
      it("A small, secretive, tightly organized party to take over the state", "com", "Lenin's Organization innovation: the Bolsheviks."),
      it("Revolution can start in a poorer country and spread to advanced ones", "com", "Lenin's Imperialism argument."),
      it("Guerrilla warfare and upheavals to keep the bureaucracy unsettled", "mao", "Maoism: the extreme form."),
      it("An inspiration for movements in Nepal and Peru", "mao", "Slide 18."),
      it("Decentralization and worker self-management", "tito", "Titoism: the mild form, in Yugoslavia."),
      it("A middle road between market and controlled economy that didn't succeed", "tito", "Slide 18.")
    ]
  };

  const R5 = {
    kind: "sort", title: "Today's ideologies", tag: "Round 5",
    brief: "Section 3.5's newer currents. Who is speaking?",
    bins: [["neo", "Neo-conservatism"], ["lib", "Libertarianism"], ["fem", "Feminism"], ["env", "Environmentalism"]],
    items: [
      it("“Welfare is creating a permanent dependent class.”", "neo", "Neo-conservatives' reaction to the Great Society programmes."),
      it("“Multiculturalism downplays our core values.”", "neo", "Slide 22."),
      it("“Cut taxes, cut bureaucracy, no overseas intervention.”", "lib", "Libertarians oppose all three."),
      it("“Freedom in our personal lives AND in the economy.”", "lib", "Liberals want personal freedom, conservatives economic freedom; libertarians want both."),
      it("“Artificial gender roles hold women back.”", "fem", "Slide 24."),
      it("“Glass ceilings still exist, and the pay gap with them.”", "fem", "Slide 24."),
      it("“Silent Spring showed what pesticides do. Consume less.”", "env", "Rachel Carson, 1960s."),
      it("“We formed a Green party to fight for the environment.”", "env", "Green parties, as in Germany.")
    ]
  };

  const R6 = {
    kind: "exam", title: "Tournament exam", tag: "Final",
    brief: "Last practice before the tournament. Eight questions, three hearts.",
    items: [
      { q: "According to Macridis, ideologies that are “directed to the masses” are…", a: ["comprehensive", "extensive", "pervasive"], c: 1, why: "Extensive: directed to the masses." },
      { q: "Sargent (1972) says ideologies are approaches to…", a: ["problem solving", "winning wars", "writing constitutions"], c: 0, why: "Slide 4." },
      { q: "Which function of ideology says it brings some governments into power and throws others out?", a: ["Essential", "Powerful", "Basic needs"], c: 1, why: "Ideology is powerful (slide 6)." },
      { q: "Which is a problem with free markets named in the slides?", a: ["Too much competition", "Firms use free goods like air and water as they wish", "Prices are always too low"], c: 1, why: "Creating shortages and pollution (slide 10)." },
      { q: "Nationalism also develops when a country…", a: ["thinks another is trying to dominate it", "joins the Comintern", "elects a Green party"], c: 0, why: "Slide 19's Chinese and Iranian examples." },
      { q: "Gorbachev's perestroika meant…", a: ["media openness", "economic restructuring", "a return to Stalinism"], c: 1, why: "Glasnost was media openness." },
      { q: "Daniel Bell predicted an “end of ideology” in…", a: ["1960", "1989", "1991"], c: 0, why: "Fukuyama's “end of history” was 1989." },
      { q: "In Fukuyama's view, which ideology won the 20th-century debate?", a: ["Socialism", "Liberalism", "Fascism"], c: 1, why: "Slide 26." }
    ]
  };

  const HOST = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M4 2h8v1h1v4h-1v2H4V7H3V3h1z" fill="#4a3022"/><path d="M5 4h6v5H5z" fill="#e2a979"/><path d="M6 5h1v1H6zM9 5h1v1H9z" fill="#1b1424"/><path d="M7 7h2v1H7z" fill="#8e2440"/><path d="M4 10h8v5H4z" fill="#6b4fa0"/><path d="M7 10h2v2H7z" fill="#f6efd9"/><path d="M12 9h1v1h1v2h-2z" fill="#f2c14e"/></svg>`;

  window.GAMES = window.GAMES || {};
  window.GAMES["topic-3"] = {
    chapter: "topic-3", rounds: [R1, R2, R3, R4, R5, R6], theme: "chalk", flags: false,
    host: { name: "Coach Fikrah · Debate Club", svg: HOST },
    intro: "Welcome to practice. In a debate you're handed a side and you have to argue it well, so you need to know every ideology's thinkers, slogans and policies cold. Sort fast, sort right, and you'll be ready for the tournament.",
    start: "Start practice", first: "First card", next: "Next card", again: "Run practice again"
  };
})();
