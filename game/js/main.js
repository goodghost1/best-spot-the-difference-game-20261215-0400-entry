// EMBER LOOKOUT entry point: wires state, rendering, input and sound.
// Mara keeps the harbour light; Sable changes ten things in each of the
// 12 scenes. Keys 1/2/3 switch WATCH/BLITZ/HARDCORE, G opens the casebook.
import { newRun, startScene, clickPanel, useHint, tick, remaining } from "./state.js";
import { draw } from "./render.js";
import { panelAt, buttonAt, canvasPoint, moveCursor } from "./input.js";
import { applyShot, shotName } from "./autopilot.js";
import { soundFound, soundWrong, soundHint, soundClear, soundOver, toggleMute } from "./audio.js";
import { SCENES } from "./scenes.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const status = document.getElementById("status");
const state = newRun();
const ui = { help: false, muted: false, gallery: false, best: 0 };
try { ui.best = Number(localStorage.getItem("ember-lookout-best")) || 0; } catch { /* private mode */ }
const shot = shotName(location.search);
const staged = shot ? applyShot(state, shot, performance.now()) : false;
if (!staged) startScene(state, 0, performance.now());

function announce() {
  status.textContent = `${SCENES[state.sceneIndex].name} (${state.mode}): found ${state.found.size} of ${SCENES[state.sceneIndex].diffs.length}, ` +
    `${remaining(state)} remaining, score ${state.score}, ${Math.ceil(state.timeLeft)} seconds left.`;
}
function press(id, now) {
  if (id === "hint") { if (useHint(state, now)) soundHint(); }
  else if (id === "pause") {
    if (state.phase === "playing") state.phase = "paused";
    else if (state.phase === "paused") state.phase = "playing";
  } else if (id === "restart") retry(now);
  else if (id.startsWith("mode-")) switchMode(id.slice(5), now);
  else if (id === "help") ui.help = !ui.help;
  else if (id === "mute") ui.muted = toggleMute();
  else if (id === "next") nextScene(now);
  announce();
}
function switchMode(modeId, now) {
  Object.assign(state, newRun(modeId));
  startScene(state, 0, now);
  state.message = `${modeId.toUpperCase()} mode: 12 scenes, 120 differences. Sable approves.`;
  state.messageUntil = now + 4200;
  announce();
}
function retry(now) {
  if (state.phase === "win") { Object.assign(state, newRun(state.mode)); startScene(state, 0, now); }
  else {
    state.totalFound -= state.found.size;
    startScene(state, state.sceneIndex, now);
  }
}
function nextScene(now) {
  if (state.phase === "complete" && state.sceneIndex < SCENES.length - 1) {
    startScene(state, state.sceneIndex + 1, now);
  }
}
function markAt(x, y, panel, now) {
  const before = state.phase;
  const result = clickPanel(state, x, y, now, panel);
  if (result === "found") {
    if (state.phase === "complete" || state.phase === "win") soundClear();
    else soundFound(state.streak);
    if (state.phase === "complete" || state.phase === "win") {
      ui.best = Math.max(ui.best, state.score);
      try { localStorage.setItem("ember-lookout-best", String(ui.best)); } catch { /* ignore */ }
    }
  } else if (result === "wrong") {
    soundWrong();
    if (state.phase === "over" && before === "playing") soundOver();
  }
  announce();
}
canvas.addEventListener("pointermove", (event) => {
  const point = canvasPoint(canvas, event);
  const hit = panelAt(point.x, point.y);
  state.hover = hit ? { panel: hit.panel, x: hit.x, y: hit.y } : null;
  if (hit) state.cursor = { panel: hit.panel, x: hit.x, y: hit.y };
});
canvas.addEventListener("pointerdown", (event) => {
  const point = canvasPoint(canvas, event);
  const now = performance.now();
  const button = buttonAt(point.x, point.y);
  if (button) { press(button.id, now); return; }
  if (ui.help) { ui.help = false; return; }
  if (ui.gallery) { ui.gallery = false; return; }
  const hit = panelAt(point.x, point.y);
  if (hit) markAt(hit.x, hit.y, hit.panel, now);
});
window.addEventListener("keydown", (event) => {
  const now = performance.now();
  const key = event.key.toLowerCase();
  const step = event.shiftKey ? 28 : 12;
  if (key === "arrowleft") moveCursor(state, -step, 0);
  else if (key === "arrowright") moveCursor(state, step, 0);
  else if (key === "arrowup") moveCursor(state, 0, -step);
  else if (key === "arrowdown") moveCursor(state, 0, step);
  else if (key === "tab") { state.cursor.panel = 1 - state.cursor.panel; event.preventDefault(); }
  else if (key === "enter" || key === " ") markAt(state.cursor.x, state.cursor.y, state.cursor.panel, now);
  else if (key === "h") press("hint", now);
  else if (key === "p") press("pause", now);
  else if (key === "r") press("restart", now);
  else if (key === "m") press("mute", now);
  else if (key === "n") press("next", now);
  else if (key === "g") ui.gallery = !ui.gallery;
  else if (key === "1") switchMode("watch", now);
  else if (key === "2") switchMode("blitz", now);
  else if (key === "3") switchMode("hardcore", now);
  else if (key === "?") ui.help = !ui.help;
  else return;
  if (key.startsWith("arrow") || key === " ") event.preventDefault();
});
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!staged) tick(state, dt, now);
  else { // staged screenshots keep their fixed clock and message
    state.messageUntil = now + 60000;
    if (state.hintId) state.hintUntil = now + 60000;
    if (state.combo) state.comboUntil = now + 5760;
  }
  draw(ctx, state, now, ui);
  requestAnimationFrame(frame);
}
announce();
requestAnimationFrame(frame);
