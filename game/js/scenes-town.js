// Scenes 2 and 5: the night market and the lantern festival.
import { skyGradient, stars, moon, lantern, stringLights, gull, crate, barrel,
  flag, boat, lighthouse, cat, keeper, planks, roundRect, INK } from "./props.js";

function stall(ctx, x, y, w, awning, awningAlt, sign) {
  ctx.fillStyle = "#4a3421"; ctx.fillRect(x, y, w, 118);                 // body
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.strokeRect(x, y, w, 118);
  ctx.fillStyle = "#6e4a2f"; ctx.fillRect(x - 4, y + 62, w + 8, 14);    // counter
  ctx.strokeRect(x - 4, y + 62, w + 8, 14);
  for (let i = 0; i < 8; i++) {                                          // striped awning
    ctx.fillStyle = i % 2 ? awningAlt : awning;
    const ax = x - 10 + i * ((w + 20) / 8);
    ctx.beginPath(); ctx.moveTo(ax, y - 6); ctx.lineTo(ax + (w + 20) / 8, y - 6);
    ctx.lineTo(ax + (w + 20) / 8 - 2, y - 44); ctx.lineTo(ax + 2, y - 44); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "rgba(16,24,46,0.6)"; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.beginPath(); ctx.arc(ax + (w + 20) / 16, y - 4, (w + 20) / 16, 0, Math.PI); ctx.fill();
  }
  ctx.strokeStyle = INK; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x + 4, y + 118); ctx.lineTo(x + 4, y - 40);
  ctx.moveTo(x + w - 4, y + 118); ctx.lineTo(x + w - 4, y - 40); ctx.stroke();
  ctx.fillStyle = "#26335c"; roundRect(ctx, x + w / 2 - 44, y + 84, 88, 24, 5); ctx.fill();
  ctx.fillStyle = "#ffe9a8"; ctx.font = "bold 13px Georgia"; ctx.textAlign = "center";
  ctx.fillText(sign, x + w / 2, y + 101);
}
function fruitPile(ctx, x, y, colour, leaf = "#2e7a4f") {
  for (const [dx, dy] of [[-26, 0], [-9, 0], [9, 0], [26, 0], [-17, -14], [0, -14], [17, -14], [0, -27]]) {
    ctx.fillStyle = colour; ctx.beginPath(); ctx.arc(x + dx, y + dy, 10.5, 0, 7); ctx.fill();
    ctx.strokeStyle = "rgba(16,24,46,0.55)"; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.4)"; ctx.beginPath(); ctx.arc(x + dx - 3, y + dy - 3, 3, 0, 7); ctx.fill();
  }
  ctx.fillStyle = leaf; ctx.beginPath(); ctx.ellipse(x + 6, y - 40, 9, 4.5, -0.6, 0, 7); ctx.fill();
}
function bottles(ctx, x, y, colours) {
  colours.forEach((colour, i) => {
    const bx = x + i * 24;
    ctx.fillStyle = colour;
    roundRect(ctx, bx - 8, y - 34, 16, 34, 5); ctx.fill();
    ctx.fillRect(bx - 3.5, y - 48, 7, 16);
    ctx.strokeStyle = "rgba(16,24,46,0.7)"; ctx.lineWidth = 1.6;
    roundRect(ctx, bx - 8, y - 34, 16, 34, 5); ctx.stroke();
    ctx.fillStyle = "#f2ead8"; ctx.fillRect(bx - 5, y - 22, 10, 12);
  });
}
function loaves(ctx, x, y, count) {
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = "#d99a4e";
    ctx.beginPath(); ctx.ellipse(x + i * 34, y, 17, 10, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = "rgba(90,50,16,0.8)"; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.beginPath();
    for (const dx of [-8, 0, 8]) { ctx.moveTo(x + i * 34 + dx - 3, y - 6); ctx.lineTo(x + i * 34 + dx + 3, y - 1); }
    ctx.stroke();
  }
}

