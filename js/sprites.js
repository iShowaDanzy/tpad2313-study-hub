/* Pixel sprites (12-wide grids) and picture-strip diagrams used across notes, games and the story. */
(function () {
  "use strict";
  const PAL = { k: "#1b1424", w: "#f6efd9", r: "#c8403a", m: "#8e2440", g: "#3a9a4a", h: "#2e6b4f", t: "#2f9c95", y: "#f2c14e", o: "#e08a3c", b: "#3b5ba5", p: "#6b4fa0", s: "#e9b48a", d: "#c98a5e", n: "#8e5a2b", l: "#9aa0a8", c: "#5aa3d3", e: "#d9caa2" };
  const S = {
    crowd: ["............", "..k...k...k.", ".kss.kdd.kss", ".kss.kdd.kss", "..s...d...s.", ".bbb.ttt.rrr", ".bbb.ttt.rrr", ".bbb.ttt.rrr", ".bbb.ttt.rrr", ".k.k.k.k.k.k", ".k.k.k.k.k.k", "............"],
    coins: ["............", "...yyyyyy...", "..yyoooyyy..", "..yyyyyyyy..", "..oyyyyyyo..", "..yyyyyyyy..", "..oyyyyyyo..", "..yyyyyyyy..", "..oyyyyyyo..", "..yyyyyyyy..", "...oooooo...", "............"],
    ballot: ["............", ".....ww.....", "....wwww....", "....wkkw....", "..kkkkkkkk..", "..kbbbbbbk..", "..kbbbbbbk..", "..kbbwwbbk..", "..kbbwwbbk..", "..kbbbbbbk..", "..kkkkkkkk..", "............"],
    crown: ["............", "............", "..y..y..y...", "..yy.yy.yy..", "..yyyyyyyy..", "..yryyyyry..", "..yyyyyyyy..", "..oooooooo..", "............"],
    flag: ["..k.........", "..krrrrrr...", "..krrrrrr...", "..kwwwwww...", "..kwwwwww...", "..krrrrrr...", "..k.........", "..k.........", "..k.........", "..k.........", ".kkk........", "............"],
    scroll: ["............", "............", ".mwwww.wwwwm", ".mwkkw.wkkwm", ".mwwww.wwwwm", ".mwkkw.wkkwm", ".mwwww.wwwwm", ".mwkkw.wkkwm", ".mmmmmkmmmmm", "............"],
    eye: ["............", "............", "....kkkk....", "..kkwwwwkk..", ".kwwwbbwwwk.", "kwwwbkkbwwwk", ".kwwwbbwwwk.", "..kkwwwwkk..", "....kkkk....", "............"],
    chart: ["............", ".........tt.", ".........tt.", "......yy.tt.", "......yy.tt.", "...rr.yy.tt.", "...rr.yy.tt.", "...rr.yy.tt.", ".kkkkkkkkkkk", "............"],
    contract: ["............", "..wwwwwww...", "..wkkkkkw...", "..wwwwwww...", "..wkkkkkw...", "..wwwwwww...", "..wkkkw.....", "..wwwwwww..k", "..wmmmmw..k.", "..wwwwwwwk..", "........k...", "............"],
    factory: ["...ll.......", "..ll........", "..rr........", "..rr....r..r", "..rr...rr.rr", "..rr..rrrrrr", ".rrrrrrrrrrr", ".rwwrwwrwwrr", ".rrrrrrrrrrr", ".rrrrkkrrrrr", ".rrrrkkrrrrr", "............"],
    gear: ["............", ".....kk.....", "..k.kllk.k..", "...kllllk...", "..kll..llk..", ".klll..lllk.", "..kll..llk..", "...kllllk...", "..k.kllk.k..", ".....kk.....", "............"],
    bulb: ["............", "....yyyy....", "...yyyyyy...", "..yyywwyyy..", "..yywyyyyy..", "..yyyyyyyy..", "...yyyyyy...", "....yyyy....", "....llll....", "....kkkk....", ".....kk.....", "............"],
    globe: ["............", "....bbbb....", "...bggbbb...", "..bgggbbgb..", "..bbgbbggb..", "..bbbbbggb..", "..bggbbbbb..", "..bgggbbgb..", "...bbgbbb...", "....bbbb....", "............"],
    map: ["............", ".eeeeeeeeee.", ".egggreggge.", ".egggreggge.", ".eggrrrggge.", ".eggrggggge.", ".egrgggcgge.", ".eggrggccge.", ".eeeeeeeeee.", "............"],
    capitol: ["............", ".....kk.....", "....tttt....", "...tttttt...", "..mmmmmmmm..", "..wkwkwkwk..", "..wkwkwkwk..", "..wkwkwkwk..", ".eeeeeeeeee.", "............"],
    megaphone: ["............", "........kk..", "......kkrk..", "....kkrrrk..", "..kkrrrrrk..", "..kwrrrrrk..", "..kkrrrrrk..", "....kkrrrk..", "......kkrk..", "...kk...kk..", "...kk.......", "............"],
    shield: ["............", "..kkkkkkkk..", "..kbbbbbbk..", "..kbbyybbk..", "..kbyyyybk..", "..kbbyybbk..", "...kbbbbk...", "....kbbk....", ".....kk.....", "............"],
    news: ["............", ".kkkkkkkkk..", ".kwwwwwwwk..", ".kwkkkkkwk..", ".kwwwwwwwk..", ".kwllwkkwk..", ".kwllwwwwk..", ".kwllwkkwk..", ".kwwwwwwwk..", ".kkkkkkkkk..", "............"],
    chain: ["............", "..ll........", ".l..l.......", ".l..ll......", "..ll..ll....", ".....l..l...", ".....l..ll..", "......ll..l.", "..........l.", "............"],
    leaf: ["............", "........ggg.", "......ggggg.", ".....gggggg.", "....gghgggg.", "...gghggggg.", "...ghgggggg.", "...hggggg...", "..h.ggg.....", ".h..........", "............"],
    podium: ["............", ".....kk.....", "....kssk....", "....kssk....", "...kmmmmk...", "..kmmmmmmk..", "..nnnnnnnn..", "..nyyyyyyn..", "..nnnnnnnn..", "...nnnnnn...", "...nnnnnn...", "............"],
    pyramid: ["............", ".....yy.....", "....yyyy....", "....bbbb....", "...bbbbbb...", "...tttttt...", "..tttttttt..", "..gggggggg..", ".gggggggggg.", "............"],
    bus: ["............", "............", ".oooooooooo.", ".owwowwowwo.", ".owwowwowwo.", ".oooooooooo.", ".oooooooooo.", "..kk....kk..", "..kk....kk..", "............"],
    clinic: ["............", "..wwwwwwww..", "..wwwrrwww..", "..wwwrrwww..", "..wrrrrrrw..", "..wwwrrwww..", "..wwwrrwww..", "..wwwwwwww..", "..wwwkkwww..", "..wwwkkwww..", "............"],
    ruin: ["............", "..ll....l...", "..ll...ll...", "..ll...ll...", "..ll....l...", "..ll........", "..ll..l.....", "..ll.lll.l..", ".llllllllll.", "............"],
    hourglass: ["............", "..kkkkkkkk..", "...yyyyyy...", "....yyyy....", ".....yy.....", ".....wy.....", "....wwyw....", "...wyyyyw...", "..kkkkkkkk..", "............"],
    heart: ["............", "..rr....rr..", ".rrrr..rrrr.", ".rrrrrrrrrr.", ".rrrrrrrrrr.", "..rrrrrrrr..", "...rrrrrr...", "....rrrr....", ".....rr.....", "............"],
    scales: ["............", ".....kk.....", ".kkkkkkkkkk.", ".k...kk...k.", "k.k..kk..k.k", "yyy..kk..yyy", ".....kk.....", ".....kk.....", "...kkkkkk...", "............"],
    bolt: ["............", "......yyy...", ".....yyy....", "....yyy.....", "...yyyyyy...", ".....yyy....", "....yyy.....", "...yy.......", "..y.........", "............"],
    key: ["............", "..yyy.......", ".y...y......", ".y...yyyyyyy", ".y...y..y.y.", "..yyy.......", "............"],
    house: ["............", ".....rr.....", "....rrrr....", "...rrrrrr...", "..rrrrrrrr..", "...wwwwww...", "...wnwwbw...", "...wnwwww...", "...wnwwww...", "............"],
    sailor: ["....bbbb....", "...bwwwwb...", "....ssss....", "....sksk....", "....ssss....", "...wwbbww...", "..wwwbbwww..", "..s.wwww.s..", "....bbbb....", "....b..b....", "....k..k....", "............"],
    elder: ["....wwww....", "...wwwwww...", "....dddd....", "....dkdk....", "....wwww....", "...mwwwwm...", "..mmmmmmmm..", "..dmmmmmmd..", "...mmmmmm...", "...mm..mm...", "...kk..kk...", "............"],
    page: ["............", "..eeeeee....", "..ewwwwwe...", "..ewkkkwwe..", "..ewwwwwwe..", "..ewkkkkwe..", "..ewwwwwwe..", "..ewkkkkwe..", "..ewwwwwwe..", "..eeeeeeee..", "............"],
    boat: ["............", "......k.....", "......kww...", "......kwww..", "......kwwww.", "......kww...", "......k.....", ".nnnnnnnnnn.", "..nnnnnnnn..", "............"],
    student: ["............", "....kkkk....", "....ssss....", "....sksk....", "....ssss....", "...wwwwww...", "..wwwbbwww..", "..s.bbbb.s..", "...yybbyy...", "....b..b....", "....k..k....", "............"],
    family: ["............", ".kk.....kk..", "kssk...kddk.", "kssk...kddk.", ".ss..k..dd..", "rrrr.kk.tttt", "rrrr.ss.tttt", "rrrr.yy.tttt", ".k.k.y..k.k.", ".k.k.k..k.k.", "............"],
    question: ["............", "...yyyyy....", "..yy...yy...", "......yy....", ".....yy.....", ".....yy.....", "............", ".....yy.....", ".....yy.....", "............"]
  };
  function sprite(id, cls, size) {
    const g = S[id] || S.question, w = Math.max(...g.map((r) => r.length)), h = g.length;
    let r = "";
    g.forEach((row, y) => { for (let x = 0; x < row.length; x++) { const c = PAL[row[x]]; if (c) r += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${c}"/>`; } });
    const sz = size ? `width="${size}" height="${size * h / w}"` : `width="100%" height="100%"`;
    return `<svg class="spr ${cls || ""}" ${sz} viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;
  }
  const E = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // pic: { s: [[sprite, label], ...], j: "→" | "+" | "vs" | "·" | "=" , eq: [sprite, label] }
  function strip(pic) {
    if (!pic) return "";
    const j = pic.j || "→";
    const items = pic.s.map(([id, l]) => `<figure class="pf"><div class="pf-i">${sprite(id)}</div><figcaption>${E(l)}</figcaption></figure>`);
    let html = items.join(`<span class="pj ${j === "vs" ? "vs" : ""}">${E(j)}</span>`);
    if (pic.eq) html += `<span class="pj">=</span><figure class="pf res"><div class="pf-i">${sprite(pic.eq[0])}</div><figcaption>${E(pic.eq[1])}</figcaption></figure>`;
    return `<div class="pstrip">${html}</div>`;
  }
  // **bold** in short key lines
  const rich = (s) => E(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  window.SPR = { sprite, strip, rich, LIST: Object.keys(S) };
})();
