export function createAudio() {
  let ctx = null;
  let master = null;
  let muted = false;
  let noiseBuf = null;

  function ensure() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : 0.5;
      master.connect(ctx.destination);
    } catch (err) {
      ctx = null;
      master = null;
    }
    return ctx;
  }

  function getNoise() {
    if (noiseBuf) return noiseBuf;
    const len = Math.floor(ctx.sampleRate * 0.6);
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    let seed = 12345;
    for (let i = 0; i < len; i++) {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      d[i] = seed / 0x3fffffff - 1;
    }
    return noiseBuf;
  }

  function tone(freq, dur, opts = {}) {
    const { type = 'sine', vol = 0.2, to = null, delay = 0, attack = 0.005 } = opts;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (to) osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  function noise(dur, opts = {}) {
    const { vol = 0.2, freq = 1200, q = 0.8, type = 'bandpass', delay = 0, to = null } = opts;
    const t0 = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = getNoise();
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(freq, t0);
    f.Q.value = q;
    if (to) f.frequency.exponentialRampToValueAtTime(Math.max(40, to), t0 + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f);
    f.connect(g);
    g.connect(master);
    src.start(t0);
    src.stop(t0 + dur + 0.02);
  }

  const sounds = {
    step: () => noise(0.07, { vol: 0.1, freq: 260, q: 0.7, type: 'lowpass' }),
    stepSoft: () => noise(0.06, { vol: 0.05, freq: 420, q: 0.6, type: 'lowpass' }),
    snuff: () => noise(0.18, { vol: 0.16, freq: 900, to: 220, q: 0.9 }),
    bell: () => {
      tone(880, 0.9, { vol: 0.16, type: 'sine' });
      tone(1320, 0.7, { vol: 0.08, type: 'sine', delay: 0.02 });
      tone(1760, 0.5, { vol: 0.05, type: 'triangle', delay: 0.04 });
    },
    toss: () => noise(0.12, { vol: 0.1, freq: 1800, to: 3200, q: 1.2 }),
    clatter: () => {
      tone(240, 0.08, { vol: 0.18, type: 'square', to: 150 });
      tone(320, 0.06, { vol: 0.14, type: 'square', to: 180, delay: 0.07 });
      noise(0.06, { vol: 0.12, freq: 1400, q: 1 });
    },
    lint: () => noise(0.22, { vol: 0.1, freq: 700, to: 300, q: 0.5, type: 'lowpass' }),
    pickup: () => {
      tone(660, 0.12, { vol: 0.14, type: 'triangle' });
      tone(990, 0.16, { vol: 0.12, type: 'triangle', delay: 0.07 });
    },
    coin: () => {
      tone(1180, 0.09, { vol: 0.12, type: 'square' });
      tone(1560, 0.14, { vol: 0.1, type: 'square', delay: 0.06 });
    },
    alert: () => {
      tone(330, 0.16, { vol: 0.16, type: 'sawtooth', to: 440 });
      tone(440, 0.22, { vol: 0.14, type: 'sawtooth', delay: 0.14, to: 520 });
    },
    caught: () => {
      tone(440, 0.25, { vol: 0.2, type: 'sawtooth', to: 330 });
      tone(330, 0.35, { vol: 0.18, type: 'sawtooth', delay: 0.22, to: 180 });
      tone(180, 0.5, { vol: 0.16, type: 'sawtooth', delay: 0.5, to: 90 });
    },
    complete: () => {
      [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.3, { vol: 0.14, type: 'triangle', delay: i * 0.11 }));
    },
    door: () => {
      noise(0.25, { vol: 0.1, freq: 320, to: 180, q: 2.2 });
      tone(140, 0.2, { vol: 0.08, type: 'triangle', to: 100 });
    },
    lock: () => {
      tone(900, 0.05, { vol: 0.12, type: 'square' });
      tone(1300, 0.07, { vol: 0.1, type: 'square', delay: 0.07 });
    },
    sluice: () => {
      noise(0.5, { vol: 0.12, freq: 500, to: 900, q: 0.6 });
      tone(784, 0.3, { vol: 0.1, type: 'sine', delay: 0.25 });
      tone(1047, 0.4, { vol: 0.1, type: 'sine', delay: 0.35 });
    },
    eye: () => {
      tone(1480, 0.12, { vol: 0.12, type: 'sine' });
      tone(1480, 0.12, { vol: 0.1, type: 'sine', delay: 0.16 });
    },
    buy: () => {
      tone(988, 0.08, { vol: 0.12, type: 'triangle' });
      tone(1318, 0.12, { vol: 0.12, type: 'triangle', delay: 0.07 });
    },
    click: () => tone(520, 0.04, { vol: 0.08, type: 'triangle' }),
  };

  return {
    unlock() {
      const c = ensure();
      if (c && c.state === 'suspended') c.resume().catch(() => {});
    },
    play(name) {
      if (muted) return;
      const c = ensure();
      if (!c || c.state !== 'running') return;
      const fn = sounds[name];
      if (fn) {
        try {
          fn();
        } catch (err) {
          // Audio is best-effort; a failed cue never blocks play.
        }
      }
    },
    setMuted(v) {
      muted = !!v;
      if (master) master.gain.value = muted ? 0 : 0.5;
    },
    get muted() {
      return muted;
    },
  };
}