export const nightMarket = {
  id: "market", name: "2 · NIGHT MARKET", time: 160, mood: "smug",
  line: "Every stallholder saw Sable. Nobody saw her paws move.",
  diffs: [
    { id: "awning", x: 104, y: 238, r: 38, label: "the fruit awning turned teal" },
    { id: "string", x: 300, y: 108, r: 34, label: "a string lantern is missing" },
    { id: "apples", x: 104, y: 330, r: 34, label: "the apples turned green" },
    { id: "bottles", x: 300, y: 330, r: 36, label: "the middle bottle turned violet" },
    { id: "sign", x: 496, y: 262, r: 34, label: "the bread sign gained a moon" },
    { id: "cat", x: 496, y: 196, r: 32, label: "Sable is on the bread stall" },
    { id: "loaves", x: 462, y: 332, r: 36, label: "a loaf is missing" },
    { id: "flag", x: 56, y: 140, r: 30, label: "the market flag turned red" },
    { id: "pumpkin", x: 196, y: 446, r: 34, label: "the pumpkin turned pale" },
    { id: "clock", x: 404, y: 150, r: 32, label: "the market clock jumped an hour" },
  ],
  draw(ctx, v) {
    skyGradient(ctx, 600, 500, [[0, "#141f42"], [0.55, "#2c2a55"], [1, "#4a3058"]]);
    stars(ctx, 600, 200, 71, 70, 0.9);
    moon(ctx, 548, 54, 24, 1);
    ctx.fillStyle = "#1c2447"; // rooftops
    for (const [x, w, h] of [[-10, 150, 120], [130, 170, 92], [310, 160, 112], [470, 150, 86]]) {
      ctx.fillRect(x, 300 - h, w, h);
      ctx.beginPath(); ctx.moveTo(x - 6, 300 - h); ctx.lineTo(x + w / 2, 300 - h - 34);
      ctx.lineTo(x + w + 6, 300 - h); ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = "rgba(255,216,115,0.85)";
    for (const [x, y] of [[40, 232], [96, 252], [196, 244], [356, 226], [410, 250], [520, 248]]) {
      roundRect(ctx, x, y, 15, 19, 3); ctx.fill();
    }
    stringLights(ctx, 30, 84, 570, 84, 58, 9, 83, ["#ffb84d", "#ff7a59", "#ffd873", "#7ad0c9"],
      v.has("string") ? 4 : -1);
    flag(ctx, 44, 172, 0.95, v.has("flag") ? "#d64541" : "#1f8a8c", "✦");
    // market clock on a post
    ctx.strokeStyle = INK; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(404, 300); ctx.lineTo(404, 176); ctx.stroke();
    ctx.fillStyle = "#f2ead8"; ctx.beginPath(); ctx.arc(404, 150, 27, 0, 7); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = INK;
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      ctx.beginPath(); ctx.arc(404 + Math.sin(a) * 21, 150 - Math.cos(a) * 21, 1.8, 0, 7); ctx.fill();
    }
    ctx.lineWidth = 3.4; ctx.lineCap = "round";
    const hourA = (v.has("clock") ? 10 : 9) * Math.PI / 6;
    ctx.beginPath(); ctx.moveTo(404, 150);
    ctx.lineTo(404 + Math.sin(hourA) * 14, 150 - Math.cos(hourA) * 14); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(404, 150); ctx.lineTo(404, 132); ctx.stroke();
    stall(ctx, 34, 262, 150, v.has("awning") ? "#1f8a8c" : "#d64541", "#f2ead8", "FRUIT");
    stall(ctx, 228, 262, 150, "#7a4fd0", "#ffd873", "ELIXIRS");
    stall(ctx, 422, 262, 150, "#2e7a4f", "#f2ead8", v.has("sign") ? "BREAD ☾" : "BREAD");
    fruitPile(ctx, 104, 332, v.has("apples") ? "#7ac74f" : "#d64541");
    fruitPile(ctx, 158, 340, "#e8a91c");
    bottles(ctx, 262, 340, ["#1f8a8c", v.has("bottles") ? "#7a4fd0" : "#d64541", "#e8a91c", "#2e7a4f"]);
    loaves(ctx, 446, 334, v.has("loaves") ? 2 : 3);
    if (v.has("cat")) cat(ctx, 496, 204, 0.95, "smug");
    planks(ctx, 0, 428, 600, 72, "#3e2c1c");
    ctx.fillStyle = v.has("pumpkin") ? "#e8dcc0" : "#e07a2e"; // pumpkin
    ctx.beginPath(); ctx.ellipse(196, 446, 30, 24, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = "rgba(90,50,16,0.75)"; ctx.lineWidth = 2;
    for (const dx of [-18, -6, 6, 18]) {
      ctx.beginPath(); ctx.ellipse(196 + dx / 2, 446, Math.abs(dx) + 8, 23, 0, 0, 7); ctx.stroke();
    }
    ctx.fillStyle = "#2e7a4f"; ctx.fillRect(192, 416, 8, 12);
    crate(ctx, 60, 452, 0.95, "#8a5a33", "✦");
    barrel(ctx, 548, 448, 0.95, "#6e4a2f", "#d64541");
    keeper(ctx, 330, 436, 1, "#7a4fd0");
    lantern(ctx, 30, 404, 0.95, "#ff7a59", true);
    lantern(ctx, 574, 404, 0.95, "#7ad0c9", true);
    gull(ctx, 180, 120, 0.7, 1, "#c9d4e8");
    // market clutter: stacked crates, sacks, hanging signs, cobble shine
    crate(ctx, 60, 410, 0.72, "#7a4e2c", "✦"); crate(ctx, 544, 408, 0.72, "#8a5a33", "☾");
    barrel(ctx, 238, 452, 0.8, "#6e4a2f", "#1f8a8c"); barrel(ctx, 428, 452, 0.8, "#7a4e2c", "#e8a91c");
    for (const [x, sign] of [[104, "★"], [300, "☾"], [496, "✦"]]) {
      ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(x, 218); ctx.lineTo(x, 236); ctx.stroke();
      ctx.fillStyle = "#26335c"; roundRect(ctx, x - 17, 236, 34, 26, 5); ctx.fill();
      ctx.strokeStyle = "rgba(255,216,115,0.7)"; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = "#ffd873"; ctx.font = "bold 16px Georgia"; ctx.textAlign = "center";
      ctx.fillText(sign, x, 255);
    }
    ctx.strokeStyle = "rgba(255,220,170,0.20)"; ctx.lineWidth = 2; ctx.lineCap = "round";
    for (let i = 0; i < 26; i++) {
      const x = 18 + (i * 47) % 570, y = 440 + (i * 29) % 52;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 22, y); ctx.stroke();
    }
    for (const [x, c] of [[150, "#8a6a4a"], [392, "#6e5a7a"], [470, "#8a6a4a"]]) { // grain sacks
      ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, 462, 19, 15, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = "rgba(16,24,46,0.6)"; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x - 8, 450); ctx.quadraticCurveTo(x, 442, x + 8, 450); ctx.stroke();
    }
  },
};

