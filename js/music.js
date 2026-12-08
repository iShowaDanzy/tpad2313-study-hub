/* Background music: small WebAudio chiptune sequencer, one theme per place.
   Nothing plays until the viewer interacts with the page; the top-bar button turns it off and is remembered. */
(function () {
  "use strict";
  const KEY = "tpad2313-music";
  let on = true; try { on = localStorage.getItem(KEY) !== "off"; } catch (e) { /* storage off */ }
  let ac = null, master = null, timer = null, theme = null, want = "sea", step = 0, nextT = 0, unlocked = false;
  const N = (m) => 440 * Math.pow(2, (m - 69) / 12);
  // Each theme: tempo, lead wave, scale (semitones from root), root midi, chord roots (scale degrees), melody pattern (scale degrees, -1 rest), drum pattern.
  const T = {
    sea:      { bpm: 92,  w: "triangle", root: 60, sc: [0, 2, 4, 7, 9, 12, 14], ch: [0, 3, 4, 2], mel: [4, -1, 2, 3, 4, -1, 5, 4, 2, -1, 1, 2, 0, -1, -1, -1], dr: "k...h...k.k.h..." },
    "topic-1":{ bpm: 104, w: "square",   root: 62, sc: [0, 2, 4, 5, 7, 9, 11, 12], ch: [0, 5, 3, 4], mel: [0, 2, 4, 2, 5, 4, 2, -1, 3, 4, 5, 7, 4, -1, 2, -1], dr: "k.h.k.h.k.h.khh." },
    "topic-2":{ bpm: 96,  w: "triangle", root: 57, sc: [0, 2, 3, 5, 7, 8, 10, 12], ch: [0, 5, 6, 4], mel: [4, -1, 3, 2, 0, -1, 2, 3, 4, 5, 4, -1, 2, -1, -1, -1], dr: "k...h.k.k...h..." },
    "topic-3":{ bpm: 112, w: "square",   root: 60, sc: [0, 2, 3, 5, 7, 9, 10, 12], ch: [0, 3, 6, 4], mel: [0, 3, 4, 3, 6, 4, 3, 1, 2, -1, 4, -1, 3, 2, 0, -1], dr: "k.h.k.hhk.h.k.hh" },
    "topic-4":{ bpm: 88,  w: "square",   root: 55, sc: [0, 2, 3, 5, 7, 8, 11, 12], ch: [0, 3, 4, 0], mel: [0, -1, 2, -1, 3, 2, 0, -1, 4, -1, 3, -1, 2, 1, 0, -1], dr: "k...h...k...h.h." },
    "topic-5":{ bpm: 100, w: "sawtooth", root: 57, sc: [0, 1, 3, 5, 7, 8, 10, 12], ch: [0, 5, 3, 4], mel: [0, -1, 1, 0, 3, -1, 4, 3, 5, 4, 3, 1, 0, -1, -1, -1], dr: "k..hk..hk..hk.hh" },
    "topic-6":{ bpm: 108, w: "square",   root: 64, sc: [0, 2, 4, 5, 7, 9, 11, 12], ch: [0, 3, 4, 4], mel: [4, 4, 5, 7, 7, 5, 4, 2, 0, 0, 2, 4, 4, -1, 2, -1], dr: "k.h.k.h.k.hhk.h." },
    finale:   { bpm: 120, w: "square",   root: 60, sc: [0, 2, 4, 5, 7, 9, 11, 12, 14], ch: [0, 4, 5, 3], mel: [0, 2, 4, 7, 4, 2, 4, -1, 5, 4, 2, 4, 7, -1, 8, -1], dr: "k.hhk.h.k.hhk.hh" }
  };
  function init() {
    if (ac) return true;
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.gain.value = 0.06; master.connect(ac.destination); return true; } catch (e) { return false; }
  }
  function tone(f, t, d, w, v) { const o = ac.createOscillator(), g = ac.createGain(); o.type = w; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(master); o.start(t); o.stop(t + d + 0.02); }
  function noise(t, d, v, hp) { const len = Math.floor(ac.sampleRate * d), buf = ac.createBuffer(1, len, ac.sampleRate), ch = buf.getChannelData(0); for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / len); const s = ac.createBufferSource(), g = ac.createGain(), f = ac.createBiquadFilter(); f.type = hp ? "highpass" : "lowpass"; f.frequency.value = hp ? 6000 : 180; s.buffer = buf; g.gain.value = v; s.connect(f); f.connect(g); g.connect(master); s.start(t); }
  function tick() {
    const th = T[theme]; if (!th) return;
    const spb = 60 / th.bpm / 4; // 16th notes
    while (nextT < ac.currentTime + 0.12) {
      const i = step % 16, bar = Math.floor(step / 16) % th.ch.length, cr = th.ch[bar];
      const deg = (d) => th.root + th.sc[(cr + d) % th.sc.length] + (cr + d >= th.sc.length ? 12 : 0);
      if (i % 4 === 0) tone(N(deg(0) - 24), nextT, spb * 3.6, "triangle", 0.5);
      if (i % 8 === 2 || i % 8 === 6) [0, 2, 4].forEach((d) => tone(N(deg(d) - 12), nextT, spb * 1.2, "square", 0.05));
      const m = th.mel[i]; if (m >= 0) tone(N(th.root + th.sc[m % th.sc.length] + 12 + (m >= th.sc.length ? 12 : 0)), nextT, spb * 1.8, th.w, 0.16);
      const dr = th.dr[i]; if (dr === "k") noise(nextT, 0.09, 0.9, false); else if (dr === "h") noise(nextT, 0.03, 0.25, true);
      nextT += spb; step++;
    }
  }
  function play(name) {
    want = name;
    if (!on || !unlocked || !init()) return;
    if (ac.state === "suspended") ac.resume();
    if (theme === name && timer) return;
    theme = name; step = 0; nextT = ac.currentTime + 0.05;
    if (!timer) timer = setInterval(tick, 25);
  }
  function stop() { if (timer) clearInterval(timer); timer = null; theme = null; }
  function setOn(v) { on = v; try { localStorage.setItem(KEY, v ? "on" : "off"); } catch (e) { /* storage off */ } if (v) { unlocked = true; play(want); } else stop(); render(); }
  function render() { document.querySelectorAll(".mus-btn").forEach((b) => { b.classList.toggle("off", !on); b.setAttribute("aria-pressed", on ? "true" : "false"); b.title = on ? "Music on" : "Music off"; }); }
  const unlock = () => { if (unlocked) return; unlocked = true; play(want); };
  ["pointerdown", "keydown"].forEach((ev) => window.addEventListener(ev, unlock, { once: false, capture: true }));
  document.addEventListener("visibilitychange", () => { if (!ac) return; if (document.hidden) ac.suspend(); else if (on && unlocked) ac.resume(); });
  window.MUSIC = { play, setOn, toggle: () => setOn(!on), isOn: () => on, render };
})();
