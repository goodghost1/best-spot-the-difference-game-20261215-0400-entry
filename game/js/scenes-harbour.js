// Scenes 1 and 4: the harbour at dawn and the fish dock. Each draw() paints
// the left picture; the right picture passes Sable's variant ids in `v`.
import { skyGradient, stars, moon, lantern, stringLights, gull, crate, barrel,
  flag, boat, lighthouse, cat, keeper, waves, planks, roundRect, INK } from "./props.js";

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
function cloud(ctx, x, y, s, colour) {
  ctx.fillStyle = colour;
  for (const [dx, dy, r] of [[0, 0, 26], [26, 4, 20], [-27, 5, 19], [8, -10, 21]]) {
    ctx.beginPath(); ctx.ellipse(x + dx * s, y + dy * s, r * s, r * 0.52 * s, 0, 0, 7); ctx.fill();
  }
}

export const harbourDawn = {
  id: "harbour", name: "1 · HARBOUR DAWN", time: 170, mood: "smug",
  line: "Sable swears she changed nothing. Sable is lying.",
  diffs: [
    { id: "moon", x: 508, y: 66, r: 34, label: "the moon lost a bite" },
    { id: "bands", x: 92, y: 332, r: 36, label: "lighthouse bands turned teal" },
    { id: "sail", x: 338, y: 298, r: 36, label: "red stripes on the big sail" },
    { id: "gull", x: 438, y: 112, r: 30, label: "a third gull arrived" },
    { id: "lamp", x: 524, y: 322, r: 30, label: "the pier lantern went dark" },
    { id: "crate", x: 186, y: 432, r: 32, label: "the crate mark became a moon" },
    { id: "flag", x: 228, y: 252, r: 30, label: "the harbour flag turned violet" },
    { id: "barrel", x: 462, y: 436, r: 32, label: "a second barrel appeared" },
    { id: "coat", x: 268, y: 414, r: 32, label: "Mara's coat turned green" },
    { id: "cat", x: 552, y: 410, r: 30, label: "Sable is sitting on the crates" },
  ],
  draw(ctx, v) {
    skyGradient(ctx, 600, 500, [[0, "#2b3a6b"], [0.45, "#7a5a8c"], [0.72, "#e08a5a"], [1, "#f2b26b"]]);
    stars(ctx, 600, 190, 11, 46, 0.55);
    moon(ctx, 508, 66, 30, v.has("moon") ? 1 : 0);
    cloud(ctx, 150, 78, 1.1, "rgba(70,64,110,0.75)");
    cloud(ctx, 380, 52, 0.85, "rgba(90,72,120,0.7)");
    cloud(ctx, 300, 128, 0.7, "rgba(230,160,120,0.55)");
    ctx.fillStyle = "#33406e"; // far headland
    ctx.beginPath(); ctx.moveTo(0, 332); ctx.quadraticCurveTo(180, 288, 360, 326);
    ctx.quadraticCurveTo(500, 350, 600, 330); ctx.lineTo(600, 380); ctx.lineTo(0, 380); ctx.closePath(); ctx.fill();
    const sea = ctx.createLinearGradient(0, 356, 0, 500);
    sea.addColorStop(0, "#3d5a8a"); sea.addColorStop(1, "#1d2c52");
    ctx.fillStyle = sea; ctx.fillRect(0, 356, 600, 144);
    ctx.fillStyle = "rgba(255,190,110,0.22)"; ctx.fillRect(486, 386, 40, 58); // moon path
    waves(ctx, 600, 366, 116, 23);
    lighthouse(ctx, 92, 392, 1.18, v.has("bands") ? "#1f8a8c" : "#d64541", true);
    house(ctx, 408, 362, 74, 72, "#4a3a63", "#2c2447", 3);
    house(ctx, 492, 362, 64, 56, "#5d4468", "#33254e", 2);
    boat(ctx, 338, 368, 1.05, "#7a3b2e", "#f2ead8", v.has("sail") ? 3 : 0);
    boat(ctx, 168, 386, 0.62, "#2e5a6e", "#e8dcc0", 0);
    gull(ctx, 330, 96, 0.95, 1); gull(ctx, 392, 140, 0.75, -1);
    if (v.has("gull")) gull(ctx, 438, 112, 0.9, 1, "#ffe9c9");
    flag(ctx, 214, 282, 1, v.has("flag") ? "#7a4fd0" : "#d64541", "★");
    stringLights(ctx, 120, 300, 400, 318, 42, 7, 31, ["#ffb84d", "#ff7a59", "#ffd873"]);
    planks(ctx, 0, 448, 600, 52, "#4e3620");
    ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillRect(0, 448, 600, 6);
    crate(ctx, 186, 432, 1, "#8a5a33", v.has("crate") ? "☾" : "✦");
    crate(ctx, 552, 438, 0.92, "#7a4e2c", "⚓");
    barrel(ctx, 428, 436, 0.95);
    if (v.has("barrel")) barrel(ctx, 462, 436, 0.95, "#8a5a33", "#d64541");
    keeper(ctx, 268, 414, 1.05, v.has("coat") ? "#2e7a4f" : "#b8452e");
    ctx.strokeStyle = INK; ctx.lineWidth = 5; // pier lamp post
    ctx.beginPath(); ctx.moveTo(524, 448); ctx.lineTo(524, 344); ctx.stroke();
    lantern(ctx, 524, 322, 1.05, "#ffb84d", !v.has("lamp"));
    if (v.has("cat")) cat(ctx, 552, 408, 0.95, "smug");
    lantern(ctx, 40, 430, 0.9, "#ff7a59", true);
    // distant town lights on the headland, mooring ropes, extra pier clutter
    ctx.fillStyle = "rgba(255,216,115,0.9)";
    for (let i = 0; i < 22; i++) {
      const x = 14 + (i * 53) % 575, y = 318 + ((i * 29) % 26);
      roundRect(ctx, x, y, 7, 9, 2); ctx.fill();
    }
    ctx.strokeStyle = "rgba(16,24,46,0.75)"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(300, 392); ctx.quadraticCurveTo(330, 430, 372, 448); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(150, 404); ctx.quadraticCurveTo(176, 434, 214, 448); ctx.stroke();
    barrel(ctx, 96, 442, 0.85, "#6e4a2f", "#1f8a8c");
    crate(ctx, 486, 446, 0.8, "#8a5a33", "✦");
    gull(ctx, 250, 70, 0.62, 1, "#e8eef7"); gull(ctx, 470, 168, 0.58, -1, "#c9d4e8");
  },
};

