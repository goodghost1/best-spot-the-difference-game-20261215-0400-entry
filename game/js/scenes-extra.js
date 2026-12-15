// Scenes 7-12: tide pools, the ferry, the chandlery, regatta day, the fog
// bell and the dawn return. Same contract as the first six watches: draw()
// paints the left picture, the right picture passes Sable's variant ids in
// `v`, and every scene hides exactly 10 changes.
import { skyGradient, stars, moon, lantern, stringLights, gull, crate, barrel,
  flag, boat, lighthouse, cat, keeper, waves, planks, roundRect, INK } from "./props.js";

function cloud(ctx, x, y, s, colour) {
  ctx.fillStyle = colour;
  for (const [dx, dy, r] of [[0, 0, 26], [26, 4, 20], [-27, 5, 19], [8, -10, 21]]) {
    ctx.beginPath(); ctx.ellipse(x + dx * s, y + dy * s, r * s, r * 0.52 * s, 0, 0, 7); ctx.fill();
  }
}
function house(ctx, x, y, w, h, wall, roof, litWindows) {
  ctx.fillStyle = wall; ctx.fillRect(x, y - h, w, h);
  ctx.strokeStyle = "rgba(16,24,46,0.7)"; ctx.lineWidth = 2; ctx.strokeRect(x, y - h, w, h);
  ctx.fillStyle = roof;
  ctx.beginPath(); ctx.moveTo(x - 6, y - h); ctx.lineTo(x + w / 2, y - h - 26);
  ctx.lineTo(x + w + 6, y - h); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (let i = 0; i < litWindows; i++) {
    ctx.fillStyle = "#ffd873";
    roundRect(ctx, x + 10 + i * (w - 24) / Math.max(1, litWindows - 1 || 1), y - h + 16, 13, 17, 3); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  }
  ctx.fillStyle = "#26335c"; roundRect(ctx, x + w / 2 - 9, y - 34, 18, 34, 6); ctx.fill();
}
function signBoard(ctx, x, y, w, text, sub) {
  ctx.fillStyle = "#6e4a2f"; roundRect(ctx, x - w / 2, y - 28, w, 56, 7); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.fillStyle = "#ffe9a8"; ctx.font = "bold 19px Georgia"; ctx.textAlign = "center";
  ctx.fillText(text, x, y + 2);
  if (sub) { ctx.font = "13px Georgia"; ctx.fillText(sub, x, y + 21); }
}
function ropeCoil(ctx, x, y, colour) {
  ctx.strokeStyle = colour; ctx.lineWidth = 6;
  for (const r of [24, 17, 10]) { ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.55, 0, 0, 7); ctx.stroke(); }
}
function buoy(ctx, x, y, colour) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.moveTo(-15, 16); ctx.lineTo(0, -24); ctx.lineTo(15, 16); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = "#f2ead8"; ctx.fillRect(-9.5, -2, 19, 7);
  ctx.fillStyle = "#ffd873"; ctx.beginPath(); ctx.arc(0, -28, 5, 0, 7); ctx.fill(); ctx.stroke();
  ctx.restore();
}
function starfish(ctx, x, y, s, colour) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(0.4);
  ctx.fillStyle = colour; ctx.strokeStyle = "rgba(90,40,16,0.8)"; ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 8 : 20, a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const px = Math.cos(a) * r, py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "rgba(255,243,207,0.85)";
  for (const [dx, dy] of [[0, 0], [-7, 4], [7, 4], [0, -9]]) {
    ctx.beginPath(); ctx.arc(dx, dy, 1.8, 0, 7); ctx.fill();
  }
  ctx.restore();
}
function crab(ctx, x, y, s, colour = "#d64541") {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = colour; ctx.lineWidth = 3.4; ctx.lineCap = "round";
  for (const side of [-1, 1]) for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(side * 10, 4 + i * 3);
    ctx.quadraticCurveTo(side * 22, 2 + i * 5, side * 26, 12 + i * 4); ctx.stroke();
  }
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.ellipse(0, 0, 16, 10, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = "rgba(90,20,16,0.8)"; ctx.lineWidth = 1.8; ctx.stroke();
  for (const side of [-1, 1]) { // claws
    ctx.beginPath(); ctx.arc(side * 20, -10, 7, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f2ead8";
    ctx.beginPath(); ctx.moveTo(side * 20, -10); ctx.lineTo(side * 27, -16); ctx.lineTo(side * 24, -7); ctx.closePath(); ctx.fill();
    ctx.fillStyle = colour;
  }
  ctx.fillStyle = INK;
  for (const dx of [-5, 5]) { ctx.beginPath(); ctx.arc(dx, -8, 2.2, 0, 7); ctx.fill(); }
  ctx.restore();
}
function bucket(ctx, x, y, colour) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.moveTo(-17, -16); ctx.lineTo(17, -16); ctx.lineTo(13, 18); ctx.lineTo(-13, 18); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = "rgba(16,24,46,0.75)"; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(0, -16, 16, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = "rgba(255,243,207,0.9)"; ctx.font = "bold 14px Georgia"; ctx.textAlign = "center";
  ctx.fillText("✦", 0, 6);
  ctx.restore();
}
function lifeRing(ctx, x, y, s, colour) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = "#f2ead8"; ctx.beginPath(); ctx.arc(0, 0, 17, 0, 7); ctx.fill();
  ctx.fillStyle = colour;
  for (let i = 0; i < 4; i++) {
    ctx.save(); ctx.rotate(i * Math.PI / 2 + 0.4);
    ctx.fillRect(-6, -17, 12, 9); ctx.restore();
  }
  ctx.strokeStyle = INK; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, 0, 17, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 8.5, 0, 7); ctx.stroke();
  ctx.restore();
}
function anchor(ctx, x, y, s, colour) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = colour; ctx.lineWidth = 6; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(0, -26); ctx.lineTo(0, 26); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-16, -12); ctx.lineTo(16, -12); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 4, 24, 0.25 * Math.PI, 0.75 * Math.PI); ctx.stroke();
  for (const side of [-1, 1]) {
    ctx.fillStyle = colour;
    ctx.beginPath(); ctx.moveTo(side * 24, 14); ctx.lineTo(side * 15, 24); ctx.lineTo(side * 27, 27); ctx.closePath(); ctx.fill();
  }
  ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, -32, 7, 0, 7); ctx.stroke();
  ctx.restore();
}
function clockFace(ctx, x, y, r, hourAngle) {
  ctx.fillStyle = "#f2ead8"; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = INK;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath(); ctx.arc(x + Math.sin(a) * (r - 6), y - Math.cos(a) * (r - 6), 1.8, 0, 7); ctx.fill();
  }
  ctx.strokeStyle = INK; ctx.lineCap = "round"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x, y);
  ctx.lineTo(x + Math.sin(hourAngle) * r * 0.55, y - Math.cos(hourAngle) * r * 0.55); ctx.stroke();
  ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + r * 0.3, y - r * 0.72); ctx.stroke();
}
function crowdRow(ctx, y, seed, hatColour, hatIndex) {
  const coats = ["#7a4fd0", "#1f8a8c", "#d64541", "#e8a91c", "#2e5a6e", "#b8452e"];
  for (let i = 0; i < 9; i++) {
    const x = 44 + i * 64 + ((seed * (i + 3)) % 13) - 6;
    const h = 34 + ((seed + i * 7) % 12);
    ctx.fillStyle = coats[(i + seed) % coats.length];
    roundRect(ctx, x - 13, y - h, 26, h + 16, 9); ctx.fill();
    ctx.strokeStyle = "rgba(16,24,46,0.6)"; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = "#f2c79b"; ctx.beginPath(); ctx.arc(x, y - h - 9, 10, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = i === hatIndex ? hatColour : "#26335c";
    ctx.fillRect(x - 12, y - h - 17, 24, 5);
    ctx.beginPath(); ctx.arc(x, y - h - 16, 8, Math.PI, 0); ctx.fill();
  }
}

export const tidePools = {
  id: "pools", name: "7 · TIDE POOLS", time: 135, mood: "smug",
  line: "Low tide leaves mirrors in the rocks. Sable edits the reflections.",
  diffs: [
    { id: "moon", x: 84, y: 64, r: 32, label: "the moon lost a bite" },
    { id: "sail", x: 452, y: 252, r: 36, label: "stripes appeared on the far sail" },
    { id: "gull", x: 300, y: 108, r: 30, label: "a third gull arrived" },
    { id: "flag", x: 548, y: 150, r: 30, label: "the pool flag turned violet" },
    { id: "star", x: 150, y: 404, r: 32, label: "the starfish turned teal" },
    { id: "crab", x: 330, y: 442, r: 32, label: "a crab moved in" },
    { id: "bucket", x: 452, y: 420, r: 32, label: "the bucket turned red" },
    { id: "shells", x: 238, y: 356, r: 32, label: "two shells vanished" },
    { id: "lamp", x: 64, y: 300, r: 30, label: "the rock lantern went dark" },
    { id: "cat", x: 540, y: 356, r: 32, label: "Sable is on the high rock" },
  ],
  draw(ctx, v) {
    skyGradient(ctx, 600, 500, [[0, "#27406e"], [0.42, "#6a7fae"], [0.7, "#d98a7a"], [1, "#f2c48d"]]);
    stars(ctx, 600, 150, 83, 36, 0.5);
    moon(ctx, 84, 64, 27, v.has("moon") ? 1 : 0);
    cloud(ctx, 250, 66, 1, "rgba(70,80,130,0.75)");
    cloud(ctx, 470, 48, 0.8, "rgba(90,90,140,0.7)");
    const sea = ctx.createLinearGradient(0, 250, 0, 500);
    sea.addColorStop(0, "#3d6a96"); sea.addColorStop(1, "#1d3a5e");
    ctx.fillStyle = sea; ctx.fillRect(0, 262, 600, 238);
    waves(ctx, 600, 272, 60, 97);
    lighthouse(ctx, 150, 300, 0.82, "#d64541", true);
    boat(ctx, 452, 292, 0.92, "#2e5a6e", "#f2ead8", v.has("sail") ? 3 : 0);
    boat(ctx, 330, 306, 0.55, "#7a3b2e", "#e8dcc0", 2);
    gull(ctx, 208, 128, 0.9, 1); gull(ctx, 396, 92, 0.72, -1);
    if (v.has("gull")) gull(ctx, 300, 108, 0.88, 1, "#ffe9c9");
    flag(ctx, 534, 180, 0.95, v.has("flag") ? "#7a4fd0" : "#1f8a8c", "☾");
    // rocky shore with mirror pools
    ctx.fillStyle = "#3c3a55";
    ctx.beginPath(); ctx.moveTo(0, 500); ctx.lineTo(0, 392);
    ctx.quadraticCurveTo(120, 348, 240, 382); ctx.quadraticCurveTo(380, 340, 500, 378);
    ctx.quadraticCurveTo(560, 356, 600, 384); ctx.lineTo(600, 500); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#4a4668";
    for (const [x, y, w, h] of [[70, 430, 130, 62], [300, 452, 170, 56], [520, 438, 140, 66], [180, 392, 110, 44]]) {
      ctx.beginPath(); ctx.ellipse(x, y, w / 2, h / 2, 0, 0, 7); ctx.fill();
    }
    ctx.strokeStyle = "rgba(16,24,46,0.55)"; ctx.lineWidth = 2;
    for (const [x, y, w, h] of [[70, 430, 130, 62], [300, 452, 170, 56], [520, 438, 140, 66]]) {
      ctx.beginPath(); ctx.ellipse(x, y, w / 2, h / 2, 0, 0, 7); ctx.stroke();
    }
    for (const [x, y, w] of [[150, 424, 118], [386, 440, 132], [540, 404, 84]]) { // pools
      const g = ctx.createRadialGradient(x, y, 4, x, y, w / 2);
      g.addColorStop(0, "#9fd4e8"); g.addColorStop(1, "#2e6a96");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.ellipse(x, y, w / 2, w * 0.21, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = "rgba(255,243,207,0.65)"; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,0.55)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(x - w * 0.14, y - 3, w * 0.2, w * 0.06, 0, 0, 7); ctx.stroke();
    }
    starfish(ctx, 150, 404, 1.05, v.has("star") ? "#1f8a8c" : "#ff8a4d");
    starfish(ctx, 496, 466, 0.8, "#e86a92");
    const shellCount = v.has("shells") ? 3 : 5;
    for (let i = 0; i < shellCount; i++) {
      ctx.fillStyle = ["#f2d8c9", "#e8a9c0", "#ffe9a8"][i % 3];
      ctx.beginPath(); ctx.arc(210 + i * 15, 356 + (i % 2) * 9, 7, Math.PI, 0); ctx.fill();
      ctx.strokeStyle = "rgba(90,50,60,0.7)"; ctx.lineWidth = 1.4; ctx.stroke();
    }
    if (v.has("crab")) crab(ctx, 330, 442, 1.05);
    crab(ctx, 84, 472, 0.8, "#c94f6d");
    bucket(ctx, 452, 420, v.has("bucket") ? "#d64541" : "#1f8a8c");
    keeper(ctx, 262, 452, 0.98, "#b8452e");
    ctx.strokeStyle = INK; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(64, 392); ctx.lineTo(64, 322); ctx.stroke();
    lantern(ctx, 64, 300, 1, "#ffb84d", !v.has("lamp"));
    crate(ctx, 556, 462, 0.85, "#8a5a33", "☾");
    if (v.has("cat")) cat(ctx, 540, 354, 0.95, "smug");
    stringLights(ctx, 120, 210, 420, 226, 34, 6, 101, ["#ffb84d", "#ffd873", "#ff7a59"]);
  },
};

export const theFerry = {
  id: "ferry", name: "8 · THE FERRY", time: 130, mood: "nervous",
  line: "The ferry leaves at dusk. Sable has already been aboard.",
  diffs: [
    { id: "smoke", x: 428, y: 84, r: 34, label: "an extra smoke puff rose" },
    { id: "funnel", x: 392, y: 168, r: 34, label: "the funnel band turned teal" },
    { id: "sign", x: 196, y: 196, r: 36, label: "the ferry sign lost a letter" },
    { id: "ring", x: 512, y: 252, r: 32, label: "the life ring turned violet" },
    { id: "window", x: 300, y: 252, r: 32, label: "a cabin window went dark" },
    { id: "hat", x: 128, y: 300, r: 30, label: "a passenger hat turned white" },
    { id: "flag", x: 84, y: 140, r: 30, label: "the ferry flag turned gold" },
    { id: "gull", x: 540, y: 104, r: 30, label: "a gull is escorting the ferry" },
    { id: "lamp", x: 556, y: 356, r: 30, label: "the dock lantern went dark" },
    { id: "cat", x: 452, y: 330, r: 32, label: "Sable is on the ferry deck" },
  ],
  draw(ctx, v) {
    skyGradient(ctx, 600, 500, [[0, "#2b3a6b"], [0.5, "#7a5a8c"], [0.78, "#e08a5a"], [1, "#f2b26b"]]);
    stars(ctx, 600, 140, 103, 32, 0.45);
    moon(ctx, 540, 58, 23, 0);
    cloud(ctx, 170, 70, 1.05, "rgba(70,64,110,0.75)");
    cloud(ctx, 330, 44, 0.75, "rgba(90,72,120,0.65)");
    gull(ctx, 250, 118, 0.85, 1); gull(ctx, 470, 150, 0.68, -1);
    if (v.has("gull")) gull(ctx, 540, 104, 0.9, 1, "#ffe9c9");
    flag(ctx, 70, 170, 1, v.has("flag") ? "#e8a91c" : "#d64541", "⚓");
    const sea = ctx.createLinearGradient(0, 330, 0, 500);
    sea.addColorStop(0, "#3d5a8a"); sea.addColorStop(1, "#1d2c52");
    ctx.fillStyle = sea; ctx.fillRect(0, 336, 600, 164);
    waves(ctx, 600, 350, 90, 107);
    // ferry hull and decks
    ctx.fillStyle = "#26335c";
    ctx.beginPath(); ctx.moveTo(36, 330); ctx.lineTo(564, 330); ctx.lineTo(524, 392);
    ctx.lineTo(84, 392); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
    ctx.fillStyle = "#d64541"; ctx.fillRect(48, 322, 504, 10);
    ctx.fillStyle = "#f2ead8";
    for (let i = 0; i < 11; i++) { ctx.beginPath(); ctx.arc(92 + i * 42, 356, 9, 0, 7); ctx.fill(); ctx.stroke(); }
    ctx.fillStyle = "#e8dcc0"; ctx.fillRect(76, 222, 448, 100);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(76, 222, 448, 100);
    ctx.fillStyle = "#b8452e"; ctx.fillRect(66, 208, 468, 16); ctx.strokeRect(66, 208, 468, 16);
    for (let i = 0; i < 7; i++) { // cabin windows
      const wx = 108 + i * 60;
      const dark = v.has("window") && i === 3;
      ctx.fillStyle = dark ? "#33406e" : "#ffd873";
      roundRect(ctx, wx, 238, 34, 30, 5); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(wx + 17, 238); ctx.lineTo(wx + 17, 268); ctx.stroke();
    }
    signBoard(ctx, 196, 196, 150, v.has("sign") ? "FERY" : "FERRY", "dusk · daily");
    // funnel with smoke
    ctx.fillStyle = "#33406e"; ctx.fillRect(366, 128, 52, 84);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(366, 128, 52, 84);
    ctx.fillStyle = v.has("funnel") ? "#1f8a8c" : "#d64541"; ctx.fillRect(366, 152, 52, 22);
    ctx.strokeRect(366, 152, 52, 22);
    const puffs = v.has("smoke") ? 5 : 4;
    for (let i = 0; i < puffs; i++) {
      ctx.fillStyle = `rgba(230,234,244,${0.85 - i * 0.13})`;
      ctx.beginPath(); ctx.arc(392 + i * 17, 112 - i * 15, 13 + i * 4.5, 0, 7); ctx.fill();
    }
    lifeRing(ctx, 512, 252, 1.05, v.has("ring") ? "#7a4fd0" : "#d64541");
    lifeRing(ctx, 96, 300, 0.8, "#e8a91c");
    // passengers on the lower deck rail
    for (let i = 0; i < 4; i++) {
      const px = 128 + i * 56;
      ctx.fillStyle = ["#1f8a8c", "#7a4fd0", "#e8a91c", "#2e5a6e"][i];
      roundRect(ctx, px - 11, 296, 22, 30, 8); ctx.fill();
      ctx.fillStyle = "#f2c79b"; ctx.beginPath(); ctx.arc(px, 288, 9, 0, 7); ctx.fill();
      ctx.fillStyle = i === 0 && v.has("hat") ? "#f2ead8" : "#26335c";
      ctx.fillRect(px - 11, 280, 22, 5);
      ctx.beginPath(); ctx.arc(px, 281, 7.5, Math.PI, 0); ctx.fill();
    }
    if (v.has("cat")) cat(ctx, 452, 326, 0.95, "smug");
    planks(ctx, 0, 428, 600, 72, "#4e3620");
    keeper(ctx, 180, 456, 1, "#2e5a6e");
    crate(ctx, 300, 458, 0.95, "#8a5a33", "✦"); crate(ctx, 356, 462, 0.8, "#7a4e2c", "⚓");
    barrel(ctx, 84, 458, 0.95);
    ropeCoil(ctx, 478, 462, "#c9a86a");
    ctx.strokeStyle = INK; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(556, 428); ctx.lineTo(556, 378); ctx.stroke();
    lantern(ctx, 556, 356, 1, "#ffb84d", !v.has("lamp"));
    stringLights(ctx, 90, 196, 330, 210, 30, 6, 109, ["#ffb84d", "#ff7a59", "#ffd873"]);
  },
};

export const chandlery = {
  id: "chandlery", name: "9 · THE CHANDLERY", time: 125, mood: "smug",
  line: "Rope, oil, anchors, and one cat who knows the stock by heart.",
  diffs: [
    { id: "clock", x: 512, y: 96, r: 34, label: "the shop clock jumped an hour" },
    { id: "sign", x: 300, y: 84, r: 36, label: "the shop sign gained a moon" },
    { id: "bottle", x: 128, y: 196, r: 34, label: "a shelf bottle is missing" },
    { id: "anchor", x: 452, y: 208, r: 36, label: "the wall anchor turned gold" },
    { id: "mapx", x: 300, y: 300, r: 36, alt: { x: 350, y: 282 }, label: "the chart X moved" },
    { id: "rope", x: 96, y: 356, r: 32, label: "the rope coil turned blue" },
    { id: "hat", x: 196, y: 356, r: 32, label: "the display hat turned white" },
    { id: "barrel", x: 512, y: 420, r: 32, label: "the barrel band turned red" },
    { id: "lamp", x: 64, y: 120, r: 30, label: "the shop lantern went dark" },
    { id: "cat", x: 404, y: 392, r: 32, label: "Sable is on the counter" },
  ],
  draw(ctx, v) {
    skyGradient(ctx, 600, 500, [[0, "#4a3421"], [0.6, "#5d4028"], [1, "#3c2a18"]]);
    planks(ctx, 0, 0, 600, 500, "#54391f");
    ctx.fillStyle = "rgba(255,190,110,0.10)"; ctx.fillRect(0, 0, 600, 500);
    signBoard(ctx, 300, 84, 240, v.has("sign") ? "CHANDLERY ☾" : "CHANDLERY", "rope · oil · anchors");
    clockFace(ctx, 512, 96, 30, v.has("clock") ? 2.6 : 1.55);
    lantern(ctx, 64, 120, 1.05, "#ffb84d", !v.has("lamp"));
    lantern(ctx, 300, 150, 0.9, "#ff7a59", true);
    // shelves with bottles and boxes
    for (const sy of [216, 292]) {
      ctx.fillStyle = "#3c2a18"; ctx.fillRect(36, sy, 220, 12);
      ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(36, sy, 220, 12);
    }
    const bottleColours = ["#1f8a8c", "#d64541", "#e8a91c", "#7a4fd0", "#2e7a4f", "#3a6fd8"];
    bottleColours.forEach((colour, i) => {
      if (v.has("bottle") && i === 2) return;
      const bx = 64 + i * 34;
      ctx.fillStyle = colour; roundRect(ctx, bx - 10, 178, 20, 38, 5); ctx.fill();
      ctx.fillRect(bx - 4, 164, 8, 16);
      ctx.strokeStyle = "rgba(16,24,46,0.7)"; ctx.lineWidth = 1.6;
      roundRect(ctx, bx - 10, 178, 20, 38, 5); ctx.stroke();
      ctx.fillStyle = "#f2ead8"; ctx.fillRect(bx - 6, 192, 12, 13);
    });
    for (let i = 0; i < 5; i++) { // tins and boxes on the lower shelf
      ctx.fillStyle = ["#8a5a33", "#6e4a2f", "#7a4e2c", "#5d4468", "#2e5a6e"][i];
      roundRect(ctx, 52 + i * 42, 252, 34, 40, 4); ctx.fill();
      ctx.strokeStyle = "rgba(16,24,46,0.7)"; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = "#ffe9a8"; ctx.font = "bold 15px Georgia"; ctx.textAlign = "center";
      ctx.fillText(["⚓", "✦", "☾", "★", "✦"][i], 69 + i * 42, 278);
    }
    anchor(ctx, 452, 208, 1.25, v.has("anchor") ? "#e8a91c" : "#8a94a8");
    // harbour chart with a moving X
    ctx.fillStyle = "#e8dcc0"; roundRect(ctx, 238, 238, 150, 110, 6); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
    ctx.strokeStyle = "rgba(58,111,216,0.75)"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(250, 330); ctx.quadraticCurveTo(300, 290, 330, 316);
    ctx.quadraticCurveTo(356, 336, 378, 262); ctx.stroke();
    ctx.strokeStyle = "rgba(46,90,110,0.6)"; ctx.lineWidth = 1.6;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath(); ctx.moveTo(248, 258 + i * 22); ctx.lineTo(378, 252 + i * 22); ctx.stroke();
    }
    const xSpot = v.has("mapx") ? { x: 350, y: 282 } : { x: 300, y: 300 };
    ctx.strokeStyle = "#d64541"; ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(xSpot.x - 11, xSpot.y - 11); ctx.lineTo(xSpot.x + 11, xSpot.y + 11);
    ctx.moveTo(xSpot.x + 11, xSpot.y - 11); ctx.lineTo(xSpot.x - 11, xSpot.y + 11); ctx.stroke();
    // counter, display hat, rope, barrel
    ctx.fillStyle = "#6e4a2f"; ctx.fillRect(330, 404, 240, 66);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(330, 404, 240, 66);
    ctx.fillStyle = "#8a5a33"; ctx.fillRect(322, 392, 256, 14); ctx.strokeRect(322, 392, 256, 14);
    if (v.has("cat")) cat(ctx, 404, 386, 0.95, "smug");
    crate(ctx, 508, 372, 0.8, "#8a5a33", "✦");
    ropeCoil(ctx, 96, 356, v.has("rope") ? "#3a6fd8" : "#c9a86a");
    ctx.strokeStyle = INK; ctx.lineWidth = 4; // hat stand
    ctx.beginPath(); ctx.moveTo(196, 404); ctx.lineTo(196, 356); ctx.stroke();
    ctx.fillStyle = v.has("hat") ? "#f2ead8" : "#26335c";
    ctx.fillRect(172, 348, 48, 7);
    ctx.beginPath(); ctx.arc(196, 349, 15, Math.PI, 0); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
    barrel(ctx, 512, 420, 0.95, "#6e4a2f", v.has("barrel") ? "#d64541" : "#2c3550");
    barrel(ctx, 64, 446, 0.9, "#7a4e2c", "#1f8a8c");
    keeper(ctx, 268, 440, 1, "#7a4fd0");
    planks(ctx, 0, 470, 600, 30, "#3c2a18");
    stringLights(ctx, 120, 140, 480, 156, 30, 7, 113, ["#ffb84d", "#ffd873", "#ff7a59"]);
  },
};

