// Tiny WebAudio synth: every sound is a few oscillators, no audio files.
// A found difference chimes up a pentatonic ladder as your streak grows;
// a wrong click thuds; the win screen plays a little festival arpeggio.

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensure();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const env = ac.createGain();
  const t0 = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  env.gain.setValueAtTime(0, t0);
  env.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(env).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

const LADDER = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];

export const sfx = {
  get muted() { return muted; },
  toggleMute() { muted = !muted; return muted; },
  found(streak) {
    const base = LADDER[Math.min(streak, LADDER.length - 1)];
    tone(base, 0, 0.34, 'sine', 0.2);
    tone(base * 1.5, 0.07, 0.3, 'triangle', 0.13);
    tone(base * 2, 0.14, 0.36, 'sine', 0.1);
  },
  wrong() {
    tone(146.83, 0, 0.22, 'square', 0.07);
    tone(110, 0.05, 0.26, 'triangle', 0.12);
  },
  hint() {
    tone(1567.98, 0, 0.2, 'sine', 0.1);
    tone(2093, 0.09, 0.26, 'sine', 0.08);
  },
  tick() { tone(1046.5, 0, 0.07, 'sine', 0.05); },
  click() { tone(740, 0, 0.08, 'triangle', 0.08); },
  win() {
    [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.51].forEach((f, i) => {
      tone(f, i * 0.13, 0.42, 'triangle', 0.16);
    });
  },
  lose() {
    [392, 329.63, 261.63].forEach((f, i) => tone(f, i * 0.18, 0.4, 'triangle', 0.13));
  },
};
