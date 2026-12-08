/* Shared helpers for the chapter sims: escaping, shuffling, sound, a framed shell and a host speech bubble. */
(function () {
  "use strict";
  const E = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  let ac = null, muted = false;
  function beep(f, d, type) { if (muted) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(); o.type = type || "square"; o.frequency.value = f; g.gain.value = .045; g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + d); o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + d); } catch (e) { /* no audio */ } }
  const sfx = { ok: () => { beep(660, .07); setTimeout(() => beep(990, .1), 70); }, no: () => beep(140, .25, "sawtooth"), tap: () => beep(420, .05, "triangle"), swoosh: () => beep(240, .08, "sine"), gavel: () => { beep(110, .08, "triangle"); setTimeout(() => beep(110, .08, "triangle"), 140); } };

  // A framed game shell: top bar + stage. Returns handles; cleans its key listener once the root leaves the page.
  function shell(root, theme, label) {
    root.innerHTML = `<div class="sim ${theme}"><div class="sim-top"><span class="sim-lbl"></span><span class="sim-stat"></span><button class="sim-mute" aria-label="Sound">♪</button></div><div class="sim-main"></div></div>`;
    const S = { root, main: root.querySelector(".sim-main"), keyFn: null };
    root.querySelector(".sim-mute").classList.toggle("off", muted);
    root.querySelector(".sim-mute").onclick = (e) => { muted = !muted; e.currentTarget.classList.toggle("off", muted); };
    const onKey = (e) => { if (!root.isConnected) { document.removeEventListener("keydown", onKey); return; } if (S.keyFn) S.keyFn(e); };
    document.addEventListener("keydown", onKey);
    S.label = (t) => { root.querySelector(".sim-lbl").textContent = t; };
    S.stat = (h) => { root.querySelector(".sim-stat").innerHTML = h; };
    S.label(label || "");
    S.talk = (host, html, btns) => {
      S.main.innerHTML = `<div class="gd-talk"><div class="gd-boss">${host.svg}</div><div class="gd-bubble"><div class="gd-who">${E(host.name)}</div>${html}<div class="gd-row">${btns.map((b, k) => `<button class="btn ${k ? "ghost" : ""}" data-k="${k}">${b[0]}</button>`).join("")}</div></div></div>`;
      S.main.querySelectorAll(".gd-row button").forEach((b) => b.onclick = btns[+b.dataset.k][1]);
      S.main.querySelector(".gd-row button").focus({ preventScroll: true });
      S.keyFn = (e) => { if (e.key === "Enter" && (!document.activeElement || document.activeElement.tagName !== "BUTTON")) btns[0][1](); };
    };
    S.drill = (cfg) => window.DeskGame.mount(root, () => {}, null, cfg);
    return S;
  }
  const stars = (n, max) => `<span class="sim-stars">${"★".repeat(n)}<s>${"☆".repeat(max - n)}</s></span>`;
  window.KIT = { E, shuffle, clamp, sfx, shell, stars };
})();
