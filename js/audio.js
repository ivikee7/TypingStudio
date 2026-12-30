/* TypingStudio — Web Audio API Synthesized Sound Engine (zero external files) */
window.KP = window.KP || {};

KP.Audio = (function () {
  let ctx = null;
  let noiseBuffer = null;

  function ensureContext() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    if (!noiseBuffer && ctx) {
      const len = Math.floor(ctx.sampleRate * 0.08);
      noiseBuffer = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    }
    return ctx;
  }

  function playKey(profile, volume, isSpace, isBackspace) {
    if (!profile || profile === "off" || volume <= 0) return;
    const ac = ensureContext();
    if (!ac) return;

    const now = ac.currentTime;
    const gainLevel = Math.min(1, Math.max(0, volume));
    const jitter = 0.94 + Math.random() * 0.12;

    if (profile === "click") {
      // Crisp mechanical tactile click
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = "triangle";
      const baseFreq = isSpace ? 170 : isBackspace ? 210 : 280;
      osc.frequency.setValueAtTime(baseFreq * jitter, now);
      osc.frequency.exponentialRampToValueAtTime(65, now + 0.045);
      g.gain.setValueAtTime(gainLevel * 0.28, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      osc.connect(g);
      g.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.05);

      if (noiseBuffer) {
        const src = ac.createBufferSource();
        src.buffer = noiseBuffer;
        const filter = ac.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime((isSpace ? 1900 : 3200) * jitter, now);
        filter.Q.value = 1.8;
        const ng = ac.createGain();
        ng.gain.setValueAtTime(gainLevel * 0.22, now);
        ng.gain.exponentialRampToValueAtTime(0.001, now + 0.02);
        src.connect(filter);
        filter.connect(ng);
        ng.connect(ac.destination);
        src.start(now);
        src.stop(now + 0.025);
      }
    } else if (profile === "thock") {
      // Deep creamy thock
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = "sine";
      const base = isSpace ? 125 : isBackspace ? 145 : 168;
      osc.frequency.setValueAtTime(base * jitter, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.065);
      g.gain.setValueAtTime(gainLevel * 0.42, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.connect(g);
      g.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.075);

      if (noiseBuffer) {
        const src = ac.createBufferSource();
        src.buffer = noiseBuffer;
        const filter = ac.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime((isSpace ? 720 : 1050) * jitter, now);
        const ng = ac.createGain();
        ng.gain.setValueAtTime(gainLevel * 0.14, now);
        ng.gain.exponentialRampToValueAtTime(0.001, now + 0.032);
        src.connect(filter);
        filter.connect(ng);
        ng.connect(ac.destination);
        src.start(now);
        src.stop(now + 0.035);
      }
    } else if (profile === "typewriter") {
      if (noiseBuffer) {
        const src = ac.createBufferSource();
        src.buffer = noiseBuffer;
        const filter = ac.createBiquadFilter();
        filter.type = "highpass";
        filter.frequency.setValueAtTime((isSpace ? 1100 : 1850) * jitter, now);
        const ng = ac.createGain();
        ng.gain.setValueAtTime(gainLevel * 0.25, now);
        ng.gain.exponentialRampToValueAtTime(0.001, now + 0.028);
        src.connect(filter);
        filter.connect(ng);
        ng.connect(ac.destination);
        src.start(now);
        src.stop(now + 0.03);
      }
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime((isSpace ? 140 : 420) * jitter, now);
      osc.frequency.exponentialRampToValueAtTime(80, now + 0.018);
      g.gain.setValueAtTime(gainLevel * 0.06, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.02);
      osc.connect(g);
      g.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.024);
    } else if (profile === "tick") {
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime((isSpace ? 660 : 940) * jitter, now);
      g.gain.setValueAtTime(gainLevel * 0.08, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.02);
      osc.connect(g);
      g.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.022);
    }
  }

  function playError(enabled, volume) {
    if (!enabled || volume <= 0) return;
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(155, now);
    osc.frequency.linearRampToValueAtTime(118, now + 0.08);
    g.gain.setValueAtTime(Math.min(1, volume) * 0.14, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  function playComplete(enabled, volume, isPB) {
    if (!enabled || volume <= 0) return;
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    const notes = isPB ? [523.25, 659.25, 783.99, 1046.5] : [440, 554.37, 659.25];
    notes.forEach((freq, i) => {
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = "triangle";
      const t = now + i * 0.085;
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(Math.min(1, volume) * 0.15, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      osc.connect(g);
      g.connect(ac.destination);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  }

  return {
    playKey,
    playError,
    playComplete
  };
})();
