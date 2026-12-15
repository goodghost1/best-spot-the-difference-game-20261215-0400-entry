// Game state and rules: find all 10 changes per scene before the lantern
// timer dies. Wrong clicks cost 5 seconds; hints ring one change for 150.
import { SCENES, HINTS_PER_RUN } from "./scenes.js";

export function newRun() {
  return {
    sceneIndex: 0, found: new Set(), score: 0, streak: 0, bestStreak: 0,
    hintsLeft: HINTS_PER_RUN, hintsUsed: 0, wrong: 0, totalFound: 0,
    timeLeft: SCENES[0].time, phase: "playing", // playing|complete|over|win|paused
    message: "", messageUntil: 0, hintId: null, hintUntil: 0,
    marks: [], particles: [], shakeUntil: 0, sceneScores: [],
    cursor: { panel: 0, x: 300, y: 250 }, hover: null, startedAt: 0,
  };
}
export function sceneOf(state) { return SCENES[state.sceneIndex]; }
export function remaining(state) { return sceneOf(state).diffs.length - state.found.size; }

export function startScene(state, index, now) {
  state.sceneIndex = index;
  state.found = new Set();
  state.timeLeft = SCENES[index].time;
  state.phase = "playing";
  state.hintId = null; state.marks = []; state.streak = 0;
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
    const gained = 100 + Math.min(100, (state.streak - 1) * 25);
    state.score += gained;
    state.message = `Found: ${diff.label}  (+${gained})`;
    state.messageUntil = now + 3400;
    if (state.hintId === diff.id) state.hintId = null;
    burst(state, diff.x, diff.y);
    if (remaining(state) === 0) completeScene(state, now);
    return "found";
  }
  state.wrong += 1;
  state.streak = 0;
  state.timeLeft = Math.max(0, state.timeLeft - 5);
  state.shakeUntil = now + 320;
  state.marks.push({ x, y, panel, until: now + 650 });
  state.message = "Nothing changed there. Sable purrs.  (-5s)";
  state.messageUntil = now + 2600;
  if (state.timeLeft <= 0) state.phase = "over";
  return "wrong";
}
export function useHint(state, now) {
  if (state.phase !== "playing" || state.hintsLeft <= 0) return null;
  const left = sceneOf(state).diffs.filter((d) => !state.found.has(d.id));
  if (!left.length) return null;
  const diff = left[Math.floor(Math.random() * left.length)];
  state.hintsLeft -= 1; state.hintsUsed += 1;
  state.hintId = diff.id; state.hintUntil = now + 2600;
  state.score = Math.max(0, state.score - 150);
  state.message = "Mara's lantern swings toward a change...  (-150)";
  state.messageUntil = now + 3000;
  return diff;
}
export function completeScene(state, now) {
  const timeBonus = Math.round(state.timeLeft) * 5;
  state.score += timeBonus;
  state.sceneScores.push({ scene: sceneOf(state).name, timeBonus, left: Math.round(state.timeLeft) });
  state.phase = state.sceneIndex >= SCENES.length - 1 ? "win" : "complete";
  state.message = `Scene clear! Time bonus +${timeBonus}.`;
  state.messageUntil = now + 6000;
}
export function tick(state, dt, now) {
  if (state.phase === "playing") {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) { state.timeLeft = 0; state.phase = "over"; }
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
