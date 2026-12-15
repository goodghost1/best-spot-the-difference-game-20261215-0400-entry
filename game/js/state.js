// Game state and rules: 12 scenes, 10 changes each, 3 modes. WATCH is the
// full lantern timer with 3 hints; BLITZ halves the timer, doubles every
// score and leaves 1 hint; HARDCORE allows no hints at all, triples the
// score and punishes wrong clicks with 15 seconds. Finds chained inside
// the 8-second combo window raise a multiplier up to x2.0; clearing a
// scene earns stars and one of Sable's 12 tells for the casebook.
import { SCENES, TELLS } from "./scenes.js";

export const MODES = {
  watch: { id: "watch", label: "WATCH", timeMul: 1, scoreMul: 1, hints: 3,
    wrongPenalty: 5, blurb: "full timer · 3 hints · score x1" },
  blitz: { id: "blitz", label: "BLITZ", timeMul: 0.5, scoreMul: 2, hints: 1,
    wrongPenalty: 10, blurb: "half timer · 1 hint · score x2" },
  hardcore: { id: "hardcore", label: "HARDCORE", timeMul: 0.75, scoreMul: 3, hints: 0,
    wrongPenalty: 15, blurb: "no hints · wrong -15s · score x3" },
};
export const COMBO_WINDOW_MS = 8000;

export function newRun(modeId = "watch") {
  const mode = MODES[modeId] || MODES.watch;
  return {
    mode: mode.id, sceneIndex: 0, found: new Set(), score: 0,
    streak: 0, bestStreak: 0, combo: 0, bestCombo: 0, comboUntil: 0,
    hintsLeft: mode.hints, hintsUsed: 0, wrong: 0, totalFound: 0,
    wrongThisScene: 0, hintsThisScene: 0,
    timeLeft: SCENES[0].time * mode.timeMul,
    phase: "playing", // playing|complete|over|win|paused
    message: "", messageUntil: 0, hintId: null, hintUntil: 0,
    marks: [], particles: [], shakeUntil: 0, sceneScores: [],
    cursor: { panel: 0, x: 300, y: 250 }, hover: null, startedAt: 0,
  };
}
export function modeOf(state) { return MODES[state.mode] || MODES.watch; }
export function sceneOf(state) { return SCENES[state.sceneIndex]; }
export function remaining(state) { return sceneOf(state).diffs.length - state.found.size; }
export function comboMul(state, now) {
  if (!state.combo || now > state.comboUntil) return 1;
  return 1 + Math.min(4, state.combo - 1) * 0.25;
}
export function tellsEarned(state) { return state.sceneScores.length; }

