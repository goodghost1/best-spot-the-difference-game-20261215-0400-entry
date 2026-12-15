// Shared harbour props: every lantern, boat, gull and crate both panels draw.
// A scene passes variant flags for the right panel; props stay identical else.
import { makeRng, rngRange } from "./rng.js";

export const INK = "#10182e";
export function skyGradient(ctx, w, h, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
}
export function stars(ctx, w, h, seed, count, alpha = 0.9) {
  const rng = makeRng(seed);
  for (let i = 0; i < count; i++) {
    const x = rng() * w, y = rng() * h, r = rngRange(rng, 0.7, 2.1);
    ctx.globalAlpha = alpha * rngRange(rng, 0.35, 1);
    ctx.fillStyle = "#ffeec4";
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
export function moon(ctx, x, y, r, phase = 0) {
  ctx.save();
  ctx.shadowColor = "rgba(255,236,180,0.85)"; ctx.shadowBlur = 26;
  ctx.fillStyle = "#f7e7b8";
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.shadowBlur = 0;
  if (phase > 0) { // crescent bite: Sable moves the shadow
    ctx.fillStyle = phase === 1 ? "#2a3a63" : "#1c2a4e";
    ctx.beginPath(); ctx.arc(x + r * 0.55, y - r * 0.18, r * 0.86, 0, 7); ctx.fill();
  }
  ctx.fillStyle = "rgba(190,160,90,0.35)";
  for (const [dx, dy, cr] of [[-0.3, 0.2, 0.16], [0.25, -0.35, 0.12], [0.1, 0.45, 0.1]]) {
    ctx.beginPath(); ctx.arc(x + dx * r, y + dy * r, cr * r, 0, 7); ctx.fill();
  }
  ctx.restore();
}
export function lantern(ctx, x, y, s, colour = "#ffb84d", lit = true) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (lit) {
    const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 34);
    g.addColorStop(0, "rgba(255,190,90,0.55)"); g.addColorStop(1, "rgba(255,190,90,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 34, 0, 7); ctx.fill();
  }
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(0, -12); ctx.stroke();
  ctx.fillStyle = "#26335c";
  ctx.beginPath(); ctx.moveTo(-9, -12); ctx.lineTo(9, -12); ctx.lineTo(6, -6); ctx.lineTo(-6, -6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lit ? colour : "#5a6480";
  roundRect(ctx, -8, -6, 16, 20, 4); ctx.fill();
  ctx.strokeStyle = "rgba(16,24,46,0.8)"; ctx.lineWidth = 1.6;
  roundRect(ctx, -8, -6, 16, 20, 4); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(0, 14); ctx.stroke();
  if (lit) { ctx.fillStyle = "#fff3cf"; ctx.beginPath(); ctx.ellipse(0, 4, 3.4, 6, 0, 0, 7); ctx.fill(); }
  ctx.fillStyle = "#26335c"; ctx.fillRect(-7, 14, 14, 4);
  ctx.restore();
}
export function stringLights(ctx, x0, y0, x1, y1, sag, count, seed, colours, skip = -1) {
  const rng = makeRng(seed);
  ctx.strokeStyle = "rgba(10,16,34,0.85)"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1); ctx.stroke();
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * ((x0 + x1) / 2) + t * t * x1;
    const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (Math.max(y0, y1) + sag) + t * t * y1;
    if (i === skip) continue;
    lantern(ctx, x, y + 14, 0.62, colours[i % colours.length], true);
    void rng;
  }
}
export function gull(ctx, x, y, s, flip = 1, body = "#e8eef7") {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * flip, s);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.lineCap = "round";
  ctx.fillStyle = body;
  ctx.beginPath(); ctx.ellipse(0, 0, 15, 7, -0.15, 0, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(14, -5, 5.5, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#ff9d3c";
  ctx.beginPath(); ctx.moveTo(19, -5); ctx.lineTo(28, -3); ctx.lineTo(19, -1); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#b9c8de";
  ctx.beginPath(); ctx.moveTo(-4, -3); ctx.quadraticCurveTo(-18, -16, -30, -12);
  ctx.quadraticCurveTo(-16, -2, -2, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(15.5, -6, 1.5, 0, 7); ctx.fill();
  ctx.restore();
}
export function crate(ctx, x, y, s, colour = "#8a5a33", mark = "✦") {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = colour; ctx.fillRect(-22, -18, 44, 36);
  ctx.strokeStyle = "rgba(30,18,8,0.85)"; ctx.lineWidth = 2.4; ctx.strokeRect(-22, -18, 44, 36);
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-22, -6); ctx.lineTo(22, -6); ctx.moveTo(-22, 6); ctx.lineTo(22, 6);
  ctx.moveTo(-22, -18); ctx.lineTo(22, 18); ctx.moveTo(22, -18); ctx.lineTo(-22, 18); ctx.stroke();
  ctx.fillStyle = "rgba(255,226,170,0.9)"; ctx.font = "bold 15px Georgia"; ctx.textAlign = "center";
  ctx.fillText(mark, 0, 5);
  ctx.restore();
}
export function barrel(ctx, x, y, s, colour = "#6e4a2f", band = "#2c3550") {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.moveTo(-15, -22); ctx.quadraticCurveTo(-20, 0, -15, 22);
  ctx.lineTo(15, 22); ctx.quadraticCurveTo(20, 0, 15, -22); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(30,18,8,0.8)"; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = band; ctx.fillRect(-17.5, -14, 35, 5); ctx.fillRect(-17.5, 9, 35, 5);
  ctx.strokeStyle = "rgba(30,18,8,0.45)"; ctx.lineWidth = 1.4;
  for (const dx of [-8, 0, 8]) { ctx.beginPath(); ctx.moveTo(dx, -22); ctx.lineTo(dx, 22); ctx.stroke(); }
  ctx.restore();
}
export function flag(ctx, x, y, s, colour, emblem = "●") {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = INK; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, 26); ctx.lineTo(0, -30); ctx.stroke();
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.moveTo(0, -30); ctx.quadraticCurveTo(20, -36, 38, -27);
  ctx.quadraticCurveTo(20, -20, 0, -14); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(16,24,46,0.7)"; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = colour === "#f2ead8" ? "#b8452e" : "#fff3cf";
  ctx.font = "bold 13px Georgia"; ctx.textAlign = "center";
  ctx.fillText(emblem, 15, -19);
  ctx.restore();
}
export function boat(ctx, x, y, s, hull, sail, stripes = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(0, -64); ctx.stroke();
  ctx.fillStyle = sail;
  ctx.beginPath(); ctx.moveTo(3, -62); ctx.quadraticCurveTo(38, -34, 34, -4); ctx.lineTo(3, -4); ctx.closePath();
  ctx.fill(); ctx.strokeStyle = "rgba(16,24,46,0.65)"; ctx.lineWidth = 1.8; ctx.stroke();
  if (stripes) {
    ctx.save(); ctx.clip();
    ctx.fillStyle = "rgba(214,69,65,0.85)";
    for (let i = 0; i < stripes; i++) ctx.fillRect(0, -56 + i * 18, 42, 8);
    ctx.restore();
  }
  ctx.fillStyle = "#e8eef7";
  ctx.beginPath(); ctx.moveTo(-3, -56); ctx.quadraticCurveTo(-30, -32, -27, -4); ctx.lineTo(-3, -4); ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = hull;
  ctx.beginPath(); ctx.moveTo(-46, 2); ctx.lineTo(48, 2); ctx.lineTo(34, 24); ctx.lineTo(-30, 24); ctx.closePath();
  ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.fillStyle = "rgba(255,243,207,0.95)";
  for (const dx of [-24, -6, 12, 28]) { ctx.beginPath(); ctx.arc(dx, 12, 3.6, 0, 7); ctx.fill(); }
  ctx.restore();
}
export function lighthouse(ctx, x, y, s, bandColour = "#d64541", lampLit = true) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (lampLit) {
    const g = ctx.createRadialGradient(0, -118, 4, 0, -118, 95);
    g.addColorStop(0, "rgba(255,214,120,0.65)"); g.addColorStop(1, "rgba(255,214,120,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -118, 95, 0, 7); ctx.fill();
  }
  for (let i = 0; i < 5; i++) {
    const wTop = 17 + i * 3.4, wBot = 20.4 + i * 3.4, yy = -96 + i * 24;
    ctx.fillStyle = i % 2 ? "#f2ead8" : bandColour;
    ctx.beginPath(); ctx.moveTo(-wTop, yy); ctx.lineTo(wTop, yy);
    ctx.lineTo(wBot, yy + 24); ctx.lineTo(-wBot, yy + 24); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "rgba(16,24,46,0.55)"; ctx.lineWidth = 1.6; ctx.stroke();
  }
  ctx.fillStyle = "#26335c"; ctx.fillRect(-24, -104, 48, 9);
  ctx.fillStyle = lampLit ? "#ffd873" : "#5a6480"; ctx.fillRect(-13, -128, 26, 24);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.strokeRect(-13, -128, 26, 24);
  ctx.beginPath(); ctx.moveTo(0, -128); ctx.lineTo(0, -104); ctx.stroke();
  ctx.fillStyle = "#1b2748";
  ctx.beginPath(); ctx.moveTo(-19, -128); ctx.lineTo(0, -148); ctx.lineTo(19, -128); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#ffe9a8";
  for (const wy of [-78, -42, -8]) { roundRect(ctx, -5, wy, 10, 13, 4); ctx.fill(); }
  ctx.fillStyle = "#26335c"; roundRect(ctx, -8, 6, 16, 18, 6); ctx.fill();
  ctx.restore();
}
export function cat(ctx, x, y, s, mood = "smug", colour = "#232946") {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.ellipse(0, 8, 17, 12, 0, 0, 7); ctx.fill();       // body
  ctx.beginPath(); ctx.arc(13, -4, 10, 0, 7); ctx.fill();               // head
  for (const dx of [6, 19]) {                                            // ears
    ctx.beginPath(); ctx.moveTo(dx - 4, -11); ctx.lineTo(dx, -20); ctx.lineTo(dx + 4, -11); ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = colour; ctx.lineWidth = 5; ctx.lineCap = "round";    // tail
  ctx.beginPath(); ctx.moveTo(-15, 12); ctx.quadraticCurveTo(-30, 6, -27, -10); ctx.stroke();
  ctx.fillStyle = "#ffd873";                                             // eyes
  const eyeY = mood === "caught" ? -7 : -5;
  for (const dx of [9.5, 17]) { ctx.beginPath(); ctx.ellipse(dx, eyeY, 1.9, mood === "caught" ? 2.8 : 1.5, 0, 0, 7); ctx.fill(); }
  ctx.strokeStyle = "#ffd873"; ctx.lineWidth = 1.5;
  ctx.beginPath();
  if (mood === "smug") ctx.arc(13, 0, 4, 0.15 * Math.PI, 0.8 * Math.PI);
  else if (mood === "caught") ctx.arc(13, 3, 2.6, 0, 7);
  else ctx.moveTo(9, 2), ctx.lineTo(17, 2);
  ctx.stroke();
  ctx.restore();
}
export function keeper(ctx, x, y, s, coat = "#b8452e", hat = "#26335c") {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = coat;                                                  // coat
  ctx.beginPath(); ctx.moveTo(-11, 26); ctx.lineTo(-8, -8); ctx.quadraticCurveTo(0, -14, 8, -8);
  ctx.lineTo(11, 26); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = "#f2c79b"; ctx.beginPath(); ctx.arc(0, -18, 9, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = hat;                                                   // hat
  ctx.fillRect(-13, -26, 26, 5);
  ctx.beginPath(); ctx.moveTo(-9, -26); ctx.quadraticCurveTo(0, -40, 9, -26); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = coat; ctx.lineWidth = 6; ctx.lineCap = "round";      // arm to lantern
  ctx.beginPath(); ctx.moveTo(8, -4); ctx.lineTo(20, 6); ctx.stroke();
  ctx.restore();
  lantern(ctx, x + 23 * s, y + 16 * s, 0.72 * s, "#ffb84d", true);
}
export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
export function waves(ctx, w, y0, h, seed, colour = "rgba(190,225,255,0.5)") {
  const rng = makeRng(seed);
  ctx.strokeStyle = colour; ctx.lineWidth = 2; ctx.lineCap = "round";
  for (let i = 0; i < 46; i++) {
    const x = rng() * w, y = y0 + rng() * h, len = rngRange(rng, 14, 42);
    ctx.globalAlpha = rngRange(rng, 0.25, 0.8);
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len / 2, y - 4, x + len, y); ctx.stroke();
  }
  ctx.globalAlpha = 1;
}
export function planks(ctx, x, y, w, h, base = "#5d4028") {
  ctx.fillStyle = base; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = "rgba(24,14,6,0.65)"; ctx.lineWidth = 2;
  for (let px = x; px <= x + w; px += 34) { ctx.beginPath(); ctx.moveTo(px, y); ctx.lineTo(px, y + h); ctx.stroke(); }
  ctx.strokeStyle = "rgba(255,220,170,0.16)"; ctx.lineWidth = 1.4;
  for (let py = y + 8; py < y + h; py += 15) { ctx.beginPath(); ctx.moveTo(x, py); ctx.lineTo(x + w, py); ctx.stroke(); }
}
