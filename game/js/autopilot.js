// Screenshot staging (?shot=cover|market|storm|complete): fixed scenes,
// fixed finds, fixed clock, so every render shows the game at its densest.
import { startScene, completeScene } from "./state.js";
import { SCENES } from "./scenes.js";

const SHOTS = {
  harbour: { scene: 0, found: 5, score: 640, streak: 3, hintsLeft: 3, timeLeft: 121,
    totalFound: 5, wrong: 1, message: "Found: red stripes on the big sail  (+150)" },
  dock: { scene: 3, found: 5, score: 1960, streak: 3, hintsLeft: 2, timeLeft: 88,
    totalFound: 35, wrong: 4, message: "Found: the boat hull turned green  (+150)" },
  // Cover: lantern festival late hunt, 7 ringed, 3 still hiding, hint live.
  cover: { scene: 4, found: 7, score: 2680, streak: 5, hintsLeft: 1, timeLeft: 58,
    totalFound: 47, wrong: 3, hint: true, message: "Found: stripes appeared on the boat sail  (+200)" },
  // Night market with Mara's hint ring swinging.
  market: { scene: 1, found: 5, score: 1340, streak: 3, hintsLeft: 2, timeLeft: 88,
    totalFound: 15, wrong: 2, hint: true, message: "Mara's lantern swings toward a change...  (-150)" },
  // Storm finale under time pressure, 8 ringed, 2 remain.
  storm: { scene: 5, found: 8, score: 4180, streak: 6, hintsLeft: 1, timeLeft: 24,
    totalFound: 58, wrong: 5, message: "Found: the beam swung the other way  (+200)" },
  // Lighthouse interior just cleared, stamp and score breakdown.
  complete: { scene: 2, found: 10, score: 2215, streak: 6, hintsLeft: 2, timeLeft: 63,
    totalFound: 30, wrong: 2, complete: true, message: "Scene clear! Time bonus +315." },
};
export function applyShot(state, name, now) {
  const shot = SHOTS[name];
  if (!shot) return false;
  startScene(state, shot.scene, now);
  const sceneDiffs = SCENES[state.sceneIndex].diffs;
  state.found = new Set(sceneDiffs.slice(0, shot.found).map((d) => d.id));
  state.score = shot.score; state.streak = shot.streak;
  state.bestStreak = Math.max(shot.streak, 5);
  state.hintsLeft = shot.hintsLeft; state.hintsUsed = 3 - shot.hintsLeft;
  state.timeLeft = shot.timeLeft; state.totalFound = shot.totalFound;
  state.wrong = shot.wrong; state.message = shot.message;
  state.messageUntil = now + 60000;
  state.cursor = { panel: 0, x: 300, y: 250 };
  state.hover = { panel: 1, x: 420, y: 300 };
  if (shot.hint) {
    const left = sceneDiffs.filter((d) => !state.found.has(d.id));
    state.hintId = left[1].id; state.hintUntil = now + 60000;
  }
  if (shot.complete) {
    state.phase = "playing";
    completeScene(state, now);
    state.message = shot.message; state.messageUntil = now + 60000;
  }
  return true;
}
export function shotName(search) {
  return new URLSearchParams(search).get("shot");
}
