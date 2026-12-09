/* Theory Town · engine: renderer, camera, player, NPCs, input, quest runner, lenses, save. */
(function () {
  "use strict";
  const D = window.TT_DATA;
  const TT = window.TT = { D, imgs: {}, credits: {}, ents: {}, keys: {}, labels: [], lens: "seeing", act: null, uiOpen: false, started: false, time: 0 };
  const SAVE_KEY = "theorytown.v1";
  const PX_PER_UNIT = 15;
  let renderer, scene, camera, hemi, sun, clock;
  const camTarget = new THREE.Vector3(31.5, 0, 33), camLook = new THREE.Vector3(31.5, 0, 33);
  let focus = null, shakeT = 0, shakeA = 0, titleOrbit = true;

  // ---------- State ----------
  TT.fresh = () => ({ ch: 0, step: 0, lenses: [], notes: [], score: { right: 0, total: 0 }, look: 0, started: Date.now(), flags: {} });
  TT.st = TT.fresh();
  TT.save = function () { try { localStorage.setItem(SAVE_KEY, JSON.stringify(TT.st)); } catch (e) { /* storage unavailable */ } };
  TT.loadSave = function () { try { const s = JSON.parse(localStorage.getItem(SAVE_KEY) || "null"); return s && typeof s.ch === "number" ? s : null; } catch (e) { return null; } };
  TT.clearSave = function () { try { localStorage.removeItem(SAVE_KEY); } catch (e) { } };
  TT.mark = function (ok) { TT.st.score.total++; if (ok) TT.st.score.right++; };

  // ---------- Boot ----------
  TT.boot = async function () {
    const keys = Object.keys(window.TT_CREDITS || {});
    TT.credits = window.TT_CREDITS || {};
    await Promise.all(keys.map(k => new Promise(res => { const im = new Image(); im.onload = () => { TT.imgs[k] = im; res(); }; im.onerror = () => res(); im.src = TT.credits[k].file; })));
    try { await document.fonts.load("8px Silkscreen"); await document.fonts.load("16px 'Pixelify Sans'"); } catch (e) { }
    renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
    renderer.setPixelRatio(1); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.BasicShadowMap;
    renderer.domElement.id = "gl"; document.getElementById("stage").appendChild(renderer.domElement);
    scene = TT.scene = new THREE.Scene(); scene.background = new THREE.Color(0x9fd0e8); scene.fog = new THREE.Fog(0xb8dcec, 70, 130);
    camera = TT.camera = new THREE.PerspectiveCamera(20, 1, 1, 400);
    hemi = new THREE.HemisphereLight(0xfff4e0, 0x5a7a4a, 0.78); scene.add(hemi);
    sun = new THREE.DirectionalLight(0xfff0d0, 0.85); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
    const sc = sun.shadow.camera; sc.left = -22; sc.right = 22; sc.top = 22; sc.bottom = -22; sc.near = 1; sc.far = 80; sun.shadow.bias = -0.002;
    scene.add(sun); scene.add(sun.target);
    World.build(scene, TT.imgs, D.GATES);
    makeNPCs();
    TT.player = makeChar(D.SPEAKERS.mata.look, 24.5, 33.5, { id: "you" }); TT.player.sprite.visible = false;
    TT.marker = World.sprite(PX.marker(), 0, 0, 0.6); TT.marker.visible = false;
    window.addEventListener("resize", resize); resize();
    bindInput();
    clock = new THREE.Clock();
    renderer.setAnimationLoop(loop);
    UI.init();
  };

  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    const scale = w < h ? Math.max(2, Math.round(w / 190)) : Math.max(2, Math.round(h / 300));
    const iw = Math.ceil(w / scale), ih = Math.ceil(h / scale);
    renderer.setSize(iw, ih, false);
    camera.aspect = iw / ih;
    TT.viewUnits = ih / PX_PER_UNIT;
    TT.camDist = TT.viewUnits / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
    camera.updateProjectionMatrix();
    TT.scale = scale;
  }

  // ---------- Characters ----------
  function makeChar(look, x, z, opts) {
    const art = PX.character(look);
    const texs = art.frames.map(c => World.tex(c));
    const mat = new THREE.SpriteMaterial({ map: texs[0], transparent: true, alphaTest: 0.5 });
    const sp = new THREE.Sprite(mat); sp.center.set(0.5, 0); sp.scale.set(16 / PX_PER_UNIT, 24 / PX_PER_UNIT, 1);
    scene.add(sp);
    const bl = World.blob(x, z, 0.32);
    const e = { id: opts && opts.id, sprite: sp, texs, portrait: art.portrait, x, z, blob: bl, walk: 0, back: false, moving: false, bob: Math.random() * 6 };
    e.set = (nx, nz) => { e.x = nx; e.z = nz; sp.position.set(nx, 0, nz); bl.position.set(nx, 0.02, nz + 0.05); };
    e.frame = () => { const base = e.back ? 3 : 0; const f = e.moving ? 1 + (Math.floor(e.walk * 7) % 2) : 0; sp.material.map = e.texs[base + f]; };
    e.remove = () => { scene.remove(sp); scene.remove(bl); };
    e.set(x, z);
    return e;
  }
  TT.makeChar = makeChar;
  TT.setPlayerLook = function (i) {
    const looks = [
      { skin: "#c68a5e", hair: "#8e2440", style: "short", shirt: "#f2c14e", pants: "#2e3550", acc: ["tudung"] },
      { skin: "#b97a4e", hair: "#1a1a1a", style: "short", shirt: "#8e2440", pants: "#2e3550", acc: ["cap"] }
    ];
    const art = PX.character(looks[i] || looks[0]);
    TT.player.texs = art.frames.map(c => World.tex(c)); TT.player.portrait = art.portrait; TT.player.frame();
    D.SPEAKERS.you.portraitCanvas = art.portrait;
  };

  function makeNPCs() {
    for (const n of D.NPCS) {
      const sp = D.SPEAKERS[n.id];
      if (n.hidden || !sp || !sp.look) continue;
      const e = makeChar(sp.look, n.at[0], n.at[1], { id: n.id });
      e.def = n; e.home = n.at.slice(); TT.ents[n.id] = e;
      sp.portraitCanvas = e.portrait;
    }
  }

  // ---------- Input ----------
  function bindInput() {
    window.addEventListener("keydown", e => {
      const k = e.key.toLowerCase();
      if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(k)) e.preventDefault();
      TT.keys[k] = true;
      if (e.repeat) return;
      if (UI.onKey(k)) return;
      if (!TT.started || TT.uiOpen) return;
      if (k === "e" || k === " " || k === "enter") TT.action();
      if (k === "q") TT.cycleLens();
      if (/^[1-7]$/.test(k)) { const l = D.LENSES[+k - 1]; if (l && TT.hasLens(l.id)) TT.setLens(l.id); }
    });
    window.addEventListener("keyup", e => { TT.keys[e.key.toLowerCase()] = false; });
    window.addEventListener("blur", () => { TT.keys = {}; });
    // click / tap to move
    const gl = renderer.domElement;
    const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3();
    gl.addEventListener("pointerdown", e => {
      if (!TT.started || TT.uiOpen || e.pointerType === "touch" && UI.joyActive) return;
      const r = gl.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      // NPC under pointer?
      let best = null, bd = 0.9;
      for (const id in TT.ents) { const en = TT.ents[id]; if (!en.sprite.visible) continue; const p = new THREE.Vector3(en.x, 0.8, en.z).project(camera); const d = Math.hypot(p.x - ndc.x, (p.y - ndc.y) / camera.aspect * 1.2); if (d < 0.06 && d < bd) { bd = d; best = en; } }
      if (best) { TT.moveTarget = { x: best.x, z: best.z + 0.6, npc: best }; return; }
      if (ray.ray.intersectPlane(plane, hit)) TT.moveTarget = { x: hit.x, z: hit.z };
    });
  }
  TT.joy = { x: 0, z: 0 };

  // ---------- Lenses ----------
  TT.hasLens = id => TT.st.lenses.includes(id);
  TT.setLens = function (id) {
    if (!TT.hasLens(id)) return;
    TT.lens = id; const L = D.LENSES.find(l => l.id === id);
    renderer.domElement.style.filter = L.filter === "none" ? "" : L.filter;
    document.documentElement.style.setProperty("--lens", L.color);
    document.body.dataset.lens = id;
    UI.lensChanged(L); Sfx.play("lens");
  };
  TT.cycleLens = function () {
    const owned = D.LENSES.filter(l => TT.hasLens(l.id)); if (!owned.length) return;
    const i = owned.findIndex(l => l.id === TT.lens); TT.setLens(owned[(i + 1) % owned.length].id);
  };

  // ---------- Interaction ----------
  TT.nearest = function () {
    let best = null, bd = 1.8;
    for (const id in TT.ents) { const e = TT.ents[id]; if (!e.sprite.visible || e.noTalk) continue; const d = Math.hypot(e.x - TT.player.x, e.z - TT.player.z); if (d < bd) { bd = d; best = e; } }
    return best;
  };
  TT.action = function () {
    if (TT.act && TT.act.action && TT.act.action()) return;
    const n = TT.nearest(); if (n) Quest.interact(n.id);
  };

  // ---------- Quest runner ----------
  const Quest = TT.Quest = {
    ch() { return D.CH[TT.st.ch]; },
    step() { const c = Quest.ch(); return c && c.steps[TT.st.step]; },
    running: false,
    async run() {
      if (Quest.running) return; const s = Quest.step(); if (!s) return;
      TT.target = null; UI.objective(Quest.ch(), s);
      if (s.t === "talk") { TT.target = TT.ents[s.npc]; return; }
      if (s.t === "goto") { TT.target = { x: s.at[0], z: s.at[1], spot: true }; return; }
      Quest.running = true;
      try {
        if (s.t === "scene") await UI.dialog(s.lines);
        else if (s.t === "game") await Games.open(s.id);
        else if (s.t === "act") await Acts.start(s.id);
        else if (s.t === "lens") await TT.award(s.lens);
        else if (s.t === "unlock") await TT.unlock(s.gate);
        else if (s.t === "end") { Quest.running = false; if (!TT.st.notes.includes("finale")) TT.st.notes.push("finale"); TT.st.done = true; TT.save(); UI.ending(); return; }
      } finally { Quest.running = false; }
      Quest.advance();
    },
    advance() {
      TT.st.step++;
      const c = Quest.ch();
      if (TT.st.step >= c.steps.length) {
        if (c.note && !TT.st.notes.includes(c.note)) TT.st.notes.push(c.note);
        TT.st.ch++; TT.st.step = 0; TT.save();
        const n = Quest.ch(); if (n) UI.chapterCard(n).then(() => Quest.run());
        return;
      }
      TT.save(); Quest.run();
    },
    async interact(id) {
      const s = Quest.step();
      if (s && s.t === "talk" && s.npc === id && !Quest.running) {
        Quest.running = true; TT.target = null;
        try { faceEachOther(id); await UI.dialog(s.lines); } finally { Quest.running = false; }
        Quest.advance(); return;
      }
      if (Quest.running) return;
      const n = D.NPCS.find(n => n.id === id); faceEachOther(id);
      const lines = [];
      const idle = n.idle && n.idle[(TT.idleI = (TT.idleI || 0) + 1) % n.idle.length];
      if (idle) lines.push({ s: id, t: idle });
      if (TT.lens !== "seeing" && n.lens && n.lens[TT.lens]) { const L = D.LENSES.find(l => l.id === TT.lens); lines.push({ s: "narr", t: "Through the " + L.name + ": " + n.lens[TT.lens], lensTag: L }); }
      if (lines.length) { Quest.running = true; try { await UI.dialog(lines); } finally { Quest.running = false; } }
    }
  };
  function faceEachOther(id) { const e = TT.ents[id]; if (e) { e.back = false; e.frame(); } }

  TT.award = async function (lensId) {
    if (!TT.hasLens(lensId)) TT.st.lenses.push(lensId);
    const c = Quest.ch(); if (c && c.note && !TT.st.notes.includes(c.note)) TT.st.notes.push(c.note);
    TT.save(); Sfx.play("fanfare");
    await UI.lensAward(D.LENSES.find(l => l.id === lensId), c && c.note);
    TT.setLens(lensId);
  };
  TT.unlock = async function (gateId) {
    const g = World.gates[gateId]; if (!g) return;
    focus = { x: g.center[0], z: g.center[1] + 1 };
    const q = TT.qa && TT.qa.fast;
    await wait(q ? 10 : 600); World.openGate(gateId); Sfx.play("gate");
    UI.toast("Unlocked: " + D.GATES[gateId].label);
    await wait(q ? 10 : 1300); focus = null;
  };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  TT.wait = wait;
  TT.focus = (x, z) => { focus = x === null ? null : { x, z }; };
  TT.shake = (a, t) => { shakeA = a; shakeT = t; };

  // ---------- Story FX ----------
  function monster() {
    if (TT.monster) return TT.monster;
    const texs = [0, 1, 2].map(f => World.tex(PX.monster(f)));
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: texs[0], transparent: true, alphaTest: 0.5 }));
    sp.center.set(0.5, 0); sp.scale.set(3.2, 3.2, 1); scene.add(sp);
    TT.monster = { sp, texs, scale: 1, x: 0, z: 0, t: 0 }; return TT.monster;
  }
  function burst(x, z, n) {
    const tx = World.tex(PX.paper(false));
    for (let i = 0; i < n; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, alphaTest: 0.5 })); s.scale.set(0.5, 0.58, 1); s.center.set(0.5, 0.5);
      const a = Math.random() * Math.PI * 2, sp = 2 + Math.random() * 5; const v = { x: Math.cos(a) * sp, y: 3 + Math.random() * 5, z: Math.sin(a) * sp };
      s.position.set(x, 1.5, z); scene.add(s); let life = 0;
      World.anim.push(dt => { life += dt; v.y -= 9 * dt; s.position.x += v.x * dt; s.position.y = Math.max(0.1, s.position.y + v.y * dt); s.position.z += v.z * dt; s.material.rotation += dt * 4; if (life > 1.6) { s.material.opacity = Math.max(0, 1 - (life - 1.6) * 2); s.material.transparent = true; } if (life > 2.2) { scene.remove(s); return true; } });
    }
  }
  TT.burst = burst;
  TT.fx = async function (name) {
    const P = TT.player;
    if (name === "serabut_rise") {
      const m = monster(); m.x = 25.6; m.z = 36.4; m.sp.position.set(m.x, -3, m.z); m.sp.visible = true; m.scale = 1.25;
      focus = { x: 24.6, z: 35.2 }; Sfx.play("monster"); TT.shake(0.25, 1.2);
      for (let i = 0; i <= 30; i++) { m.sp.position.y = -3 + 3 * (i / 30); await wait(25); }
      burst(m.x, m.z, 22);
    } else if (name === "serabut_flee") {
      const m = monster(); Sfx.play("whoosh"); burst(m.x, m.z, 30);
      for (let i = 0; i <= 40; i++) { m.sp.position.x += 0.25; m.sp.position.y += 0.22; m.sp.material.opacity = 1 - i / 40; m.sp.material.transparent = true; await wait(22); }
      m.sp.visible = false; m.sp.material.opacity = 1; focus = null;
    } else if (name === "give_frame") {
      if (!TT.hasLens("seeing")) { TT.st.lenses.push("seeing"); TT.save(); }
      TT.setLens("seeing"); UI.showLensBar(true); Sfx.play("fanfare");
      if (!(TT.qa && TT.qa.fast)) await UI.flash("You got the Theory Lens frame!");
    } else if (name === "dusk") {
      TT.setDusk(true);
    } else if (name === "serabut_return") {
      const m = monster(); m.x = 31.5; m.z = 23.0; m.scale = 2.2; m.sp.material.opacity = 1; m.sp.visible = true; m.sp.position.set(m.x, -6, m.z);
      World.frozenTraffic = true; focus = { x: 31.5, z: 25.2 }; Sfx.play("monster"); TT.shake(0.35, 1.6);
      for (let i = 0; i <= 40; i++) { m.sp.position.y = -6 + 6 * (i / 40); await wait(25); }
      burst(m.x, m.z, 40);
    } else if (name === "serabut_defeat") {
      const m = monster(); Sfx.play("win"); burst(m.x, m.z, 50);
      for (let i = 0; i <= 30; i++) { m.scale = Math.max(0.05, m.scale * 0.88); await wait(30); }
      m.sp.visible = false; World.frozenTraffic = false;
      const nb = PX.canvas(14, 12), g = nb.getContext("2d"); g.fillStyle = "#1b1424"; g.fillRect(0, 0, 14, 12); g.fillStyle = "#8e2440"; g.fillRect(1, 1, 12, 10); g.fillStyle = "#f6efd9"; g.fillRect(3, 3, 8, 6); g.fillStyle = "#f2c14e"; g.fillRect(1, 5, 2, 2);
      const s = World.sprite(nb, 31.5, 25.5, 0.7, { y: 0.3 }); TT.notebookSprite = s;
      focus = null;
    }
  };
  TT.setDusk = function (on) {
    if (on) { hemi.color.setHex(0xffb38a); hemi.groundColor.setHex(0x3a3a6a); hemi.intensity = 0.62; sun.color.setHex(0xff9a6a); sun.intensity = 0.55; scene.fog.color.setHex(0x6a4a7a); scene.background.setHex(0x4a3a6a); World.lamps.forEach(l => l.material.color.setHex(0xfff2a0)); }
    else { hemi.color.setHex(0xfff4e0); hemi.groundColor.setHex(0x5a7a4a); hemi.intensity = 0.78; sun.color.setHex(0xfff0d0); sun.intensity = 0.85; scene.fog.color.setHex(0xb8dcec); scene.background.setHex(0x9fd0e8); }
    TT.dusk = on;
  };

  // ---------- Start / continue ----------
  TT.start = function (save) {
    TT.st = save || TT.fresh();
    TT.setPlayerLook(TT.st.look || 0);
    TT.player.sprite.visible = true; titleOrbit = false; TT.started = true;
    // replay world state from progress
    const order = ["island", "bakery", "school", "blackbox", "tower", "market"];
    const opened = Math.max(0, TT.st.ch); // chapter index → number of gates open
    order.forEach((g, i) => { if (i < opened) World.openGate(g, true); });
    const pos = [[24.6, 33.6], [6.0, 27.8], [22.5, 14.0], [32.0, 9.0], [41.0, 14.0], [49.0, 27.5], [31.5, 41.5], [31.5, 33.0]];
    const p = save ? pos[Math.min(TT.st.ch, pos.length - 1)] : [24.6, 33.6];
    TT.player.set(p[0], p[1]); camTarget.set(p[0], 0, p[1]); camLook.copy(camTarget);
    if (TT.st.lenses.length) { UI.showLensBar(true); TT.setLens(TT.st.lenses[TT.st.lenses.length - 1]); }
    if (TT.st.ch >= 7) TT.setDusk(TT.st.step > 0);
    UI.hud(true);
    const c = Quest.ch();
    if (!save || TT.st.step === 0) UI.chapterCard(c).then(() => Quest.run()); else Quest.run();
  };

  // ---------- Loop ----------
  const tmp = new THREE.Vector3();
  function loop() {
    const dt = Math.min(0.05, clock.getDelta()); TT.time += dt; const t = TT.time;
    const P = TT.player;
    if (TT.started && !TT.uiOpen && !(TT.act && TT.act.lock)) movePlayer(dt);
    else { P.moving = false; P.frame(); }
    // NPC idle bob + quest marker
    for (const id in TT.ents) { const e = TT.ents[id]; if (e.auto) continue; e.bob += dt; e.sprite.position.y = Math.abs(Math.sin(e.bob * 1.6)) * 0.03; }
    if (TT.monster && TT.monster.sp.visible) { const m = TT.monster; m.t += dt; m.sp.material.map = m.texs[Math.floor(m.t * 4) % 3]; const s = 3.2 * m.scale * (1 + Math.sin(m.t * 3) * 0.03); m.sp.scale.set(s, s, 1); }
    if (TT.target && !TT.target.spot && TT.target.sprite) { TT.marker.visible = true; TT.marker.position.set(TT.target.x, 1.75 + Math.abs(Math.sin(t * 4)) * 0.18, TT.target.z); }
    else if (TT.target && TT.target.spot) { TT.marker.visible = true; TT.marker.position.set(TT.target.x, 0.6 + Math.abs(Math.sin(t * 4)) * 0.18, TT.target.z); }
    else TT.marker.visible = false;
    // goto steps
    const s = Quest.step();
    if (TT.started && s && s.t === "goto" && !Quest.running && !TT.uiOpen && Math.hypot(P.x - s.at[0], P.z - s.at[1]) < s.r) { TT.target = null; Quest.advance(); }
    World.update(dt, t, TT.started ? P : null);
    if (TT.act && TT.act.update) TT.act.update(dt, t);
    // camera
    if (titleOrbit) { camTarget.set(31.5 + Math.sin(t * 0.08) * 12, 0, 28 + Math.cos(t * 0.06) * 8); }
    else if (focus) camTarget.set(focus.x, 0, focus.z);
    else camTarget.set(P.x, 0, P.z - 0.6);
    camLook.lerp(camTarget, Math.min(1, dt * (focus ? 3 : 6)));
    const pitch = THREE.MathUtils.degToRad(47), dist = TT.camDist || 50;
    let sx = 0, sy = 0; if (shakeT > 0) { shakeT -= dt; sx = (Math.random() - 0.5) * shakeA; sy = (Math.random() - 0.5) * shakeA; }
    camera.position.set(camLook.x + sx, Math.sin(pitch) * dist + sy, camLook.z + Math.cos(pitch) * dist);
    // snap to the pixel grid to stop shimmer
    camera.lookAt(camLook.x + sx, 0.6, camLook.z);
    sun.position.set(camLook.x + 10, 24, camLook.z + 12); sun.target.position.set(camLook.x, 0, camLook.z);
    renderer.render(scene, camera);
    UI.frame(dt, t);
  }

  function movePlayer(dt) {
    const P = TT.player, k = TT.keys;
    let mx = (k["d"] || k["arrowright"] ? 1 : 0) - (k["a"] || k["arrowleft"] ? 1 : 0) + TT.joy.x;
    let mz = (k["s"] || k["arrowdown"] ? 1 : 0) - (k["w"] || k["arrowup"] ? 1 : 0) + TT.joy.z;
    if (mx || mz) TT.moveTarget = null;
    else if (TT.moveTarget) {
      const dx = TT.moveTarget.x - P.x, dz = TT.moveTarget.z - P.z, d = Math.hypot(dx, dz);
      if (d < 0.15 || (TT.moveTarget.npc && Math.hypot(TT.moveTarget.npc.x - P.x, TT.moveTarget.npc.z - P.z) < 1.3)) {
        const n = TT.moveTarget.npc; TT.moveTarget = null; if (n) TT.action();
      } else { mx = dx / d; mz = dz / d; }
    }
    const len = Math.hypot(mx, mz);
    P.moving = len > 0.1;
    if (P.moving) {
      mx /= Math.max(1, len); mz /= Math.max(1, len);
      const sp = 4.4 * dt, r = 0.26;
      const ok = (x, z) => World.walk(x - r, z - r * 0.6) && World.walk(x + r, z - r * 0.6) && World.walk(x - r, z + r * 0.6) && World.walk(x + r, z + r * 0.6);
      let nx = P.x + mx * sp, nz = P.z + mz * sp, moved = false;
      if (ok(nx, P.z)) { P.x = nx; moved = true; }
      if (ok(P.x, nz)) { P.z = nz; moved = true; }
      if (!moved && TT.moveTarget) TT.moveTarget = null;
      P.set(P.x, P.z); P.walk += dt; if (Math.abs(mz) > 0.3) P.back = mz < 0; else if (Math.abs(mx) > 0.3) P.back = false;
      if (Math.floor(P.walk * 7) !== P.lastStep) { P.lastStep = Math.floor(P.walk * 7); if (P.lastStep % 2) Sfx.play("step"); }
    }
    P.frame();
  }

  // ---------- QA hooks (used for play-testing) ----------
  TT.qa = {
    fast: false, autoGames: false, log: [],
    tp(x, z) { TT.player.set(x, z); },
    // walk through the whole story without UI waits; returns the visited step types
    async run(untilCh) {
      TT.qa.fast = true; TT.qa.autoGames = true;
      for (let guard = 0; guard < 400; guard++) {
        const s = Quest.step(); if (!s || TT.st.ch >= (untilCh === undefined ? 99 : untilCh)) break;
        TT.qa.log.push(TT.st.ch + "." + TT.st.step + ":" + s.t + (s.npc ? ":" + s.npc : ""));
        if (s.t === "talk") { const e = TT.ents[s.npc]; if (!e) { TT.qa.log.push("MISSING NPC " + s.npc); break; } TT.player.set(e.x, e.z + 0.8); await Quest.interact(s.npc); }
        else if (s.t === "goto") { TT.player.set(s.at[0], s.at[1]); await wait(80); }
        else if (s.t === "end") break;
        else { await wait(30); while (Quest.running) await wait(30); }
        await wait(20);
      }
      TT.qa.fast = false; TT.qa.autoGames = false; return TT.qa.log;
    }
  };

  TT.project = function (x, y, z) {
    tmp.set(x, y, z).project(camera);
    return { x: (tmp.x * 0.5 + 0.5) * window.innerWidth, y: (-tmp.y * 0.5 + 0.5) * window.innerHeight, front: tmp.z < 1 };
  };
})();
