// Rendering: HUD counters, the two pictures, found rings, Sable's mood,
// scene-complete stamp and the win screen. Canvas is 1280x720.
import { SCENES, TOTAL_DIFFERENCES, TELLS } from "./scenes.js";
import { sceneOf, remaining, sableMood, modeOf, comboMul, COMBO_WINDOW_MS } from "./state.js";
import { cat, keeper, lantern, roundRect } from "./props.js";
import { ambientDetail } from "./detail.js";

export const PANEL_L = { x: 28, y: 96, w: 600, h: 500 };
export const PANEL_R = { x: 652, y: 96, w: 600, h: 500 };
export const BUTTONS = [
  { id: "hint", x: 902, y: 640, w: 112, h: 46, label: "HINT (H)" },
  { id: "pause", x: 1026, y: 640, w: 104, h: 46, label: "PAUSE (P)" },
  { id: "restart", x: 1142, y: 640, w: 110, h: 46, label: "RETRY (R)" },
  { id: "help", x: 902, y: 604, w: 112, h: 30, label: "HOW TO PLAY" },
  { id: "mute", x: 1026, y: 604, w: 104, h: 30, label: "SOUND (M)" },
  { id: "next", x: 1142, y: 604, w: 110, h: 30, label: "NEXT ▸" },
  { id: "mode-watch", x: 712, y: 612, w: 172, h: 22, label: "1 · WATCH — 3 hints" },
  { id: "mode-blitz", x: 712, y: 638, w: 172, h: 22, label: "2 · BLITZ — half time, x2" },
  { id: "mode-hardcore", x: 712, y: 664, w: 172, h: 22, label: "3 · HARDCORE — no hints, x3" },
];
const GOLD = "#ffd873", CREAM = "#fff3cf", TEAL = "#7ad0c9", RED = "#ff7a59";