function fishPile(ctx, x, y, count, colour) {
  for (let i = 0; i < count; i++) {
    const fx = x + (i % 3) * 26 - 24, fy = y - Math.floor(i / 3) * 13;
    ctx.save(); ctx.translate(fx, fy); ctx.rotate(-0.12 + (i % 3) * 0.1);
    ctx.fillStyle = colour;
    ctx.beginPath(); ctx.ellipse(0, 0, 17, 6.5, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = "rgba(16,24,46,0.65)"; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(15, 0); ctx.lineTo(25, -7); ctx.lineTo(25, 7); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-10, -1.5, 1.8, 0, 7); ctx.fill();
    ctx.restore();
  }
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

export const fishDock = {
  id: "dock", name: "4 · FISH DOCK", time: 140, mood: "nervous",
  line: "The catch is counted twice. Sable counts it a third way.",
  diffs: [
    { id: "buoy", x: 84, y: 356, r: 32, label: "the buoy turned violet" },
    { id: "fish", x: 300, y: 416, r: 36, label: "two fish vanished from the crate" },
    { id: "net", x: 486, y: 252, r: 36, label: "the net patch turned red" },
    { id: "gull", x: 196, y: 104, r: 30, label: "an extra gull is circling" },
    { id: "hull", x: 392, y: 352, r: 36, label: "the boat hull turned green" },
    { id: "sign", x: 128, y: 210, r: 32, label: "the dock sign lost its fish" },
    { id: "lamp", x: 556, y: 318, r: 30, label: "the dock lantern went dark" },
    { id: "catfish", x: 168, y: 446, r: 32, label: "Sable stole a fish" },
    { id: "flag", x: 300, y: 196, r: 30, label: "the dock flag turned gold" },
    { id: "rope", x: 452, y: 446, r: 32, label: "the rope coil turned blue" },
  ],
  draw(ctx, v) {
    skyGradient(ctx, 600, 500, [[0, "#27406e"], [0.5, "#5a7aa8"], [0.78, "#d9a06b"], [1, "#eec27f"]]);
    stars(ctx, 600, 150, 41, 34, 0.5);
    moon(ctx, 66, 60, 24, 0);
    cloud(ctx, 300, 70, 1.15, "rgba(60,76,120,0.8)");
    cloud(ctx, 512, 110, 0.8, "rgba(80,96,140,0.75)");
    ctx.fillStyle = "#2c3d63";
    ctx.beginPath(); ctx.moveTo(0, 330); ctx.quadraticCurveTo(240, 296, 600, 332);
    ctx.lineTo(600, 386); ctx.lineTo(0, 386); ctx.closePath(); ctx.fill();
    const sea = ctx.createLinearGradient(0, 352, 0, 500);
    sea.addColorStop(0, "#38608e"); sea.addColorStop(1, "#1b2c50");
    ctx.fillStyle = sea; ctx.fillRect(0, 352, 600, 148);
    waves(ctx, 600, 362, 60, 53);
    boat(ctx, 392, 366, 0.98, v.has("hull") ? "#2e7a4f" : "#7a3b2e", "#f2ead8", 0);
    boat(ctx, 96, 384, 0.58, "#2e5a6e", "#e8dcc0", 2);
    gull(ctx, 262, 84, 0.9, 1); gull(ctx, 452, 128, 0.72, -1);
    if (v.has("gull")) gull(ctx, 196, 104, 0.88, 1, "#ffe9c9");
    flag(ctx, 288, 226, 0.95, v.has("flag") ? "#e8a91c" : "#1f8a8c", "⚓");
    // dock sign on posts
    ctx.strokeStyle = INK; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(104, 300); ctx.lineTo(104, 238); ctx.moveTo(152, 300); ctx.lineTo(152, 238); ctx.stroke();
    ctx.fillStyle = "#6e4a2f"; roundRect(ctx, 78, 182, 100, 56, 7); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.fillStyle = "#ffe9a8"; ctx.font = "bold 19px Georgia"; ctx.textAlign = "center";
    ctx.fillText(v.has("sign") ? "DOCK 9" : "FISH ⚓", 128, 208);
    ctx.font = "13px Georgia"; ctx.fillText("fresh · daily", 128, 228);
    // hanging net with a patch
    ctx.strokeStyle = "rgba(220,230,240,0.75)"; ctx.lineWidth = 1.5;
    for (let i = 0; i <= 6; i++) {
      ctx.beginPath(); ctx.moveTo(432 + i * 18, 196); ctx.lineTo(438 + i * 16, 312); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(430, 200 + i * 19); ctx.lineTo(542, 206 + i * 18); ctx.stroke();
    }
    ctx.fillStyle = v.has("net") ? "rgba(214,69,65,0.9)" : "rgba(31,138,140,0.9)";
    roundRect(ctx, 464, 230, 44, 44, 6); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(424, 190); ctx.lineTo(550, 190); ctx.stroke();
    planks(ctx, 0, 428, 600, 72, "#54391f");
    buoy(ctx, 84, 356, v.has("buoy") ? "#7a4fd0" : "#d64541");
    crate(ctx, 300, 438, 1.25, "#8a5a33", "✦");
    fishPile(ctx, 300, 416, v.has("fish") ? 4 : 6, "#a8c8dc");
    crate(ctx, 380, 446, 0.95, "#7a4e2c", "⚓");
    barrel(ctx, 512, 442, 1); barrel(ctx, 76, 450, 0.9, "#6e4a2f", "#1f8a8c");
    // rope coil
    ctx.strokeStyle = v.has("rope") ? "#3a6fd8" : "#c9a86a"; ctx.lineWidth = 6;
    for (const r of [24, 17, 10]) { ctx.beginPath(); ctx.ellipse(452, 446, r, r * 0.55, 0, 0, 7); ctx.stroke(); }
    keeper(ctx, 222, 430, 1, "#2e5a6e");
    cat(ctx, 168, 452, 0.95, v.has("catfish") ? "caught" : "smug");
    if (v.has("catfish")) fishPile(ctx, 196, 446, 1, "#ffd873");
    ctx.strokeStyle = INK; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(556, 428); ctx.lineTo(556, 340); ctx.stroke();
    lantern(ctx, 556, 318, 1.05, "#ffb84d", !v.has("lamp"));
    stringLights(ctx, 150, 300, 420, 316, 38, 6, 61, ["#ffb84d", "#ffd873", "#ff7a59"]);
    // dock clutter: stacked crates, net floats, hanging fish, gull on a post
    crate(ctx, 238, 452, 0.78, "#7a4e2c", "☾"); crate(ctx, 556, 402, 0.7, "#8a5a33", "✦");
    for (let i = 0; i < 7; i++) {
      ctx.fillStyle = ["#d64541", "#e8a91c", "#1f8a8c"][i % 3];
      ctx.beginPath(); ctx.arc(438 + i * 16, 322 + (i % 2) * 7, 6, 0, 7); ctx.fill();
      ctx.strokeStyle = "rgba(16,24,46,0.65)"; ctx.lineWidth = 1.4; ctx.stroke();
    }
    ctx.strokeStyle = INK; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(196, 244); ctx.lineTo(196, 300); ctx.stroke();
    fishPile(ctx, 196, 286, 3, "#c9d9e8");
    ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(36, 428); ctx.lineTo(36, 372); ctx.stroke();
    gull(ctx, 36, 362, 0.72, 1);
    ctx.strokeStyle = "rgba(255,220,170,0.18)"; ctx.lineWidth = 2;
    for (let i = 0; i < 18; i++) {
      const x = 16 + (i * 61) % 560, y = 438 + (i * 23) % 54;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 24, y); ctx.stroke();
    }
  },
};