export function startScene(state, index, now) {
  state.sceneIndex = index;
  state.found = new Set();
  state.timeLeft = SCENES[index].time * modeOf(state).timeMul;
  state.phase = "playing";
  state.hintId = null; state.marks = []; state.streak = 0;
  state.combo = 0; state.comboUntil = 0;
  state.wrongThisScene = 0; state.hintsThisScene = 0;
  state.message = SCENES[index].line; state.messageUntil = now + 5200;
}
export function diffAt(state, x, y) {
  // A change can be clicked in either picture; moved things accept both spots.
  for (const diff of sceneOf(state).diffs) {
    if (state.found.has(diff.id)) continue;
    const spots = diff.alt ? [diff, diff.alt] : [diff];
    for (const spot of spots) {
      const dx = x - spot.x, dy = y - spot.y;
      if (dx * dx + dy * dy <= diff.r * diff.r) return diff;
    }
  }
  return null;
}
export function clickPanel(state, x, y, now, panel = 0) {
  if (state.phase !== "playing") return "ignored";
  const diff = diffAt(state, x, y);
  if (diff) {
    state.found.add(diff.id);
    state.totalFound += 1;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.combo = now <= state.comboUntil ? state.combo + 1 : 1;
    state.comboUntil = now + COMBO_WINDOW_MS;
    state.bestCombo = Math.max(state.bestCombo, state.combo);
    const base = 100 + Math.min(100, (state.streak - 1) * 25);
    const gained = Math.round(base * comboMul(state, now) * modeOf(state).scoreMul);
    state.score += gained;
    const comboNote = state.combo >= 2 ? ` COMBO x${comboMul(state, now).toFixed(2).replace(/0$/, "")}` : "";
    state.message = `Found: ${diff.label}  (+${gained})${comboNote}`;
    state.messageUntil = now + 3400;
    if (state.hintId === diff.id) state.hintId = null;
    burst(state, diff.x, diff.y);
    if (remaining(state) === 0) completeScene(state, now);
    return "found";
  }
  const penalty = modeOf(state).wrongPenalty;
  state.wrong += 1; state.wrongThisScene += 1;
  state.streak = 0; state.combo = 0; state.comboUntil = 0;
  state.timeLeft = Math.max(0, state.timeLeft - penalty);
  state.shakeUntil = now + 320;
  state.marks.push({ x, y, panel, until: now + 650 });
  state.message = `Nothing changed there. Sable purrs.  (-${penalty}s)`;
  state.messageUntil = now + 2600;
  if (state.timeLeft <= 0) state.phase = "over";
  return "wrong";
}
export function useHint(state, now) {
  if (state.phase !== "playing") return null;
  if (state.hintsLeft <= 0) {
    state.message = state.mode === "hardcore"
      ? "Hardcore: no hints. Sable is delighted."
      : "No hints left. The lantern stays still.";
    state.messageUntil = now + 3000;
    return null;
  }
  const left = sceneOf(state).diffs.filter((d) => !state.found.has(d.id));
  if (!left.length) return null;
  const diff = left[Math.floor(Math.random() * left.length)];
  state.hintsLeft -= 1; state.hintsUsed += 1; state.hintsThisScene += 1;
  state.hintId = diff.id; state.hintUntil = now + 2600;
  state.score = Math.max(0, state.score - 150);
  state.message = "Mara's lantern swings toward a change...  (-150)";
  state.messageUntil = now + 3000;
  return diff;
}
export function sceneStars(state) {
  if (state.wrongThisScene === 0 && state.hintsThisScene === 0) return 3;
  if (state.wrongThisScene <= 3 && state.hintsThisScene <= 1) return 2;
  return 1;
}
export function completeScene(state, now) {
  const timeBonus = Math.round(state.timeLeft) * 5 * modeOf(state).scoreMul;
  state.score += timeBonus;
  const stars = sceneStars(state);
  state.sceneScores.push({ scene: sceneOf(state).name, index: state.sceneIndex,
    timeBonus, left: Math.round(state.timeLeft), stars,
    tell: TELLS[state.sceneIndex] });
  state.phase = state.sceneIndex >= SCENES.length - 1 ? "win" : "complete";
  state.message = `Scene clear! Time bonus +${timeBonus}. ${TELLS[state.sceneIndex]}`;
  state.messageUntil = now + 7000;
}
export function tick(state, dt, now) {
  if (state.phase === "playing") {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) { state.timeLeft = 0; state.phase = "over"; }
    if (state.combo && now > state.comboUntil) state.combo = 0;
  }
  state.marks = state.marks.filter((m) => m.until > now);
  for (const p of state.particles) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt; p.life -= dt; }
  state.particles = state.particles.filter((p) => p.life > 0);
  if (state.hintId && now > state.hintUntil) state.hintId = null;
}
function burst(state, x, y) {
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2, sp = 60 + (i % 5) * 26;
    state.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 40,
      life: 0.75, colour: ["#ffd873", "#ffb84d", "#7ad0c9", "#fff3cf"][i % 4] });
  }
}
export function sableMood(state) {
  const left = remaining(state);
  if (state.phase === "win") return "caught";
  if (left <= 2) return "caught";
  if (left <= 5) return "nervous";
  return sceneOf(state).mood;
}