function pill(ctx, x, y, w, label, value, colour = CREAM, big = false) {
  ctx.fillStyle = "rgba(16,24,46,0.88)";
  roundRect(ctx, x, y, w, 58, 10); ctx.fill();
  ctx.strokeStyle = "rgba(255,216,115,0.45)"; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = "#a8b6d4"; ctx.font = "bold 13px Georgia"; ctx.textAlign = "center";
  ctx.fillText(label, x + w / 2, y + 19);
  ctx.fillStyle = colour; ctx.font = `bold ${big ? 30 : 26}px Georgia`;
  ctx.fillText(value, x + w / 2, y + 49);
}
function fmtTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
function drawHud(ctx, state) {
  ctx.fillStyle = "#0b1226"; ctx.fillRect(0, 0, 1280, 88);
  ctx.fillStyle = GOLD; ctx.font = "bold 30px Georgia"; ctx.textAlign = "left";
  ctx.fillText("EMBER LOOKOUT", 28, 38);
  ctx.fillStyle = "#c9d4e8"; ctx.font = "bold 16px Georgia";
  ctx.fillText(`${sceneOf(state).name}  ·  ${TOTAL_DIFFERENCES} differences · ${SCENES.length} scenes · ${modeOf(state).label}`, 28, 66);
  const scene = sceneOf(state);
  pill(ctx, 560, 14, 118, "FOUND", `${state.found.size}/${scene.diffs.length}`, TEAL, true);
  pill(ctx, 688, 14, 138, "REMAINING", `${remaining(state)}`, GOLD, true);
  pill(ctx, 836, 14, 118, "SCORE", `${state.score}`);
  const low = state.timeLeft < 30 && state.phase === "playing";
  pill(ctx, 964, 14, 104, "TIME", fmtTime(state.timeLeft), low ? RED : CREAM, true);
  const maxHints = Math.max(1, modeOf(state).hints);
  pill(ctx, 1078, 14, 82, "HINTS",
    state.mode === "hardcore" ? "NONE" : "●".repeat(state.hintsLeft) + "○".repeat(Math.max(0, maxHints - state.hintsLeft)),
    state.mode === "hardcore" ? RED : GOLD);
  const mul = comboMul(state, performance.now());
  pill(ctx, 1170, 14, 82, "COMBO", state.combo >= 2 ? `x${mul.toFixed(2).replace(/0$/, "")}` : `${state.streak}×`,
    state.combo >= 3 ? GOLD : CREAM);
  if (state.combo >= 2 && performance.now() < state.comboUntil) {
    const frac = (state.comboUntil - performance.now()) / COMBO_WINDOW_MS;
    ctx.fillStyle = GOLD; ctx.fillRect(1170, 76, 82 * frac, 4);
  }
  if (low) { // time pressure you can feel: a draining lantern bar
    ctx.fillStyle = RED; ctx.fillRect(0, 84, 1280 * (state.timeLeft / 30), 4);
  }
}
function drawPanel(ctx, state, panel, variant, now) {
  ctx.save();
  roundRect(ctx, panel.x, panel.y, panel.w, panel.h, 12); ctx.clip();
  ctx.translate(panel.x, panel.y);
  sceneOf(state).draw(ctx, variant);
  ambientDetail(ctx, sceneOf(state).id);
  // found rings on both pictures
  let n = 0;
  for (const diff of sceneOf(state).diffs) {
    if (!state.found.has(diff.id)) continue;
    n += 1;
    ctx.strokeStyle = GOLD; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.arc(diff.x, diff.y, diff.r + 4, 0, 7); ctx.stroke();
    ctx.strokeStyle = "rgba(16,24,46,0.85)"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(diff.x, diff.y, diff.r + 9, 0, 7); ctx.stroke();
    ctx.fillStyle = GOLD;
    ctx.beginPath(); ctx.arc(diff.x + diff.r + 2, diff.y - diff.r - 2, 13, 0, 7); ctx.fill();
    ctx.strokeStyle = "#10182e"; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = "#10182e"; ctx.font = "bold 15px Georgia"; ctx.textAlign = "center";
    ctx.fillText(`${n}`, diff.x + diff.r + 2, diff.y - diff.r + 3);
  }
  if (state.hintId) { // Mara's hint ring pulses on the unfound change
    const diff = sceneOf(state).diffs.find((d) => d.id === state.hintId);
    if (diff) {
      const pulse = diff.r + 12 + Math.sin(now / 160) * 7;
      ctx.strokeStyle = TEAL; ctx.lineWidth = 5;
      ctx.setLineDash([12, 8]);
      ctx.beginPath(); ctx.arc(diff.x, diff.y, pulse, 0, 7); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = TEAL; ctx.font = "bold 17px Georgia"; ctx.textAlign = "center";
      ctx.fillText("HINT", diff.x, diff.y - pulse - 8);
    }
  }
  for (const p of state.particles) {
    ctx.globalAlpha = Math.max(0, p.life / 0.75);
    ctx.fillStyle = p.colour;
    ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.restore();
  ctx.strokeStyle = "rgba(255,216,115,0.65)"; ctx.lineWidth = 2.4;
  roundRect(ctx, panel.x, panel.y, panel.w, panel.h, 12); ctx.stroke();
}
function drawPanelLabels(ctx) {
  for (const [panel, text] of [[PANEL_L, "BEFORE — Mara"], [PANEL_R, "AFTER — Sable"]]) {
    ctx.fillStyle = "rgba(11,18,38,0.88)";
    roundRect(ctx, panel.x + 12, panel.y + panel.h - 42, 176, 32, 8); ctx.fill();
    ctx.strokeStyle = "rgba(255,216,115,0.5)"; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = CREAM; ctx.font = "bold 16px Georgia"; ctx.textAlign = "center";
    ctx.fillText(text, panel.x + 100, panel.y + panel.h - 20);
  }
}
function drawCursor(ctx, state) {
  const spots = state.hover ? [state.hover] : [state.cursor];
  for (const spot of spots) {
    for (const panel of [PANEL_L, PANEL_R]) {
      const x = panel.x + spot.x, y = panel.y + spot.y;
      ctx.strokeStyle = "rgba(255,243,207,0.95)"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(x, y, 17, 0, 7); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x - 24, y); ctx.lineTo(x - 8, y); ctx.moveTo(x + 8, y); ctx.lineTo(x + 24, y);
      ctx.moveTo(x, y - 24); ctx.lineTo(x, y - 8); ctx.moveTo(x, y + 8); ctx.lineTo(x, y + 24);
      ctx.stroke();
    }
  }
  for (const mark of state.marks) {
    const panel = mark.panel === 1 ? PANEL_R : PANEL_L;
    const x = panel.x + mark.x, y = panel.y + mark.y;
    ctx.strokeStyle = RED; ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x - 14, y - 14); ctx.lineTo(x + 14, y + 14);
    ctx.moveTo(x + 14, y - 14); ctx.lineTo(x - 14, y + 14); ctx.stroke();
  }
}
function drawBottom(ctx, state, now, ui) {
  ctx.fillStyle = "#0b1226"; ctx.fillRect(0, 600, 1280, 120);
  keeper(ctx, 58, 652, 0.92, "#b8452e");
  cat(ctx, 128, 668, 1.05, sableMood(state));
  ctx.fillStyle = "#a8b6d4"; ctx.font = "bold 12px Georgia"; ctx.textAlign = "left";
  ctx.fillText("MARA", 34, 706);
  ctx.fillText(`SABLE · ${sableMood(state).toUpperCase()}`, 92, 706);
  const talking = now < state.messageUntil && state.message;
  ctx.fillStyle = "rgba(28,40,74,0.95)";
  roundRect(ctx, 196, 612, 504, 80, 12); ctx.fill();
  ctx.strokeStyle = "rgba(255,216,115,0.4)"; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = CREAM; ctx.font = "bold 19px Georgia"; ctx.textAlign = "left";
  wrapText(ctx, talking ? state.message : sceneOf(state).line, 216, 640, 468, 24);
  // scene progress dots
  SCENES.forEach((scene, i) => {
    const x = 216 + i * 31, y = 704;
    const cleared = state.sceneScores.some((r) => r.index === i);
    ctx.fillStyle = cleared ? TEAL : i === state.sceneIndex ? GOLD : "#33406e";
    ctx.beginPath(); ctx.arc(x, y, 10, 0, 7); ctx.fill();
    ctx.fillStyle = "#10182e"; ctx.font = "bold 11px Georgia"; ctx.textAlign = "center";
    ctx.fillText(`${i + 1}`, x, y + 4);
    void scene;
  });
  ctx.fillStyle = "#a8b6d4"; ctx.font = "bold 13px Georgia"; ctx.textAlign = "left";
  const clicks = state.totalFound + state.wrong;
  const accuracy = clicks ? Math.round((state.totalFound / clicks) * 100) : 100;
  ctx.fillText(`FOUND ${state.totalFound}/${TOTAL_DIFFERENCES} · ACC ${accuracy}% · TELLS ${state.sceneScores.length}/12 (G)`, 578, 708);
  for (const btn of BUTTONS) {
    const active = (btn.id === "next" && state.phase === "complete") ||
      (btn.id === "hint" && state.hintsLeft > 0 && state.phase === "playing") ||
      btn.id === `mode-${state.mode}`;
    ctx.fillStyle = active ? "#7a4a1c" : "rgba(28,40,74,0.95)";
    roundRect(ctx, btn.x, btn.y, btn.w, btn.h, 9); ctx.fill();
    ctx.strokeStyle = active ? GOLD : "rgba(168,182,212,0.45)"; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.fillStyle = btn.id === "mute" && ui.muted ? RED : CREAM;
    ctx.font = `bold ${btn.h > 40 ? 17 : btn.h < 28 ? 11 : 14}px Georgia`; ctx.textAlign = "center";
    ctx.fillText(btn.id === "mute" && ui.muted ? "MUTED (M)" : btn.label,
      btn.x + btn.w / 2, btn.y + btn.h / 2 + 6);
  }
  lantern(ctx, 694, 652, 0.7, "#ffb84d", state.phase === "playing");
}
function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "", yy = y;
  for (const word of words) {
    if (ctx.measureText(`${line} ${word}`).width > maxWidth && line) {
      ctx.fillText(line, x, yy); line = word; yy += lineHeight;
    } else line = line ? `${line} ${word}` : word;
  }
  ctx.fillText(line, x, yy);
}
function overlay(ctx, title, lines, stampColour = GOLD) {
  ctx.fillStyle = "rgba(5,8,18,0.62)"; ctx.fillRect(0, 88, 1280, 512);
  ctx.save();
  ctx.translate(640, 344); ctx.rotate(-0.045);
  ctx.fillStyle = "rgba(16,24,46,0.96)";
  roundRect(ctx, -330, -150, 660, 300, 18); ctx.fill();
  ctx.strokeStyle = stampColour; ctx.lineWidth = 4; ctx.stroke();
  ctx.strokeStyle = "rgba(255,243,207,0.35)"; ctx.lineWidth = 1.6;
  roundRect(ctx, -314, -134, 628, 268, 14); ctx.stroke();
  ctx.fillStyle = stampColour; ctx.font = "bold 46px Georgia"; ctx.textAlign = "center";
  ctx.fillText(title, 0, -78);
  ctx.fillStyle = CREAM; ctx.font = "bold 23px Georgia";
  lines.forEach((line, i) => ctx.fillText(line, 0, -28 + i * 36));
  ctx.restore();
}
export function draw(ctx, state, now, ui) {
  ctx.fillStyle = "#05080f"; ctx.fillRect(0, 0, 1280, 720);
  const shake = now < state.shakeUntil ? Math.sin(now / 18) * 5 : 0;
  ctx.save(); ctx.translate(shake, 0);
  drawPanel(ctx, state, PANEL_L, new Set(), now);
  drawPanel(ctx, state, PANEL_R, new Set(sceneOf(state).diffs.map((d) => d.id)), now);
  ctx.restore();
  drawPanelLabels(ctx);
  if (state.phase === "playing") drawCursor(ctx, state);
  drawHud(ctx, state);
  drawBottom(ctx, state, now, ui);
  if (state.phase === "complete") {
    const last = state.sceneScores[state.sceneScores.length - 1];
    const stars = "★★★☆☆☆".slice(3 - (last ? last.stars : 1), 6 - (last ? last.stars : 1));
    overlay(ctx, `SCENE CLEAR ${stars}`, [
      `${sceneOf(state).name} — all 10 changes found`,
      `Time left ${last ? last.left : 0}s · time bonus +${last ? last.timeBonus : 0} · ${modeOf(state).label}`,
      `Score ${state.score} · tells ${state.sceneScores.length}/12 · wrong ${state.wrong}`,
      "Press N or NEXT for the next watch ▸  ·  G casebook",
    ], TEAL);
  } else if (state.phase === "win") {
    const totalStars = state.sceneScores.reduce((n, r) => n + r.stars, 0);
    overlay(ctx, "DAWN BREAKS ✦", [
      `All ${TOTAL_DIFFERENCES} changes found across ${SCENES.length} scenes (${modeOf(state).label})`,
      `Final score ${state.score} · best combo ${state.bestCombo} · stars ${totalStars}/36`,
      `Hints used ${state.hintsUsed} · wrong clicks ${state.wrong} · tells 12/12`,
      "Sable is caught. She regrets nothing. Press R to play again",
    ], GOLD);
  } else if (state.phase === "over") {
    overlay(ctx, "THE LIGHT DIES", [
      `${remaining(state)} changes still hiding in ${sceneOf(state).name}`,
      `Score ${state.score} · found ${state.totalFound}/${TOTAL_DIFFERENCES} in all`,
      "Press R to retry this scene",
    ], RED);
  } else if (state.phase === "paused") {
    overlay(ctx, "PAUSED", ["The lantern waits. Press P to keep hunting."], CREAM);
  }
  if (ui.gallery) drawCasebook(ctx, state, ui);
  if (ui.help) {
    overlay(ctx, "HOW TO PLAY", [
      `Sable changed 10 things a scene: ${TOTAL_DIFFERENCES} across ${SCENES.length} watches.`,
      "Click a change in EITHER picture. Chain finds in 8s for COMBO x2.0.",
      "1 WATCH 3 hints · 2 BLITZ half time, score x2 · 3 HARDCORE no hints, x3.",
      "H hint (-150) · G casebook of 12 tells · Arrows+Enter · Tab · P pause",
    ], TEAL);
  }
}

