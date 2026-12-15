// Screenshot staging (?shot=cover|market|fogbell|complete): fixed scenes,
// fixed finds, fixed clock, so every render shows the game at its densest.
import { startScene, completeScene, MODES, COMBO_WINDOW_MS } from "./state.js";
import { TELLS } from "./scenes.js";
import { SCENES } from "./scenes.js";

const SHOTS = {
  harbour: { scene: 0, found: 5, score: 640, streak: 3, hintsLeft: 3, timeLeft: 121,
    totalFound: 5, wrong: 1, message: "Found: red stripes on the big sail  (+150)" },
  pools: { scene: 6, found: 6, score: 3980, streak: 4, combo: 3, mode: "watch",
    hintsLeft: 2, timeLeft: 64, totalFound: 66, wrong: 3, hint: true,
    message: "Found: the starfish turned teal  (+300) COMBO x1.5",
    priorStars: [3, 2, 3, 2, 3, 2] },
  ferry: { scene: 7, found: 6, score: 4520, streak: 4, combo: 3, mode: "watch",
    hintsLeft: 2, timeLeft: 58, totalFound: 76, wrong: 3, hint: true,
    message: "Found: the funnel band turned teal  (+300) COMBO x1.5",
    priorStars: [3, 2, 3, 2, 3, 2, 3] },
  dawn: { scene: 11, found: 7, score: 7980, streak: 6, combo: 5, mode: "watch",
    hintsLeft: 1, timeLeft: 31, totalFound: 117, wrong: 4, hint: true,
    message: "Found: a rainbow band vanished  (+400) COMBO x2.0",
    priorStars: [3, 2, 3, 2, 3, 2, 3, 2, 3, 2, 3] },
  // Cover: regatta day in BLITZ, 7 ringed, 3 still hiding, hint live, combo hot.
  cover: { scene: 9, found: 7, score: 5840, streak: 6, combo: 5, mode: "blitz",
    hintsLeft: 0, timeLeft: 34, totalFound: 97, wrong: 3, hint: true,
    message: "Found: stripes appeared on the lead sail  (+600) COMBO x2.0",
    priorStars: [3, 2, 3, 2, 3, 2, 3, 2, 3] },
  // Night market in HARDCORE: no hints, score x3, combo building.
  market: { scene: 1, found: 6, score: 3210, streak: 4, combo: 4, mode: "hardcore",
    hintsLeft: 0, timeLeft: 71, totalFound: 16, wrong: 1,
    message: "Found: Sable is on the bread stall  (+1313) COMBO x1.75",
    priorStars: [3] },
  // Fog bell late hunt, 8 ringed, 2 remain, bell already caught gold.
  fogbell: { scene: 10, found: 8, score: 6920, streak: 5, combo: 3, mode: "watch",
    hintsLeft: 1, timeLeft: 27, totalFound: 108, wrong: 4, hint: true,
    message: "Found: the fog bell turned gold  (+300) COMBO x1.5",
    priorStars: [3, 2, 3, 2, 3, 2, 3, 2, 3, 2] },
  // Chandlery just cleared: stamp, stars, tell earned.
  complete: { scene: 8, found: 10, score: 7415, streak: 6, combo: 4, mode: "watch",
    hintsLeft: 2, timeLeft: 43, totalFound: 90, wrong: 2, complete: true,
    message: "Scene clear! Time bonus +215. Tell 9: rope fibres on her whiskers betray the chandlery.",
    priorStars: [3, 2, 3, 2, 3, 2, 3, 2] },
};
export function applyShot(state, name, now) {
  const shot = SHOTS[name];
  if (!shot) return false;
  if (shot.mode) state.mode = shot.mode;
  startScene(state, shot.scene, now);
  state.sceneScores = (shot.priorStars || []).map((stars, i) => ({
    scene: SCENES[i].name, index: i, timeBonus: 200, left: 40, stars, tell: TELLS[i],
  }));
  const sceneDiffs = SCENES[state.sceneIndex].diffs;
  state.found = new Set(sceneDiffs.slice(0, shot.found).map((d) => d.id));
  state.score = shot.score; state.streak = shot.streak;
  state.bestStreak = Math.max(shot.streak, 5);
  state.combo = shot.combo || 0;
  state.bestCombo = Math.max(state.combo, 4);
  state.comboUntil = now + COMBO_WINDOW_MS * 0.72;
  state.hintsLeft = shot.hintsLeft;
  state.hintsUsed = Math.max(0, (MODES[state.mode]?.hints ?? 3) - shot.hintsLeft);
  state.hintsThisScene = state.hintsUsed; state.wrongThisScene = shot.wrong;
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
