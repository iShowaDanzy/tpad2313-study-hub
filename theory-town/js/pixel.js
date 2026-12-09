/* Theory Town · pixel art generators: characters, props, ground, facades, photos. */
(function () {
  "use strict";
  const PX = {};
  const cv = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
  PX.canvas = cv;

  function hexToRgb(h) { const n = parseInt(h.replace("#", ""), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  function shade(h, a) {
    let [r, g, b] = hexToRgb(h);
    if (a < 0) { r *= 1 + a; g *= 1 + a; b *= 1 + a; } else { r += (255 - r) * a; g += (255 - g) * a; b += (255 - b) * a; }
    return "#" + [r, g, b].map(v => Math.max(0, Math.min(255, v | 0)).toString(16).padStart(2, "0")).join("");
  }
  PX.shade = shade;
  // deterministic noise
  function rng(seed) { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
  PX.rng = rng;

  // ---------- Characters (16 x 24) ----------
  const FRONT = [
    "........", "........", ".....ooo", "....ohhh", "...ohhhh", "...ohhhh", "...ohsss", "...osses",
    "...ossss", "....ossm", ".....oss", "...ooccc", "..oCcccc", "..oCcccc", "..oCcccc", "..osCccc",
    "...occcc", "...opppp", "...opppp", "...oppPo", "...oppPo", "...offfo", "...oooo.", "........"
  ];
  const BACK = FRONT.slice();
  BACK[6] = "...ohhhh"; BACK[7] = "...ohhhh"; BACK[8] = "...ohhhh"; BACK[9] = "....ohhh";
  BACK[12] = "..oCcccc"; BACK[15] = "..osCccc";

  function mirror(half) { return half.map(r => (r + r.split("").reverse().join("")).split("")); }
  function set(g, x, y, ch) { if (y >= 0 && y < g.length && x >= 0 && x < 16) g[y][x] = ch; }
  function both(g, x, y, ch) { set(g, x, y, ch); set(g, 15 - x, y, ch); }

  function applyLook(g, look, back) {
    const st = look.style || "short", acc = look.acc || [];
    if (st === "long") { for (let y = 6; y <= 11; y++) { both(g, 3, y, "h"); both(g, 2, y, "o"); } }
    if (st === "bun") { for (let x = 6; x <= 9; x++) { set(g, x, 0, "o"); set(g, x, 1, "h"); } both(g, 5, 1, "o"); set(g, 6, 2, "h"); set(g, 9, 2, "h"); }
    if (st === "curly") { for (let y = 3; y <= 7; y++) both(g, 2, y, y % 2 ? "h" : "o"); for (let y = 3; y <= 7; y++) both(g, 3, y, "h"); for (let x = 4; x <= 11; x++) set(g, x, 1, x % 2 ? "o" : "."); for (let x = 5; x <= 10; x++) set(g, x, 2, "h"); }
    if (st === "wig") { for (let y = 3; y <= 12; y++) { both(g, 3, y, "h"); both(g, 2, y, y < 12 ? "h" : "o"); both(g, 1, y, "o"); } for (let x = 5; x <= 10; x++) set(g, x, 1, "o"); both(g, 4, 2, "o"); for (let x = 5; x <= 10; x++) set(g, x, 2, "h"); }
    if (st === "bald") { for (let y = 2; y <= 5; y++) for (let x = 4; x <= 11; x++) if (g[y][x] === "h") g[y][x] = "s"; }
    if (acc.includes("tudung")) {
      for (let y = 1; y <= 12; y++) for (let x = 2; x <= 13; x++) {
        const c = g[y][x];
        if (c === "h") g[y][x] = "T";
      }
      for (let y = 3; y <= 10; y++) { both(g, 3, y, "T"); both(g, 2, y, "o"); both(g, 4, y, back ? "T" : (y >= 6 && y <= 9 ? "T" : g[y][4] === "o" ? "o" : "T")); }
      for (let x = 4; x <= 11; x++) { set(g, x, 10, back ? "T" : (x >= 6 && x <= 9 ? "T" : "T")); set(g, x, 11, "T"); }
      both(g, 3, 11, "T"); both(g, 3, 12, "T"); both(g, 2, 11, "o"); both(g, 2, 12, "o");
      if (!back) { set(g, 6, 9, "s"); set(g, 9, 9, "s"); set(g, 7, 9, "m"); set(g, 8, 9, "m"); }
      for (let x = 5; x <= 10; x++) set(g, x, 1, "o");
    }
    if (acc.includes("songkok")) { for (let x = 4; x <= 11; x++) { set(g, x, 1, "o"); set(g, x, 2, "K"); set(g, x, 3, "K"); } both(g, 3, 2, "o"); both(g, 3, 3, "o"); }
    if (acc.includes("cap")) { for (let x = 4; x <= 11; x++) { set(g, x, 2, "A"); set(g, x, 3, "A"); } for (let x = 3; x <= 12; x++) set(g, x, 4, back ? "A" : "B"); set(g, 3, 3, "o"); set(g, 12, 3, "o"); }
    if (acc.includes("helmet")) { for (let x = 4; x <= 11; x++) { set(g, x, 1, "o"); set(g, x, 2, "Y"); set(g, x, 3, "Y"); set(g, x, 4, "Y"); } both(g, 3, 2, "o"); both(g, 3, 3, "Y"); both(g, 3, 4, "Y"); both(g, 2, 4, "o"); set(g, 7, 2, "W"); }
    if (acc.includes("chef")) { for (let y = 0; y <= 3; y++) for (let x = 5; x <= 10; x++) set(g, x, y, y === 0 && (x === 5 || x === 10) ? "." : "W"); both(g, 4, 3, "o"); }
    if (!back) {
      if (acc.includes("glasses")) { set(g, 5, 7, "g"); set(g, 7, 7, "g"); set(g, 8, 7, "g"); set(g, 10, 7, "g"); set(g, 5, 6, "g"); set(g, 6, 6, "g"); set(g, 9, 6, "g"); set(g, 10, 6, "g"); }
      if (acc.includes("moustache")) { set(g, 6, 9, "H"); set(g, 7, 9, "H"); set(g, 8, 9, "H"); set(g, 9, 9, "H"); }
      if (acc.includes("beard")) { for (let y = 8; y <= 10; y++) for (let x = 5; x <= 10; x++) if (g[y][x] === "s" || g[y][x] === "m") g[y][x] = "H"; }
      if (acc.includes("bigbeard")) { for (let y = 8; y <= 14; y++) for (let x = 4; x <= 11; x++) { const c = g[y][x]; if (c !== "." && c !== "o" || y > 9) g[y][x] = (y === 14 && (x === 4 || x === 11)) ? "o" : "H"; } set(g, 7, 8, "m"); set(g, 8, 8, "m"); for (let y = 8; y <= 13; y++) both(g, 3, y, y > 10 ? "o" : g[y][3]); }
      if (acc.includes("tie")) { set(g, 7, 11, "R"); set(g, 8, 11, "R"); for (let y = 12; y <= 15; y++) { set(g, 7, y, "R"); set(g, 8, y, y === 15 ? "c" : "R"); } }
      if (acc.includes("apron")) { for (let y = 13; y <= 18; y++) for (let x = 5; x <= 10; x++) set(g, x, y, "W"); }
      if (acc.includes("scarf")) { for (let x = 4; x <= 11; x++) set(g, x, 11, "A"); }
    }
    return g;
  }

  function colorsFor(look) {
    const ink = "#1b1424";
    const capCol = look.acc && look.acc.includes("cap") ? shade(look.shirt, -0.35) : "#c0392b";
    return {
      o: ink, h: look.hair, H: shade(look.hair, -0.15), s: look.skin, e: ink, m: shade(look.skin, -0.3),
      c: look.shirt, C: shade(look.shirt, -0.28), p: look.pants, P: shade(look.pants, -0.3), f: "#2a2124",
      T: look.hair, K: "#17151c", A: look.accColor || (look.acc && look.acc.includes("scarf") ? "#e8b23a" : capCol), B: shade(capCol, -0.3),
      Y: "#f2c230", W: "#f6f2ea", g: "#14121a", R: "#a8283a"
    };
  }

  function drawGrid(g, cols, ctx, ox, oy) {
    for (let y = 0; y < g.length; y++) for (let x = 0; x < 16; x++) {
      const ch = g[y][x]; if (ch === "." || !cols[ch]) continue;
      ctx.fillStyle = cols[ch]; ctx.fillRect(ox + x, oy + y, 1, 1);
    }
  }
  function legShift(g, left) {
    const out = g.map(r => r.slice());
    const x0 = left ? 3 : 8, x1 = left ? 7 : 12;
    for (let y = 17; y <= 22; y++) for (let x = x0; x <= x1; x++) out[y][x] = ".";
    for (let y = 17; y <= 22; y++) for (let x = x0; x <= x1; x++) { const c = g[y][x]; if (c !== "." && y - 1 >= 17) out[y - 1][x] = c; }
    for (let x = x0; x <= x1; x++) if (out[17][x] === "." && g[17][x] !== ".") out[17][x] = g[17][x];
    return out;
  }

  // returns { frames: [canvas x6] (front0,1,2, back0,1,2), portrait: canvas }
  PX.character = function (look) {
    const cols = colorsFor(look);
    const f = applyLook(mirror(FRONT), look, false);
    const b = applyLook(mirror(BACK), look, true);
    const grids = [f, legShift(f, true), legShift(f, false), b, legShift(b, true), legShift(b, false)];
    const frames = grids.map(g => { const c = cv(16, 24); drawGrid(g, cols, c.getContext("2d"), 0, 0); return c; });
    const portrait = cv(14, 14); const pc = portrait.getContext("2d");
    pc.fillStyle = "#f6efd9"; pc.fillRect(0, 0, 14, 14);
    pc.drawImage(frames[0], 1, 0, 14, 14, 0, 1, 14, 14);
    return { frames, portrait };
  };

  // ---------- Monster: Si Serabut (paper swarm) ----------
  PX.monster = function (frame) {
    const W = 48, H = 48, c = cv(W, H), x = c.getContext("2d"); const r = rng(77 + frame * 13);
    const sheets = [];
    for (let i = 0; i < 46; i++) {
      const a = r() * Math.PI * 2, d = Math.pow(r(), 0.6) * 18;
      sheets.push([24 + Math.cos(a) * d * 1.05 - 4, 26 + Math.sin(a) * d * 0.95 - 4, 7 + (r() * 4 | 0), 8 + (r() * 3 | 0)]);
    }
    sheets.sort((p, q) => p[1] - q[1]);
    for (const [sx, sy, w, h] of sheets) {
      x.fillStyle = "#1b1424"; x.fillRect(sx | 0, sy | 0, w, h);
      x.fillStyle = r() < 0.2 ? "#efe3c2" : "#fbf7ee"; x.fillRect((sx | 0) + 1, (sy | 0) + 1, w - 2, h - 2);
      x.fillStyle = "#9aa0b8"; for (let l = 2; l < h - 2; l += 2) x.fillRect((sx | 0) + 2, (sy | 0) + l, w - 4 - (r() * 2 | 0), 1);
    }
    // eyes + mouth
    const ex = 15, ey = 20 + (frame % 2);
    for (const dx of [0, 13]) { x.fillStyle = "#1b1424"; x.fillRect(ex + dx - 1, ey - 1, 8, 7); x.fillStyle = "#ff4d4d"; x.fillRect(ex + dx, ey, 6, 5); x.fillStyle = "#fff"; x.fillRect(ex + dx + 1, ey + 1, 2, 2); }
    x.fillStyle = "#1b1424"; x.fillRect(14, 31, 21, 6);
    x.fillStyle = "#7a1a2a"; x.fillRect(15, 32, 19, 4);
    x.fillStyle = "#fbf7ee"; for (let t = 0; t < 6; t++) x.fillRect(16 + t * 3, 32, 2, 2);
    return c;
  };

  // ---------- Small sprites ----------
  PX.paper = function (glow) {
    const c = cv(12, 14), x = c.getContext("2d");
    if (glow) { x.fillStyle = "#f2c14e"; x.fillRect(0, 0, 12, 14); }
    x.fillStyle = "#1b1424"; x.fillRect(1, 1, 10, 12);
    x.fillStyle = "#fbf7ee"; x.fillRect(2, 2, 8, 10);
    x.fillStyle = glow ? "#c28a10" : "#8a90a8"; for (let y = 4; y < 11; y += 2) x.fillRect(3, y, y === 10 ? 4 : 6, 1);
    return c;
  };
  PX.coconut = function () {
    const c = cv(8, 8), x = c.getContext("2d");
    const m = ["..oooo..", ".obbbbo.", "obbbbBbo", "obbBbbbo", "obbbbbBo", "obBbbbbo", ".obbbbo.", "..oooo.."];
    const col = { o: "#1b1424", b: "#5aa83a", B: "#3a7a2a" };
    m.forEach((r, j) => r.split("").forEach((ch, i) => { if (col[ch]) { x.fillStyle = col[ch]; x.fillRect(i, j, 1, 1); } }));
    return c;
  };
  PX.token = function (color, glyph) {
    const c = cv(12, 12), x = c.getContext("2d");
    x.fillStyle = "#1b1424"; x.fillRect(2, 0, 8, 12); x.fillRect(0, 2, 12, 8); x.fillRect(1, 1, 10, 10);
    x.fillStyle = color; x.fillRect(2, 1, 8, 10); x.fillRect(1, 2, 10, 8);
    x.fillStyle = shade(color, 0.45); x.fillRect(2, 2, 3, 2);
    x.fillStyle = "#1b1424";
    const G = {
      "!": ["..x..", "..x..", "..x..", ".....", "..x.."], "+": [".....", "..x..", ".xxx.", "..x..", "....."],
      "~": [".....", ".....", "xx.xx", ".x.x.", "....."], "$": ["..x..", ".xxx.", "..x..", ".xxx.", "..x.."], "?": [".xxx.", "...x.", "..x..", ".....", "..x.."]
    }[glyph] || [];
    G.forEach((r, j) => r.split("").forEach((ch, i) => { if (ch === "x") x.fillRect(4 + i - 1 + 1, 3 + j + 1 - 1, 1, 1); }));
    return c;
  };
  PX.marker = function () {
    const c = cv(6, 12), x = c.getContext("2d");
    x.fillStyle = "#1b1424"; x.fillRect(1, 0, 4, 8); x.fillRect(1, 9, 4, 3);
    x.fillStyle = "#f2c14e"; x.fillRect(2, 1, 2, 6); x.fillRect(2, 10, 2, 1);
    return c;
  };
  PX.palm = function (seed) {
    const W = 28, H = 44, c = cv(W, H), x = c.getContext("2d"), r = rng(seed || 3);
    // trunk
    for (let y = 14; y < H; y++) { const off = Math.round(Math.sin(y / 9) * 2); x.fillStyle = "#1b1424"; x.fillRect(12 + off, y, 5, 1); x.fillStyle = y % 3 ? "#8a6a3a" : "#6a4a22"; x.fillRect(13 + off, y, 3, 1); }
    // fronds
    const leaf = (ax, ay, dx, dy, n) => { for (let i = 0; i < n; i++) { const px = Math.round(ax + dx * i), py = Math.round(ay + dy * i + (i * i) / 9); x.fillStyle = "#1b1424"; x.fillRect(px - 1, py - 1, 3, 3); } for (let i = 0; i < n; i++) { const px = Math.round(ax + dx * i), py = Math.round(ay + dy * i + (i * i) / 9); x.fillStyle = i % 2 ? "#3f8a3a" : "#5aa84a"; x.fillRect(px, py, 2, 1); } };
    leaf(14, 13, -1, -0.6, 12); leaf(15, 13, 1, -0.6, 12); leaf(14, 13, -1, 0.2, 11); leaf(15, 13, 1, 0.2, 11); leaf(14, 12, -0.3, -1, 8); leaf(15, 12, 0.4, -1, 8);
    x.fillStyle = "#7a4a22"; x.fillRect(12, 13, 2, 2); x.fillRect(16, 14, 2, 2);
    return c;
  };
  PX.tree = function (seed) {
    const W = 32, H = 36, c = cv(W, H), x = c.getContext("2d"), r = rng(seed || 9);
    x.fillStyle = "#1b1424"; x.fillRect(13, 20, 6, 16); x.fillStyle = "#6a4a2a"; x.fillRect(14, 20, 4, 16); x.fillStyle = "#4a3018"; x.fillRect(16, 22, 1, 12);
    const blobs = [[16, 12, 11], [9, 15, 7], [23, 15, 7], [12, 8, 7], [21, 8, 7], [16, 17, 8]];
    for (const [bx, by, br] of blobs) { x.fillStyle = "#1b1424"; for (let yy = -br - 1; yy <= br + 1; yy++) for (let xx = -br - 1; xx <= br + 1; xx++) if (xx * xx + yy * yy * 1.3 <= (br + 1) * (br + 1)) x.fillRect(bx + xx, by + yy, 1, 1); }
    for (const [bx, by, br] of blobs) for (let yy = -br; yy <= br; yy++) for (let xx = -br; xx <= br; xx++) if (xx * xx + yy * yy * 1.3 <= br * br) { const n = r(); x.fillStyle = yy < -br / 3 ? (n < .3 ? "#7cc25a" : "#5aa84a") : (n < .25 ? "#2f6a32" : "#3f8a3a"); x.fillRect(bx + xx, by + yy, 1, 1); }
    return c;
  };
  PX.bush = function (seed) {
    const c = cv(18, 10), x = c.getContext("2d"), r = rng(seed || 5);
    for (let yy = 0; yy < 10; yy++) for (let xx = 0; xx < 18; xx++) { const dx = (xx - 9) / 9, dy = (yy - 9) / 9; const d = dx * dx + dy * dy; if (d < 1.05) { x.fillStyle = d > 0.8 ? "#1b1424" : (yy < 4 ? "#6ab84a" : r() < .3 ? "#2f6a32" : "#3f8a3a"); x.fillRect(xx, yy, 1, 1); } }
    if (r() < 0.6) { x.fillStyle = ["#e85a8a", "#f2c14e", "#ffffff"][(r() * 3) | 0]; x.fillRect(5, 4, 1, 1); x.fillRect(11, 3, 1, 1); x.fillRect(8, 6, 1, 1); }
    return c;
  };
  PX.campfire = function (f) {
    const c = cv(14, 16), x = c.getContext("2d");
    x.fillStyle = "#4a2a12"; x.fillRect(1, 13, 12, 2); x.fillStyle = "#1b1424"; x.fillRect(1, 15, 12, 1);
    const fl = [[7, 3], [5, 6], [9, 5], [6, 9], [8, 9], [4, 10], [10, 10]];
    for (const [fx, fy] of fl) { const o = (f + fx) % 2; x.fillStyle = "#e8582a"; x.fillRect(fx - 1, fy + o, 3, 13 - fy - o); }
    x.fillStyle = "#f2c14e"; x.fillRect(6, 8 + (f % 2), 2, 5); x.fillRect(5, 10, 4, 3);
    return c;
  };

  // ---------- Ground (16 px per tile) ----------
  // tile codes: 0 grass, 1 road, 2 pavement, 3 water bed, 4 sand, 5 dirt, 6 courtyard, 7 brick, 8 plaza, 9 bridge planks
  PX.TILE = 16;
  PX.ground = function (map, W, D, extra) {
    const T = PX.TILE, c = cv(W * T, D * T), x = c.getContext("2d"), r = rng(1234);
    const pal = {
      0: ["#5aa84a", "#4f9a42", "#64b252", "#4a9040"], 1: ["#4b4d5a", "#474956", "#51535f", "#44464f"], 2: ["#c9c3b4", "#bdb6a6", "#d2ccbd", "#b5ae9e"],
      3: ["#235a7a", "#1f5272", "#285f80", "#1c4a68"], 4: ["#e8d49a", "#e0ca8c", "#efdca6", "#d8c080"], 5: ["#a8865a", "#9a7a50", "#b08e62", "#8f6f46"],
      6: ["#d8cfc0", "#cfc5b4", "#e0d8ca", "#c6bca9"], 7: ["#b05a3e", "#a24f36", "#b8644a", "#984a32"], 8: ["#e2d2b0", "#d8c6a2", "#eadabc", "#cfbd98"], 9: ["#9a6a3a", "#8a5c30", "#a87442", "#7a5028"]
    };
    for (let z = 0; z < D; z++) for (let tx = 0; tx < W; tx++) {
      const t = map[z * W + tx], p = pal[t] || pal[0];
      x.fillStyle = p[0]; x.fillRect(tx * T, z * T, T, T);
      for (let i = 0; i < 26; i++) { x.fillStyle = p[1 + ((r() * 3) | 0)]; x.fillRect(tx * T + ((r() * T) | 0), z * T + ((r() * T) | 0), 1 + (r() < .3 ? 1 : 0), 1); }
      if (t === 0 && r() < 0.18) { x.fillStyle = ["#f2e86a", "#f6f2ea", "#e86a9a"][(r() * 3) | 0]; x.fillRect(tx * T + ((r() * 14) | 0), z * T + ((r() * 14) | 0), 1, 1); }
      if (t === 0) { for (let i = 0; i < 4; i++) { x.fillStyle = "#3f8a3a"; const gx = tx * T + ((r() * 15) | 0), gz = z * T + ((r() * 14) | 0); x.fillRect(gx, gz, 1, 2); } }
      if (t === 2 || t === 6) { x.fillStyle = "rgba(60,50,40,.18)"; x.fillRect(tx * T, z * T, T, 1); x.fillRect(tx * T, z * T, 1, T); x.fillRect(tx * T + 8, z * T, 1, 8); x.fillRect(tx * T, z * T + 8, 8, 1); }
      if (t === 8) { x.fillStyle = "rgba(90,60,30,.16)"; x.fillRect(tx * T, z * T, T, 1); x.fillRect(tx * T, z * T, 1, T); }
      if (t === 7) { x.fillStyle = "rgba(40,10,0,.25)"; for (let yy = 0; yy < T; yy += 4) { x.fillRect(tx * T, z * T + yy, T, 1); const o = (yy / 4) % 2 ? 4 : 0; for (let xx = o; xx < T; xx += 8) x.fillRect(tx * T + xx, z * T + yy, 1, 4); } }
      if (t === 9) { x.fillStyle = "rgba(30,15,5,.45)"; for (let yy = 0; yy < T; yy += 4) x.fillRect(tx * T, z * T + yy, T, 1); }
    }
    // road markings
    if (extra && extra.marks) for (const m of extra.marks) {
      x.fillStyle = m.c || "#f6f2ea";
      if (m.dash) { for (let i = 0; i < m.len; i += m.dash * 2) { const a = m.dir === "x" ? [m.x * T + i, m.z * T, Math.min(m.dash, m.len - i), m.w] : [m.x * T, m.z * T + i, m.w, Math.min(m.dash, m.len - i)]; x.fillRect(...a); } }
      else if (m.zebra) { for (let i = 0; i < m.len; i += 6) { if (m.dir === "x") x.fillRect(m.x * T + i, m.z * T, 3, m.w); else x.fillRect(m.x * T, m.z * T + i, m.w, 3); } }
      else x.fillRect(m.x * T, m.z * T, m.dir === "x" ? m.len : m.w, m.dir === "x" ? m.w : m.len);
    }
    if (extra && extra.box) { const b = extra.box; x.strokeStyle = "#f2c230"; x.lineWidth = 2; x.strokeRect(b[0] * T + 2, b[1] * T + 2, b[2] * T - 4, b[3] * T - 4); x.beginPath(); for (let i = 0; i <= b[2] * T; i += 12) { x.moveTo(b[0] * T + i, b[1] * T + 2); x.lineTo(b[0] * T + i - b[3] * T * 0.5, b[1] * T + b[3] * T - 2); } x.lineWidth = 1; x.stroke(); }
    return c;
  };

  PX.water = function (f) {
    const c = cv(64, 64), x = c.getContext("2d"), r = rng(5 + f);
    x.fillStyle = "#2f7aa8"; x.fillRect(0, 0, 64, 64);
    for (let i = 0; i < 90; i++) { x.fillStyle = r() < .5 ? "#3a8ab8" : "#2a6e9a"; x.fillRect((r() * 64) | 0, (r() * 64) | 0, 3 + ((r() * 4) | 0), 1); }
    for (let i = 0; i < 14; i++) { x.fillStyle = "#9fd4ec"; const px = (r() * 60) | 0, py = (r() * 64) | 0; x.fillRect(px, py, 3, 1); }
    return c;
  };

  // ---------- Facades ----------
  // opts: { w, h (px), wall, trim, win, rows, door, sign, signColor, style }
  PX.facade = function (o) {
    const c = cv(o.w, o.h), x = c.getContext("2d"), r = rng(o.seed || 11);
    x.fillStyle = o.wall; x.fillRect(0, 0, o.w, o.h);
    for (let i = 0; i < o.w * o.h / 18; i++) { x.fillStyle = r() < .5 ? shade(o.wall, -0.06) : shade(o.wall, 0.06); x.fillRect((r() * o.w) | 0, (r() * o.h) | 0, 2, 1); }
    if (o.style === "brick") { x.fillStyle = shade(o.wall, -0.18); for (let y = 0; y < o.h; y += 4) { x.fillRect(0, y, o.w, 1); for (let xx = (y / 4) % 2 ? 4 : 0; xx < o.w; xx += 8) x.fillRect(xx, y, 1, 4); } }
    if (o.style === "glass") { for (let y = 2; y < o.h; y += 6) for (let xx = 2; xx < o.w - 2; xx += 5) { x.fillStyle = (r() < .25) ? "#f6e6a0" : (r() < .5 ? "#5a8ab0" : "#46729a"); x.fillRect(xx, y, 4, 4); } }
    if (o.trim) { x.fillStyle = o.trim; x.fillRect(0, 0, o.w, 2); x.fillRect(0, o.h - 2, o.w, 2); }
    const rows = o.rows || 0;
    if (rows && o.style !== "glass") {
      const winW = 6, winH = 7, gap = o.winGap || 10;
      const top = o.sign ? 14 : 6;
      const usable = o.h - top - (o.door ? 20 : 6);
      for (let ry = 0; ry < rows; ry++) {
        const y = top + ry * Math.max(10, usable / rows);
        for (let xx = 4; xx + winW < o.w - 2; xx += gap) {
          if (o.door && ry === rows - 1 && Math.abs(xx + 3 - o.w / 2) < 10) continue;
          x.fillStyle = "#1b1424"; x.fillRect(xx - 1, y - 1, winW + 2, winH + 2);
          x.fillStyle = r() < (o.lit || 0.25) ? "#f6d878" : (o.win || "#6a9ac8"); x.fillRect(xx, y, winW, winH);
          x.fillStyle = shade(o.win || "#6a9ac8", 0.35); x.fillRect(xx, y, 2, 2);
          x.fillStyle = "#1b1424"; x.fillRect(xx + 3, y, 1, winH);
        }
      }
    }
    if (o.door) { const dw = o.doorW || 10, dx = (o.w - dw) >> 1; x.fillStyle = "#1b1424"; x.fillRect(dx - 1, o.h - 17, dw + 2, 17); x.fillStyle = o.doorColor || "#6a3a22"; x.fillRect(dx, o.h - 16, dw, 16); x.fillStyle = "#f2c14e"; x.fillRect(dx + dw - 3, o.h - 8, 1, 1); if (o.awning) { for (let i = 0; i < o.w; i += 4) { x.fillStyle = (i / 4) % 2 ? "#f6f2ea" : o.awning; x.fillRect(i, o.h - 24, 4, 5); } x.fillStyle = "#1b1424"; x.fillRect(0, o.h - 19, o.w, 1); } }
    if (o.sign) {
      x.fillStyle = "#1b1424"; x.fillRect(3, 2, o.w - 6, 11);
      x.fillStyle = o.signColor || "#8e2440"; x.fillRect(4, 3, o.w - 8, 9);
      x.fillStyle = "#f6f2ea"; x.font = "8px Silkscreen, monospace"; x.textBaseline = "middle"; x.textAlign = "center";
      x.fillText(o.sign, o.w / 2, 7.5, o.w - 10);
    }
    return c;
  };
  PX.roofTex = function (color, w, h, style) {
    const c = cv(w, h), x = c.getContext("2d"), r = rng(w * 7 + h);
    x.fillStyle = color; x.fillRect(0, 0, w, h);
    if (style === "tile") { for (let y = 0; y < h; y += 3) { x.fillStyle = shade(color, -0.2); x.fillRect(0, y, w, 1); for (let xx = (y / 3) % 2 ? 2 : 0; xx < w; xx += 4) x.fillRect(xx, y, 1, 3); } }
    else { for (let i = 0; i < w * h / 10; i++) { x.fillStyle = r() < .5 ? shade(color, -0.08) : shade(color, 0.08); x.fillRect((r() * w) | 0, (r() * h) | 0, 2, 2); } x.fillStyle = shade(color, -0.25); x.fillRect(0, 0, w, 1); x.fillRect(0, 0, 1, h); x.fillRect(w - 1, 0, 1, h); x.fillRect(0, h - 1, w, 1); }
    return c;
  };
  PX.stripes = function (a, b, w, h, sw) { const c = cv(w, h), x = c.getContext("2d"); for (let i = 0; i < w; i += sw) { x.fillStyle = (i / sw) % 2 ? b : a; x.fillRect(i, 0, sw, h); } return c; };
  PX.label = function (text, bg, fg, w) {
    const c = cv(w || 64, 12), x = c.getContext("2d");
    x.fillStyle = "#1b1424"; x.fillRect(0, 0, c.width, 12); x.fillStyle = bg; x.fillRect(1, 1, c.width - 2, 10);
    x.fillStyle = fg || "#f6f2ea"; x.font = "8px Silkscreen, monospace"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(text, c.width / 2, 6.5, c.width - 4);
    return c;
  };

  // ---------- Real photos → pixel art ----------
  // Downscale + posterize + ordered dither for a pixel-art look. Returns canvas.
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  PX.pixelPhoto = function (img, targetW, levels) {
    const w = targetW, h = Math.max(1, Math.round(img.naturalHeight * targetW / img.naturalWidth));
    const c = cv(w, h), x = c.getContext("2d");
    x.imageSmoothingEnabled = true; x.drawImage(img, 0, 0, w, h);
    const d = x.getImageData(0, 0, w, h), a = d.data, L = levels || 7, step = 255 / (L - 1);
    for (let y = 0; y < h; y++) for (let xx = 0; xx < w; xx++) {
      const i = (y * w + xx) * 4, t = (BAYER[(y % 4) * 4 + (xx % 4)] / 16 - 0.5) * step * 0.9;
      for (let k = 0; k < 3; k++) { let v = a[i + k] * 1.06 + 4 + t; v = Math.round(v / step) * step; a[i + k] = v < 0 ? 0 : v > 255 ? 255 : v; }
    }
    x.putImageData(d, 0, 0);
    return c;
  };

  window.PX = PX;
})();