function drawCasebook(ctx, state, ui) {
  ctx.fillStyle = "rgba(5,8,18,0.78)"; ctx.fillRect(0, 88, 1280, 512);
  ctx.fillStyle = "rgba(16,24,46,0.97)";
  roundRect(ctx, 190, 116, 900, 456, 18); ctx.fill();
  ctx.strokeStyle = GOLD; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = GOLD; ctx.font = "bold 34px Georgia"; ctx.textAlign = "center";
  ctx.fillText("SABLE'S CASEBOOK", 640, 162);
  const totalStars = state.sceneScores.reduce((n, r) => n + r.stars, 0);
  ctx.fillStyle = CREAM; ctx.font = "bold 18px Georgia";
  ctx.fillText(`tells ${state.sceneScores.length}/12 · stars ${totalStars}/36 · ${modeOf(state).label}` +
    (ui.best ? ` · best score ${ui.best}` : ""), 640, 190);
  SCENES.forEach((scene, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 236 + col * 452, y = 232 + row * 54;
    const rec = state.sceneScores.find((r) => r.index === i);
    ctx.textAlign = "left";
    ctx.fillStyle = rec ? TEAL : i === state.sceneIndex ? GOLD : "#5a6480";
    ctx.font = "bold 16px Georgia";
    ctx.fillText(scene.name, x, y);
    ctx.fillStyle = rec ? GOLD : "#5a6480"; ctx.font = "bold 15px Georgia";
    ctx.fillText(rec ? "★★★☆☆☆".slice(3 - rec.stars, 6 - rec.stars) : "☆☆☆", x + 196, y);
    ctx.fillStyle = rec ? "#c9d4e8" : "#46527a"; ctx.font = "13px Georgia";
    const tell = rec ? TELLS[i].replace(/^Tell \d+: /, "") : "tell still hidden — clear the scene";
    ctx.fillText(tell.length > 52 ? `${tell.slice(0, 51)}…` : tell, x, y + 20);
  });
  ctx.fillStyle = "#a8b6d4"; ctx.font = "bold 15px Georgia"; ctx.textAlign = "center";
  ctx.fillText("Press G to close · 1/2/3 switch mode (restarts the run)", 640, 552);
}
