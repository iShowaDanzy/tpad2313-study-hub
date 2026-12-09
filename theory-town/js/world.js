/* Theory Town · world: tile map, buildings, props, gates, traffic, billboards. */
(function () {
  "use strict";
  const W = 64, D = 56, T = 16;
  const World = { W, D, map: new Uint8Array(W * D), block: new Uint8Array(W * D), gates: {}, cars: [], anim: [], photos: {}, spots: {} };
  let scene, imgs;

  const tex = (canvas, rx, ry) => {
    const t = new THREE.CanvasTexture(canvas);
    t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false;
    if (rx || ry) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx || 1, ry || 1); }
    return t;
  };
  World.tex = tex;
  const lam = (opts) => new THREE.MeshLambertMaterial(opts);
  const col = (c) => lam({ color: c });
  const I = (x, z) => z * W + x;
  const inb = (x, z) => x >= 0 && z >= 0 && x < W && z < D;
  function fill(x0, z0, x1, z1, t) { for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) if (inb(x, z)) World.map[I(x, z)] = t; }
  function blockRect(x0, z0, x1, z1, v) { for (let z = Math.floor(z0); z <= Math.floor(z1); z++) for (let x = Math.floor(x0); x <= Math.floor(x1); x++) if (inb(x, z)) World.block[I(x, z)] = v === undefined ? 1 : v; }
  World.walk = function (x, z) {
    const tx = Math.floor(x), tz = Math.floor(z);
    if (!inb(tx, tz)) return false;
    if (World.block[I(tx, tz)]) return false;
    return World.map[I(tx, tz)] !== 3;
  };

  // ---------- Tile layout ----------
  function layout() {
    const m = World.map; m.fill(0);
    fill(9, 0, 16, 55, 3);                                  // river
    fill(0, 0, 8, 55, 0); fill(7, 0, 8, 55, 4); fill(0, 0, 8, 9, 4); fill(0, 47, 8, 55, 4); // island + beaches
    fill(1, 21, 6, 37, 5);                                  // island trail
    fill(2, 20, 6, 22, 4);
    fill(9, 27, 16, 28, 9);                                 // bridge
    fill(17, 25, 63, 30, 2); fill(17, 26, 63, 29, 1);       // main road + pavements
    fill(29, 7, 34, 55, 2); fill(30, 7, 33, 55, 1);         // N–S road + pavements
    fill(30, 26, 33, 29, 1);
    // hub plazas
    fill(19, 19, 28, 24, 8); fill(36, 19, 45, 24, 8); fill(19, 31, 28, 38, 8); fill(35, 31, 44, 38, 8);
    // bakery street
    fill(17, 12, 27, 15, 2); fill(17, 13, 27, 14, 7);
    // school
    fill(26, 0, 37, 6, 6);
    // tea stall corner
    fill(35, 8, 37, 10, 8);
    // black box street + compound
    fill(35, 12, 38, 15, 2); fill(35, 13, 38, 14, 1); fill(39, 9, 53, 16, 8);
    // tower town pavements
    fill(47, 23, 63, 24, 2); fill(47, 31, 63, 32, 2); fill(52, 33, 62, 42, 8);
    // market
    fill(21, 40, 42, 55, 7); fill(30, 40, 33, 55, 1); fill(29, 40, 29, 55, 2); fill(34, 40, 34, 55, 2);
    // dirt paths
    fill(17, 31, 18, 31, 2);
  }

  // ---------- Mesh helpers ----------
  function add(o) { scene.add(o); return o; }
  function box(w, h, d, mat, x, y, z, shadow) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z); m.castShadow = shadow !== false; m.receiveShadow = true; return add(m);
  }
  function prism(len, depth, ph, mat, x, y, z) {
    const s = new THREE.Shape(); s.moveTo(-depth / 2, 0); s.lineTo(depth / 2, 0); s.lineTo(0, ph); s.lineTo(-depth / 2, 0);
    const g = new THREE.ExtrudeGeometry(s, { depth: len, bevelEnabled: false });
    const m = new THREE.Mesh(g, mat); m.rotation.y = Math.PI / 2; m.position.set(x - len / 2, y, z);
    m.castShadow = true; m.receiveShadow = true; return add(m);
  }
  function sprite(canvas, x, z, h, opts) {
    const mat = new THREE.SpriteMaterial({ map: tex(canvas), transparent: true, alphaTest: 0.5 });
    const s = new THREE.Sprite(mat); s.center.set(0.5, 0);
    const w = h * canvas.width / canvas.height; s.scale.set(w, h, 1);
    s.position.set(x, (opts && opts.y) || 0, z); return add(s);
  }
  World.sprite = sprite;
  function blob(x, z, r) {
    const m = new THREE.Mesh(new THREE.CircleGeometry(r || 0.4, 10), new THREE.MeshBasicMaterial({ color: 0x1b1424, transparent: true, opacity: 0.28, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.position.set(x, 0.02, z); return add(m);
  }
  World.blob = blob;

  // Building: x,z = top-left tile; w,d tiles; h world units. Front face = +z (south, toward camera).
  function building(o) {
    const { x, z, w, d, h } = o;
    const f = PX.facade({ w: w * T, h: Math.round(h * T), wall: o.wall, trim: o.trim, rows: o.rows, door: o.door !== false, sign: o.sign, signColor: o.signColor, style: o.style, awning: o.awning, win: o.win, lit: o.lit, seed: x * 31 + z, winGap: o.winGap, doorColor: o.doorColor, doorW: o.doorW });
    const s = PX.facade({ w: d * T, h: Math.round(h * T), wall: o.wall, trim: o.trim, rows: o.rows ? Math.max(1, o.rows - (o.sign ? 0 : 0)) : 0, door: false, style: o.style, win: o.win, lit: o.lit, seed: x + z * 17, winGap: o.winGap });
    const back = PX.facade({ w: w * T, h: Math.round(h * T), wall: PX.shade(o.wall, -0.08), rows: o.rows, door: false, style: o.style, win: o.win, lit: o.lit, seed: x * 3 + z });
    const roofC = PX.roofTex(o.roof || PX.shade(o.wall, -0.3), w * T, d * T, o.roofStyle);
    const mats = [lam({ map: tex(s) }), lam({ map: tex(s) }), lam({ map: tex(roofC) }), col(0x333333), lam({ map: tex(f) }), lam({ map: tex(back) })];
    const m = box(w, h, d, mats, x + w / 2, h / 2, z + d / 2);
    const occ = { mats: mats.slice(), x0: x, x1: x + w, z0: z, z1: z + d, h: h + (o.pitched || 0), op: 1 };
    if (o.pitched) {
      const rm = lam({ map: tex(PX.roofTex(o.roof, w * T, d * T, "tile")) });
      prism(w + 0.4, d + 0.6, o.pitched, rm, x + w / 2, h, z + d / 2); occ.mats.push(rm);
    } else if (o.parapet !== false) {
      const pm = col(new THREE.Color(PX.shade(o.wall, -0.2)));
      box(w + 0.1, 0.18, d + 0.1, pm, x + w / 2, h + 0.09, z + d / 2); occ.mats.push(pm);
    }
    if (occ.h >= 2.5) World.tall.push(occ);
    blockRect(x, z, x + w - 1, z + d - 1);
    return m;
  }

  function hedge(x0, z0, x1, z1) {
    const len = Math.max(x1 - x0, z1 - z0) + 1, horiz = (x1 - x0) >= (z1 - z0);
    const c = PX.canvas(len * T, 12), g = c.getContext("2d"), r = PX.rng(x0 * 7 + z0 * 13);
    for (let i = 0; i < len * T * 12 / 2; i++) { g.fillStyle = ["#3f8a3a", "#2f6a32", "#5aa84a"][(r() * 3) | 0]; g.fillRect((r() * len * T) | 0, (r() * 12) | 0, 2, 2); }
    g.fillStyle = "#6ab84a"; for (let i = 0; i < len * T; i += 3) g.fillRect(i, 0, 2, 1 + ((r() * 2) | 0));
    const mat = lam({ map: tex(c) }), top = lam({ color: 0x4f9a42 });
    const ww = horiz ? len : 0.7, dd = horiz ? 0.7 : len;
    box(ww, 0.75, dd, [mat, mat, top, top, mat, mat], horiz ? x0 + len / 2 : x0 + 0.5, 0.375, horiz ? z0 + 0.5 : z0 + len / 2);
    blockRect(x0, z0, x1, z1);
  }
  function fence(x0, z0, x1, z1, color) {
    const len = Math.max(x1 - x0, z1 - z0) + 1, horiz = (x1 - x0) >= (z1 - z0);
    const c = PX.canvas(len * T, 14), g = c.getContext("2d");
    g.clearRect(0, 0, c.width, 14); g.fillStyle = color || "#d8d8e0";
    g.fillRect(0, 1, c.width, 2); g.fillRect(0, 11, c.width, 2); for (let i = 1; i < c.width; i += 4) g.fillRect(i, 1, 2, 12);
    g.fillStyle = "#1b1424"; for (let i = 0; i < c.width; i += 16) g.fillRect(i, 0, 1, 14);
    const mat = lam({ map: tex(c), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(len, 0.9), mat);
    m.position.set(horiz ? x0 + len / 2 : x0 + 0.5, 0.45, horiz ? z0 + 0.5 : z0 + len / 2);
    if (!horiz) m.rotation.y = Math.PI / 2; m.castShadow = true; add(m);
    blockRect(x0, z0, x1, z1);
  }

  function tree(x, z, kind, seed) {
    const c = kind === "palm" ? PX.palm(seed) : kind === "bush" ? PX.bush(seed) : PX.tree(seed);
    const h = kind === "palm" ? 2.9 : kind === "bush" ? 0.6 : 2.3;
    sprite(c, x, z, h); blob(x, z + 0.05, kind === "bush" ? 0.5 : 0.7);
    if (kind !== "bush") blockRect(x - 0.3, z - 0.3, x + 0.3, z + 0.3);
  }
  function lamp(x, z) {
    box(0.12, 2.2, 0.12, col(0x3a3a48), x, 1.1, z);
    box(0.5, 0.12, 0.16, col(0x3a3a48), x + 0.2, 2.2, z);
    const l = box(0.26, 0.12, 0.2, new THREE.MeshBasicMaterial({ color: 0xfff2c0 }), x + 0.38, 2.12, z, false);
    World.lamps.push(l);
  }
  World.lamps = [];
  World.tall = [];
  function bench(x, z) { box(1.2, 0.1, 0.4, col(0x8a5a32), x, 0.42, z); box(1.2, 0.35, 0.08, col(0x8a5a32), x, 0.62, z - 0.18); box(0.08, 0.4, 0.35, col(0x2a2a30), x - 0.5, 0.2, z); box(0.08, 0.4, 0.35, col(0x2a2a30), x + 0.5, 0.2, z); }
  function stall(x, z, w, color, label) {
    box(w, 0.8, 0.8, col(0x8a6a4a), x, 0.4, z);
    const aw = lam({ map: tex(PX.stripes(color, "#f6f2ea", w * T, 8, 4)) });
    box(0.08, 1.6, 0.08, col(0x3a3a3a), x - w / 2 + 0.1, 0.8, z + 0.4); box(0.08, 1.6, 0.08, col(0x3a3a3a), x + w / 2 - 0.1, 0.8, z + 0.4);
    const a = box(w + 0.3, 0.12, 1.1, [aw, aw, aw, aw, aw, aw], x, 1.65, z + 0.1); a.rotation.x = 0.18;
    if (label) { const lc = PX.label(label, color, "#f6f2ea", Math.max(48, w * 16)); const s = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 12 / Math.max(48, w * 16)), lam({ map: tex(lc), transparent: true })); s.position.set(x, 1.95, z + 0.55); add(s); }
    blockRect(x - w / 2 + 0.05, z - 0.4, x + w / 2 - 0.05, z + 0.3);
  }
  function bin(x, z, color) { box(0.5, 0.75, 0.5, col(color), x, 0.375, z); box(0.55, 0.08, 0.55, col(new THREE.Color(color).multiplyScalar(0.7)), x, 0.78, z); blockRect(x - .2, z - .2, x + .2, z + .2); }
  function trafficLight(x, z, rot) {
    box(0.12, 2.4, 0.12, col(0x2a2a30), x, 1.2, z);
    const h = box(0.3, 0.8, 0.3, col(0x1b1b22), x, 2.4, z);
    const lights = [0xff4d4d, 0xf2c230, 0x4ddf6a].map((c, i) => box(0.16, 0.16, 0.05, new THREE.MeshBasicMaterial({ color: 0x333333 }), x, 2.65 - i * 0.24, z + 0.16, false));
    World.tlights.push({ lights, axis: rot });
  }
  World.tlights = [];

  // Photo billboard (real image, pixelated)
  function billboard(key, x, z, w, opts) {
    const img = imgs[key]; if (!img) return;
    const pc = PX.pixelPhoto(img, opts && opts.res || 72, 8);
    const h = w * pc.height / pc.width;
    const y0 = (opts && opts.y) || 0.9;
    box(0.12, y0 + h, 0.12, col(0x3a3a48), x - w / 2 - 0.1, (y0 + h) / 2, z);
    box(0.12, y0 + h, 0.12, col(0x3a3a48), x + w / 2 + 0.1, (y0 + h) / 2, z);
    box(w + 0.3, h + 0.3, 0.1, col(0x1b1424), x, y0 + h / 2, z - 0.04);
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex(pc) }));
    p.position.set(x, y0 + h / 2, z + 0.02); add(p);
    if (opts && opts.caption) {
      const lc = PX.label(opts.caption, "#1b1424", "#f2c14e", 96);
      const s = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 8), new THREE.MeshBasicMaterial({ map: tex(lc) }));
      s.position.set(x, y0 - w / 16 - 0.05, z + 0.03); add(s);
    }
    blockRect(x - w / 2, z - 0.2, x + w / 2, z + 0.2);
    World.photos[key] = { x, z: z + 1.2 };
  }

  function flag(x, z, h) {
    box(0.08, h, 0.08, col(0xd8d8e0), x, h / 2, z);
    const c = PX.canvas(28, 14), g = c.getContext("2d");
    for (let i = 0; i < 14; i++) { g.fillStyle = i % 2 ? "#f6f2ea" : "#cc0001"; g.fillRect(0, i, 28, 1); }
    g.fillStyle = "#010066"; g.fillRect(0, 0, 14, 8);
    g.fillStyle = "#ffcc00"; g.fillRect(3, 2, 1, 4); g.fillRect(4, 1, 2, 1); g.fillRect(4, 6, 2, 1); g.fillRect(9, 3, 3, 2); g.fillRect(10, 2, 1, 4);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.7, 6, 1), new THREE.MeshLambertMaterial({ map: tex(c), side: THREE.DoubleSide }));
    m.position.set(x + 0.72, h - 0.4, z); add(m); World.flags.push(m);
  }
  World.flags = [];

  function gate(id, def) {
    const g = { id, open: false, meshes: [], tiles: def.tiles };
    const xs = def.tiles.map(t => t[0]), zs = def.tiles.map(t => t[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs) + 1, z0 = Math.min(...zs), z1 = Math.max(...zs) + 1;
    const horiz = (x1 - x0) > (z1 - z0);
    const len = horiz ? x1 - x0 : z1 - z0;
    const st = lam({ map: tex(PX.stripes("#d63a3a", "#f6f2ea", len * T, 4, 8)) });
    const bar = box(horiz ? len : 0.22, 0.22, horiz ? 0.22 : len, st, (x0 + x1) / 2, 0.95, (z0 + z1) / 2);
    const p1 = box(0.25, 1.1, 0.25, col(0x2a2a30), horiz ? x0 + 0.15 : (x0 + x1) / 2, 0.55, horiz ? (z0 + z1) / 2 : z0 + 0.15);
    const p2 = box(0.25, 1.1, 0.25, col(0x2a2a30), horiz ? x1 - 0.15 : (x0 + x1) / 2, 0.55, horiz ? (z0 + z1) / 2 : z1 - 0.15);
        const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.275), new THREE.MeshBasicMaterial({ map: tex(PX.label(def.label.toUpperCase(), "#8e2440", "#f6f2ea", 96)) }));
    sign.position.set((x0 + x1) / 2 + (horiz ? 0 : 0.2), 1.45, (z0 + z1) / 2 + (horiz ? 0.2 : 0)); add(sign);
    g.meshes = [bar, p1, p2, sign]; g.bar = bar; g.center = [(x0 + x1) / 2, (z0 + z1) / 2];
    for (const [tx, tz] of def.tiles) World.block[I(tx, tz)] = 1;
    World.gates[id] = g;
  }
  World.openGate = function (id, instant) {
    const g = World.gates[id]; if (!g || g.open) return; g.open = true;
    for (const [tx, tz] of g.tiles) World.block[I(tx, tz)] = 0;
    if (instant) { g.meshes.forEach(m => m.visible = false); return; }
    let t = 0; World.anim.push(dt => { t += dt; g.bar.position.y = 0.95 + t * 2; g.bar.rotation.z = Math.min(1.3, t * 2); g.meshes[3].position.y += dt * 0.6; if (t > 1.2) { g.meshes.forEach(m => m.visible = false); return true; } });
  };

  // ---------- Traffic ----------
  function carMesh(color) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.45, 0.8), col(color)); body.position.y = 0.38; body.castShadow = true;
    const wc = PX.canvas(24, 8), wg = wc.getContext("2d"); wg.fillStyle = "#1b1424"; wg.fillRect(0, 0, 24, 8); wg.fillStyle = "#8ac0e8"; wg.fillRect(1, 1, 10, 6); wg.fillRect(13, 1, 10, 6);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.36, 0.72), [lam({ map: tex(wc) }), lam({ map: tex(wc) }), col(color), col(color), lam({ map: tex(wc) }), lam({ map: tex(wc) })]);
    cab.position.set(-0.05, 0.78, 0); cab.castShadow = true;
    const wheels = col(0x1b1424);
    for (const [wx, wz] of [[-0.45, 0.38], [0.45, 0.38], [-0.45, -0.38], [0.45, -0.38]]) { const w = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.3, 0.1), wheels); w.position.set(wx, 0.16, wz); g.add(w); }
    g.add(body); g.add(cab); return g;
  }
  const LANES = [
    { axis: "x", dir: 1, fixed: 26.55, from: 19, to: 44.5, stop: 29.2 },   // eastbound keeps left (north side)
    { axis: "x", dir: -1, fixed: 28.45, from: 44.5, to: 19, stop: 34.8 },  // westbound
    { axis: "z", dir: 1, fixed: 32.45, from: 9, to: 37.5, stop: 25.2 },    // southbound keeps left (east side)
    { axis: "z", dir: -1, fixed: 30.55, from: 37.5, to: 9, stop: 30.8 }    // northbound
  ];
  const CARCOLS = [0xd63a3a, 0xf6f2ea, 0x3a6ad6, 0x2a2a30, 0xf2c230, 0x3aa06a, 0xc0c0c8, 0xe8702a];
  function spawnCars() {
    let k = 0;
    for (const L of LANES) for (let i = 0; i < 3; i++) {
      const m = carMesh(CARCOLS[(k++) % CARCOLS.length]); add(m);
      const span = Math.abs(L.to - L.from);
      World.cars.push({ L, m, s: (i / 3) * span + Math.random() * 2, v: 0, vmax: 3.2 + Math.random() * 0.8 });
    }
  }
  World.lightPhase = 0;
  function updateCars(dt, t, player) {
    World.lightPhase = Math.floor(t / 9) % 2; // 0: E–W green, 1: N–S green
    for (const tl of World.tlights) {
      const green = (tl.axis === "x") === (World.lightPhase === 0);
      tl.lights[0].material.color.setHex(green ? 0x442222 : 0xff4d4d);
      tl.lights[2].material.color.setHex(green ? 0x4ddf6a : 0x224422);
    }
    for (const c of World.cars) {
      const L = c.L, span = Math.abs(L.to - L.from);
      const pos = L.from + L.dir * c.s;
      let target = c.vmax;
      const green = (L.axis === "x") === (World.lightPhase === 0);
      const toStop = (L.stop - pos) * L.dir;
      if (!green && toStop > 0 && toStop < 2.2) target = 0;
      for (const o of World.cars) if (o !== c && o.L === L) { const d = o.s - c.s; if (d > 0 && d < 2.1) target = 0; }
      if (player) { const px = L.axis === "x" ? player.x : player.z, pf = L.axis === "x" ? player.z : player.x; const d = (px - pos) * L.dir; if (Math.abs(pf - L.fixed) < 0.9 && d > 0 && d < 2.2) target = 0; }
      if (World.frozenTraffic) target = 0;
      c.v += (target - c.v) * Math.min(1, dt * 4);
      c.s += c.v * dt;
      if (c.s > span) c.s -= span;
      const p = L.from + L.dir * c.s;
      const fade = Math.min(1, c.s / 1.2, (span - c.s) / 1.2);
      c.m.scale.setScalar(Math.max(0.01, fade));
      if (L.axis === "x") { c.m.position.set(p, 0, L.fixed); c.m.rotation.y = L.dir > 0 ? 0 : Math.PI; }
      else { c.m.position.set(L.fixed, 0, p); c.m.rotation.y = L.dir > 0 ? -Math.PI / 2 : Math.PI / 2; }
    }
  }

  // ---------- Build ----------
  World.build = function (sc, images, gateDefs) {
    scene = sc; imgs = images; layout();
    // edges of the island + river are water; map border blocked
    for (let x = 0; x < W; x++) { World.block[I(x, 0)] = 0; }
    const marks = [
      { dir: "x", x: 17, z: 27.9, len: (45 - 17) * T, w: 2, dash: 8, c: "#f6f2ea" }, { dir: "x", x: 34, z: 27.9, len: (63 - 34) * T, w: 2, dash: 8 },
      { dir: "z", x: 31.94, z: 7, len: (25 - 7) * T, w: 2, dash: 8 }, { dir: "z", x: 31.94, z: 30, len: (55 - 30) * T, w: 2, dash: 8 },
      { dir: "z", x: 28.4, z: 26, len: 4 * T, w: 5, zebra: true }, { dir: "z", x: 34.25, z: 26, len: 4 * T, w: 5, zebra: true },
      { dir: "x", x: 30, z: 24.4, len: 4 * T, w: 5, zebra: true }, { dir: "x", x: 30, z: 30.3, len: 4 * T, w: 5, zebra: true },
      { dir: "x", x: 17, z: 26.05, len: 46 * T, w: 1, c: "#f2c230" }, { dir: "x", x: 17, z: 29.9, len: 46 * T, w: 1, c: "#f2c230" }
    ];
    const gc = PX.ground(World.map, W, D, { marks, box: [30, 26, 4, 4] });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(W, D), lam({ map: tex(gc) }));
    ground.rotation.x = -Math.PI / 2; ground.position.set(W / 2, 0, D / 2); ground.receiveShadow = true; add(ground);
    World.groundMesh = ground;
    // outer ground skirt so edges never show void
    const skirt = new THREE.Mesh(new THREE.PlaneGeometry(W + 80, D + 80), col(0x2f7aa8)); skirt.rotation.x = -Math.PI / 2; skirt.position.set(W / 2, -0.05, D / 2); add(skirt);
    // water surface
    World.waterTexs = [0, 1, 2].map(f => tex(PX.water(f), 2, 12));
    const water = new THREE.Mesh(new THREE.PlaneGeometry(8, D), new THREE.MeshLambertMaterial({ map: World.waterTexs[0], transparent: true, opacity: 0.92 }));
    water.rotation.x = -Math.PI / 2; water.position.set(13, 0.03, D / 2); add(water); World.water = water;
    const seaL = new THREE.Mesh(new THREE.PlaneGeometry(40, D + 80), new THREE.MeshLambertMaterial({ map: tex(PX.water(4), 6, 20) })); seaL.rotation.x = -Math.PI / 2; seaL.position.set(-20, -0.01, D / 2); add(seaL);
    // bridge deck + rails
    const deckC = PX.canvas(128, 32), dg = deckC.getContext("2d"); dg.fillStyle = "#9a6a3a"; dg.fillRect(0, 0, 128, 32); for (let i = 0; i < 128; i += 6) { dg.fillStyle = "#6a4422"; dg.fillRect(i, 0, 1, 32); } dg.fillStyle = "#b07a46"; for (let i = 2; i < 128; i += 6) dg.fillRect(i, 3, 2, 26);
    box(8.2, 0.14, 2.2, lam({ map: tex(deckC) }), 13, 0.07, 28);
    box(8, 0.35, 0.1, col(0x6a4422), 13, 0.45, 26.95); box(8, 0.35, 0.1, col(0x6a4422), 13, 0.45, 29.05);
    for (let x = 9; x <= 17; x += 2) { box(0.14, 0.6, 0.14, col(0x4a2a12), x, 0.3, 26.95); box(0.14, 0.6, 0.14, col(0x4a2a12), x, 0.3, 29.05); }

    // ---- Hub buildings ----
    building({ x: 19, z: 18, w: 9, d: 2, h: 3.4, wall: "#e8dcc6", trim: "#8e2440", rows: 2, sign: "FAKULTI SAINS POLITIK", signColor: "#8e2440", win: "#6a9ac8" });
    building({ x: 39, z: 35, w: 6, d: 3, h: 2.6, wall: "#f2c14e", trim: "#3a8a5a", rows: 1, sign: "RESTORAN MAMAK", signColor: "#3a8a5a", awning: "#3a8a5a" });
    building({ x: 19, z: 35, w: 2, d: 3, h: 2.2, wall: "#f6f2ea", trim: "#d63a3a", rows: 0, sign: "PIZZA", signColor: "#d63a3a", awning: "#d63a3a", doorW: 8 });
    building({ x: 44, z: 19, w: 2, d: 3, h: 2.8, wall: "#c8d8e8", rows: 2, door: false });
    // bus stop
    box(2.6, 0.08, 1.0, col(0x3a8ab0), 42.4, 2.1, 24.4); box(0.08, 2.1, 0.08, col(0x3a3a48), 41.2, 1.05, 24.0); box(0.08, 2.1, 0.08, col(0x3a3a48), 43.6, 1.05, 24.0); bench(42.4, 24.1);
    // Mr Confuse bench, Prof Mata noticeboard
    bench(23.5, 34.0); blockRect(23, 33.8, 24, 33.9, 0);
    box(1.6, 1.0, 0.1, col(0x6a4422), 27.6, 1.3, 32.0); box(0.1, 1.8, 0.1, col(0x3a2a1a), 26.9, 0.9, 32.0); box(0.1, 1.8, 0.1, col(0x3a2a1a), 28.3, 0.9, 32.0);
    // recycling bins (blue paper, orange plastic & aluminium, brown glass)
    bin(39.0, 21.6, 0x2f6ad0); bin(39.7, 21.6, 0xe8702a); bin(40.4, 21.6, 0x7a4a22);
    // Undi18 booth + petition table
    stall(41.6, 18.9, 2, "#2a2a6a", "UNDI18"); stall(37.8, 19.8, 1.6, "#2f9c95", "PETISYEN");
    // pizza stall
    stall(22.4, 37.4, 1.8, "#d63a3a", "PIZZA NANAS");
    // radio on a pole
    box(0.5, 0.35, 0.3, col(0x8e2440), 39.0, 1.2, 23.2); box(0.08, 1.0, 0.08, col(0x3a3a48), 39.0, 0.5, 23.2);
    // traffic lights
    trafficLight(29.4, 25.4, "x"); trafficLight(34.6, 30.6, "x"); trafficLight(34.6, 25.4, "z"); trafficLight(29.4, 30.6, "z");
    // lamps
    for (let x = 20; x <= 44; x += 6) { if (Math.abs(x - 31.5) > 3) { lamp(x, 25.3); lamp(x + 2, 30.7); } }
    for (let z = 9; z <= 52; z += 6) if (Math.abs(z - 27.5) > 4) { lamp(29.3, z); }
    flag(26.8, 20.6, 4.2); flag(36.4, 22.8, 4.2);
    billboard("traffic", 24.0, 21.4, 2.6, { caption: "KL JUNCTION · REAL PHOTO", res: 80 });
    // hub trees
    [[19.5, 31.5], [28.3, 38.3], [35.5, 31.6], [44.4, 31.6], [44.4, 38.3], [19.6, 24.2], [35.8, 38.4]].forEach(([x, z], i) => tree(x, z, "tree", i + 3));
    [[25, 38.6], [26.4, 38.6], [36.8, 36.2], [41.5, 30.9]].forEach(([x, z], i) => tree(x, z, "bush", i + 20));
    // outskirts trees
    for (let i = 0; i < 26; i++) { const r = PX.rng(400 + i); const x = 17.5 + r() * 2.5, z = 31 + r() * 23; tree(x, z, i % 3 ? "tree" : "bush", 50 + i); }
    for (let i = 0; i < 18; i++) { const r = PX.rng(600 + i); const x = 44 + r() * 19, z = 44 + r() * 11; tree(x, z, "tree", 70 + i); }
    for (let i = 0; i < 10; i++) { const r = PX.rng(700 + i); tree(55 + r() * 8, 1 + r() * 15, "tree", 90 + i); }

    // ---- Boundaries ----
    hedge(17, 17, 27, 17); hedge(28, 0, 28, 11); hedge(28, 16, 28, 16);           // bakery compound
    fence(25, 0, 25, 6, "#e8e8f0"); fence(38, 0, 38, 6, "#e8e8f0");                // school sides
    fence(26, 7, 29, 7, "#e8e8f0"); fence(34, 7, 37, 7, "#e8e8f0");                // school front (gate between)
    hedge(38, 8, 38, 11); hedge(35, 11, 37, 11); hedge(34, 17, 63, 17);            // tea stall / black box / north edge
    hedge(39, 16, 39, 16); hedge(46, 18, 46, 24); hedge(46, 31, 46, 42); hedge(47, 43, 63, 43); // tower town
    hedge(21, 39, 28, 39); hedge(35, 39, 42, 39); hedge(20, 40, 20, 55); hedge(43, 40, 43, 55); // market
    blockRect(0, 0, 63, 0); blockRect(0, 55, 63, 55); blockRect(63, 0, 63, 55); blockRect(0, 0, 0, 55);

    // ---- Contract Island ----
    for (let i = 0; i < 22; i++) { const r = PX.rng(100 + i); const x = 0.8 + r() * 7, z = 2 + r() * 51; if (z > 19 && z < 39 && x > 1 && x < 7) continue; tree(x, z, "palm", 200 + i); }
    [[1.5, 26], [7.5, 21], [1.4, 33], [7.6, 38], [2.5, 19.5], [6.8, 27.5]].forEach(([x, z], i) => tree(x, z, "palm", 300 + i));
    World.fire = sprite(PX.campfire(0), 4.3, 27.6, 0.7); blockRect(4, 27.3, 4.6, 27.8);
    World.fireLight = new THREE.PointLight(0xff9a40, 0.9, 6); World.fireLight.position.set(4.3, 1, 27.8); add(World.fireLight);
    box(2.2, 0.5, 0.9, col(0x7a5030), 6.6, 0.25, 41.0).rotation.y = 0.4; // wrecked boat
    box(1.4, 0.05, 0.8, col(0xf6f2ea), 3.0, 0.03, 40.5); // SOS sand patch
    billboard("leviathan", 3.0, 18.6, 1.3, { caption: "LEVIATHAN · 1651", res: 48, y: 0.5 });
    // ---- Bakery Street ----
    building({ x: 17, z: 7, w: 6, d: 5, h: 3.0, wall: "#f0d8b0", trim: "#8a4a22", rows: 1, sign: "ROTI RAKYAT", signColor: "#8a4a22", awning: "#d63a3a" });
    building({ x: 23, z: 7, w: 2, d: 5, h: 3.6, wall: "#9ad0c8", rows: 2, sign: "DOBI", signColor: "#2f6a8a", winGap: 7 });
    building({ x: 25, z: 7, w: 3, d: 5, h: 3.6, wall: "#f2b8c6", rows: 2, sign: "RUNCIT", signColor: "#8e2440", winGap: 8 });
    building({ x: 17, z: 2, w: 5, d: 4, h: 5.0, wall: "#a05a3a", style: "brick", rows: 3, door: false, sign: "KILANG", signColor: "#3a2a1a" });
    box(0.8, 3.5, 0.8, col(0x6a3a22), 18.5, 6.7, 3.0); // chimney
    World.smoke = [];
    for (let i = 0; i < 5; i++) { const s = sprite(PX.bush(i), 18.5, 3.0, 0.8, { y: 8.4 + i * 0.6 }); s.material.color.setHex(0x9a9aa8); s.material.opacity = 0.7; s.material.transparent = true; World.smoke.push(s); }
    billboard("powerloom", 23.6, 16.2, 1.9, { caption: "POWER LOOMS · 1835", res: 64 });
    billboard("bastille", 19.4, 16.2, 1.9, { caption: "PARIS · 1789", res: 64 });
    bench(26.2, 16.3); stall(21.0, 15.6, 1.4, "#e8a23a", "KUIH");
    // ---- Polling School ----
    building({ x: 27, z: 0, w: 9, d: 3, h: 2.8, wall: "#e89a9a", trim: "#f6f2ea", rows: 1, sign: "SK TEORI · PUSAT MENGUNDI", signColor: "#2a6a3a", pitched: 1.4, roof: "#a85a4a", doorColor: "#3a2a1a", doorW: 14 });
    World.spots.door = [31.5, 3.3];
    billboard("polling", 36.2, 1.4, 1.7, { caption: "POLLING STATION · 2008", res: 60, y: 0.6 });
    stall(36.5, 8.7, 1.6, "#e8702a", "TEH TARIK"); World.spots.teh = [36.5, 9.9];
    for (let i = 0; i < 3; i++) bench(35.4 + (i % 2) * 1.2, 10.4);
    tree(26.6, 5.6, "tree", 12); tree(37.3, 5.4, "tree", 13); flag(29.2, 5.4, 4.0);
    // ---- Black Box (Parliament) ----
    building({ x: 41, z: 2, w: 10, d: 6, h: 3.0, wall: "#f2efe8", trim: "#b0a890", rows: 2, sign: "PARLIMEN", signColor: "#1a3a6a", winGap: 8 });
    building({ x: 45, z: 3, w: 2, d: 2, h: 11, wall: "#f2efe8", style: "glass", rows: 0, door: false });
    flag(40.4, 8.4, 4.6); flag(51.8, 8.4, 4.6);
    billboard("parliament", 52.4, 13.2, 2.2, { caption: "MALAYSIAN PARLIAMENT", res: 80 });
    // the machine
    const mc = PX.canvas(80, 64), mg = mc.getContext("2d"); mg.fillStyle = "#16141c"; mg.fillRect(0, 0, 80, 64);
    mg.fillStyle = "#2a2836"; for (let i = 0; i < 64; i += 6) mg.fillRect(0, i, 80, 1);
    mg.fillStyle = "#f2c14e"; mg.font = "8px Silkscreen, monospace"; mg.textAlign = "center"; mg.fillText("CONVERSION", 40, 26, 74); mg.fillStyle = "#9aa0b8"; mg.fillText("PROCESS", 40, 38, 74);
    const mmat = lam({ map: tex(mc) });
    World.machine = box(3, 2.6, 2.4, [mmat, mmat, col(0x16141c), col(0x16141c), mmat, mmat], 45.5, 1.3, 12.6);
    World.machineGlow = box(3.05, 0.14, 2.45, new THREE.MeshBasicMaterial({ color: 0x3fb5c9 }), 45.5, 2.0, 12.6, false);
    const inL = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.35), new THREE.MeshBasicMaterial({ map: tex(PX.label("INPUTS →", "#2a6a3a", "#f6f2ea", 56)) })); inL.position.set(43.2, 0.9, 13.9); add(inL);
    const outL = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.35), new THREE.MeshBasicMaterial({ map: tex(PX.label("→ OUTPUTS", "#8e2440", "#f6f2ea", 56)) })); outL.position.set(47.8, 0.9, 13.9); add(outL);
    box(1.4, 0.2, 0.9, col(0x3a3a48), 43.3, 0.5, 13.2); box(1.4, 0.2, 0.9, col(0x3a3a48), 47.7, 0.5, 13.2);
    blockRect(44, 11.4, 47, 13.8);
    World.spots.machineIn = [43.0, 14.4]; World.spots.machineOut = [48.0, 14.4];
    [[40, 15.8], [53, 10], [53, 15.6]].forEach(([x, z], i) => tree(x, z, "tree", 40 + i));
    // ---- Tower Town ----
    building({ x: 48, z: 19, w: 3, d: 3, h: 2.8, wall: "#f2d8a8", rows: 1, sign: "KOPI", signColor: "#6a3a22", awning: "#6a3a22" });
    building({ x: 52, z: 19, w: 4, d: 3, h: 3.4, wall: "#e8e0d0", rows: 2, sign: "GRAD JOBS", signColor: "#3aa08a", winGap: 7 });
    building({ x: 57, z: 19, w: 4, d: 3, h: 3.0, wall: "#c8d8e8", rows: 1, sign: "CO-WORK", signColor: "#3a6ab0", winGap: 7 });
    building({ x: 47, z: 38, w: 4, d: 4, h: 9, wall: "#5a7a9a", style: "glass", rows: 0, door: false });
    building({ x: 62, z: 37, w: 2, d: 4, h: 11, wall: "#46729a", style: "glass", rows: 0, door: false });
    building({ x: 59, z: 33, w: 4, d: 4, h: 3.2, wall: "#e8e8f0", rows: 1, sign: "CHIP FAB", signColor: "#3a6ab0", winGap: 7 });
    building({ x: 47, z: 34, w: 4, d: 3, h: 3.4, wall: "#e8d8f0", rows: 2, sign: "PEJABAT CUKAI", signColor: "#7a4ab0", winGap: 7 });
    // twin towers
    const tw = (cx) => {
      const segs = [[1.5, 9], [1.3, 6], [1.05, 4], [0.8, 2.5], [0.5, 1.5]]; let y = 0; const occ = { mats: [], x0: cx - 1.5, x1: cx + 1.5, z0: 37, z1: 40, h: 23, op: 1 }; World.tall.push(occ);
      for (const [r, h] of segs) {
        const c = PX.facade({ w: Math.round(2 * Math.PI * r * 12), h: Math.round(h * T), wall: "#b8c0cc", style: "glass", rows: 0, door: false, seed: Math.round(r * 100) });
        const mt = lam({ map: tex(c) }); occ.mats.push(mt); const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.04, h, 8), mt); m.position.set(cx, y + h / 2, 38.5); m.castShadow = true; add(m); y += h;
      }
      const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.12, 3.5, 4), col(0xd8d8e0)); sp.position.set(cx, y + 1.75, 38.5); add(sp);
      blockRect(cx - 1.4, 37.2, cx + 1.4, 39.8);
    };
    tw(55.2); tw(59.8);
    box(3.2, 0.5, 0.6, col(0x9aa0b0), 57.5, 10.5, 38.5);
    billboard("petronas", 51.2, 30.6, 2.0, { caption: "KUALA LUMPUR · TODAY", res: 64 });
    billboard("taipei", 54.2, 30.6, 2.0, { caption: "TAIPEI", res: 64 });
    billboard("seoul", 57.0, 30.6, 1.3, { caption: "SEOUL", res: 48 });
    billboard("wafer", 61.8, 30.6, 1.8, { caption: "SILICON WAFER", res: 60 });
    [[47.6, 25.2], [62.4, 25.2], [52.6, 42], [62.4, 42], [47.8, 41.8]].forEach(([x, z], i) => tree(x, z, i % 2 ? "tree" : "bush", 80 + i));
    // crane
    box(0.3, 8, 0.3, col(0xf2c230), 62.2, 4, 21.0); box(5, 0.25, 0.25, col(0xf2c230), 60.2, 8, 21.0);
    // ---- Calculator Market ----
    const stallCols = ["#d63a3a", "#2f9c95", "#e8a23a", "#7a4ab0", "#3a8a5a", "#e85a8a"];
    const labels = ["SAYUR", "IKAN", "BUAH", "KAIN", "KUIH", "TEH"];
    let k = 0;
    for (const z of [42.6, 49.4, 53.6]) { stall(23.4, z, 2, stallCols[k % 6], labels[k % 6]); k++; stall(39.6, z, 2, stallCols[k % 6], labels[k % 6]); k++; }
    stall(25.6, 46.0, 2.2, "#4aa04a", "CALON A"); stall(37.6, 46.0, 2.2, "#4a6ad0", "CALON B");
    stall(27.8, 50.6, 2, "#d07a2a", "PARTI KECIL"); stall(35.8, 50.6, 2, "#4a8a4a", "SURAU");
    // candidate posters
    const poster = (x, z, text, color) => { const c = PX.label(text, color, "#f6f2ea", 80); const m = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.36), new THREE.MeshBasicMaterial({ map: tex(c) })); m.position.set(x, 2.6, z); add(m); box(0.08, 2.6, 0.08, col(0x3a3a48), x, 1.3, z - 0.02); };
    poster(25.6, 44.6, "A: NEW PARK FOR ALL!", "#3a8a3a"); poster(37.6, 44.6, "B: PROPERTY TAX -10%", "#3a5ab0");
    [[21.6, 40.6], [42.4, 40.6], [21.6, 54.4], [42.4, 54.4]].forEach(([x, z], i) => tree(x, z, "tree", 120 + i));

    // gates
    for (const id in gateDefs) gate(id, gateDefs[id]);
    spawnCars();
    World.markers();
  };

  World.markers = function () {};

  let wt = 0, wf = 0, ft = 0;
  World.update = function (dt, t, player) {
    for (let i = World.anim.length - 1; i >= 0; i--) if (World.anim[i](dt)) World.anim.splice(i, 1);
    wt += dt; if (wt > 0.45) { wt = 0; wf = (wf + 1) % 3; World.water.material.map = World.waterTexs[wf]; }
    World.water.material.map.offset.y = (t * 0.02) % 1;
    ft += dt; if (ft > 0.18 && World.fire) { ft = 0; World.fire.material.map.image = PX.campfire((t * 6) | 0); World.fire.material.map.needsUpdate = true; World.fireLight.intensity = 0.7 + Math.random() * 0.4; }
    for (let i = 0; i < World.smoke.length; i++) { const s = World.smoke[i]; const p = ((t * 0.25 + i / World.smoke.length) % 1); s.position.y = 7.6 + p * 4; s.position.x = 18.5 + p * 1.2; s.material.opacity = 0.7 * (1 - p); s.scale.set(0.8 + p, (0.8 + p) * 10 / 18, 1); }
    for (const f of World.flags) { const a = f.geometry.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i); a.setZ(i, Math.sin(t * 4 + x * 3) * 0.08 * (x + 0.7)); } a.needsUpdate = true; }
    if (World.machineGlow) World.machineGlow.material.color.setHSL(0.52, 0.6, 0.45 + Math.sin(t * 3) * 0.12);
    updateCars(dt, t, player);
    if (player) for (const b of World.tall) {
      const dz = b.z0 - player.z;
      const hide = dz > -0.3 && dz < b.h * 1.05 + 0.6 && player.x > b.x0 - 0.9 && player.x < b.x1 + 0.9;
      const target = hide ? 0.28 : 1;
      if (Math.abs(b.op - target) < 0.01) continue;
      b.op += (target - b.op) * Math.min(1, dt * 8);
      for (const m of b.mats) { m.transparent = b.op < 0.98; m.opacity = b.op; m.depthWrite = b.op > 0.98; }
    }
  };

  window.World = World;
})();
