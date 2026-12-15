// Ambient density layer: identical in both pictures, seeded per scene.
// Embers, bunting, distant birds, sky lanterns, grain and a vignette fill
// the quiet zones so every scene reads rich at contact-sheet size. Nothing
// here differs between panels, so it can never fake or hide a change.
import { makeRng, rngRange } from "./rng.js";

const SEEDS = { harbour: 701, market: 709, interior: 719, dock: 727, festival: 733, storm: 739,
  pools: 743, ferry: 751, chandlery: 757, regatta: 761, fogbell: 769, dawn: 773 };
const FLAG_COLOURS = ["#d64541", "#ffb84d", "#1f8a8c", "#7a4fd0", "#ffd873", "#ff7a59"];

function bunting(ctx, x0, y0, x1, y1, sag, count, offset) {
  ctx.strokeStyle = "rgba(10,16,34,0.8)"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1); ctx.stroke();
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * ((x0 + x1) / 2) + t * t * x1;
    const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (Math.max(y0, y1) + sag) + t * t * y1;
    ctx.fillStyle = FLAG_COLOURS[(i + offset) % FLAG_COLOURS.length];
    ctx.globalAlpha = 0.92;
    ctx.beginPath();
    ctx.moveTo(x - 11, y); ctx.lineTo(x + 11, y); ctx.lineTo(x, y + 24);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "rgba(16,24,46,0.55)"; ctx.lineWidth = 1.2; ctx.stroke();
  }
  ctx.globalAlpha = 1;
}
function birds(ctx, rng, count, yMax) {
  ctx.strokeStyle = "rgba(16,24,46,0.75)"; ctx.lineWidth = 2.2; ctx.lineCap = "round";
  for (let i = 0; i < count; i++) {
    const x = 40 + rng() * 520, y = 26 + rng() * yMax, s = rngRange(rng, 6, 11);
    ctx.beginPath();
    ctx.moveTo(x - s, y); ctx.quadraticCurveTo(x - s / 2, y - s * 0.7, x, y);
    ctx.quadraticCurveTo(x + s / 2, y - s * 0.7, x + s, y); ctx.stroke();
  }
}
function embers(ctx, rng, count) {
  for (let i = 0; i < count; i++) {
    const x = rng() * 600, y = 60 + rng() * 420, r = rngRange(rng, 1.1, 2.8);
    ctx.globalAlpha = rngRange(rng, 0.25, 0.85);
    ctx.fillStyle = ["#ffd873", "#ffb84d", "#7ad0c9", "#fff3cf"][i % 4];
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    if (r > 2.2) { // halo on the fat embers
      ctx.globalAlpha *= 0.35;
      ctx.beginPath(); ctx.arc(x, y, r * 3.1, 0, 7); ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
}
function skyLanterns(ctx, rng, count) {
  for (let i = 0; i < count; i++) {
    const x = 30 + rng() * 540, y = 30 + rng() * 190, s = rngRange(rng, 0.5, 1);
    const g = ctx.createRadialGradient(x, y, 1, x, y, 26 * s);
    g.addColorStop(0, "rgba(255,200,110,0.8)"); g.addColorStop(1, "rgba(255,200,110,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 26 * s, 0, 7); ctx.fill();
    ctx.fillStyle = "#ffcf8a";
    ctx.beginPath(); ctx.ellipse(x, y, 7 * s, 9 * s, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = "rgba(90,50,16,0.7)"; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = "#fff3cf"; ctx.beginPath(); ctx.arc(x, y + 2 * s, 2.2 * s, 0, 7); ctx.fill();
  }
}
function grainAndVignette(ctx, rng) {
  ctx.fillStyle = "#ffffff";
  for (let i = 0; i < 260; i++) {
    ctx.globalAlpha = rngRange(rng, 0.02, 0.07);
    ctx.fillRect(rng() * 600, rng() * 500, 1.6, 1.6);
  }
  ctx.globalAlpha = 1;
  const v = ctx.createRadialGradient(300, 240, 210, 300, 250, 470);
  v.addColorStop(0, "rgba(5,8,18,0)"); v.addColorStop(1, "rgba(5,8,18,0.34)");
  ctx.fillStyle = v; ctx.fillRect(0, 0, 600, 500);
  const floor = ctx.createLinearGradient(0, 428, 0, 500);
  floor.addColorStop(0, "rgba(5,8,18,0)"); floor.addColorStop(1, "rgba(5,8,18,0.30)");
  ctx.fillStyle = floor; ctx.fillRect(0, 428, 600, 72);
}
export function ambientDetail(ctx, sceneId) {
  const rng = makeRng(SEEDS[sceneId] || 701);
  if (sceneId === "market" || sceneId === "festival" || sceneId === "regatta" || sceneId === "dawn") {
    bunting(ctx, -6, 8, 300, 34, 30, 9, sceneId === "market" ? 0 : sceneId === "regatta" ? 1 : 2);
    bunting(ctx, 300, 34, 606, 8, 30, 9, sceneId === "market" ? 3 : sceneId === "regatta" ? 4 : 5);
  }
  if (sceneId === "festival" || sceneId === "harbour" || sceneId === "dawn") skyLanterns(ctx, rng, sceneId === "festival" ? 14 : 7);
  if (sceneId !== "interior" && sceneId !== "chandlery") birds(ctx, rng, sceneId === "storm" || sceneId === "fogbell" ? 4 : 7, sceneId === "storm" ? 90 : 150);
  embers(ctx, rng, sceneId === "interior" || sceneId === "chandlery" ? 34 : 52);
  grainAndVignette(ctx, rng);
}