function firework(ctx, x, y, r, colour, points = 12) {
  ctx.strokeStyle = colour; ctx.lineWidth = 3; ctx.lineCap = "round";
  for (let i = 0; i < points; i++) {
    const a = (i / points) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * r * 0.35, y + Math.sin(a) * r * 0.35);
    ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); ctx.stroke();
    ctx.fillStyle = colour;
    ctx.beginPath(); ctx.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, 3.4, 0, 7); ctx.fill();
  }
  ctx.fillStyle = "#fff3cf"; ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill();
}
function crowd(ctx, seed, hatColour, hatIndex) {
  const heads = [36, 86, 138, 196, 252, 348, 404, 458, 512, 562];
  heads.forEach((x, i) => {
    const y = 486 - (i % 3) * 7;
    ctx.fillStyle = ["#232946", "#2c2447", "#1c2a4e", "#33254e"][i % 4];
    ctx.beginPath(); ctx.ellipse(x, y + 26, 27, 24, 0, 0, 7); ctx.fill();   // shoulders
    ctx.fillStyle = "#e8b98a"; ctx.beginPath(); ctx.arc(x, y, 14, 0, 7); ctx.fill();
    ctx.fillStyle = i === hatIndex ? hatColour : ["#d64541", "#1f8a8c", "#e8a91c", "#7a4fd0"][i % 4];
    ctx.beginPath(); ctx.arc(x, y - 3, 15, Math.PI, 0); ctx.fill();        // festival cap
    ctx.fillRect(x - 17, y - 5, 34, 4.5);
    void seed;
  });
}