export const regattaDay = {
  id: "regatta", name: "10 · REGATTA DAY", time: 120, mood: "nervous",
  line: "Twelve sails, one trophy, and Sable judging from the dock.",
  diffs: [
    { id: "balloon", x: 512, y: 84, r: 32, label: "a balloon joined the sky" },
    { id: "sign", x: 196, y: 108, r: 36, label: "the regatta banner lost a letter" },
    { id: "sail", x: 330, y: 252, r: 38, label: "stripes appeared on the lead sail" },
    { id: "hull", x: 128, y: 300, r: 36, label: "a hull turned green" },
    { id: "buoy", x: 472, y: 330, r: 32, label: "the race buoy turned violet" },
    { id: "flag", x: 64, y: 196, r: 30, label: "the start flag turned gold" },
    { id: "gull", x: 404, y: 140, r: 30, label: "a gull is racing too" },
    { id: "trophy", x: 540, y: 420, r: 32, label: "the trophy turned silver" },
    { id: "hat", x: 300, y: 440, r: 32, label: "one spectator cap turned white" },
    { id: "cat", x: 92, y: 420, r: 32, label: "Sable is by the trophy table" },
  ],
  draw(ctx, v) {
    skyGradient(ctx, 600, 500, [[0, "#2e4a7a"], [0.45, "#7a8ab8"], [0.72, "#e8a06b"], [1, "#f2c48d"]]);
    stars(ctx, 600, 110, 127, 22, 0.35);
    cloud(ctx, 120, 56, 0.95, "rgba(80,90,140,0.7)");
    cloud(ctx, 420, 44, 0.8, "rgba(100,100,150,0.65)");
    signBoard(ctx, 196, 108, 190, v.has("sign") ? "REGATA" : "REGATTA", "harbour cup · noon");
    if (v.has("balloon")) {
      ctx.fillStyle = "#d64541";
      ctx.beginPath(); ctx.ellipse(512, 76, 21, 26, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.45)";
      ctx.beginPath(); ctx.ellipse(504, 66, 6, 10, -0.4, 0, 7); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(512, 102); ctx.quadraticCurveTo(506, 122, 514, 140); ctx.stroke();
      ctx.fillStyle = "#6e4a2f"; ctx.fillRect(505, 140, 14, 10); ctx.strokeRect(505, 140, 14, 10);
    }
    gull(ctx, 300, 84, 0.85, 1); gull(ctx, 452, 196, 0.68, -1);
    if (v.has("gull")) gull(ctx, 404, 140, 0.9, 1, "#ffe9c9");
    flag(ctx, 50, 226, 1, v.has("flag") ? "#e8a91c" : "#d64541", "★");
    const sea = ctx.createLinearGradient(0, 300, 0, 500);
    sea.addColorStop(0, "#3d6a96"); sea.addColorStop(1, "#1d3a5e");
    ctx.fillStyle = sea; ctx.fillRect(0, 306, 600, 194);
    waves(ctx, 600, 316, 70, 131);
    boat(ctx, 128, 326, 0.92, v.has("hull") ? "#2e7a4f" : "#7a3b2e", "#f2ead8", 0);
    boat(ctx, 330, 318, 1.08, "#2e5a6e", "#f2ead8", v.has("sail") ? 3 : 0);
    boat(ctx, 512, 300, 0.66, "#5d4468", "#e8dcc0", 2);
    boat(ctx, 228, 344, 0.58, "#b8452e", "#f2ead8", 1);
    buoy(ctx, 472, 330, v.has("buoy") ? "#7a4fd0" : "#d64541");
    buoy(ctx, 60, 356, "#e8a91c");
    stringLights(ctx, 80, 170, 520, 186, 40, 9, 137, ["#ffb84d", "#ff7a59", "#7ad0c9", "#ffd873"]);
    planks(ctx, 0, 414, 600, 86, "#54391f");
    crowdRow(ctx, 470, 3, v.has("hat") ? "#f2ead8" : "#26335c", 4);
    // trophy table
    ctx.fillStyle = "#6e4a2f"; ctx.fillRect(492, 440, 96, 12);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(492, 440, 96, 12);
    ctx.fillRect(502, 452, 10, 34); ctx.fillRect(568, 452, 10, 34);
    ctx.fillStyle = v.has("trophy") ? "#c9d4e8" : "#e8a91c";
    ctx.beginPath(); ctx.moveTo(522, 398); ctx.lineTo(558, 398);
    ctx.quadraticCurveTo(556, 428, 540, 430); ctx.quadraticCurveTo(524, 428, 522, 398); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(518, 408, 9, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
    ctx.beginPath(); ctx.arc(562, 408, 9, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
    ctx.fillRect(534, 430, 12, 8); ctx.fillRect(524, 438, 32, 5);
    if (v.has("cat")) cat(ctx, 92, 418, 0.95, "smug");
    crate(ctx, 168, 452, 0.8, "#8a5a33", "★");
    lantern(ctx, 440, 436, 0.9, "#ffb84d", true);
  },
};

export const fogBell = {
  id: "fogbell", name: "11 · FOG BELL", time: 115, mood: "caught",
  line: "Fog eats the harbour. The bell counts what the eyes cannot.",
  diffs: [
    { id: "bell", x: 300, y: 150, r: 38, label: "the fog bell turned gold" },
    { id: "sign", x: 128, y: 108, r: 34, label: "the bell sign lost its wave" },
    { id: "lamp", x: 512, y: 196, r: 32, label: "the fog lamp went dark" },
    { id: "buoy", x: 96, y: 356, r: 32, label: "the channel buoy turned red" },
    { id: "hull", x: 420, y: 340, r: 36, label: "the waiting hull turned violet" },
    { id: "flag", x: 548, y: 104, r: 30, label: "the fog flag turned white" },
    { id: "gull", x: 196, y: 196, r: 30, label: "one gull braved the fog" },
    { id: "window", x: 452, y: 252, r: 32, label: "a harbour window went dark" },
    { id: "rope", x: 196, y: 448, r: 32, label: "the rope coil turned blue" },
    { id: "cat", x: 512, y: 440, r: 32, label: "Sable is under the bell rope" },
  ],
  draw(ctx, v) {
    skyGradient(ctx, 600, 500, [[0, "#3a4460"], [0.5, "#6a7590"], [0.8, "#a8a49a"], [1, "#c9bda6"]]);
    moon(ctx, 84, 58, 22, 1);
    lighthouse(ctx, 452, 330, 0.9, "#d64541", true);
    house(ctx, 380, 340, 66, 62, "#4a4668", "#2c2447", v.has("window") ? 1 : 3);
    house(ctx, 520, 340, 58, 48, "#5d4468", "#33254e", 2);
    signBoard(ctx, 128, 108, 140, v.has("sign") ? "FOG BELL" : "FOG BELL ≋", "ring · wait · listen");
    flag(ctx, 534, 134, 0.95, v.has("flag") ? "#f2ead8" : "#d64541", "≋");
    gull(ctx, 120, 210, 0.8, 1, "#c9d4e8");
    if (v.has("gull")) gull(ctx, 196, 196, 0.88, 1, "#ffe9c9");
    const sea = ctx.createLinearGradient(0, 330, 0, 500);
    sea.addColorStop(0, "#4a6484"); sea.addColorStop(1, "#26344e");
    ctx.fillStyle = sea; ctx.fillRect(0, 336, 600, 164);
    waves(ctx, 600, 348, 70, 139, "rgba(220,230,240,0.5)");
    boat(ctx, 420, 366, 0.95, v.has("hull") ? "#7a4fd0" : "#2e5a6e", "#e8dcc0", 0);
    boat(ctx, 180, 382, 0.6, "#7a3b2e", "#f2ead8", 2);
    buoy(ctx, 96, 356, v.has("buoy") ? "#d64541" : "#e8a91c");
    buoy(ctx, 300, 392, "#1f8a8c");
    // bell tower frame
    ctx.strokeStyle = "#3c2a18"; ctx.lineWidth = 10; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(238, 428); ctx.lineTo(258, 96); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(362, 428); ctx.lineTo(342, 96); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(232, 96); ctx.lineTo(368, 96); ctx.stroke();
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(246, 300); ctx.lineTo(354, 200); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(354, 300); ctx.lineTo(246, 200); ctx.stroke();
    ctx.fillStyle = "#26335c";
    ctx.beginPath(); ctx.moveTo(222, 96); ctx.lineTo(300, 58); ctx.lineTo(378, 96); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
    // the bell itself
    ctx.fillStyle = v.has("bell") ? "#e8a91c" : "#8a94a8";
    ctx.beginPath(); ctx.moveTo(300, 104);
    ctx.quadraticCurveTo(332, 118, 334, 162); ctx.lineTo(344, 186); ctx.lineTo(256, 186);
    ctx.lineTo(266, 162); ctx.quadraticCurveTo(268, 118, 300, 104); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
    ctx.fillStyle = "rgba(255,243,207,0.5)"; ctx.fillRect(282, 122, 9, 52);
    ctx.fillStyle = "#33406e"; ctx.beginPath(); ctx.arc(300, 196, 9, 0, 7); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#c9a86a"; ctx.lineWidth = 4; // bell rope
    ctx.beginPath(); ctx.moveTo(300, 196); ctx.quadraticCurveTo(292, 300, 306, 428); ctx.stroke();
    // fog bands, identical in both pictures
    for (const [fy, fh, alpha] of [[150, 42, 0.20], [240, 52, 0.26], [330, 44, 0.18]]) {
      const g = ctx.createLinearGradient(0, fy, 0, fy + fh);
      g.addColorStop(0, "rgba(232,238,244,0)");
      g.addColorStop(0.5, `rgba(232,238,244,${alpha})`);
      g.addColorStop(1, "rgba(232,238,244,0)");
      ctx.fillStyle = g; ctx.fillRect(0, fy, 600, fh);
    }
    planks(ctx, 0, 428, 600, 72, "#4e3620");
    keeper(ctx, 128, 456, 1, "#b8452e");
    ropeCoil(ctx, 196, 448, v.has("rope") ? "#3a6fd8" : "#c9a86a");
    crate(ctx, 392, 456, 0.9, "#8a5a33", "≋"); barrel(ctx, 452, 458, 0.9);
    ctx.strokeStyle = INK; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(512, 300); ctx.lineTo(512, 218); ctx.stroke();
    lantern(ctx, 512, 196, 1.05, "#ffd873", !v.has("lamp"));
    if (v.has("cat")) cat(ctx, 512, 438, 0.95, "caught");
  },
};

export const dawnReturn = {
  id: "dawn", name: "12 · DAWN RETURN", time: 110, mood: "caught",
  line: "Last watch. Dawn is coming and Sable has saved her best lies.",
  diffs: [
    { id: "rainbow", x: 300, y: 120, r: 40, label: "a rainbow band vanished" },
    { id: "bands", x: 92, y: 300, r: 36, label: "lighthouse bands turned violet" },
    { id: "sail", x: 380, y: 296, r: 36, label: "red stripes on the home sail" },
    { id: "gulls", x: 486, y: 108, r: 32, label: "a fourth gull came home" },
    { id: "windows", x: 500, y: 300, r: 34, label: "the town windows woke up" },
    { id: "flag", x: 220, y: 216, r: 30, label: "the dawn flag turned teal" },
    { id: "lamp", x: 556, y: 384, r: 30, label: "the last lantern went dark" },
    { id: "crate", x: 150, y: 438, r: 32, label: "the crate mark became a sun" },
    { id: "coat", x: 300, y: 430, r: 32, label: "Mara's coat turned violet" },
    { id: "cat", x: 430, y: 436, r: 32, label: "Sable is wearing the dawn bow" },
  ],
  draw(ctx, v) {
    skyGradient(ctx, 600, 500, [[0, "#3a4a7a"], [0.4, "#a86a8c"], [0.68, "#f29a5a"], [1, "#ffd98a"]]);
    stars(ctx, 600, 120, 149, 26, 0.4);
    // rising sun with a halo
    const sun = ctx.createRadialGradient(300, 318, 6, 300, 318, 150);
    sun.addColorStop(0, "rgba(255,226,150,0.95)"); sun.addColorStop(1, "rgba(255,190,110,0)");
    ctx.fillStyle = sun; ctx.beginPath(); ctx.arc(300, 318, 150, 0, 7); ctx.fill();
    ctx.fillStyle = "#ffe9a8"; ctx.beginPath(); ctx.arc(300, 318, 40, 0, 7); ctx.fill();
    // rainbow arcs; Sable steals one band
    const bands = ["#d64541", "#ff9d3c", "#ffd873", "#2e7a4f", "#3a6fd8", "#7a4fd0"];
    bands.forEach((colour, i) => {
      if (v.has("rainbow") && i === 3) return;
      ctx.strokeStyle = colour; ctx.globalAlpha = 0.55; ctx.lineWidth = 11;
      ctx.beginPath(); ctx.arc(300, 330, 252 - i * 12, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
    });
    ctx.globalAlpha = 1;
    cloud(ctx, 120, 84, 1, "rgba(120,90,130,0.7)");
    cloud(ctx, 470, 66, 0.85, "rgba(140,100,140,0.65)");
    gull(ctx, 360, 92, 0.85, 1); gull(ctx, 420, 132, 0.7, -1); gull(ctx, 180, 128, 0.66, 1);
    if (v.has("gulls")) gull(ctx, 486, 108, 0.9, 1, "#ffe9c9");
    ctx.fillStyle = "#3c3a5e";
    ctx.beginPath(); ctx.moveTo(0, 330); ctx.quadraticCurveTo(200, 296, 400, 326);
    ctx.quadraticCurveTo(520, 344, 600, 328); ctx.lineTo(600, 384); ctx.lineTo(0, 384); ctx.closePath(); ctx.fill();
    const sea = ctx.createLinearGradient(0, 350, 0, 500);
    sea.addColorStop(0, "#5a7aa8"); sea.addColorStop(1, "#263a63");
    ctx.fillStyle = sea; ctx.fillRect(0, 352, 600, 148);
    ctx.fillStyle = "rgba(255,214,130,0.4)"; ctx.fillRect(278, 356, 44, 92);
    waves(ctx, 600, 362, 100, 151);
    lighthouse(ctx, 92, 378, 1.12, v.has("bands") ? "#7a4fd0" : "#d64541", true);
    house(ctx, 452, 356, 78, 74, "#5d4468", "#33254e", v.has("windows") ? 4 : 1);
    house(ctx, 536, 356, 56, 54, "#4a3a63", "#2c2447", 2);
    boat(ctx, 380, 364, 1.02, "#7a3b2e", "#f2ead8", v.has("sail") ? 3 : 0);
    boat(ctx, 196, 384, 0.6, "#2e5a6e", "#e8dcc0", 2);
    flag(ctx, 206, 246, 1, v.has("flag") ? "#1f8a8c" : "#d64541", "☀");
    stringLights(ctx, 130, 268, 430, 286, 40, 8, 157, ["#ffb84d", "#ffd873", "#ff7a59"]);
    planks(ctx, 0, 444, 600, 56, "#54391f");
    crate(ctx, 150, 438, 1, "#8a5a33", v.has("crate") ? "☀" : "☾");
    barrel(ctx, 216, 446, 0.9); crate(ctx, 508, 452, 0.85, "#7a4e2c", "✦");
    keeper(ctx, 300, 430, 1.08, v.has("coat") ? "#7a4fd0" : "#b8452e");
    cat(ctx, 430, 444, 1.05, "caught");
    if (v.has("cat")) { // the dawn bow
      ctx.fillStyle = "#d64541";
      for (const side of [-1, 1]) {
        ctx.beginPath(); ctx.moveTo(443, 420);
        ctx.lineTo(443 + side * 15, 411); ctx.lineTo(443 + side * 15, 429); ctx.closePath(); ctx.fill();
      }
      ctx.beginPath(); ctx.arc(443, 420, 4.5, 0, 7); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
    }
    ctx.strokeStyle = INK; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(556, 444); ctx.lineTo(556, 406); ctx.stroke();
    lantern(ctx, 556, 384, 1, "#ffb84d", !v.has("lamp"));
    lantern(ctx, 52, 436, 0.9, "#ff7a59", true);
  },
};
