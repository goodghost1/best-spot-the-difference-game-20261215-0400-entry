// Tiny WebAudio chimes, synthesized: no audio files, no network.
let ctx = null;
let muted = false;
export function toggleMute() { muted = !muted; return muted; }
export function isMuted() { return muted; }
function tone(freq, at, dur, type = "sine", gain = 0.16) {
  if (muted) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator(), amp = ctx.createGain();
    osc.type = type; osc.frequency.value = freq;
    amp.gain.setValueAtTime(gain, ctx.currentTime + at);
    amp.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + at + dur);
    osc.connect(amp).connect(ctx.destination);
    osc.start(ctx.currentTime + at); osc.stop(ctx.currentTime + at + dur + 0.02);
  } catch { /* sound is decoration; silence is fine */ }
}
export function soundFound(streak) {
  const base = 660 + Math.min(6, streak) * 60;
  tone(base, 0, 0.22); tone(base * 1.5, 0.09, 0.3);
}
export function soundWrong() { tone(160, 0, 0.25, "triangle", 0.14); }
export function soundHint() { tone(880, 0, 0.18); tone(1174, 0.12, 0.24); }
export function soundClear() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.42)); }
export function soundOver() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.2, 0.5, "triangle")); }
