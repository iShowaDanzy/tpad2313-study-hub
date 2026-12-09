/* Theory Town · tiny chiptune synth (WebAudio, no files). Starts after the first click. */
(function () {
  "use strict";
  let ctx = null, master = null, musicGain = null, on = true, musicTimer = null, step = 0;
  function init() {
    if (ctx) return;
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination);
    musicGain = ctx.createGain(); musicGain.gain.value = 0.11; musicGain.connect(master);
  }
  function tone(f, d, type, vol, when, dest, slide) {
    if (!ctx || !on) return;
    const t = ctx.currentTime + (when || 0);
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || "square"; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d);
    g.gain.setValueAtTime(vol || 0.12, t); g.gain.exponentialRampToValueAtTime(0.0008, t + d);
    o.connect(g); g.connect(dest || master); o.start(t); o.stop(t + d + 0.02);
  }
  function noise(d, vol) {
    if (!ctx || !on) return;
    const b = ctx.createBuffer(1, ctx.sampleRate * d, ctx.sampleRate), a = b.getChannelData(0);
    for (let i = 0; i < a.length; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / a.length);
    const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; g.gain.value = vol || 0.1; s.connect(g); g.connect(master); s.start();
  }
  const N = n => 440 * Math.pow(2, (n - 69) / 12);
  // pentatonic, a little like a gamelan lullaby
  const MEL = [74, 0, 76, 79, 81, 0, 79, 76, 74, 0, 71, 74, 76, 0, 0, 0, 79, 0, 81, 83, 86, 0, 83, 81, 79, 0, 76, 74, 76, 0, 0, 0];
  const BASS = [50, 50, 55, 55, 57, 57, 55, 55];
  function musicTick() {
    if (!ctx || !on) return;
    const n = MEL[step % MEL.length];
    if (n) tone(N(n), 0.32, "triangle", 0.5, 0, musicGain);
    if (step % 4 === 0) tone(N(BASS[(step / 4) % BASS.length]), 0.5, "square", 0.22, 0, musicGain);
    if (step % 8 === 4) tone(N(98), 0.05, "square", 0.08, 0, musicGain);
    step++;
  }
  const Sfx = {
    unlock() { init(); if (ctx && ctx.state === "suspended") ctx.resume(); if (!musicTimer) musicTimer = setInterval(musicTick, 220); },
    toggle() { on = !on; if (on) Sfx.unlock(); return on; },
    get on() { return on; },
    play(n) {
      if (!ctx || !on) return;
      switch (n) {
        case "blip": tone(880 + Math.random() * 120, 0.03, "square", 0.04); break;
        case "step": tone(140, 0.04, "triangle", 0.05); break;
        case "ok": tone(N(76), 0.09, "square", 0.1); tone(N(83), 0.14, "square", 0.1, 0.08); break;
        case "no": tone(N(52), 0.2, "sawtooth", 0.08, 0, null, N(45)); break;
        case "pick": tone(N(84), 0.06, "square", 0.08); tone(N(88), 0.08, "square", 0.08, 0.05); break;
        case "lens": tone(N(79), 0.08, "triangle", 0.12); tone(N(86), 0.12, "triangle", 0.1, 0.06); break;
        case "gate": tone(N(60), 0.2, "square", 0.1); tone(N(67), 0.2, "square", 0.1, 0.12); tone(N(72), 0.3, "square", 0.1, 0.24); break;
        case "fanfare": [72, 76, 79, 84].forEach((m, i) => tone(N(m), 0.18, "square", 0.11, i * 0.1)); tone(N(88), 0.5, "triangle", 0.12, 0.42); break;
        case "monster": tone(90, 0.9, "sawtooth", 0.14, 0, null, 45); noise(0.8, 0.12); break;
        case "whoosh": noise(0.5, 0.1); tone(400, 0.4, "triangle", 0.06, 0, null, 120); break;
        case "hit": noise(0.15, 0.14); tone(N(84), 0.12, "square", 0.1, 0, null, N(60)); break;
        case "win": [60, 64, 67, 72, 76, 79, 84].forEach((m, i) => tone(N(m), 0.22, "square", 0.1, i * 0.08)); break;
        case "tick": tone(1200, 0.02, "square", 0.04); break;
        case "coin": tone(N(88), 0.05, "square", 0.08); tone(N(93), 0.1, "square", 0.08, 0.05); break;
      }
    }
  };
  window.Sfx = Sfx;
})();