export const lanternFestival = {
  id: "festival", name: "5 · LANTERN FESTIVAL", time: 130, mood: "nervous",
  line: "A thousand lanterns, and Sable touched exactly ten things.",
  diffs: [
    { id: "firework", x: 452, y: 84, r: 40, label: "the big firework turned violet" },
    { id: "biglantern", x: 300, y: 196, r: 40, label: "the great lantern turned teal" },
    { id: "string", x: 128, y: 150, r: 34, label: "a festival lantern is missing" },
    { id: "hat", x: 404, y: 466, r: 32, label: "one festival cap turned white" },
    { id: "awning", x: 96, y: 322, r: 38, label: "the sweet stall awning swapped" },
    { id: "moon", x: 74, y: 62, r: 32, label: "the moon is whole again" },
    { id: "sail", x: 516, y: 330, r: 36, label: "stripes appeared on the boat sail" },
    { id: "flag", x: 560, y: 196, r: 30, label: "the festival flag turned gold" },
    { id: "bow", x: 300, y: 404, r: 32, label: "Sable's bow turned red" },
    { id: "drum", x: 168, y: 420, r: 34, label: "the festival drum turned green" },
  ],
  draw(ctx, v) {
    skyGradient(ctx, 600, 500, [[0, "#101a3d"], [0.5, "#2c2a5e"], [0.8, "#5d3468"], [1, "#7a4060"]]);
    stars(ctx, 600, 260, 97, 90, 0.95);
    moon(ctx, 74, 62, 27, v.has("moon") ? 0 : 1);
    firework(ctx, 452, 84, 52, v.has("firework") ? "#b07ae8" : "#ffb84d", 12);
    firework(ctx, 206, 76, 34, "#7ad0c9", 10);
    firework(ctx, 556, 168, 28, "#ff7a59", 10);
    lighthouse(ctx, 556, 392, 0.78, "#d64541", true);
    ctx.fillStyle = "#1d2c52"; ctx.fillRect(0, 386, 600, 60);              // harbour water
    ctx.strokeStyle = "rgba(255,190,110,0.5)"; ctx.lineWidth = 2.4;
    for (let i = 0; i < 16; i++) {
      const x = 24 + i * 36, y = 398 + (i % 4) * 11;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 20, y); ctx.stroke();
    }
    boat(ctx, 516, 382, 0.72, "#7a3b2e", "#f2ead8", v.has("sail") ? 3 : 0);
    boat(ctx, 120, 396, 0.55, "#2e5a6e", "#e8dcc0", 0);
    stringLights(ctx, 16, 128, 300, 150, 46, 7, 103, ["#ffb84d", "#ff7a59", "#ffd873"],
      v.has("string") ? 2 : -1);
    stringLights(ctx, 300, 150, 584, 128, 46, 7, 107, ["#7ad0c9", "#ffd873", "#ff7a59"]);
    stringLights(ctx, 40, 236, 560, 236, 40, 9, 109, ["#ffd873", "#ffb84d", "#b07ae8"]);
    // the great lantern, centre stage
    ctx.strokeStyle = INK; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(300, 128); ctx.lineTo(300, 158); ctx.stroke();
    const great = v.has("biglantern") ? "#1f8a8c" : "#e8a91c";
    const glow = ctx.createRadialGradient(300, 196, 6, 300, 196, 92);
    glow.addColorStop(0, "rgba(255,214,120,0.75)"); glow.addColorStop(1, "rgba(255,214,120,0)");
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(300, 196, 92, 0, 7); ctx.fill();
    ctx.fillStyle = great;
    ctx.beginPath(); ctx.ellipse(300, 196, 44, 38, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = "rgba(90,50,16,0.8)"; ctx.lineWidth = 2.2; ctx.stroke();
    for (const dx of [-28, -14, 0, 14, 28]) {
      ctx.beginPath(); ctx.ellipse(300 + dx / 2, 196, Math.abs(dx) + 12, 37, 0, 0, 7); ctx.stroke();
    }
    ctx.fillStyle = "#fff3cf"; ctx.font = "bold 30px Georgia"; ctx.textAlign = "center";
    ctx.fillText("✦", 300, 207);
    ctx.fillStyle = "#26335c"; ctx.fillRect(284, 150, 32, 9); ctx.fillRect(284, 233, 32, 9);
    ctx.strokeStyle = "#d64541"; ctx.lineWidth = 3;
    for (const dx of [-12, 0, 12]) { ctx.beginPath(); ctx.moveTo(300 + dx, 242); ctx.lineTo(300 + dx, 264); ctx.stroke(); }
    flag(ctx, 548, 226, 0.95, v.has("flag") ? "#e8a91c" : "#d64541", "✦");
    stall(ctx, 26, 318, 140, v.has("awning") ? "#1f8a8c" : "#d64541", "#ffd873", "SWEETS");
    fruitPile(ctx, 96, 386, "#ff7a59", "#2e7a4f");
    // festival drum
    ctx.fillStyle = v.has("drum") ? "#2e7a4f" : "#b8452e";
    roundRect(ctx, 140, 398, 56, 46, 8); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
    ctx.fillStyle = "#f2ead8"; ctx.beginPath(); ctx.ellipse(168, 398, 28, 9, 0, 0, 7); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#ffd873"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(140, 412); ctx.lineTo(196, 432); ctx.moveTo(196, 412); ctx.lineTo(140, 432); ctx.stroke();
    keeper(ctx, 238, 420, 1.02, "#b8452e");
    cat(ctx, 300, 436, 1.05, "smug");
    ctx.fillStyle = v.has("bow") ? "#d64541" : "#7ad0c9";                 // Sable's bow
    for (const s of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(314, 410);
      ctx.lineTo(314 + s * 15, 401); ctx.lineTo(314 + s * 15, 419); ctx.closePath(); ctx.fill();
    }
    ctx.beginPath(); ctx.arc(314, 410, 4.5, 0, 7); ctx.fill();
    lantern(ctx, 452, 420, 1, "#ffb84d", true);
    lantern(ctx, 40, 452, 0.9, "#ff7a59", true);
    firework(ctx, 96, 168, 24, "#ffd873", 9);
    firework(ctx, 372, 52, 22, "#ff9db0", 9);
    crowd(ctx, 113, v.has("hat") ? "#f2ead8" : "#1f8a8c", 6);
    // lanterns held up by the crowd, reflections under the stalls
    for (const x of [62, 168, 278, 430, 536]) lantern(ctx, x, 452, 0.62, "#ffb84d", true);
    ctx.strokeStyle = "rgba(255,190,110,0.35)"; ctx.lineWidth = 2.2; ctx.lineCap = "round";
    for (let i = 0; i < 20; i++) {
      const x = 20 + (i * 59) % 560, y = 392 + (i * 17) % 46;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 26, y); ctx.stroke();
    }
  },
};
